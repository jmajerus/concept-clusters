// provenance-mcp's <provenance-editor> element, as Concept Clusters mounts it:
// on the puzzle page (inside the working-copy form) and in the essay panel
// (its own credits form). The element and its rules live in provenance-mcp;
// this server proxies both (provenanceEditService.js), so the browser never
// talks to the service directly, and the element posts one JSON field, under
// its name, only once the editor has changed something.
//
// No imports: this module is loaded by the browser too (catalogueStudio.js
// draws the essay panel there).

export const PROVENANCE_EDITOR_SCRIPT_PATH = "/admin/provenance/editor.js";
export const PROVENANCE_EDIT_PATH = "/admin/provenance/edit";
/** The form field the element posts its edit under. */
export const PROVENANCE_EDITOR_FIELD = "provenance_fields";

/** Shown only until the element loads: it has no default slot, so once upgraded this never renders. */
export const PROVENANCE_EDITOR_NOT_LOADED =
  "The provenance editor hasn't loaded, so provenance can't be edited right now.";

export const PROVENANCE_NO_NAME_MESSAGE =
  "No name to credit you by: sign in with a display name, or set AUTHORING_AUTHOR_NAME on the server.";

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[char]);
}

/**
 * The element for one stored provenance. `form` names the form it posts in
 * when it sits outside it (the puzzle page). Slots, as the element defines
 * them: `intro` above the rows, `notes` below, `unavailable` in place of the
 * editor while the service is down (the read-only lines, say). Each is HTML
 * the caller has escaped. They're emitted in the element's unavailable-view
 * order, so a page whose script never loads (an outage on first load) reads
 * the same as the element's own unavailable state, with the unslotted
 * not-loaded line standing in for its message.
 */
export function renderProvenanceEditor({
  provenance = null,
  form = "",
  name = PROVENANCE_EDITOR_FIELD,
  intro = "",
  notes = "",
  unavailable = "",
  unavailableMessage = ""
} = {}) {
  const slot = (slotName, html, tag = "div") => html ? `<${tag} slot="${slotName}">${html}</${tag}>` : "";
  return `<provenance-editor name="${escapeHtml(name)}" endpoint="${PROVENANCE_EDIT_PATH}"${
    form ? ` form="${escapeHtml(form)}"` : ""} provenance="${escapeHtml(JSON.stringify(provenance ?? null))}"
    no-name-message="${escapeHtml(PROVENANCE_NO_NAME_MESSAGE)}"${
    unavailableMessage ? ` unavailable-message="${escapeHtml(unavailableMessage)}"` : ""}>
    ${slot("intro", intro)}<p class="meta" role="status">${escapeHtml(PROVENANCE_EDITOR_NOT_LOADED)}</p>${
    slot("unavailable", unavailable)}${slot("notes", notes)}
  </provenance-editor>`;
}

/** The read-only lines CC derives from stored provenance: shown while the service is down. */
export function renderStoredProvenanceLines({ current = "", byline = "" } = {}) {
  return [
    current ? `<p class="meta"><strong>current:</strong> ${escapeHtml(current)}</p>` : "",
    byline ? `<p class="meta"><strong>byline (derived):</strong> ${escapeHtml(byline)}</p>` : ""
  ].filter(Boolean).join("") || `<p class="meta">No provenance is recorded.</p>`;
}

/** Load the element once, in the browser (a page drawn after load: the catalogue editor). */
export function loadProvenanceEditor() {
  if (!globalThis.customElements || globalThis.customElements.get("provenance-editor")) return;
  import(PROVENANCE_EDITOR_SCRIPT_PATH).catch(() => {
    // Service down: the unavailable slot's lines are what shows.
  });
}
