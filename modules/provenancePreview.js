// POST /admin/provenance/preview: what a provenance editor's fields
// (provenanceFields.js) would make of a provenance, before Save. The puzzle
// page and the essay panel post their fields here as they change, with the
// provenance as saved; the answer is the "current" and "byline (derived)"
// lines. It is the same parser and applyProvenanceEditor as Save, and saves
// nothing, so the preview can't say anything Save wouldn't.
import { AUTHORING_SETTINGS } from "./authoringSettings.js";
import { renderProvenanceL1, renderProvenanceL2 } from "./authoringProvenance.js";
import { applyProvenanceEditor, parseProvenanceEditorParams } from "./draftReviewEdit.js";
import { isSameOriginRequest } from "./draftReviewSubmit.js";
import { creditedAuthorName } from "./provenanceFieldsSummary.js";
import { PROVENANCE_PREVIEW_PATH } from "./provenanceFields.js";

/** A form-encoded request body. */
export async function readFormBody(req, limit = 64_000) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) throw new Error("Request is too large.");
    chunks.push(Buffer.from(chunk));
  }
  return new URLSearchParams(Buffer.concat(chunks).toString("utf8"));
}

function lines(provenance, settings) {
  return {
    current: renderProvenanceL2(provenance, settings) || "",
    byline: renderProvenanceL1(provenance, settings) || ""
  };
}

/**
 * The preview for posted fields: { current, byline, saved } (saved: the
 * lines are the saved provenance's), or { error } when Save would refuse.
 */
export function previewProvenance(params, { actor = null, settings = AUTHORING_SETTINGS } = {}) {
  let saved = null;
  try {
    saved = JSON.parse(params.get("provenance") || "null");
  } catch {
    return { error: "The saved provenance didn't come with the fields." };
  }
  if (saved !== null && (typeof saved !== "object" || Array.isArray(saved))) {
    return { error: "The saved provenance didn't come with the fields." };
  }
  const form = { ...parseProvenanceEditorParams(params), authorName: creditedAuthorName(actor, settings) };
  try {
    const next = applyProvenanceEditor(saved ? { provenance: saved } : {}, form, settings).provenance || null;
    const before = lines(saved, settings);
    const after = lines(next, settings);
    return { ...after, saved: after.current === before.current && after.byline === before.byline };
  } catch (error) {
    return { error: error.message };
  }
}

export async function handleProvenancePreviewRequest(req, res, { loadWorkspace }) {
  if (new URL(req.url, "http://local").pathname !== PROVENANCE_PREVIEW_PATH) return false;
  const send = (status, body) => {
    res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
    res.end(JSON.stringify(body));
  };
  if (req.method !== "POST") {
    res.writeHead(405, { Allow: "POST" }).end();
    return true;
  }
  if (!isSameOriginRequest({ origin: req.headers?.origin, referer: req.headers?.referer, host: req.headers?.host })) {
    send(403, { error: "Cross-origin request." });
    return true;
  }
  try {
    const params = await readFormBody(req);
    const workspace = await loadWorkspace();
    send(200, previewProvenance(params, { actor: workspace?.actor || null }));
  } catch (error) {
    send(500, { error: error.message });
  }
  return true;
}
