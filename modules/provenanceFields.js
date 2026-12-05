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
      <label class="field-label" for="${id}"><input${t.form} type="checkbox" id="${id}" name="${t.name("claudeCodeHost")}" value="${escapeHtml(row.rowKey)}" data-provenance-field="claudeCode"${row.claudeCode ? " checked" : ""}> Claude Code</label>`;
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
    ? `<label class="field-label" for="${t.id("identify")}">drafting client</label>
      <select${t.form} id="${t.id("identify")}" name="${t.name("identifyHost")}" data-provenance-host-select>${[
        `<option value="">${escapeHtml(fields.unnamedLabel)} (not identified)</option>`,
        ...(fields.identifyHosts || []).map(hostOption)
      ].join("")}</select>`
    : `<span class="provenance-host">${escapeHtml(row.host)}</span>`;
  const hostKeyAttr = row.unnamed ? "" : ` data-host-key="${escapeHtml(row.hostKey)}"`;
  return `<div class="provenance-client-row${row.unnamed ? " provenance-client-unnamed" : ""}" data-provenance-row${hostKeyAttr}>
      ${hostCell}
      <input${t.form} type="hidden" name="${t.name("modelHost")}" value="${escapeHtml(key)}">
      <input${t.form} type="hidden" name="${t.name("reasoningHost")}" value="${escapeHtml(key)}">
      <input${t.form} type="hidden" name="${t.name("switchHost")}" value="${escapeHtml(key)}">
      <label class="field-label" for="${modelId}">model</label>
      <select${t.form} id="${modelId}" name="${t.name("modelValue")}" data-provenance-field="model">${modelOptions(fields, row.model, row.unnamed ? "" : row.host)}</select>
      <label class="field-label" for="${reasoningId}">reasoning</label>
      <select${t.form} id="${reasoningId}" name="${t.name("reasoningValue")}" data-provenance-field="reasoning">${levelOptions(fields.reasoning, row.reasoning)}</select>
      <label class="field-label" for="${switchId}">switch</label>
      <select${t.form} id="${switchId}" name="${t.name("switchValue")}" data-provenance-field="switch">${levelOptions(fields.switches, row.switch)}</select>${row.rowKey ? claudeCodeToggle(t, row, slugId) : ""}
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
      <label class="field-label" for="${t.id("add-claude-model")}">another Claude model</label>
      <select${t.form} id="${t.id("add-claude-model")}" name="${t.name("addClaudeModel")}" data-provenance-field="model">${modelOptions(fields, "", "Claude")}</select>
      <label class="field-label" for="${t.id("add-claude-code")}"><input${t.form} type="checkbox" id="${t.id("add-claude-code")}" name="${t.name("addClaudeCode")}" value="1" data-provenance-field="claudeCode"> Claude Code</label>
      ${USE_LAST}${options.reportedBy ? `
      <span class="meta provenance-reported-by">reported by: ${options.reportedBy}</span>` : ""}
    </div>` : "";
  // While the blank is unfilled there is one way to name the agent, the
  // select on its own row; an add row too would present naming the known
  // agent and inventing a second one as the same gesture. Reasoning and
  // switch tune a row once it is added and saved.
  const addable = fields.hasUnnamed ? [] : (fields.addableHosts || []);
  const addClient = addable.length ? `<div class="provenance-client-row provenance-client-add" data-provenance-row data-provenance-add>
      <label class="field-label" for="${t.id("add-host")}">add drafting client</label>
      <select${t.form} id="${t.id("add-host")}" name="${t.name("modelHost")}" data-provenance-host-select>${[
        `<option value="">(choose a drafting client)</option>`,
        ...addable.map(hostOption)
      ].join("")}</select>
      <label class="field-label" for="${t.id("add-model")}">model</label>
      <select${t.form} id="${t.id("add-model")}" name="${t.name("modelValue")}" data-provenance-field="model">${modelOptions(fields, "")}</select>
      ${USE_LAST}
    </div>` : "";
  return `${rows}
        ${addClaude}
        ${addClient}`;
}

/**
 * The collaboration select. `unset: true` offers "(not set)" while no mode
 * is chosen (an empty choice changes nothing, so it can't clear one).
 */
export function renderProvenanceCollaborationField(fields, options = {}) {
  if (!fields) return "";
  const t = target(options);
  const modes = [...(options.unset && !fields.collaboration ? [""] : []), ...(fields.collaborationOptions || [])];
  return `<div class="provenance-field">
        <label class="field-label" for="${t.id("collaboration")}">collaboration</label>
        <select${t.form} id="${t.id("collaboration")}" name="${t.name("collaboration")}">${modes.map(mode =>
          `<option value="${escapeHtml(mode)}"${mode === fields.collaboration ? " selected" : ""}>${escapeHtml(mode || "(not set)")}</option>`).join("")}</select>
      </div>`;
}

export function renderProvenanceReviewedByField(fields, options = {}) {
  if (!fields) return "";
  const t = target(options);
  return `<div class="provenance-field">
        <label class="field-label" for="${t.id("reviewedBy")}">Reviewed by</label>
        <input${t.form} type="text" id="${t.id("reviewedBy")}" name="${t.name("reviewedBy")}" value="${escapeHtml(fields.reviewedBy || "")}" placeholder="optional"${
          fields.reviewedByMax ? ` maxlength="${escapeHtml(fields.reviewedByMax)}"` : ""} autocomplete="name" size="32">
      </div>`;
}
