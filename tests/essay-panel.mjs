import assert from "node:assert/strict";
import { createMemoryContentDocumentRepository } from "../modules/contentDocumentRepository.js";
import { essayPanelSummary, essayWordCount, renderEssayPanel } from "../modules/essayPanel.js";
import { handleEssayAdminRequest, loadEssayPanelSummary } from "../modules/iaspClient.js";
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
}
