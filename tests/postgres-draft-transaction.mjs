import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";
import { DraftConflictError } from "../modules/draftRepository.js";
import { PostgresDraftRepository } from "../modules/postgresDraftRepository.js";
import { PostgresContentDraftRepository } from "../modules/postgresContentDraftRepository.js";
import { PostgresPublishedRepository } from "../modules/postgresPublishedRepository.js";
import { postgresConnectionDropped, withTransaction } from "../modules/postgresPool.js";
import { createHostedAuthoringContentService } from "../modules/hostedAuthoringContentService.js";
import { applyPostgresMigrations } from "../tools/postgres-migrate.mjs";
import { PostgresCitationSourceRepository } from "../modules/postgresCitationSourceRepository.js";
import { refreshPublishedCitationUsage, PostgresCitationUsagePilot } from "../modules/postgresCitationUsagePilot.js";
import { createReferencePilot } from "../modules/localAuthoringWorkspace.js";
import { queryWords } from "../modules/referenceQueryWords.js";

export const name = "Postgres draft writes: one transaction, conflict rolls back";

function poolFrom(db) {
  const client = {
    query: (text, values) => db.query(text, values),
    release() {}
  };
  return {
    async connect() {
      return client;
    },
    query: (text, values) => db.query(text, values)
  };
}

async function historyCount(pool, draftId) {
  const { rows } = await pool.query(
    "SELECT COUNT(*)::int AS count FROM puzzle_draft_history WHERE draft_id = $1",
    [draftId]
  );
  return Number(rows[0].count);
}

async function citationSchemaAndMatching(pool) {
  const sources = new PostgresCitationSourceRepository(pool);
  const identity = {
    zoteroLibrary: "user:1",
    zoteroItemKey: "SOURCE01",
    zoteroCollectionKey: "COLLECT1",
    citekey: "author2026paper"
  };
  const original = await sources.upsertFromZotero({
    ...identity, metadata: { title: "Original", url: "https://example.org/PaperA?token=AbC" }
  });
  const unchanged = await sources.upsertFromZotero({
    ...identity, metadata: original.metadata
  });
  assert.equal(unchanged.currentRevision, 1);
  const revised = await sources.upsertFromZotero({
    ...identity, metadata: { ...original.metadata, title: "Revised" }
  });
  assert.equal(revised.id, original.id);
  assert.equal(revised.currentRevision, 2);
  assert.equal((await sources.getRevision({ id: original.id, revision: 1 })).metadata.title, "Original");
  assert.equal((await sources.search({ query: "AUTHOR2026PAPER" }))[0].id, original.id);
  assert.equal((await sources.getByCitekey({ zoteroLibrary: "user:1", citekey: "Author2026Paper" })).id, original.id);
  const pathVariant = await sources.upsertFromZotero({
    ...identity, zoteroItemKey: "SOURCE02", citekey: "author2026path",
    metadata: { title: "Different path", url: "https://example.org/papera?token=AbC" }
  });
  const queryVariant = await sources.upsertFromZotero({
    ...identity, zoteroItemKey: "SOURCE03", citekey: "author2026query",
    metadata: { title: "Different query", url: "https://example.org/PaperA?token=abc" }
  });
  await sources.upsertFromZotero({
    ...identity, zoteroItemKey: "SOURCE04", citekey: "author2026relative",
    metadata: { title: "Relative URL", url: "PaperA?token=AbC" }
  });
  // A DOI stored as a doi.org URL matches the bare DOI Zotero keeps.
  const doiSource = await sources.upsertFromZotero({
    ...identity, zoteroItemKey: "SOURCE05", citekey: "author2026doi",
    metadata: { title: "DOI source", doi: "10.1234/Example" }
  });
  const document = {
    id: "citation-case", title: "Citation case", category: "biology",
    subcategories: { biology: "genomics" },
    info: { citations: [
      { title: "Host normalization", url: "HTTPS://EXAMPLE.ORG/PaperA?token=AbC#section" },
      { title: "Path case", url: "https://example.org/papera?token=AbC" },
      { title: "Query case", url: "https://example.org/PaperA?token=abc" },
      { title: "No matching URL", url: "https://example.org/papera?token=abc" },
      { title: "Relative mismatch", url: "papera?token=abc" },
      { title: "DOI as URL", doi: "https://doi.org/10.1234/example" }
    ] }
  };
  await pool.query(`
    INSERT INTO published_documents
      (kind, id, title, document, content_hash, revision, published_by, published_at, updated_at)
    VALUES ('puzzle', $1, $2, $3, 'fixture', 1, 'author-1', '2026-01-01', '2026-01-01')
  `, [document.id, document.title, JSON.stringify(document)]);
  const refreshed = await refreshPublishedCitationUsage(pool, sources);
  assert.equal(refreshed.citations, 6);
  assert.equal(refreshed.inferred, 4);
  const usage = new PostgresCitationUsagePilot(pool);
  const matches = await usage.search({ category: "biology", subcategory: "genomics" });
  assert.deepEqual(matches.map(row => row.sourceId), [original.id, pathVariant.id, queryVariant.id, null, null, doiSource.id]);
  assert.deepEqual(matches.map(row => row.matchStatus),
    ["inferred", "inferred", "inferred", "unmatched", "unmatched", "inferred"]);
  assert.equal((await usage.status()).observations, 6);
  // Topic queries match word by word and rank by distinct words matched.
  assert.deepEqual(queryWords("Cell signaling and signal transduction"),
    ["cell", "signal", "transduction"]);
  assert.deepEqual(queryWords("10.1234/Example"), ["10.1234/example"]);
  const ranked = await usage.search({ query: "path normalization host" });
  assert.deepEqual(ranked.map(row => row.citation.title), ["Host normalization", "Path case"]);
  assert.deepEqual(ranked[0].matchedWords, ["normalization", "host"]);
  const filed = await sources.search({ query: "different path variant" });
  assert.deepEqual(filed.map(source => source.id), [pathVariant.id, queryVariant.id]);
  assert.deepEqual(filed[0].matchedWords, ["different", "path"]);
  // A newly filed source outdates the index; the planning pilot rebuilds it
  // before reading.
  await sources.upsertFromZotero({
    ...identity, zoteroItemKey: "SOURCE06", citekey: "author2026late",
    metadata: { title: "Filed after indexing" }
  });
  assert.equal((await usage.status()).freshness, "stale");
  const pilot = createReferencePilot(async () => ({ citationUsage: usage, citationSources: sources }));
  const fresh = await pilot.freshUsageStatus();
  assert.equal(fresh.freshness, "current");
  assert.equal(fresh.refreshed, true);
  assert.equal((await pilot.freshUsageStatus()).refreshed, undefined);
  // An exact identifier match reports the identifier as its matched word.
  assert.deepEqual((await sources.search({ query: "AUTHOR2026PAPER" }))[0].matchedWords,
    ["author2026paper"]);
  // A source filed while the rebuild runs is newer than the watermark, so
  // the index still reads stale afterwards instead of claiming it.
  const racing = {
    async listAll() {
      const all = await sources.listAll();
      await sources.upsertFromZotero({
        ...identity, zoteroItemKey: "SOURCE07", citekey: "author2026racing",
        metadata: { title: "Filed during rebuild" }
      });
      return all;
    }
  };
  await refreshPublishedCitationUsage(pool, racing);
  assert.equal((await usage.status()).freshness, "stale");
  assert.equal((await pool.query(`
    SELECT indexname FROM pg_indexes WHERE indexname = 'citation_sources_citekey_lookup'
  `)).rows.length, 1);
  await assert.rejects(() => pool.query(`
    UPDATE citation_usage_observations SET match_status = 'confirmed'
    WHERE puzzle_id = $1
  `, [document.id]), /check constraint/i);
  await assert.rejects(() => pool.query(
    "DELETE FROM citation_sources WHERE id = $1", [original.id]
  ), /foreign key constraint/i);
  // A refresh removes withdrawn publications and their derived topic rows.
  await pool.query("UPDATE published_documents SET withdrawn_at = '2026-02-01' WHERE id = $1", [document.id]);
  await refreshPublishedCitationUsage(pool, sources);
  assert.equal((await usage.search({ category: "biology" })).length, 0);
  assert.equal((await pool.query("SELECT * FROM citation_usage_topics")).rows.length, 0);
}

// Essays (modules/essays.js): working copy and published row, never queued for the replica.
async function essayDocuments(pool) {
  const actor = { subject: "author-1" };
  const document = {
    id: "catalogue-verification",
    title: "Whoever Must Play",
    for: { kind: "catalogue", id: "verification" },
    source: "# Whoever Must Play\n\nBody.\n",
    renderings: [{ target: "ghost", postId: "p1", renderedSha256: "a".repeat(64), savedAt: "2026-12-05T00:00:00.000Z" }]
  };
  const drafts = new PostgresContentDraftRepository(pool);
  const copy = await drafts.createDraft({ kind: "essay", id: document.id, document, actor });
  assert.deepEqual((await drafts.getDraft({ kind: "essay", id: document.id, actor })).document, document);
  const published = new PostgresPublishedRepository(pool);
  const row = await published.publish({ kind: "essay", id: document.id, document: copy.document, actor });
  assert.deepEqual(row.document, document);
  const queued = await pool.query("SELECT * FROM published_replica_queue WHERE kind = 'essay'");
  assert.equal(queued.rows.length, 0);
}

export async function run() {
  assert.equal(postgresConnectionDropped(Object.assign(new Error("Connection terminated"), { code: "57P01" })), true);
  assert.equal(postgresConnectionDropped(new Error("duplicate key value")), false);

  const db = new PGlite();
  const pool = poolFrom(db);
  const applied = await applyPostgresMigrations(pool);
  assert.deepEqual(applied, [
    "0001_authoring.sql",
    "0002_model_suggestion_catalog.sql",
    "0003_published_corpus.sql",
    "0004_citation_sources.sql",
    "0005_citation_usage_pilot.sql",
    "0006_citation_citekey_lookup.sql",
    "0007_citation_work_items.sql",
    "0008_subjects_subscription.sql",
    "0009_domain_documents.sql",
    "0010_lesson_domain.sql",
    "0011_review_client_unchecked.sql",
    "0012_essay_documents.sql",
    "0013_construction_records.sql"
  ]);
  assert.deepEqual(await applyPostgresMigrations(pool), []);
  await citationSchemaAndMatching(pool);
  await essayDocuments(pool);

  const repository = new PostgresDraftRepository({ pool });
  const content = createHostedAuthoringContentService();
  const actor = { subject: "author-1" };
  const document = {
    ...content.getPuzzleDocument("energy-flow"),
    id: "pg-conflict",
    title: "One"
  };
  const created = await repository.create({
    draftId: "pg-conflict",
    document,
    actor
  });
  assert.equal(created.revision, 1);

  // Deferred provenance stamps: listed until a later row replays them.
  const deferredRow = (stampId, extra = {}) => ({
    event: "authoring_assistance_stamp",
    stampId,
    draftId: "pg-conflict",
    capturedAt: new Date().toISOString(),
    client: { unidentified: true, clientName: "codex" },
    ...extra
  });
  await repository.recordAssistanceStamp({
    record: deferredRow("pg-deferred", { deferred: { creditWorthy: true, frame: {} } }),
    actor
  });
  await repository.recordAssistanceStamp({
    record: deferredRow("pg-orphan", { draftId: "pg-deleted", deferred: { creditWorthy: true, frame: {} } }),
    actor
  });
  assert.deepEqual(await repository.listDraftsWithDeferredStamps(),
    [{ draftId: "pg-conflict", ownerSubject: "author-1" }]);
  // The list flag sees every unreplayed row, with a default reason.
  assert.deepEqual((await repository.listPendingDeferredStamps()).map(stamp =>
    [stamp.draftId, stamp.stampId, stamp.reason, stamp.clientName]).sort(), [
    ["pg-conflict", "pg-deferred", "unreachable", "codex"],
    ["pg-deleted", "pg-orphan", "unreachable", "codex"]
  ]);
  await repository.recordAssistanceStamp({
    record: deferredRow("pg-replay", { replayOf: "pg-deferred", client: { system: "codex" } }),
    actor
  });
  assert.deepEqual(await repository.listDraftsWithDeferredStamps(), []);
  assert.deepEqual((await repository.listPendingDeferredStamps()).map(stamp => stamp.stampId), ["pg-orphan"]);

  const saved = await repository.save({
    draftId: "pg-conflict",
    document: { ...document, title: "Two" },
    actor,
    expectedRevision: 1
  });
  assert.equal(saved.revision, 2);
  assert.equal(await historyCount(pool, "pg-conflict"), 1);

  await assert.rejects(
    () => repository.save({
      draftId: "pg-conflict",
      document: { ...document, title: "Three" },
      actor,
      expectedRevision: 1
    }),
    error => error instanceof DraftConflictError
  );
  assert.equal(await historyCount(pool, "pg-conflict"), 1);
  const stored = await pool.query(
    "SELECT revision FROM puzzle_drafts WHERE id = $1",
    ["pg-conflict"]
  );
  assert.equal(Number(stored.rows[0].revision), 2);

  await assert.rejects(
    () => withTransaction(pool, async client => {
      await client.query(`
        INSERT INTO puzzle_draft_history (
          draft_id, seq, content_hash, saved_at
        ) VALUES ('pg-conflict', 99, 'rolled-back', '2026-01-01T00:00:00.000Z')
      `);
      throw new Error("boom");
    }),
    /boom/
  );
  assert.equal(await historyCount(pool, "pg-conflict"), 1);

  let dropped = false;
  const flaky = {
    async connect() {
      const inner = await pool.connect();
      return {
        async query(text, values) {
          const result = await inner.query(text, values);
          if (!dropped && text === "COMMIT") {
            dropped = true;
            const error = new Error("Connection terminated");
            error.code = "57P01";
            throw error;
          }
          return result;
        },
        release() {
          inner.release();
        }
      };
    },
    query: (text, values) => pool.query(text, values)
  };
  const recovered = await new PostgresDraftRepository({ pool: flaky }).save({
    draftId: "pg-conflict",
    document: { ...document, title: "Four" },
    actor,
    expectedRevision: 2
  });
  assert.equal(recovered.revision, 3);
  assert.equal(recovered.contentHash, (await pool.query(
    "SELECT content_hash FROM puzzle_drafts WHERE id = $1",
    ["pg-conflict"]
  )).rows[0].content_hash);
  assert.equal(await historyCount(pool, "pg-conflict"), 2);

  let droppedPop = false;
  const flakyPop = {
    async connect() {
      const inner = await pool.connect();
      return {
        async query(text, values) {
          const result = await inner.query(text, values);
          if (!droppedPop && text === "COMMIT") {
            droppedPop = true;
            const error = new Error("Connection terminated");
            error.code = "57P01";
            throw error;
          }
          return result;
        },
        release() {
          inner.release();
        }
      };
    },
    query: (text, values) => pool.query(text, values)
  };
  const popped = await new PostgresDraftRepository({ pool: flakyPop }).popWorkingCopy({
    draftId: "pg-conflict",
    actor,
    expectedRevision: 3
  });
  assert.equal(popped.revision, 4);
  assert.equal(popped.document.title, "Two");

  // With no limit, list returns every working copy. A cap here once hid all
  // but the 100 newest from the admin list, so older ones with unpublished
  // lessons read as "published only". An explicit limit still pages.
  await pool.query(`
    INSERT INTO puzzle_drafts
    SELECT (jsonb_populate_record(d, jsonb_build_object(
      'id', 'bulk-' || g,
      'puzzle_id', 'bulk-' || g,
      'owner_subject', 'author-bulk',
      'updated_at', '2026-01-01T00:00:' || lpad((g % 60)::text, 2, '0') || '.' || lpad(g::text, 3, '0') || 'Z'
    ))).*
    FROM puzzle_drafts d, generate_series(1, 230) g
    WHERE d.id = 'pg-conflict'
  `);
  const bulkActor = { subject: "author-bulk" };
  assert.equal((await repository.list({ actor: bulkActor })).length, 230);
  assert.equal((await repository.list({ actor: bulkActor, includeDocument: true })).length, 230);
  assert.equal((await repository.list({ actor: bulkActor, limit: 5 })).length, 5);
  assert.equal((await repository.list({ actor: bulkActor, limit: 1000 })).length, 200);

  await db.close();
}
