import assert from "node:assert/strict";
import { createMemoryContentDocumentRepository } from "../modules/contentDocumentRepository.js";
import { bindEssaySync, essayPanelSummary, essayWordCount, renderEssayPanel } from "../modules/essayPanel.js";
import { defaultAuthorName } from "../modules/authoringSettings.js";
import { creditedAuthorName } from "../modules/provenanceEditService.js";
import { essayCreditSummary, handleEssayAdminRequest, loadEssayPanelSummary } from "../modules/iaspClient.js";
import { createEssayService } from "../modules/essays.js";
import { syncEssayFromGhost } from "../modules/ghostEssayLinks.js";
import { renderDraftPage } from "../modules/draftReviewPage.js";
import { CATEGORIES } from "../puzzles/categories.js";

export const name = "essay panel: the edit screens show an essay's state and link out to Ghost and its source";

const SHA = "a".repeat(64);
const TARGET = { kind: "catalogue", id: "the-uses-of-attention" };
const SOURCE = "---\ntitle: Whoever Must Play\n---\n\n# Whoever Must Play\n\n<div class=\"x\">Play is free.</div> See [this](https://example.org/a).[^1]\n";

function essay(savedAt, { source = SOURCE, editedInGhost = false } = {}) {
  return {
    id: "catalogue-the-uses-of-attention",
    title: "Whoever Must Play",
    for: TARGET,
    source,
    iasp: { vocabulary: { log: "log-1", through: 879 }, renderer: "abc123" },
    renderings: [{
      target: "ghost",
      postId: "post-1",
      url: "https://essay.example.org/the-uses-of-attention/",
      previewUrl: "https://essay.example.org/p/uuid/",
      renderedSha256: SHA,
      savedAt,
      ...(editedInGhost ? { editedInGhost: true } : {})
    }]
  };
}

function fakeResponse() {
  const res = { status: 0, headers: {}, body: "" };
  res.writeHead = (status, headers = {}) => { res.status = status; Object.assign(res.headers, headers); return res; };
  res.end = (body = "") => { res.body = String(body); return res; };
  return res;
}

export async function run() {
  // Words a reader reads: no front matter, markup, link targets, or note markers.
  assert.equal(essayWordCount(SOURCE), 8); // "Whoever Must Play", "Play is free", "See this"

  // States.
  const draft = essayPanelSummary({ target: TARGET, workingCopy: { document: essay("t1") } });
  assert.equal(draft.state, "draft");
  assert.equal(draft.publicUrl, null);
  assert.equal(draft.editorUrl, "https://essay.example.org/ghost/#/editor/post/post-1");
  assert.equal(draft.previewUrl, "https://essay.example.org/p/uuid/");
  assert.equal(draft.sourceUrl, "/admin/essays/catalogue/the-uses-of-attention/source.md");

  const live = essayPanelSummary({ target: TARGET, workingCopy: { document: essay("t1") }, published: { document: essay("t1") } });
  assert.equal(live.state, "published");
  assert.equal(live.publicUrl, "https://essay.example.org/the-uses-of-attention/");

  const pending = essayPanelSummary({ target: TARGET, workingCopy: { document: essay("t2") }, published: { document: essay("t1") } });
  assert.equal(pending.state, "revision pending");
  const sourceOnly = essayPanelSummary({
    target: TARGET, workingCopy: { document: essay("t1", { source: `${SOURCE}\n` }) }, published: { document: essay("t1") }
  });
  assert.equal(sourceOnly.state, "revision pending");

  assert.equal(essayPanelSummary({ target: TARGET }).state, "none");

  // Rendering: links out, flags a Ghost edit, escapes, and shows nothing without the store.
  const html = renderEssayPanel(essayPanelSummary({
    target: TARGET, workingCopy: { document: essay("t1", { editedInGhost: true }) }, published: { document: essay("t1", { editedInGhost: true }) }
  }));
  for (const text of ["Preview in Ghost", "Open in Ghost editor", "Read published", "IASP source", "Edited in Ghost", "about 8 words", "IASP vocabulary @879"]) {
    assert.match(html, new RegExp(text), text);
  }
  assert.doesNotMatch(html, /<textarea/);
  assert.match(renderEssayPanel({ ...draft, title: "<b>x</b>" }), /&lt;b&gt;x&lt;\/b&gt;/);
  // Only http(s) links render, whether stored or fetched.
  const hostile = essayPanelSummary({ target: TARGET, workingCopy: { document: {
    ...essay("t1"), renderings: [{ ...essay("t1").renderings[0], url: "javascript:alert(1)", previewUrl: "javascript:alert(2)" }]
  } } });
  assert.equal(hostile.previewUrl, null);
  assert.equal(hostile.editorUrl, null);
  assert.doesNotMatch(renderEssayPanel(hostile), /javascript:/);
  assert.doesNotMatch(renderEssayPanel({ ...live, publicUrl: "javascript:alert(3)", editorUrl: "data:text/html,x" }), /javascript:|data:/);
  // A save_essay whose credit is still owed is said in the panel, escaped
  // (a summary can come from the network), and absent otherwise.
  const owed = renderEssayPanel({ ...draft, pendingCredit: { count: 1, reasons: ["unreachable"], clients: ["<c>"], since: null } });
  assert.match(owed, /data-essay-credit-pending>Provenance pending: 1 save to this essay \(from &lt;c&gt;\)/);
  assert.doesNotMatch(renderEssayPanel({ ...draft, pendingCredit: null }), /Provenance pending/);
  assert.equal(renderEssayPanel({ available: false }), "");
  assert.equal(renderEssayPanel(null), "");
  assert.match(renderEssayPanel({ target: TARGET, state: "none" }), /save_essay/);
  assert.match(renderEssayPanel({ target: TARGET, state: "none" }, { hasArticle: true }), /written before sources were kept/);

  // Loading: Postgres only, no iasp-mcp needed.
  const contentDocuments = createMemoryContentDocumentRepository();
  const actor = { subject: "owner" };
  await contentDocuments.createDraft({ kind: "essay", id: "catalogue-the-uses-of-attention", document: essay("t1"), actor });
  const env = { AUTHORING_DATABASE_URL: "postgres://example.invalid/db" };
  assert.deepEqual(await loadEssayPanelSummary({ contentDocuments, target: TARGET, actor, env: {} }), { available: false });
  assert.equal((await loadEssayPanelSummary({ contentDocuments, target: TARGET, actor, env })).state, "draft");

  // Routes.
  const loadWorkspace = async () => ({ contentDocuments, actor });
  const get = async url => {
    const res = fakeResponse();
    const handled = await handleEssayAdminRequest({ method: "GET", url }, res, { loadWorkspace, env });
    return { handled, res };
  };
  const summary = await get("/admin/essays/catalogue/the-uses-of-attention/summary.json");
  assert.equal(summary.res.status, 200);
  assert.equal(JSON.parse(summary.res.body).state, "draft");
  const source = await get("/admin/essays/catalogue/the-uses-of-attention/source.md");
  assert.equal(source.res.status, 200);
  assert.match(source.res.headers["Content-Type"], /text\/markdown/);
  assert.equal(source.res.body, SOURCE);
  assert.equal((await get("/admin/essays/puzzle/nothing-here/source.md")).res.status, 404);
  assert.equal((await get("/admin/essays/category/x/source.md")).handled, false);
  assert.equal((await get("/admin/drafts/x")).handled, false);
  const post = fakeResponse();
  await handleEssayAdminRequest({ method: "POST", url: "/admin/essays/catalogue/the-uses-of-attention/source.md" }, post, { loadWorkspace, env });
  assert.equal(post.status, 405);

  // The puzzle page shows it in the learning introduction, beside the article fields.
  const page = draftDocument => renderDraftPage({
    draftId: "p", puzzleId: "p", title: "P", revision: 1, status: "draft",
    document: { id: "p", title: "P", category: "Science", clusters: [], bridges: [], ...draftDocument }
  }, {
    variant: "local",
    categoryRegistry: CATEGORIES,
    essayPanel: essayPanelSummary({ target: { kind: "puzzle", id: "p" }, workingCopy: { document: essay("t1") } })
  });
  const withLesson = page({ learningIntroduction: { requirement: "required", title: "Lesson", content: { text: "Hello." } } });
  assert.match(withLesson, /data-essay-panel[^>]*data-essay-state="draft"/);
  assert.match(withLesson, /for: \{ kind: &quot;puzzle&quot;, id: &quot;p&quot; \}/);
  assert.doesNotMatch(page({}), /data-essay-panel/);

  // The panel offers Sync from Ghost once there is a Ghost post, not before.
  assert.match(renderEssayPanel(draft), /data-essay-sync="\/admin\/essays\/catalogue\/the-uses-of-attention\/sync"/);
  assert.doesNotMatch(renderEssayPanel({ target: TARGET, state: "none" }), /data-essay-sync/);
  const noRendering = essayPanelSummary({ target: TARGET, workingCopy: { document: { ...essay("t1"), renderings: [] } } });
  assert.equal(noRendering.hasGhostPost, false);
  assert.doesNotMatch(renderEssayPanel(noRendering), /data-essay-sync/);

  // Sync from Ghost: only a post Ghost has published; then what the publish delivery does.
  {
    const docs = createMemoryContentDocumentRepository();
    await docs.publish({
      kind: "catalogue", id: TARGET.id, actor,
      document: { id: TARGET.id, title: "The Uses of Attention", info: { text: "Blurb." }, entries: [] }
    });
    await docs.createDraft({ kind: "essay", id: "catalogue-the-uses-of-attention", document: essay("t1"), actor });
    let ghost = { id: "post-1", title: "Whoever Must Play", slug: "the-uses-of-attention", status: "draft",
      url: "https://essay.example.org/p/uuid/", custom_excerpt: "Play.", reading_time: 7,
      tags: [{ name: "#cc-catalogue-the-uses-of-attention" }], body_sha256: SHA };
    const iasp = {
      async getGhostPost({ post_id }) { return post_id === "post-1" ? ghost : { post_id, outcome: "not in Ghost" }; },
      async rerenderGhostPost() { return { outcome: "would update" }; }
    };
    const deps = { contentDocuments: docs, actor, essays: createEssayService({ contentDocuments: docs, iasp }) };

    assert.equal((await syncEssayFromGhost(deps, TARGET)).sync, "awaiting review");
    await assert.rejects(docs.getPublished({ kind: "essay", id: "catalogue-the-uses-of-attention" }));
    assert.equal((await docs.getPublished({ kind: "catalogue", id: TARGET.id })).document.article, undefined);

    ghost = { ...ghost, status: "published", url: "https://essay.example.org/the-uses-of-attention/" };
    const synced = await syncEssayFromGhost(deps, TARGET);
    assert.equal(synced.sync, "synced");
    assert.deepEqual(synced.results.map(r => [r.action, r.essay ?? null]), [["link", null], ["essay", "published"]]);
    assert.equal((await docs.getPublished({ kind: "catalogue", id: TARGET.id })).document.article.url, "https://essay.example.org/the-uses-of-attention/");
    assert.equal((await docs.getPublished({ kind: "essay", id: "catalogue-the-uses-of-attention" })).document.source, SOURCE);

    ghost = { post_id: "post-1", outcome: "not in Ghost" };
    assert.equal((await syncEssayFromGhost(deps, TARGET)).sync, "not in Ghost");

    // The route: POST only, same origin only.
    const call = async (method, headers) => {
      const res = fakeResponse();
      await handleEssayAdminRequest(
        { method, url: "/admin/essays/catalogue/the-uses-of-attention/sync", headers },
        res,
        { loadWorkspace: async () => ({ contentDocuments: docs, actor }), env }
      );
      return res;
    };
    assert.equal((await call("GET", {})).status, 405);
    assert.equal((await call("POST", { origin: "https://evil.example", host: "authoring.example.org" })).status, 403);
    // Without iasp-mcp the sync is unavailable (503, with why), not a server error.
    const off = await call("POST", { origin: "http://authoring.example.org", host: "authoring.example.org" });
    assert.equal(off.status, 503);
    assert.equal(JSON.parse(off.body).sync, "unavailable");
  }

  // The button's handler: shows a plain-text error as is, and refreshes (awaited) after a partial sync.
  {
    let handler;
    const root = { addEventListener: (_type, fn) => { handler = fn; } };
    const status = { textContent: "" };
    const button = { disabled: false, getAttribute: () => "/sync", parentElement: { querySelector: () => status } };
    const click = () => handler({ target: { closest: () => button } });
    let refreshed = 0;
    bindEssaySync(root, { onSynced: async () => { await Promise.resolve(); refreshed++; } });
    const realFetch = globalThis.fetch;
    const store = new Map();
    globalThis.sessionStorage = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };
    try {
      globalThis.fetch = async () => new Response("iasp-mcp has no tool get_ghost_post\n", { status: 500 });
      await click();
      assert.match(status.textContent, /^iasp-mcp has no tool get_ghost_post \(/);
      assert.equal(refreshed, 0);
      globalThis.fetch = async () => new Response(JSON.stringify({ sync: "failed", results: [{ action: "link" }, { action: "essay", error: "conflict" }] }), { status: 500 });
      await click();
      assert.match(status.textContent, /^Failed: conflict \(/);
      assert.equal(refreshed, 1, "a partial sync still refreshes");
      assert.equal(button.disabled, false);
      // The note survives the refresh: a redrawn panel, or a reloaded page, shows it.
      assert.match(renderEssayPanel({ ...draft, sourceUrl: draft.sourceUrl, target: { kind: "catalogue", id: "x" } }), /data-essay-sync-status role="status"><\/span>/);
      store.set("essay-sync:/admin/essays/catalogue/the-uses-of-attention/sync", JSON.stringify({ text: "Synced (00:31)", at: Date.now() }));
      assert.match(renderEssayPanel(draft), /role="status">Synced \(00:31\)<\/span>/);
      store.set("essay-sync:/admin/essays/catalogue/the-uses-of-attention/sync", JSON.stringify({ text: "Old", at: Date.now() - 10 * 60 * 1000 }));
      assert.match(renderEssayPanel(draft), /role="status"><\/span>/, "an old note is not shown");
    } finally {
      globalThis.fetch = realFetch;
      delete globalThis.sessionStorage;
    }
  }

  // Credits: the summary carries the stored provenance and the lines derived
  // from it; the panel mounts provenance-mcp's element on that provenance,
  // with the lines as what shows while the service is down.
  {
    const stamped = { contributors: [{ name: "Claude" }], collaboration: "ai" };
    const credit = essayCreditSummary({ provenance: stamped });
    assert.deepEqual(credit, { provenance: stamped, current: credit.current, byline: "Drafted with Claude" });
    assert.ok(credit.current);
    const html = renderEssayPanel({ ...draft, credit });
    assert.match(html, /<summary><strong>Credit:<\/strong> Drafted with Claude<\/summary>/);
    assert.match(html, /<form id="essay-credit-catalogue-the-uses-of-attention" data-essay-credit="\/admin\/essays\/catalogue\/the-uses-of-attention\/credit">/);
    assert.match(html, /<provenance-editor name="provenance_fields" endpoint="\/admin\/provenance\/edit" provenance="\{&quot;contributors&quot;:\[\{&quot;name&quot;:&quot;Claude&quot;\}\],&quot;collaboration&quot;:&quot;ai&quot;\}"/);
    assert.doesNotMatch(html, /<provenance-editor[^>]*\bform=/, "the essay's own form holds it");
    assert.match(html, /<div slot="unavailable"><p class="meta"><strong>current:<\/strong>[^<]*<\/p><p class="meta"><strong>byline \(derived\):<\/strong> Drafted with Claude<\/p><\/div>/);
    // Until the element loads (or if its script never does), the unslotted line says so; the element
    // has no default slot, so once it upgrades that line never renders. Slots follow its unavailable view.
    assert.match(html, /<p class="meta" role="status">The provenance editor hasn&#39;t loaded[^<]*<\/p><div slot="unavailable">/);
    assert.doesNotMatch(renderEssayPanel(draft), /data-essay-credit=/, "no credits form without a summary's credit");
    assert.match(renderEssayPanel({ ...draft, credit: essayCreditSummary({}) }), /No provenance has been recorded for this essay/);
    // A stored provenance can't break out of its attribute.
    const hostile = renderEssayPanel({ ...draft, credit: essayCreditSummary({ provenance: { contributors: ["\"><script>x</script>"] } }) });
    assert.doesNotMatch(hostile, /<script>x/);
    // The name you are credited by: sign-in's, else AUTHORING_AUTHOR_NAME (read when used).
    assert.equal(defaultAuthorName({ credit: { defaultAuthorName: null } }, { AUTHORING_AUTHOR_NAME: "Env Editor" }), null);
    assert.equal(creditedAuthorName({ name: "Signed In" }), "Signed In");

    // The route: POST, same origin, and unavailable without iasp-mcp.
    const docs = createMemoryContentDocumentRepository();
    await docs.createDraft({ kind: "essay", id: "catalogue-the-uses-of-attention", document: { ...essay("t1"), provenance: stamped }, actor });
    const summary = await loadEssayPanelSummary({ contentDocuments: docs, target: TARGET, actor, env });
    assert.equal(summary.credit.byline, "Drafted with Claude");
    assert.deepEqual(summary.credit.provenance, stamped);
    const post = async (headers, body = `provenance_fields=${encodeURIComponent(JSON.stringify({ part: "ai" }))}`) => {
      const res = fakeResponse();
      const req = { method: "POST", url: "/admin/essays/catalogue/the-uses-of-attention/credit", headers,
        async *[Symbol.asyncIterator]() { yield Buffer.from(body); } };
      await handleEssayAdminRequest(req, res, { loadWorkspace: async () => ({ contentDocuments: docs, actor }), env });
      return res;
    };
    assert.equal((await post({ origin: "https://evil.example", host: "authoring.example.org" })).status, 403);
    const off = await post({ origin: "http://authoring.example.org", host: "authoring.example.org" });
    assert.equal(off.status, 503);
    assert.equal(JSON.parse(off.body).credit, "unavailable");
    // The credit form is read up to a cap.
    assert.equal((await post({ origin: "http://authoring.example.org", host: "authoring.example.org" }, "x=".padEnd(300_000, "y"))).status, 413);
  }
}
