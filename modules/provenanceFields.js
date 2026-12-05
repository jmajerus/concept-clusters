// The provenance editor's fields, shared by the puzzle page's Provenance
// section and the essay panel's credits form: one drafting-client row per
// credited agent (model, reasoning, switch, and Claude Code for Claude), the
// row that names an unnamed agent, the add rows, collaboration, and reviewer.
//
// It only formats a summary (provenanceFieldsSummary.js builds it on the
// server), so the browser can use it too (catalogueStudio.js). No imports:
// this module is loaded by the browser. Every surface posts the same field
// names, read by one parser (parseProvenanceEditorParams in
// draftReviewEdit.js) and applied by applyProvenanceEditor; only how it is
// saved differs (with the working copy, or the essay's own Save credits).
//
// Wrap the rows in <provenance-clients> (provenanceLastUsedElement.js) for
// the "use last" buttons; without it they stay hidden and the rows work.

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[char]);
}

/**
 * The editor's look, the same on every page that shows it: the puzzle page
 * puts it in its own stylesheet, the play app (the catalogue editor) adds it
 * once. The doubled class outranks a host page's own form rules (the
 * catalogue inspector makes every label and input a full-width block).
 */
export const PROVENANCE_FIELDS_STYLE = `
  provenance-clients { display: block; }
  .provenance-form.provenance-form .field-label { display: inline; margin: 0; color: #888; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.03em; }
  .provenance-form.provenance-form .fact { color: #333; margin: 4px 0; }
  .provenance-form.provenance-form .provenance-field { margin: 10px 0; }
  .provenance-form.provenance-form .provenance-client-row { margin: 8px 0; }
  .provenance-form.provenance-form label { display: inline; margin: 0; font-size: inherit; }
  .provenance-form.provenance-form select,
  .provenance-form.provenance-form input[type="text"] {
    display: inline-block; width: auto; font: inherit; padding: 6px 8px; border: 1px solid #ddd; border-radius: 4px; margin: 0 8px;
  }
  .provenance-form.provenance-form input[type="checkbox"] { display: inline; width: auto; margin: 0 4px 0 8px; vertical-align: middle; }
  .provenance-form.provenance-form .provenance-pair { display: inline-block; white-space: nowrap; margin: 2px 0; }
  .provenance-form.provenance-form .provenance-host { display: inline-block; min-width: 5.5em; color: #1a1a1a; font-weight: 600; }
  .provenance-form.provenance-form button.provenance-use-last {
    padding: 3px 10px; border-radius: 999px; border: 1px solid #93c5fd; background: #eff6ff; color: #1d4ed8; font-size: 0.9em; cursor: pointer;
  }
`;

/**
 * The read-only lines above the fields: the provenance as recorded
 * (`current`, e.g. "aiPrimary: Claude (generative)") and the byline derived
 * from it. `preview: true` marks them as the form's unsaved values. Wrapped
 * in [data-provenance-facts], which the live preview replaces.
 */
export function renderProvenanceFacts(fields, { preview = false } = {}) {
  if (!fields) return "";
  const unsaved = preview ? " (preview, unsaved)" : "";
  const lines = [
    fields.current ? `<p class="fact"><span class="field-label">current${unsaved}:</span> ${escapeHtml(fields.current)}</p>` : "",
    fields.byline ? `<p class="fact"><span class="field-label">byline (derived${preview ? "; preview, unsaved" : ""}):</span> ${escapeHtml(fields.byline)}</p>` : "",
    fields.error ? `<p class="fact"><span class="field-label">byline (preview):</span> ${escapeHtml(fields.error)}</p>` : ""
  ].filter(Boolean).join("\n    ");
  return `<div data-provenance-facts>${lines}</div>`;
}

/**
 * Attributes for the element holding one editor (its facts and fields), so
 * the live preview (bindProvenancePreview) can find them: the provenance as
 * saved, and the name prefix its fields post with.
 */
export function provenanceEditorAttributes(fields, { prefix = "" } = {}) {
  if (!fields) return "";
  return ` data-provenance-editor data-provenance="${escapeHtml(JSON.stringify(fields.provenance || null))}"${
    prefix ? ` data-prefix="${escapeHtml(prefix)}"` : ""}`;
}

export const PROVENANCE_PREVIEW_PATH = "/admin/provenance/preview";

const boundRoots = new WeakSet();

/**
 * Live preview (in the browser): when a field of an editor under `root`
 * changes, ask the server what its byline would be (the same parser and
 * applyProvenanceEditor as Save, nothing saved), and show it marked unsaved.
 * Delegated, so editors drawn later under the same root work too.
 */
export function bindProvenancePreview(root) {
  if (!root?.addEventListener || boundRoots.has(root)) return;
  boundRoots.add(root);
  const timers = new WeakMap();
  const sequence = new WeakMap();
  const refresh = async editor => {
    const mine = (sequence.get(editor) || 0) + 1;
    sequence.set(editor, mine);
    const prefix = editor.getAttribute("data-prefix") || "";
    const params = new URLSearchParams();
    for (const control of editor.querySelectorAll("[name]")) {
      if (control.disabled || (control.type === "checkbox" && !control.checked)) continue;
      if (prefix && !control.name.startsWith(prefix)) continue;
      params.append(control.name.slice(prefix.length), control.value);
    }
    params.set("provenance", editor.getAttribute("data-provenance") || "null");
    const facts = editor.querySelector("[data-provenance-facts]");
    try {
      const response = await fetch(PROVENANCE_PREVIEW_PATH, { method: "POST", body: params });
      const body = await response.json();
      if (sequence.get(editor) !== mine || !facts) return;
      facts.outerHTML = renderProvenanceFacts(
        body.error ? { error: body.error } : body,
        { preview: !body.saved });
    } catch {
      // No preview: the saved lines stay.
    }
  };
  const schedule = (editor, ms) => {
    clearTimeout(timers.get(editor));
    timers.set(editor, setTimeout(() => refresh(editor), ms));
  };
  root.addEventListener("change", event => {
    const editor = event.target.closest?.("[data-provenance-editor]");
    if (!editor) return;
    if (event.target.matches?.("[data-provenance-part]")) {
      const reviewer = editor.querySelector("[data-provenance-reviewer]");
      if (reviewer) reviewer.hidden = event.target.value === "reviewed";
    }
    schedule(editor, 100);
  });
  // "use last" fills its row's controls without firing change; it fills
  // them before the click bubbles here.
  root.addEventListener("click", event => {
    if (!event.target.closest?.("[data-provenance-use-last]")) return;
    const editor = event.target.closest("[data-provenance-editor]");
    if (editor) schedule(editor, 100);
  });
  root.addEventListener("input", event => {
    if (event.target.type !== "text") return;
    const editor = event.target.closest?.("[data-provenance-editor]");
    if (editor) schedule(editor, 400);
  });
}

/**
 * The drafting-client heading and how its rows work; `noun` names the
 * document ("puzzle", "essay") in the note about an unnamed agent.
 */
export function renderProvenanceClientsIntro(fields, { noun = "document" } = {}) {
  if (!fields) return "";
  return `<p class="field-label">Drafting client</p>
        <p class="meta">Confirmed by the MCP probe when a client identifies itself, or added here. Model, reasoning, and switch are optional -- set them only when you're confident what ran; they concatenate into the derived byline after the model (for example Grok 4.6 High Fast). A "use last" button fills a row's blank fields with what you last saved for that client in this browser; nothing is filled until you click it.</p>${fields.hasUnnamed ? `<p class="meta">This ${escapeHtml(noun)} records an agent that could not be named when it was written. Choosing a drafting client above fills that blank in place -- it does not add a second contributor. Leave it unidentified unless you have evidence of which client ran. A client the MCP probe confirmed is not editable here; correcting one of those is a removal, not a rename.</p>` : ""}`;
}

/**
 * Where the fields post. `prefix` goes before every name (the puzzle page's
 * working-copy slot, e.g. "c3."), `form` is a form id for fields that sit
 * outside their form, and `idPrefix` keeps ids unique when two editors share
 * a page (the puzzle page shows its own and an essay's).
 */
function target({ prefix = "", form = "", idPrefix = "provenance" } = {}) {
  return {
    name: field => `${prefix}${field}`,
    form: form ? ` form="${escapeHtml(form)}"` : "",
    id: suffix => `${idPrefix}-${suffix}`
  };
}

// Model names come from provenance-mcp's catalog and per-system offers.
// Concept Clusters has no independent provider model curation.
function modelOptions(fields, current, host = "") {
  const trimmed = typeof current === "string" ? current.trim() : "";
  const lower = trimmed.toLowerCase();
  const hostName = String(host || "").trim().toLowerCase();
  const suggestions = hostName
    ? (fields.models?.byHost?.[hostName] || fields.models?.labels || [])
    : (fields.models?.labels || []);
  const known = suggestions.some(option => option.toLowerCase() === lower);
  return [
    `<option value="">(unspecified)</option>`,
    // Case-insensitive: a stored model differing only by case from a
    // suggestion (an MCP-reported slug) still lands on that option.
    ...suggestions.map(option =>
      `<option value="${escapeHtml(option)}"${option.toLowerCase() === lower ? " selected" : ""}>${escapeHtml(option)}</option>`),
    // A model on the document that isn't in the list yet (newer than the
    // last suggestions update) stays selected and visible.
    ...(trimmed && !known ? [`<option value="${escapeHtml(trimmed)}" selected>${escapeHtml(trimmed)} (not in list)</option>`] : [])
  ].join("");
}

function levelOptions({ levels = [], labels = {} } = {}, current) {
  return [
    `<option value="">(not set)</option>`,
    ...levels.map(level =>
      `<option value="${escapeHtml(level)}"${level === current ? " selected" : ""}>${escapeHtml(labels[level] ?? level)}</option>`)
  ].join("");
}

function hostOption({ host, hostKey }) {
  return `<option value="${escapeHtml(host)}" data-host-key="${escapeHtml(hostKey)}">${escapeHtml(host)}</option>`;
}

const USE_LAST = `<button type="button" class="provenance-use-last" data-provenance-use-last hidden></button>`;

function slug(value) {
  return escapeHtml(String(value).replace(/\s+/g, "-").toLowerCase());
}

function claudeCodeToggle(t, row, slugId) {
  const id = t.id(`claude-code-${slugId}`);
  return `
      <input${t.form} type="hidden" name="${t.name("claudeSurfaceHost")}" value="${escapeHtml(row.rowKey)}">
      <span class="provenance-pair"><label class="field-label" for="${id}"><input${t.form} type="checkbox" id="${id}" name="${t.name("claudeCodeHost")}" value="${escapeHtml(row.rowKey)}" data-provenance-field="claudeCode"${row.claudeCode ? " checked" : ""}> Claude Code</label></span>`;
}

function clientRow(fields, t, row) {
  // A Claude row posts its full name (rowKey): one document may credit
  // Claude with several models, so the host alone can't say which row.
  const key = row.rowKey || row.host;
  const slugId = slug(key);
  const modelId = t.id(`model-${slugId}`);
  const reasoningId = t.id(`reasoning-${slugId}`);
  const switchId = t.id(`switch-${slugId}`);
  // The unnamed placeholder is a blank, not a contributor: an agent known to
  // have run but not named. It is the one host that can be filled in here.
  const hostCell = row.unnamed
    ? `<span class="provenance-pair"><label class="field-label" for="${t.id("identify")}">drafting client</label>
      <select${t.form} id="${t.id("identify")}" name="${t.name("identifyHost")}" data-provenance-host-select>${[
        `<option value="">${escapeHtml(fields.unnamedLabel)} (not identified)</option>`,
        ...(fields.identifyHosts || []).map(hostOption)
      ].join("")}</select></span>`
    : `<span class="provenance-host">${escapeHtml(row.host)}</span>`;
  const hostKeyAttr = row.unnamed ? "" : ` data-host-key="${escapeHtml(row.hostKey)}"`;
  return `<div class="provenance-client-row${row.unnamed ? " provenance-client-unnamed" : ""}" data-provenance-row${hostKeyAttr}>
      ${hostCell}
      <input${t.form} type="hidden" name="${t.name("modelHost")}" value="${escapeHtml(key)}">
      <input${t.form} type="hidden" name="${t.name("reasoningHost")}" value="${escapeHtml(key)}">
      <input${t.form} type="hidden" name="${t.name("switchHost")}" value="${escapeHtml(key)}">
      <span class="provenance-pair"><label class="field-label" for="${modelId}">model</label>
      <select${t.form} id="${modelId}" name="${t.name("modelValue")}" data-provenance-field="model">${modelOptions(fields, row.model, row.unnamed ? "" : row.host)}</select></span>
      <span class="provenance-pair"><label class="field-label" for="${reasoningId}">reasoning</label>
      <select${t.form} id="${reasoningId}" name="${t.name("reasoningValue")}" data-provenance-field="reasoning">${levelOptions(fields.reasoning, row.reasoning)}</select></span>
      <span class="provenance-pair"><label class="field-label" for="${switchId}">switch</label>
      <select${t.form} id="${switchId}" name="${t.name("switchValue")}" data-provenance-field="switch">${levelOptions(fields.switches, row.switch)}</select></span>${row.rowKey ? claudeCodeToggle(t, row, slugId) : ""}
      ${USE_LAST}
    </div>`;
}

/**
 * The drafting-client rows: one per credited agent, then "another Claude
 * model" (once Claude is credited) and "add drafting client" (hosts not yet
 * credited, offered only while no agent is unnamed). `reportedBy` is HTML the
 * caller escaped: which Claude clients the stamps saw.
 */
export function renderProvenanceClientRows(fields, options = {}) {
  if (!fields) return "";
  const t = target(options);
  const rows = (fields.rows || []).map(row => clientRow(fields, t, row)).join("");
  // Once Claude is credited, a further Claude model is added here rather than
  // through the general add row. Left blank, it adds nothing.
  const addClaude = fields.creditsClaude ? `<div class="provenance-client-row provenance-client-add-claude" data-provenance-row data-provenance-add data-host-key="claude">
      <span class="provenance-pair"><label class="field-label" for="${t.id("add-claude-model")}">another Claude model</label>
      <select${t.form} id="${t.id("add-claude-model")}" name="${t.name("addClaudeModel")}" data-provenance-field="model">${modelOptions(fields, "", "Claude")}</select></span>
      <span class="provenance-pair"><label class="field-label" for="${t.id("add-claude-code")}"><input${t.form} type="checkbox" id="${t.id("add-claude-code")}" name="${t.name("addClaudeCode")}" value="1" data-provenance-field="claudeCode"> Claude Code</label></span>
      ${USE_LAST}${options.reportedBy ? `
      <span class="meta provenance-reported-by">reported by: ${options.reportedBy}</span>` : ""}
    </div>` : "";
  // While the blank is unfilled there is one way to name the agent, the
  // select on its own row; an add row too would present naming the known
  // agent and inventing a second one as the same gesture. Reasoning and
  // switch tune a row once it is added and saved.
  const addable = fields.hasUnnamed ? [] : (fields.addableHosts || []);
  const addClient = addable.length ? `<div class="provenance-client-row provenance-client-add" data-provenance-row data-provenance-add>
      <span class="provenance-pair"><label class="field-label" for="${t.id("add-host")}">add drafting client</label>
      <select${t.form} id="${t.id("add-host")}" name="${t.name("modelHost")}" data-provenance-host-select>${[
        `<option value="">(choose a drafting client)</option>`,
        ...addable.map(hostOption)
      ].join("")}</select></span>
      <span class="provenance-pair"><label class="field-label" for="${t.id("add-model")}">model</label>
      <select${t.form} id="${t.id("add-model")}" name="${t.name("modelValue")}" data-provenance-field="model">${modelOptions(fields, "")}</select></span>
      ${USE_LAST}
    </div>` : "";
  return `${rows}
        ${addClaude}
        ${addClient}`;
}

/**
 * "Your part": how the signed-in editor contributed, each choice named by
 * the byline it gives. It stands for a collaboration mode, or for "reviewed"
 * (mode ai, you as reviewer). `unset: true` offers "(not set)" while no part
 * is chosen (an empty choice changes nothing, so it can't clear one).
 */
export function renderProvenancePartField(fields, options = {}) {
  if (!fields) return "";
  const t = target(options);
  const parts = [
    // Unset: no mode yet, or a saved mode that credits someone other than you.
    ...(options.unset && !fields.part
      ? [{ value: "", label: fields.provenance?.collaboration ? "(unchanged: credits someone else)" : "(not set)" }]
      : []),
    ...(fields.partOptions || [])
  ];
  return `<div class="provenance-field">
        <span class="provenance-pair"><label class="field-label" for="${t.id("part")}">your part</label>
        <select${t.form} id="${t.id("part")}" name="${t.name("part")}" data-provenance-part>${parts.map(({ value, label }) =>
          `<option value="${escapeHtml(value)}"${value === fields.part ? " selected" : ""}>${escapeHtml(label)}</option>`).join("")}</select></span>
        ${renderProvenanceCreditedAs(fields)}
      </div>`;
}

/** Who "you" is in the bylines: the signed-in editor, or AUTHORING_AUTHOR_NAME. Read-only. */
export function renderProvenanceCreditedAs(fields) {
  return fields?.authorName
    ? `<span class="provenance-pair"><span class="field-label">credited as:</span> ${escapeHtml(fields.authorName)}</span>`
    : `<span class="meta">No name to credit you by: sign in with a display name, or set AUTHORING_AUTHOR_NAME on the server.</span>`;
}

export function renderProvenanceReviewedByField(fields, options = {}) {
  if (!fields) return "";
  const t = target(options);
  // Someone other than you: with "Reviewed it" as your part, you are the
  // reviewer, and the box hides (data-provenance-reviewer).
  return `<div class="provenance-field" data-provenance-reviewer${fields.part === "reviewed" ? " hidden" : ""}>
        <label class="field-label" for="${t.id("reviewedBy")}">Reviewed by</label>
        <input${t.form} type="text" id="${t.id("reviewedBy")}" name="${t.name("reviewedBy")}" value="${escapeHtml(fields.reviewedBy || "")}" placeholder="optional"${
          fields.reviewedByMax ? ` maxlength="${escapeHtml(fields.reviewedByMax)}"` : ""} autocomplete="name" size="32">
      </div>`;
}
