import assert from "node:assert/strict";
import {
  CONTENT_DRAFT_KINDS,
  D1ContentDocumentRepository,
  PUBLISHED_DOCUMENT_KINDS,
  createMemoryContentDocumentRepository
} from "../modules/contentDocumentRepository.js";
import { DraftNotFoundError } from "../modules/draftRepository.js";
import { ESSAY_SOURCE_MAX_LENGTH, EssayDocumentSchema, EssaysUnavailableError, createEssayService, essayIdFor, ghostRendering } from "../modules/essays.js";
import { essayServiceFor } from "../modules/iaspClient.js";
import { applyEssayLinks } from "../modules/ghostEssayLinks.js";
import { enqueueDocumentReplica } from "../modules/publishedReplica.js";

export const name = "essays: Concept Clusters keeps an essay's IASP source; Ghost holds a rendering";

const SITE = "https://essay.example.org";
const SHA = n => String(n).repeat(64).slice(0, 64);
const IASP = { vocabulary: { log: "log-1", through: 879 }, renderer: "abc123" };
const SOURCE = "---\ntitle: Whoever Must Play\n---\n\n# Whoever Must Play\n\nBody.\n";

/** iasp-mcp's Ghost tools, as a fake: one Ghost post per target, revised in place. */
function fakeIasp() {
  const calls = [];
  let bodySha = SHA(1);
  return {
    calls,
    setBody(sha) {
      bodySha = sha;
    },
    async publishToGhost(args) {
      calls.push(["publish_to_ghost", args]);
      if (args.post_id === "gone") throw new Error("iasp-mcp publish_to_ghost failed: Ghost has no post with id 'gone'");
      if (args.refuse) throw new Error("published");
      bodySha = args.markdown.includes("Revised") ? SHA(2) : SHA(1);
      return {
        id: "post-1",
        title: "Whoever Must Play",
        status: "draft",
        preview_url: `${SITE}/p/uuid/`,
        url_when_published: `${SITE}/whoever-must-play/`,
        rendered_sha256: bodySha,
        ...(args.markdown.includes("Old iasp") ? {} : { iasp: IASP })
      };
    },
    async rerenderGhostPost(args) {
      calls.push(["rerender_ghost_post", args]);
      if (args.rendered_sha256 !== bodySha) return { post_id: args.post_id, outcome: "edited in Ghost" };
      if (!args.apply) return { post_id: args.post_id, outcome: "would update", rendered_sha256: bodySha };
      bodySha = SHA(3);
      return { post_id: args.post_id, outcome: "updated", rendered_sha256: bodySha };
    }
  };
}

async function fixture() {
  const contentDocuments = createMemoryContentDocumentRepository();
  const actor = { subject: "owner" };
  await contentDocuments.publish({
    kind: "catalogue",
    id: "the-uses-of-attention",
    document: { id: "the-uses-of-attention", title: "The Uses of Attention", info: { text: "Blurb." }, entries: [] },
    actor
  });
  await contentDocuments.publish({
    kind: "puzzle",
    id: "no-lesson",
    document: { id: "no-lesson", title: "No lesson", category: "Science", clusters: [], bridges: [] },
    actor
  });
  const iasp = fakeIasp();
  const puzzleDrafts = { async get({ draftId }) { throw new DraftNotFoundError(draftId); } };
  const essays = createEssayService({ contentDocuments, puzzleDrafts, iasp });
  return { contentDocuments, actor, iasp, essays, puzzleDrafts };
}

const FOR = { kind: "catalogue", id: "the-uses-of-attention" };
const ID = "catalogue-the-uses-of-attention";

function published(extra = {}) {
  return {
    id: "post-1",
    slug: "whoever-must-play",
    title: "Whoever Must Play",
    status: "published",
    url: `${SITE}/whoever-must-play/`,
    reading_time: 9,
    tags: [{ name: "#cc-catalogue-the-uses-of-attention" }],
    ...extra
  };
}

export async function run() {
  assert.equal(essayIdFor(FOR), ID);
  assert.throws(() => EssayDocumentSchema.parse({
    id: ID, title: "T", for: FOR, source: "x",
    renderings: [{ target: "ghost", postId: "p", url: "javascript:alert(1)", renderedSha256: SHA(1), savedAt: "t" }]
  }));
  assert.throws(() => essayIdFor({ kind: "category", id: "x" }));

  // Without iasp-mcp the tools say why.
  {
    const { contentDocuments, actor } = await fixture();
    const off = createEssayService({ contentDocuments, iasp: null });
    await assert.rejects(off.save({ for: FOR, markdown: SOURCE, actor }), EssaysUnavailableError);
  }

  // save: Ghost draft first, then the working copy with the source and its Ghost rendering.
  {
    const { contentDocuments, actor, iasp, essays } = await fixture();
    const result = await essays.save({ for: FOR, markdown: SOURCE, renderOptions: { stage: "final" }, actor });
    assert.equal(result.essay.id, ID);
    assert.equal(result.ghost.preview_url, `${SITE}/p/uuid/`);
    assert.deepEqual(iasp.calls[0], ["publish_to_ghost", { markdown: SOURCE, for: FOR, stage: "final" }]);
    const copy = await contentDocuments.getDraft({ kind: "essay", id: ID, actor });
    assert.equal(copy.document.source, SOURCE);
    assert.deepEqual(copy.document.for, FOR);
    assert.deepEqual(copy.document.renderOptions, { stage: "final" });
    assert.deepEqual(copy.document.iasp, IASP, "the IASP it was saved against");
    assert.deepEqual(
      { ...ghostRendering(copy.document), savedAt: "t" },
      { target: "ghost", postId: "post-1", url: `${SITE}/whoever-must-play/`, previewUrl: `${SITE}/p/uuid/`, renderedSha256: SHA(1), savedAt: "t" }
    );
    await assert.rejects(contentDocuments.getPublished({ kind: "essay", id: ID }));

    // A revision goes to the same post.
    await essays.save({ for: FOR, markdown: SOURCE.replace("Body.", "Revised."), actor });
    assert.equal(iasp.calls[1][1].post_id, "post-1");
    const revised = await contentDocuments.getDraft({ kind: "essay", id: ID, actor });
    assert.equal(revised.revision, copy.revision + 1);
    assert.equal(ghostRendering(revised.document).renderedSha256, SHA(2));
  }

  // An iasp-mcp older than the stamp: saved without it. The stamp survives publishing.
  {
    const { contentDocuments, actor, essays } = await fixture();
    await essays.save({ for: FOR, markdown: `${SOURCE}Old iasp.\n`, actor });
    assert.equal((await contentDocuments.getDraft({ kind: "essay", id: ID, actor })).document.iasp, undefined);
    await essays.save({ for: FOR, markdown: SOURCE, actor });
    await essays.publishFromGhost({ target: FOR, post: published(), actor });
    assert.deepEqual((await contentDocuments.getPublished({ kind: "essay", id: ID })).document.iasp, IASP);
  }

  // A post deleted in Ghost: the tag finds or makes another.
  {
    const { contentDocuments, actor, iasp, essays } = await fixture();
    await essays.save({ for: FOR, markdown: SOURCE, actor });
    const copy = await contentDocuments.getDraft({ kind: "essay", id: ID, actor });
    const stale = { ...copy.document, renderings: [{ ...ghostRendering(copy.document), postId: "gone" }] };
    await contentDocuments.saveDraft({ kind: "essay", id: ID, document: stale, actor, expectedRevision: copy.revision });
    await essays.save({ for: FOR, markdown: SOURCE, actor });
    assert.deepEqual(iasp.calls.slice(1).map(([, args]) => args.post_id ?? null), ["gone", null]);
  }

  // Targets must exist, and a puzzle needs its lesson.
  {
    const { actor, essays, iasp } = await fixture();
    await assert.rejects(essays.save({ for: { kind: "catalogue", id: "missing" }, markdown: SOURCE, actor }), /no catalogue 'missing'/);
    await assert.rejects(essays.save({ for: { kind: "puzzle", id: "no-lesson" }, markdown: SOURCE, actor }), /no learningIntroduction/);
    assert.equal(iasp.calls.length, 0);
  }

  // Publishing in Ghost: the webhook links the article and publishes the source.
  {
    const { contentDocuments, actor, essays } = await fixture();
    await essays.save({ for: FOR, markdown: SOURCE, actor });
    const results = await applyEssayLinks({ contentDocuments, actor, essays }, { post: { current: published(), previous: { status: "draft" } } });
    assert.deepEqual(results.map(r => [r.action, r.essay ?? null, r.error ?? null]), [
      ["link", null, null],
      ["essay", "published", null]
    ]);
    const live = await contentDocuments.getPublished({ kind: "essay", id: ID });
    assert.equal(live.document.source, SOURCE);
    assert.equal(ghostRendering(live.document).editedInGhost, undefined);
    const catalogue = await contentDocuments.getPublished({ kind: "catalogue", id: "the-uses-of-attention" });
    assert.equal(catalogue.document.article.url, `${SITE}/whoever-must-play/`);

    // An edit to the live post (Ghost's `previous` holds only what changed, no
    // status) links again but leaves the essay alone: a re-render saving a new
    // body raced this and marked it edited in Ghost.
    const editResults = await applyEssayLinks({ contentDocuments, actor, essays }, {
      post: { current: published(), previous: { updated_at: "earlier", html: "<p>old</p>" } }
    });
    assert.deepEqual(editResults.map(r => r.action), ["link"]);

    // A repeat delivery changes nothing.
    const before = live.revision;
    await applyEssayLinks({ contentDocuments, actor, essays }, { post: { current: published(), previous: {} } });
    assert.equal((await contentDocuments.getPublished({ kind: "essay", id: ID })).revision, before);
  }

  // A body a person edited in Ghost before publishing: published, and marked.
  {
    const { contentDocuments, actor, iasp, essays } = await fixture();
    await essays.save({ for: FOR, markdown: SOURCE, actor });
    iasp.setBody(SHA(9));
    const done = await essays.publishFromGhost({ target: FOR, post: published(), actor });
    assert.deepEqual(done, { essay: "published", editedInGhost: true, checked: true });
    const live = await contentDocuments.getPublished({ kind: "essay", id: ID });
    assert.equal(ghostRendering(live.document).editedInGhost, true);
  }

  // An essay saved straight to Ghost (no source here), or a different post: nothing to publish.
  {
    const { actor, essays } = await fixture();
    assert.deepEqual(await essays.publishFromGhost({ target: FOR, post: published(), actor }), { essay: "no source" });
    await essays.save({ for: FOR, markdown: SOURCE, actor });
    assert.deepEqual(await essays.publishFromGhost({ target: FOR, post: published({ id: "other" }), actor }), { essay: "a different post" });
  }

  // Re-render: preview, then apply, recording the new fingerprint on both copies.
  {
    const { contentDocuments, actor, essays } = await fixture();
    await essays.save({ for: FOR, markdown: SOURCE, actor });
    await essays.publishFromGhost({ target: FOR, post: published(), actor });
    const preview = await essays.rerender({ actor });
    assert.deepEqual(preview.map(r => [r.id, r.outcome]), [[ID, "would update"]]);
    const applied = await essays.rerender({ actor, apply: true });
    assert.deepEqual(applied.map(r => [r.id, r.outcome]), [[ID, "updated"]]);
    const live = await contentDocuments.getPublished({ kind: "essay", id: ID });
    const copy = await contentDocuments.getDraft({ kind: "essay", id: ID, actor });
    assert.equal(ghostRendering(live.document).renderedSha256, SHA(3));
    assert.equal(ghostRendering(copy.document).renderedSha256, SHA(3));
    assert.equal(live.document.source, SOURCE);
  }

  // Re-render leaves an essay mid-review alone.
  {
    const { actor, essays } = await fixture();
    await essays.save({ for: FOR, markdown: SOURCE, actor });
    await essays.publishFromGhost({ target: FOR, post: published(), actor });
    await essays.save({ for: FOR, markdown: SOURCE.replace("Body.", "Revised."), actor });
    assert.deepEqual((await essays.rerender({ actor })).map(r => [r.id, r.outcome]), [[ID, "revision pending"]]);
  }

  // ...also when the newer save renders to the same body (a source-only change).
  {
    const { contentDocuments, actor, essays } = await fixture();
    await essays.save({ for: FOR, markdown: SOURCE, actor });
    await essays.publishFromGhost({ target: FOR, post: published(), actor });
    await essays.save({ for: FOR, markdown: `${SOURCE}\n`, actor });
    assert.deepEqual((await essays.rerender({ actor, apply: true })).map(r => [r.id, r.outcome]), [[ID, "revision pending"]]);
    assert.equal((await contentDocuments.getDraft({ kind: "essay", id: ID, actor })).document.source, `${SOURCE}\n`);
  }

  // Credit: the stamp runs on each save with the credits kept so far, and every
  // render (save, the publish check, a re-render) carries the same credit.
  {
    const { contentDocuments, actor, iasp, essays } = await fixture();
    const seen = [];
    const stamp = async (provenance, { drafted }) => {
      seen.push({ provenance, drafted });
      return { ...(provenance || {}), contributors: [...(provenance?.contributors || []), { name: "Claude" }] };
    };
    await essays.save({ for: FOR, markdown: SOURCE, stamp, actor });
    const credit = { provenance: { contributors: [{ name: "Claude" }] }, placement: "titlepage" };
    assert.deepEqual(seen, [{ provenance: null, drafted: true }]);
    assert.deepEqual(iasp.calls.at(-1)[1].credit, credit);
    const copy = await contentDocuments.getDraft({ kind: "essay", id: ID, actor });
    assert.deepEqual(copy.document.provenance, credit.provenance);

    await essays.publishFromGhost({ target: FOR, post: published(), actor });
    assert.deepEqual(iasp.calls.at(-1), ["rerender_ghost_post", { post_id: "post-1", markdown: SOURCE, rendered_sha256: SHA(1), apply: false, credit }]);
    await essays.rerender({ actor });
    assert.deepEqual(iasp.calls.at(-1)[1].credit, credit);
    assert.deepEqual((await contentDocuments.getPublished({ kind: "essay", id: ID })).document.provenance, credit.provenance);

    // A later save is an edit, stamped onto what was kept.
    await essays.save({ for: FOR, markdown: SOURCE, stamp: async (provenance, how) => { seen.push({ provenance, ...how }); return provenance; }, actor });
    assert.deepEqual(seen.at(-1), { provenance: credit.provenance, drafted: false });

    // The editor's credits render the same source again, unstamped.
    const before = iasp.calls.length;
    const people = { contributors: [{ name: "Claude" }, "Jane Editor"], collaboration: "humanPrimary" };
    await essays.setProvenance({ for: FOR, provenance: people, actor });
    assert.equal(iasp.calls.length, before + 1);
    assert.deepEqual(iasp.calls.at(-1), ["publish_to_ghost", {
      markdown: SOURCE, for: FOR, title: "Whoever Must Play", post_id: "post-1", credit: { provenance: people, placement: "titlepage" }
    }]);
    assert.deepEqual((await contentDocuments.getDraft({ kind: "essay", id: ID, actor })).document.provenance, people);

    // A write conditional on an older read (the sweep's replay) is refused
    // before Ghost is touched, so the editor's credits stand.
    const now = (await contentDocuments.getDraft({ kind: "essay", id: ID, actor })).revision;
    const calls = iasp.calls.length;
    await assert.rejects(
      essays.setProvenance({ for: FOR, provenance: { contributors: ["Stale"] }, actor, expectedRevision: now - 1 }),
      error => error.name === "DraftConflictError"
    );
    assert.equal(iasp.calls.length, calls);
    assert.deepEqual((await contentDocuments.getDraft({ kind: "essay", id: ID, actor })).document.provenance, people);
    await essays.setProvenance({ for: FOR, provenance: people, actor, expectedRevision: now });
    assert.equal(iasp.calls.length, calls + 1);
  }

  // No credits kept: no credit sent, so the source's front matter still decides.
  {
    const { iasp, actor, essays } = await fixture();
    await essays.save({ for: FOR, markdown: SOURCE, actor });
    assert.equal("credit" in iasp.calls.at(-1)[1], false);
  }

  // A source too long to keep never reaches Ghost.
  {
    const { actor, essays, iasp } = await fixture();
    await assert.rejects(essays.save({ for: FOR, markdown: "x".repeat(ESSAY_SOURCE_MAX_LENGTH + 1), actor }));
    assert.equal(iasp.calls.length, 0);
  }

  // The D1 authoring tables don't take essays; Postgres (and its in-memory stand-in) does.
  assert.ok(!CONTENT_DRAFT_KINDS.includes("essay") && !PUBLISHED_DOCUMENT_KINDS.includes("essay"));
  await assert.rejects(new D1ContentDocumentRepository({}).getDraft({ kind: "essay", id: ID, actor: { subject: "owner" } }), /Unsupported content kind/);
  assert.equal(essayServiceFor({ contentDocuments: {} }, {}), null);

  // Essays are never queued for the public play database.
  {
    const queries = [];
    const client = { async query(sql) { queries.push(sql); return { rows: [] }; } };
    await enqueueDocumentReplica(client, { kind: "essay", id: ID });
    assert.deepEqual(queries.filter(sql => /INSERT|UPDATE/i.test(sql)), []);
  }
}
