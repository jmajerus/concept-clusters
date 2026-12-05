// The essay panel on the puzzle and catalogue edit screens: what an essay
// (modules/essays.js) is and where to read or edit it, never the essay itself.
// An essay is edited as IASP source by an agent (save_essay) and reviewed in
// Ghost, so the panel links out to both instead of offering a text box.
//
// essayPanelSummary runs on the server (it reads the source to count words);
// renderEssayPanel only formats a summary, so the browser can use it too
// (catalogueStudio.js). No imports: this module is loaded by the browser.

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[char]);
}

function ghostRendering(document) {
  return document?.renderings?.find(r => r.target === "ghost") || null;
}

/** About how many words a reader reads: front matter, markup, and comments left out. */
export function essayWordCount(source) {
  const text = String(source || "")
    .replace(/^---\n[\s\S]*?\n---\n/, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\[\^[^\]]*\]/g, " ")
    .replace(/\]\([^)]*\)/g, "] ")
    .replace(/https?:\/\/\S+/g, " ");
  return (text.match(/[\p{L}\p{N}]+(?:['’][\p{L}]+)*/gu) || []).length;
}

// Only http(s) links reach an href: a stored URL comes from Ghost through
// iasp-mcp, and a javascript: one would run in the admin page.
function httpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

function ghostEditorUrl(rendering) {
  const site = httpUrl(rendering.url);
  return site ? `${new URL(site).origin}/ghost/#/editor/post/${encodeURIComponent(rendering.postId)}` : null;
}

export function essaySourcePath(target) {
  return `/admin/essays/${encodeURIComponent(target.kind)}/${encodeURIComponent(target.id)}/source.md`;
}

export function essaySyncPath(target) {
  return `/admin/essays/${encodeURIComponent(target.kind)}/${encodeURIComponent(target.id)}/sync`;
}

/**
 * @param {{ target: { kind: string, id: string }, workingCopy?: object|null, published?: object|null }} essay
 *   as essays.get returns it
 */
export function essayPanelSummary({ target, workingCopy = null, published = null }) {
  const latest = workingCopy?.document || published?.document;
  if (!latest) return { target, state: "none" };
  const working = ghostRendering(workingCopy?.document);
  const live = ghostRendering(published?.document);
  // Publishing from Ghost and re-rendering leave the two copies the same;
  // any other save is a revision awaiting review in Ghost.
  const pending = Boolean(published && workingCopy) && (
    workingCopy.document.source !== published.document.source
    || working?.savedAt !== live?.savedAt
  );
  const rendering = working || live;
  return {
    target,
    state: !published ? "draft" : pending ? "revision pending" : "published",
    title: latest.title,
    words: essayWordCount(latest.source),
    savedAt: rendering?.savedAt || null,
    editedInGhost: Boolean(live?.editedInGhost),
    publicUrl: published ? httpUrl(live?.url) : null,
    previewUrl: httpUrl(rendering?.previewUrl),
    editorUrl: rendering ? ghostEditorUrl(rendering) : null,
    sourceUrl: essaySourcePath(target),
    // A Ghost post to sync from; an essay without a rendering has none.
    hasGhostPost: Boolean(rendering?.postId),
    iaspVocabulary: Number.isInteger(latest.iasp?.vocabulary?.through) ? latest.iasp.vocabulary.through : null
  };
}

const STATE_TEXT = {
  draft: ["draft in Ghost", "Saved and rendered to a Ghost draft. Publishing it in Ghost is the review: it links the essay here and publishes its source."],
  "revision pending": ["revision awaiting review", "A newer save is a Ghost draft; readers still see the published essay until it is published in Ghost."],
  published: ["published", "The source kept here is the one readers see."]
};

function formatDate(iso) {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 16).replace("T", " ") + " UTC";
}

/**
 * The panel's HTML. `available: false` (no Postgres store) shows nothing;
 * hasArticle says the document already links an essay, for an essay that
 * predates kept sources.
 */
export function renderEssayPanel(summary, { hasArticle = false } = {}) {
  if (!summary || summary.available === false) return "";
  const { target } = summary;
  const call = `save_essay (for: { kind: "${target.kind}", id: "${target.id}" })`;
  if (summary.state === "none") {
    return `<div class="essay-panel" data-essay-panel>
      <p class="meta"><strong>Essay source:</strong> none kept. ${hasArticle
        ? "The essay linked here was written before sources were kept, so it can't be rendered again."
        : `An agent writes one with <code>${escapeHtml(call)}</code>; publishing it in Ghost links it here.`}</p>
    </div>`;
  }
  const [label, explanation] = STATE_TEXT[summary.state] || [summary.state, ""];
  // Checked again here: a summary can come from the network (catalogueStudio.js).
  const links = [
    httpUrl(summary.previewUrl) && `<a href="${escapeHtml(summary.previewUrl)}" target="_blank" rel="noopener">Preview in Ghost ↗</a>`,
    httpUrl(summary.editorUrl) && `<a href="${escapeHtml(summary.editorUrl)}" target="_blank" rel="noopener">Open in Ghost editor ↗</a>`,
    httpUrl(summary.publicUrl) && `<a href="${escapeHtml(summary.publicUrl)}" target="_blank" rel="noopener">Read published ↗</a>`,
    `<a href="${escapeHtml(summary.sourceUrl)}" target="_blank" rel="noopener">IASP source</a>`
  ].filter(Boolean).join(" · ");
  return `<div class="essay-panel" data-essay-panel data-essay-state="${escapeHtml(summary.state)}">
      <p><strong>Essay:</strong> ${escapeHtml(summary.title)}
        <span class="badge">${escapeHtml(label)}</span>
        <span class="meta">about ${escapeHtml(summary.words.toLocaleString("en-US"))} words${
          summary.savedAt ? ` · saved ${escapeHtml(formatDate(summary.savedAt))}` : ""}${
          Number.isInteger(summary.iaspVocabulary) ? ` · IASP vocabulary @${summary.iaspVocabulary}` : ""}</span></p>
      <p class="meta">${escapeHtml(explanation)} To revise it, an agent calls <code>${escapeHtml(call)}</code> again.</p>
      ${summary.editedInGhost
        ? `<p class="meta"><strong>Edited in Ghost:</strong> the published body isn't the one rendered from the source. Make the same fix in the source, or the next save replaces it.</p>`
        : ""}
      <p>${links}</p>
      ${summary.hasGhostPost ? `<p><button type="button" data-essay-sync="${escapeHtml(essaySyncPath(target))}"
        title="Does what Ghost's publish notice would have done, for when it was missed: links the published post here and publishes its source. Only for a post published in Ghost.">Sync from Ghost</button>
        <span class="meta" data-essay-sync-status role="status">${escapeHtml(storedSyncNote(essaySyncPath(target)))}</span></p>` : ""}
    </div>`;
}

// A sync's outcome outlives the refresh that follows it (the puzzle page
// reloads; the catalogue editor redraws): kept in sessionStorage, keyed by
// the sync path, and shown for a couple of minutes.
const SYNC_NOTE_MS = 2 * 60 * 1000;

function syncNoteKey(path) {
  return `essay-sync:${path}`;
}

export function storedSyncNote(path) {
  try {
    const note = JSON.parse(globalThis.sessionStorage?.getItem(syncNoteKey(path)) || "null");
    return note && Date.now() - note.at < SYNC_NOTE_MS ? note.text : "";
  } catch {
    return "";
  }
}

function storeSyncNote(path, text) {
  try {
    globalThis.sessionStorage?.setItem(syncNoteKey(path), JSON.stringify({ text, at: Date.now() }));
  } catch {
    // Storage off: the note shows until the refresh.
  }
}

const SYNC_TEXT = {
  synced: "Synced: linked and published from Ghost.",
  "awaiting review": "Not published in Ghost yet; publishing it there links it.",
  "not in Ghost": "The post was deleted in Ghost.",
  "no Ghost post": "No Ghost post is recorded for this essay."
};

/**
 * Wire the panel's Sync from Ghost button (in the browser). onSynced runs
 * after a sync that changed something, to show the new state.
 */
export function bindEssaySync(root, { onSynced = () => {} } = {}) {
  // A page rendered on the server shows the last sync's note here.
  for (const button of root.querySelectorAll?.("[data-essay-sync]") || []) {
    const status = button.parentElement?.querySelector("[data-essay-sync-status]");
    const note = storedSyncNote(button.getAttribute("data-essay-sync"));
    if (status && note) status.textContent = note;
  }
  root.addEventListener("click", async event => {
    const button = event.target.closest?.("[data-essay-sync]");
    if (!button || button.disabled) return;
    const status = button.parentElement?.querySelector("[data-essay-sync-status]");
    button.disabled = true;
    if (status) status.textContent = "Checking Ghost…";
    try {
      const response = await fetch(button.getAttribute("data-essay-sync"), { method: "POST" });
      const raw = await response.text();
      let body = {};
      try {
        body = JSON.parse(raw);
      } catch {
        body = { note: raw.trim() };
      }
      const results = body.results || [];
      const errors = results.filter(r => r.error).map(r => r.error);
      const outcome = errors.length ? `Failed: ${errors.join("; ")}` : SYNC_TEXT[body.sync] || body.note || `HTTP ${response.status}`;
      const text = `${outcome} (${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })})`;
      if (status) status.textContent = text;
      storeSyncNote(button.getAttribute("data-essay-sync"), text);
      // Refresh after anything that changed, a partial sync included.
      if (results.some(r => !r.error)) await onSynced(body);
    } catch (error) {
      if (status) status.textContent = `Failed: ${error.message}`;
    } finally {
      button.disabled = false;
    }
  });
}
