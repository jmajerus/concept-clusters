import assert from "node:assert/strict";
import { createMemoryContentDocumentRepository } from "../modules/contentDocumentRepository.js";
import { DraftNotFoundError } from "../modules/draftRepository.js";
import {
  applyEssayLinks,
  createGhostWebhookHandler,
  essayTargets,
  ghostSignature,
  planEssayLinks,
  verifyGhostSignature
} from "../modules/ghostEssayLinks.js";

export const name = "ghost essay links: a published Ghost post links itself as the article";

const SITE = "https://essay.example.org";

function post(extra = {}) {
  return {
    id: "p1",
    slug: "reading-images",
    title: "Reading Images",
    status: "published",
    url: `${SITE}/reading-images/`,
    custom_excerpt: "Why a real photograph can still say something false.",
    reading_time: 9,
    tags: [{ name: "media literacy" }, { name: "#cc-catalogue-verification" }, { name: "#cc-puzzle-photo-claims" }],
    ...extra
  };
}

/** A stand-in for the puzzle draft repository (get + saveDomain by domain). */
function puzzleDrafts(drafts) {
  return {
    saved: [],
    async list() {
      return Object.values(drafts);
    },
    async get({ draftId }) {
      if (!drafts[draftId]) throw new DraftNotFoundError(draftId);
      return drafts[draftId];
    },
    async saveDomain({ draftId, domain, projection, expectedRevision }) {
      assert.equal(expectedRevision, drafts[draftId].revision);
      this.saved.push({ draftId, domain, projection });
      drafts[draftId] = {
        ...drafts[draftId],
        revision: drafts[draftId].revision + 1,
        document: { ...drafts[draftId].document, ...projection }
      };
      return drafts[draftId];
    }
  };
}

const PUZZLE = Object.freeze({
  id: "photo-claims",
  title: "Photo claims",
  category: "Science",
  clusters: [],
  bridges: [],
  learningIntroduction: { requirement: "optional", content: { text: "A short lesson." } }
});

async function fixture() {
  const contentDocuments = createMemoryContentDocumentRepository();
  const actor = { subject: "owner" };
  await contentDocuments.publish({
    kind: "catalogue",
    id: "verification",
    document: { id: "verification", title: "Verification", info: { text: "Blurb." }, entries: [] },
    actor
  });
  await contentDocuments.createDraft({
    kind: "catalogue",
    id: "verification",
    document: { id: "verification", title: "Verification (editing)", info: { text: "Blurb." }, entries: [] },
    actor
  });
  await contentDocuments.publish({ kind: "puzzle", id: "photo-claims", document: structuredClone(PUZZLE), actor });
  await contentDocuments.publish({
    kind: "puzzle",
    id: "no-lesson",
    document: { ...structuredClone(PUZZLE), id: "no-lesson", learningIntroduction: undefined },
    actor
  });
  const drafts = puzzleDrafts({
    "photo-claims": {
      draftId: "photo-claims",
      revision: 3,
      document: { ...structuredClone(PUZZLE), title: "Photo claims (unpublished edit)" }
    }
  });
  return { contentDocuments, actor, drafts, deps: { contentDocuments, puzzleDrafts: drafts, actor } };
}

export async function run() {
  // Signature: Ghost's "sha256=<hmac(body + t)>, t=<ms>", fresh and exact.
  const body = JSON.stringify({ post: { current: post() } });
  const now = 1_800_000_000_000;
  const header = `sha256=${ghostSignature("s3cret", body, now)}, t=${now}`;
  assert.equal(verifyGhostSignature("s3cret", body, header, { now }), true);
  assert.equal(verifyGhostSignature("other", body, header, { now }), false);
  assert.equal(verifyGhostSignature("s3cret", body + " ", header, { now }), false);
  assert.equal(verifyGhostSignature("s3cret", body, header, { now: now + 60 * 60 * 1000 }), false);

  // Only #cc-catalogue-<id> and #cc-puzzle-<id> internal tags name targets.
  assert.deepEqual(essayTargets(post().tags), [
    { kind: "catalogue", id: "verification" },
    { kind: "puzzle", id: "photo-claims" }
  ]);
  assert.deepEqual(essayTargets([{ name: "cc-catalogue-x" }, { name: "#cc-category-x" }]), []);
  // The act of publishing, not an edit to a live post (whose `previous` has no status).
  assert.equal(planEssayLinks({ post: { current: post(), previous: { status: "draft" } } }).justPublished, true);
  assert.equal(planEssayLinks({ post: { current: post(), previous: { status: "scheduled" } } }).justPublished, true);
  assert.equal(planEssayLinks({ post: { current: post(), previous: { html: "<p>old</p>" } } }).justPublished, false);
  assert.deepEqual(planEssayLinks({ post: { current: post({ status: "draft", url: `${SITE}/p/abc-123/` }) } }), {
    justPublished: false,
    link: [],
    article: null,
    urls: [`${SITE}/reading-images/`]
  });

  // Publishing links both targets, on the published row and the working copy,
  // and puts nothing else from the working copies live.
  {
    const { contentDocuments, actor, drafts, deps } = await fixture();
    const results = await applyEssayLinks(deps, { post: { current: post(), previous: { status: "draft" } } });
    assert.deepEqual(results.map(r => [r.action, r.kind, r.id, r.published, r.workingCopy, r.error]), [
      ["link", "catalogue", "verification", true, true, undefined],
      ["link", "puzzle", "photo-claims", true, true, undefined]
    ]);
    const article = {
      url: `${SITE}/reading-images/`,
      title: "Reading Images",
      summary: "Why a real photograph can still say something false.",
      estimatedMinutes: 9
    };
    const catalogue = await contentDocuments.getPublished({ kind: "catalogue", id: "verification" });
    assert.deepEqual(catalogue.document.article, article);
    assert.equal(catalogue.document.title, "Verification");
    const catalogueDraft = await contentDocuments.getDraft({ kind: "catalogue", id: "verification", actor });
    assert.deepEqual(catalogueDraft.document.article, article);
    assert.equal(catalogueDraft.document.title, "Verification (editing)");
    const puzzle = await contentDocuments.getPublished({ kind: "puzzle", id: "photo-claims" });
    assert.deepEqual(puzzle.document.learningIntroduction.article, article);
    assert.equal(puzzle.document.title, "Photo claims");
    assert.equal(drafts.saved.length, 1);
    assert.equal(drafts.saved[0].domain, "lesson");
    assert.deepEqual(drafts.saved[0].projection.learningIntroduction.article, article);

    // A repeat delivery (post.published.edited with no change) writes nothing.
    const again = await applyEssayLinks(deps, { post: { current: post(), previous: {} } });
    assert.deepEqual(again.map(r => [r.published, r.workingCopy]), [[false, false], [false, false]]);

    // Dropping a tag unlinks that target only.
    const retagged = await applyEssayLinks(deps, {
      post: { current: post({ tags: [{ name: "#cc-catalogue-verification" }] }), previous: {} }
    });
    assert.deepEqual(retagged.map(r => [r.action, r.kind, r.id]), [
      ["link", "catalogue", "verification"],
      ["unlink", "puzzle", "photo-claims"]
    ]);
    const unlinkedPuzzle = await contentDocuments.getPublished({ kind: "puzzle", id: "photo-claims" });
    assert.equal(unlinkedPuzzle.document.learningIntroduction.article, undefined);

    // Unpublishing: the post is a draft at a preview URL; the link goes by slug.
    const unpublished = await applyEssayLinks(deps, {
      post: { current: post({ status: "draft", url: `${SITE}/p/0f1e-22/` }), previous: { status: "published" } }
    });
    assert.deepEqual(unpublished.map(r => [r.action, r.kind, r.id]), [["unlink", "catalogue", "verification"]]);
    const cleared = await contentDocuments.getPublished({ kind: "catalogue", id: "verification" });
    assert.equal(cleared.document.article, undefined);
    assert.equal(
      (await contentDocuments.getDraft({ kind: "catalogue", id: "verification", actor })).document.article,
      undefined
    );
  }

  // A link to someone else's essay is never touched; errors are reported per target.
  {
    const { contentDocuments, actor, deps } = await fixture();
    const other = { url: `${SITE}/another-essay/`, title: "Another" };
    const row = await contentDocuments.getPublished({ kind: "catalogue", id: "verification" });
    await contentDocuments.publish({
      kind: "catalogue", id: "verification", document: { ...row.document, article: other }, actor
    });
    const results = await applyEssayLinks(deps, {
      post: {
        current: post({ tags: [{ name: "#cc-puzzle-no-lesson" }, { name: "#cc-catalogue-missing" }] }),
        previous: {}
      }
    });
    assert.match(results.find(r => r.id === "no-lesson").error, /has no learningIntroduction/);
    assert.match(results.find(r => r.id === "missing").error, /No catalogue "missing" \(published or working copy\)/);
    const untouched = await contentDocuments.getPublished({ kind: "catalogue", id: "verification" });
    assert.deepEqual(untouched.document.article, other);
  }

  // A catalogue that isn't published yet: linked on its working copy only,
  // which goes live when a person publishes it; unpublishing the essay
  // unlinks the working copy too.
  {
    const { contentDocuments, actor, deps } = await fixture();
    await contentDocuments.createDraft({
      kind: "catalogue",
      id: "new-catalogue",
      document: { id: "new-catalogue", title: "New", info: { text: "Blurb." }, entries: [] },
      actor
    });
    const linked = await applyEssayLinks(deps, {
      post: { current: post({ tags: [{ name: "#cc-catalogue-new-catalogue" }] }), previous: {} }
    });
    assert.deepEqual(linked.map(r => [r.action, r.id, r.published, r.workingCopy, r.error]), [
      ["link", "new-catalogue", false, true, undefined]
    ]);
    await assert.rejects(() => contentDocuments.getPublished({ kind: "catalogue", id: "new-catalogue" }));
    const draft = await contentDocuments.getDraft({ kind: "catalogue", id: "new-catalogue", actor });
    assert.equal(draft.document.article.url, `${SITE}/reading-images/`);
    const unlinked = await applyEssayLinks(deps, {
      post: { current: post({ status: "draft", url: `${SITE}/p/0f1e-22/` }), previous: {} }
    });
    assert.deepEqual(unlinked.map(r => [r.action, r.id, r.workingCopy]), [["unlink", "new-catalogue", true]]);
    assert.equal(
      (await contentDocuments.getDraft({ kind: "catalogue", id: "new-catalogue", actor })).document.article,
      undefined
    );
  }

  // Unlinking clears only a copy that still points at this essay: a working
  // copy already moved to a different essay keeps it.
  {
    const { contentDocuments, actor, deps } = await fixture();
    await applyEssayLinks(deps, { post: { current: post({ tags: [{ name: "#cc-catalogue-verification" }] }), previous: {} } });
    const draft = await contentDocuments.getDraft({ kind: "catalogue", id: "verification", actor });
    const essayB = { url: `${SITE}/essay-b/`, title: "Essay B" };
    await contentDocuments.saveDraft({
      kind: "catalogue", id: "verification", actor, expectedRevision: draft.revision,
      document: { ...draft.document, article: essayB }
    });
    const results = await applyEssayLinks(deps, {
      post: { current: post({ status: "draft", url: `${SITE}/p/0f1e-22/` }), previous: {} }
    });
    assert.deepEqual(results.map(r => [r.action, r.id, r.published, r.workingCopy]), [
      ["unlink", "verification", true, false]
    ]);
    assert.equal((await contentDocuments.getPublished({ kind: "catalogue", id: "verification" })).document.article, undefined);
    assert.deepEqual(
      (await contentDocuments.getDraft({ kind: "catalogue", id: "verification", actor })).document.article,
      essayB
    );
  }

  // The route: absent without a secret; 401 on a bad signature; 202, then the payload runs.
  {
    const seen = [];
    const handle = createGhostWebhookHandler({ secret: "s3cret", onPayload: p => seen.push(p), now: () => now });
    const request = (headers, text = body) => Object.assign(
      (async function* () { yield Buffer.from(text); })(),
      { method: "POST", url: "/hooks/ghost", headers }
    );
    const response = () => ({
      status: 0, text: "",
      writeHead(status) { this.status = status; },
      end(text = "") { this.text = text; }
    });
    const noSecret = createGhostWebhookHandler({ secret: "", onPayload: () => {} });
    assert.equal(await noSecret(request({}), response()), false);
    const bad = response();
    assert.equal(await handle(request({ "x-ghost-signature": `sha256=00, t=${now}` }), bad), true);
    assert.equal(bad.status, 401);
    const good = response();
    assert.equal(await handle(request({ "x-ghost-signature": header }), good), true);
    assert.equal(good.status, 202);
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(seen.length, 1);
    assert.equal(seen[0].post.current.slug, "reading-images");

    // A failure after the 202 reaches onError with the payload, and later deliveries still run.
    const errors = [];
    let calls = 0;
    const failing = createGhostWebhookHandler({
      secret: "s3cret",
      onPayload: () => {
        calls += 1;
        if (calls === 1) throw new Error("database down");
      },
      onError: (error, payload) => errors.push([error.message, payload.post.current.slug]),
      now: () => now
    });
    await failing(request({ "x-ghost-signature": header }), response());
    await failing(request({ "x-ghost-signature": header }), response());
    await new Promise(resolve => setTimeout(resolve, 0));
    assert.deepEqual(errors, [["database down", "reading-images"]]);
    assert.equal(calls, 2);
  }
}
