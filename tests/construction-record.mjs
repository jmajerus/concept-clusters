import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";
import { createMemoryContentDocumentRepository } from "../modules/contentDocumentRepository.js";
import { seedPublishedCategories } from "../modules/contentDocumentSeed.js";
import { createHostedAuthoringContentService } from "../modules/hostedAuthoringContentService.js";
import { createHostedMcpAuthoringServer } from "../modules/hostedMcpAuthoringServer.js";
import { PostgresDraftRepository } from "../modules/postgresDraftRepository.js";
import { PostgresPublishedRepository } from "../modules/postgresPublishedRepository.js";
import { compareInventoryWithBoard } from "../modules/puzzleInventory.js";
import { applyPostgresMigrations } from "../tools/postgres-migrate.mjs";
import { connect } from "./wiki-link-check.mjs";

export const name = "construction record: a checked inventory stays with its puzzle and never changes it";

const actor = { subject: "construction-tests" };

const distinction = (id, candidateTerms) => ({
  id, name: `Name ${id}`, job: `Job of ${id}.`, candidateTerms,
  anchor: { title: id, url: "https://example.org" }
});
const inventoryFor = id => ({
  id, title: "Test map", category: "biology", thesis: "One sentence.",
  distinctions: [distinction("d1", ["Alpha", "beta", "gamma"]), distinction("d2", ["delta", "epsilon", "zeta"])],
  connections: [{ distinctions: ["d1", "d2"], concept: "link", because: "It spans both." }],
  noneConsidered: true, scope: { out: "Nothing set aside." }
});

function comparison() {
  const board = {
    clusters: [
      { id: "c1", name: "One", terms: ["alpha", "Beta", "zeta", "new term"] },
      { id: "c2", name: "Two", terms: ["delta", "epsilon"] }
    ],
    bridges: [{ id: "b1", term: "gamma", clusters: ["c1", "c2"] }]
  };
  assert.deepEqual(compareInventoryWithBoard(inventoryFor("x"), board), {
    dropped: [{ term: "link", from: "connection" }],
    added: [{ term: "new term", to: "One" }],
    moved: [
      { term: "gamma", from: "Name d1", to: "bridge" },
      { term: "zeta", from: "Name d2", to: "One" }
    ],
    distinctionsNotOnBoard: []
  });
  // One board of a split: the other board's distinctions are named once, and
  // neither their terms nor their connections read as dropped.
  assert.deepEqual(
    compareInventoryWithBoard(inventoryFor("x"), {
      clusters: [{ id: "c1", name: "One", terms: ["alpha", "beta", "gamma"] }], bridges: []
    }),
    { dropped: [], added: [], moved: [], distinctionsNotOnBoard: [{ id: "d2", name: "Name d2" }] }
  );
}

export async function run() {
  comparison();

  const db = new PGlite();
  const client = { query: (text, values) => db.query(text, values), release() {} };
  const pool = { connect: async () => client, query: client.query };
  await applyPostgresMigrations(pool);
  const published = new PostgresPublishedRepository(pool);
  const drafts = new PostgresDraftRepository({ pool, publishedDocuments: published });
  const contentService = createHostedAuthoringContentService();
  const contentDocuments = createMemoryContentDocumentRepository();
  await seedPublishedCategories(contentDocuments, contentService.categories);
  const source = contentService.getPuzzleDocument("energy-flow");
  const { provenance: _provenance, ...authored } = source.document || source;
  const documentFor = id => ({ ...structuredClone(authored), id });
  const stored = async (table, id) => (await pool.query(
    `SELECT * FROM ${table} WHERE id = $1 ORDER BY revision DESC`, [id]
  )).rows;

  const session = await connect(createHostedMcpAuthoringServer({
    draftRepository: drafts, contentService, contentDocuments, actor
  }));
  try {
    const bad = await session.call("check_puzzle_inventory", { inventory: { id: "map-one" } });
    assert.deepEqual([bad.ok, bad.kept], [false, false]);
    const good = await session.call("check_puzzle_inventory", { inventory: inventoryFor("map-one") });
    assert.deepEqual([good.ok, good.kept], [true, true]);
    // A second check of the same id replaces the first.
    const revised = { ...inventoryFor("map-one"), thesis: "A better sentence." };
    await session.call("check_puzzle_inventory", { inventory: revised });

    // Same id attaches by itself; another board of the map names it.
    const same = await session.call("create_puzzle_draft", { document: documentFor("map-one") });
    assert.equal(same.inventoryId, "map-one");
    const split = await session.call("create_puzzle_draft", {
      document: documentFor("map-board-two"), inventory_id: "map-one"
    });
    assert.equal(split.inventoryId, "map-one");
    const plain = await session.call("create_puzzle_draft", { document: documentFor("no-map") });
    assert.equal(plain.inventoryId, null);
    const none = await session.call("get_puzzle_draft", { draft_id: "no-map", domain: "construction" });
    assert.deepEqual([none.draft.construction, none.boardChanges], [null, null]);

    const read = await session.call("get_puzzle_draft", { draft_id: "map-one", domain: "construction" });
    assert.deepEqual(read.draft.construction.inventory, revised);
    assert.ok(read.draft.construction.checkedAt && read.draft.construction.client.name);
    assert.equal(typeof read.draft.construction.guidance.major, "number");
    assert.equal(read.boardChanges.distinctionsNotOnBoard.length, 2);
    const complete = await session.call("get_puzzle_draft", { draft_id: "map-one" });
    assert.equal("construction" in complete.draft, false);

    // An unknown inventory stops the call before anything is written.
    await assert.rejects(async () => {
      const result = await session.call("create_puzzle_draft", {
        document: documentFor("lost-map"), inventory_id: "never-checked"
      });
      if (!result?.draft) throw new Error("refused");
    });
    assert.equal((await stored("puzzle_drafts", "lost-map")).length, 0);
  } finally {
    await session.close?.();
  }

  // The record follows saves, undo, publish, and a fresh working copy.
  const draft = await drafts.get({ draftId: "map-one", actor });
  const saved = await drafts.save({
    draftId: "map-one", document: { ...draft.document, title: "Edited" }, actor, expectedRevision: draft.revision
  });
  await drafts.popWorkingCopy({ draftId: "map-one", actor, expectedRevision: saved.revision });
  const { construction, document } = await drafts.get({ draftId: "map-one", actor });
  assert.equal(construction.inventory.thesis, "A better sentence.");

  const live = { kind: "puzzle", id: "map-one", actor };
  await published.publish({ ...live, document, construction });
  const [first] = await stored("published_documents", "map-one");
  assert.deepEqual(JSON.parse(first.construction_json), construction);
  const [plainRow] = [await published.publish({ ...live, id: "no-map", document: documentFor("no-map") })];
  assert.equal("construction" in plainRow, false);

  // Players' copy of the row: the record is in neither the document nor the
  // hash, and publishing the same puzzle again adds no revision.
  assert.doesNotMatch(first.document, /A better sentence/);
  assert.equal((await published.publish({ ...live, document, construction })).revision, 1);

  // A publish that does not mention the record keeps it, on that revision too.
  await published.publish({ ...live, document: { ...document, title: "Second" } });
  const revisions = await stored("published_document_revisions", "map-one");
  assert.deepEqual(revisions.map(row => [Number(row.revision), Boolean(row.construction_json)]), [[2, true], [1, true]]);

  await drafts.delete({ draftId: "map-one", actor });
  await drafts.create({ draftId: "map-one", document, actor, seededFromPublished: true, basePublishedRevision: 2 });
  assert.deepEqual((await drafts.get({ draftId: "map-one", actor })).construction, construction);

  await db.close();
}
