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

export function essayCreditPath(target) {
  return `/admin/essays/${encodeURIComponent(target.kind)}/${encodeURIComponent(target.id)}/credit`;
}

// The credits form: the agent stamped by save_essay, and what only the editor
// knows (how they collaborated, which model and Claude surface, a reviewer).
// Its byline is printed after the essay's title, so saving renders the Ghost
// draft again.
function renderCreditForm(target, credit) {
  if (!credit) return "";
  const path = essayCreditPath(target);
  // As on a puzzle's form, a mode once chosen is changed, not cleared: "(not
  // set)" is offered only while none is (an empty choice changes nothing).
  const options = [...(credit.collaboration ? [] : [""]), ...credit.collaborationOptions].map(mode =>
    `<option value="${escapeHtml(mode)}"${mode === credit.collaboration ? " selected" : ""}>${escapeHtml(mode || "(not set)")}</option>`
  ).join("");
  const agents = credit.agents.map((agent, index) => `<span class="essay-credit-agent" data-essay-credit-agent="${escapeHtml(agent.key)}">
          <span class="field-label">${escapeHtml(agent.host)}</span>
          <label class="field-label" for="essay-credit-model-${index}">model</label>
          <input type="text" id="essay-credit-model-${index}" data-essay-credit-field="model" value="${escapeHtml(agent.model)}" placeholder="unspecified" size="14">${
            typeof agent.claudeCode === "boolean"
              ? ` <label class="field-label"><input type="checkbox" data-essay-credit-field="claudeCode"${agent.claudeCode ? " checked" : ""}> Claude Code</label>`
              : ""}
        </span>`).join("");
  return `<details class="essay-credit">
      <summary><strong>Credit:</strong> ${credit.byline ? escapeHtml(credit.byline) : "none recorded"}</summary>
      <form data-essay-credit="${escapeHtml(path)}">
        <p class="meta">The agent is credited when it saves the essay; one saved before that is added here. Saving here renders the Ghost draft again, since the byline is printed after the title; a published essay is unpublished in Ghost first, like any change readers would see.</p>
        ${agents ? `<p>${agents}</p>` : `<p class="meta">No agent is credited. If you know which client wrote it, add it here.</p>`}
        ${credit.addableAgents?.length ? `<p data-essay-credit-add>
          <label class="field-label" for="essay-credit-add-host">add drafting client</label>
          <select id="essay-credit-add-host" data-essay-credit-field="addHost">${[
            `<option value="">(choose)</option>`,
            ...credit.addableAgents.map(host => `<option value="${escapeHtml(host)}">${escapeHtml(host)}</option>`)
          ].join("")}</select>
          <label class="field-label" for="essay-credit-add-model">model</label>
          <input type="text" id="essay-credit-add-model" data-essay-credit-field="addModel" placeholder="unspecified" size="14"></p>` : ""}
        <p><label class="field-label" for="essay-credit-collaboration">collaboration</label>
          <select id="essay-credit-collaboration" data-essay-credit-field="collaboration">${options}</select>
          <label class="field-label" for="essay-credit-reviewed-by">reviewed by</label>
          <input type="text" id="essay-credit-reviewed-by" data-essay-credit-field="reviewedBy" value="${escapeHtml(credit.reviewedBy)}" placeholder="optional" size="20" autocomplete="name"></p>
        <p class="meta">Collaboration other than "ai" credits you by name.</p>
        <p><button type="submit">Save credits</button>
          <span class="meta" data-essay-credit-status role="status">${escapeHtml(storedSyncNote(path))}</span></p>
      </form>
    </details>`;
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
      ${renderCreditForm(target, summary.credit)}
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

function stamped(outcome) {
  return `${outcome} (${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })})`;
}

async function postJson(path, body) {
  const response = await fetch(path, {
    method: "POST",
    ...(body ? { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : {})
  });
  const raw = await response.text();
  try {
    return { response, body: JSON.parse(raw) };
  } catch {
    return { response, body: { note: raw.trim() } };
  }
}

/** What the credits form sends: only what the editor sets. */
export function essayCreditFormBody(form) {
  const field = (root, name) => root.querySelector(`[data-essay-credit-field="${name}"]`);
  const addHost = field(form, "addHost")?.value || "";
  return {
    ...(addHost ? { addAgent: { host: addHost, model: field(form, "addModel")?.value || "" } } : {}),
    collaboration: field(form, "collaboration")?.value || "",
    reviewedBy: field(form, "reviewedBy")?.value || "",
    agents: [...form.querySelectorAll("[data-essay-credit-agent]")].map(row => {
      const claudeCode = field(row, "claudeCode");
      return {
        key: row.getAttribute("data-essay-credit-agent"),
        model: field(row, "model")?.value || "",
        ...(claudeCode ? { claudeCode: claudeCode.checked } : {})
      };
    })
  };
}

/**
 * Wire the panel's Sync from Ghost button and credits form (in the browser).
 * onSynced runs after either changed something, to show the new state.
 */
export function bindEssaySync(root, { onSynced = () => {} } = {}) {
  // A page rendered on the server shows the last sync's note here.
  for (const button of root.querySelectorAll?.("[data-essay-sync]") || []) {
    const status = button.parentElement?.querySelector("[data-essay-sync-status]");
    const note = storedSyncNote(button.getAttribute("data-essay-sync"));
    if (status && note) status.textContent = note;
  }
  for (const form of root.querySelectorAll?.("[data-essay-credit]") || []) {
    const status = form.querySelector("[data-essay-credit-status]");
    const note = storedSyncNote(form.getAttribute("data-essay-credit"));
    if (status && note) status.textContent = note;
  }
  root.addEventListener("submit", async event => {
    const form = event.target.closest?.("[data-essay-credit]");
    if (!form) return;
    event.preventDefault();
    const path = form.getAttribute("data-essay-credit");
    const button = form.querySelector("button[type=submit]");
    const status = form.querySelector("[data-essay-credit-status]");
    if (button?.disabled) return;
    if (button) button.disabled = true;
    if (status) status.textContent = "Saving and rendering…";
    try {
      const { response, body } = await postJson(path, essayCreditFormBody(form));
      const saved = response.ok && body.credit === "saved";
      const text = stamped(saved
        ? `Saved; the Ghost draft is rendered again${body.byline ? `: ${body.byline}` : ""}.`
        : `Failed: ${body.note || `HTTP ${response.status}`}`);
      if (status) status.textContent = text;
      storeSyncNote(path, text);
      if (saved) await onSynced(body);
    } catch (error) {
      if (status) status.textContent = `Failed: ${error.message}`;
    } finally {
      if (button) button.disabled = false;
    }
  });
  root.addEventListener("click", async event => {
    const button = event.target.closest?.("[data-essay-sync]");
    if (!button || button.disabled) return;
    const status = button.parentElement?.querySelector("[data-essay-sync-status]");
    button.disabled = true;
    if (status) status.textContent = "Checking Ghost…";
    try {
      const { response, body } = await postJson(button.getAttribute("data-essay-sync"));
      const results = body.results || [];
      const errors = results.filter(r => r.error).map(r => r.error);
      const outcome = errors.length ? `Failed: ${errors.join("; ")}` : SYNC_TEXT[body.sync] || body.note || `HTTP ${response.status}`;
      const text = stamped(outcome);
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
