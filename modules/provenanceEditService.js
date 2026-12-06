// The provenance editor's server side: provenance-mcp owns the editor's
// rules (POST /api/edit) and the element (GET /elements/provenance-editor.js);
// this server proxies both under /admin/provenance/, adding what only it
// knows (who "you" are, from sign-in) and Concept Clusters' credit options.
// On Save it sends the posted fields with the provenance it has *stored*,
// never one the browser carried, and keeps what the service returns.
//
// Saving never needs the service (the rule for every save): an untouched
// editor posts nothing, and fields that can't reach the service leave the
// stored provenance as it is, so the rest of the form is saved and the page
// says the provenance change wasn't. A refusal (422) stops the save.
import { AUTHORING_SETTINGS, defaultAuthorName } from "./authoringSettings.js";
import { isSameOriginRequest } from "./draftReviewSubmit.js";
import {
  PROVENANCE_EDIT_PATH,
  PROVENANCE_EDITOR_FIELD,
  PROVENANCE_EDITOR_SCRIPT_PATH
} from "./provenanceEditorElement.js";

const DEFAULT_TIMEOUT_MS = 4000;
const SCRIPT_CACHE_MS = 10 * 60 * 1000;
const BODY_LIMIT = 256_000;

/**
 * Concept Clusters' credit options for /api/edit: models folded into the
 * name as labels (as stamping stores them), an unspecified mixed mode reads
 * as AI-primary, reasoning and switch suffixes in byline names, and one
 * Claude entry for the Claude family.
 */
export const CC_EDIT_OPTIONS = Object.freeze({
  modelForm: "label",
  mixedDefault: "aiPrimary",
  suffixes: true,
  collapseFamilies: true,
  // Rows the editor writes carry an explicit kind (human or generative).
  storeKind: true
});

/**
 * The name the signed-in editor is credited by: sign-in's display name,
 * else AUTHORING_AUTHOR_NAME (defaultAuthorName), else none.
 */
export function creditedAuthorName(actor, settings = AUTHORING_SETTINGS) {
  if (typeof actor?.name === "string" && actor.name.trim()) return actor.name.trim();
  return defaultAuthorName(settings) || "";
}

function serviceRoot(env) {
  const configured = typeof env?.PROVENANCE_MCP_URL === "string" ? env.PROVENANCE_MCP_URL.trim() : "";
  if (!configured || configured === "off") return null;
  try {
    return new URL(configured).href;
  } catch {
    // A malformed setting reads as no service: edits are unavailable, saves go on.
    return null;
  }
}

/**
 * The client for provenance-mcp's editor endpoints, or null when this server
 * has no PROVENANCE_MCP_URL (every edit is then "unavailable").
 */
export function provenanceEditClientFromEnv(env = process.env, { fetch: fetchImpl = globalThis.fetch, timeoutMs = DEFAULT_TIMEOUT_MS } = {}) {
  const root = serviceRoot(env);
  if (!root) return null;
  const editUrl = new URL("/api/edit", root).href;
  const scriptUrl = new URL("/elements/provenance-editor.js", root).href;
  return {
    /** /api/edit's answer as { status, body }; throws when the service doesn't answer. */
    async edit({ provenance = null, fields = {}, authorName = "" }) {
      const response = await fetchImpl(editUrl, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ provenance, fields, options: { ...CC_EDIT_OPTIONS, authorName } }),
        signal: AbortSignal.timeout(timeoutMs)
      });
      let body = null;
      try {
        body = await response.json();
      } catch {
        body = null;
      }
      return { status: response.status, body };
    },
    async script() {
      const response = await fetchImpl(scriptUrl, { signal: AbortSignal.timeout(timeoutMs) });
      if (!response.ok) throw new Error(`provenance-mcp answered ${response.status} for the editor element`);
      return response.text();
    }
  };
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

/** The editor's posted fields, or undefined when it was left untouched. */
export function postedProvenanceFields(params, name = PROVENANCE_EDITOR_FIELD) {
  const raw = params.get(name);
  if (raw == null || raw === "") return undefined;
  let fields;
  try {
    fields = JSON.parse(raw);
  } catch {
    return { invalid: true };
  }
  return fields && typeof fields === "object" && !Array.isArray(fields) ? fields : { invalid: true };
}

/**
 * Apply an editor's fields to stored provenance through the service:
 *   { outcome: "untouched" }             nothing posted
 *   { outcome: "applied", provenance }    the service's result (null: none)
 *   { outcome: "refused", message }       the service refused the edit (422) or the post was malformed
 *   { outcome: "unavailable" }            no service, no answer, or not an /api/edit answer
 */
export async function applyProvenanceFields({ provenance = null, fields, authorName = "", client }) {
  if (fields === undefined) return { outcome: "untouched" };
  if (fields.invalid) return { outcome: "refused", message: "The provenance editor's fields could not be read." };
  if (!client) return { outcome: "unavailable" };
  let answer;
  try {
    answer = await client.edit({ provenance, fields, authorName });
  } catch {
    return { outcome: "unavailable" };
  }
  if (answer.status === 200 && isPlainObject(answer.body) && "provenance" in answer.body) {
    return { outcome: "applied", provenance: answer.body.provenance ?? null, changed: answer.body.changed === true };
  }
  if (answer.status === 422 || answer.status === 400) {
    return { outcome: "refused", message: answer.body?.error?.message || answer.body?.error || "The provenance edit was refused." };
  }
  return { outcome: "unavailable" };
}

/** A URL-encoded form body, refused past `limit` bytes (the essay credit form). */
export async function readBoundedForm(req, limit = BODY_LIMIT) {
  return new URLSearchParams((await readBoundedBody(req, limit)).toString("utf8"));
}

async function readBoundedBody(req, limit) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) throw new RequestTooLargeError();
    chunks.push(Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
}

export class RequestTooLargeError extends Error {
  constructor() {
    super("Request is too large.");
    this.name = "RequestTooLargeError";
  }
}

async function readJsonBody(req) {
  return JSON.parse((await readBoundedBody(req, BODY_LIMIT)).toString("utf8") || "null");
}

/**
 * GET /admin/provenance/editor.js: the element, from the service (kept for
 * a while, so a page loaded during an outage still gets it and shows its
 * unavailable state). POST /admin/provenance/edit: the element's live
 * preview, forwarded to /api/edit with "you" and CC's options added. An
 * outage answers 503, which the element reads as no answer, not a refusal.
 */
export function createProvenanceEditorHandler({ loadWorkspace, env = process.env, fetch: fetchImpl = globalThis.fetch } = {}) {
  let cached = null;
  return async function handleProvenanceEditorRequest(req, res) {
    const path = new URL(req.url, "http://local").pathname;
    if (path !== PROVENANCE_EDITOR_SCRIPT_PATH && path !== PROVENANCE_EDIT_PATH) return false;
    const client = provenanceEditClientFromEnv(env, { fetch: fetchImpl });
    const sendJson = (status, body) => {
      res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
      res.end(JSON.stringify(body));
    };
    if (path === PROVENANCE_EDITOR_SCRIPT_PATH) {
      if (req.method !== "GET") {
        res.writeHead(405, { Allow: "GET" }).end();
        return true;
      }
      try {
        if (!client) throw new Error("no provenance service configured");
        if (!cached || Date.now() - cached.at > SCRIPT_CACHE_MS) {
          cached = { text: await client.script(), at: Date.now() };
        }
      } catch (error) {
        if (!cached) {
          res.writeHead(503, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
          res.end(`The provenance editor is unavailable: ${error.message}\n`);
          return true;
        }
      }
      res.writeHead(200, { "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "no-store" });
      res.end(cached.text);
      return true;
    }
    if (req.method !== "POST") {
      res.writeHead(405, { Allow: "POST" }).end();
      return true;
    }
    if (!isSameOriginRequest({ origin: req.headers?.origin, referer: req.headers?.referer, host: req.headers?.host })) {
      sendJson(403, { error: { code: "crossOrigin", message: "Cross-origin request." } });
      return true;
    }
    let body;
    try {
      body = await readJsonBody(req);
    } catch {
      sendJson(400, { error: { code: "badRequest", message: "The body must be JSON." } });
      return true;
    }
    if (!client) {
      sendJson(503, { error: { code: "unavailable", message: "No provenance service is configured." } });
      return true;
    }
    try {
      const workspace = await loadWorkspace();
      const answer = await client.edit({
        provenance: body?.provenance ?? null,
        fields: body?.fields ?? {},
        authorName: creditedAuthorName(workspace?.actor || null)
      });
      // Only /api/edit's own answers pass through; anything else is an outage.
      if ([200, 400, 422].includes(answer.status) && answer.body) sendJson(answer.status, answer.body);
      else sendJson(503, { error: { code: "unavailable", message: `The provenance service answered ${answer.status}.` } });
    } catch (error) {
      sendJson(503, { error: { code: "unavailable", message: error.message } });
    }
    return true;
  };
}
