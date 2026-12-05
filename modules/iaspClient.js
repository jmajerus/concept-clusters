// iasp-mcp's Ghost tools, called over MCP from the LAN authoring server
// (modules/essays.js). Configured by IASP_MCP_URL, iasp-mcp's /mcp endpoint;
// unset, essays are unavailable.
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { EssaysUnavailableError, createEssayService, essayIdFor } from "./essays.js";
import { pendingDeferredStamps } from "./mcpClientIdentity.js";
import { stampsOfKind, summarizePendingStamps } from "./provenancePending.js";
import { isSameOriginRequest } from "./draftReviewSubmit.js";
import { syncEssayFromGhost } from "./ghostEssayLinks.js";
import { essayPanelSummary } from "./essayPanel.js";
import { authoringDatabaseUrl } from "./postgresPool.js";
import { AUTHORING_SETTINGS } from "./authoringSettings.js";
import { renderProvenanceL1 } from "./authoringProvenance.js";
import { DraftFieldError, applyProvenanceEditor, parseProvenanceEditorParams } from "./draftReviewEdit.js";
import { creditedAuthorName, provenanceFieldsSummary } from "./provenanceFieldsSummary.js";
import { readFormBody } from "./provenancePreview.js";
import { loadProvenanceModelOffers } from "./provenanceModelOffers.js";

function toolJson(result, name) {
  const text = result?.content?.filter(part => part.type === "text").map(part => part.text).join("\n") || "";
  if (result?.isError || !text) throw new Error(`iasp-mcp ${name} failed: ${text || "empty response"}`);
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`iasp-mcp ${name} answered something other than JSON: ${text.slice(0, 200)}`);
  }
}

/** iasp-mcp's Ghost tools, called over MCP. `url` is its /mcp endpoint. */
export function createIaspClient({ url }) {
  async function call(name, args) {
    const client = new Client({ name: "concept-clusters-essays", version: "1" });
    await client.connect(new StreamableHTTPClientTransport(new URL(url)));
    try {
      return toolJson(await client.callTool({ name, arguments: args }), name);
    } finally {
      await client.close();
    }
  }
  return {
    publishToGhost: args => call("publish_to_ghost", args),
    rerenderGhostPost: args => call("rerender_ghost_post", args),
    getGhostPost: args => call("get_ghost_post", args)
  };
}

export function iaspClientFromEnv(env = process.env) {
  const url = env.IASP_MCP_URL?.trim();
  return url ? createIaspClient({ url }) : null;
}


/**
 * The essay service for a LAN workspace, or null when it has no Postgres
 * content store. Without IASP_MCP_URL it still publishes a kept source when
 * Ghost publishes its post, but can't save or render essays.
 */
/**
 * The essay panel's summary for a catalogue or puzzle (modules/essayPanel.js),
 * or `{ available: false }` without the Postgres store. Reading needs no
 * iasp-mcp.
 */
export async function loadEssayPanelSummary({ contentDocuments, target, actor, env = process.env, draftStore = null }) {
  if (!contentDocuments || !authoringDatabaseUrl(env)) return { available: false };
  const essays = createEssayService({ contentDocuments, iasp: null });
  const [{ workingCopy, published }, stamps] = await Promise.all([
    essays.get({ for: target, actor }),
    // Saves whose credit provenance-mcp still owes (the stamp log is keyed
    // by essay id, like a draft's). A flag only: a failed read shows none.
    typeof draftStore?.listAssistanceStamps === "function"
      ? draftStore.listAssistanceStamps({ draftId: essayIdFor(target) }).catch(() => [])
      : []
  ]);
  const summary = {
    ...essayPanelSummary({ target, workingCopy, published }),
    pendingCredit: summarizePendingStamps(pendingDeferredStamps(stampsOfKind(stamps, { essay: true })))
  };
  const latest = workingCopy?.document || published?.document;
  if (!latest) return summary;
  // provenance-mcp's model suggestions; without them the model lists are empty.
  const modelOffers = await loadProvenanceModelOffers({ env }).catch(() => null);
  return { ...summary, credit: essayCreditSummary(latest, { modelOffers, actor }) };
}

/**
 * The essay panel's credits: the byline as Concept Clusters derives it, and
 * the provenance editor's fields (provenanceFields.js), as on a puzzle.
 */
export function essayCreditSummary(document, { settings = AUTHORING_SETTINGS, modelOffers = null, actor = null } = {}) {
  return {
    byline: renderProvenanceL1(document?.provenance || null, settings) || null,
    fields: provenanceFieldsSummary(document, { settings, modelOffers, actor })
  };
}

/**
 * The credits form's fields (form-encoded, as the puzzle page posts its
 * provenance), applied by the same applyProvenanceEditor. The editor named
 * is the signed-in one, never a posted name.
 */
export function applyEssayCreditForm(provenance, params, { authorName, settings = AUTHORING_SETTINGS } = {}) {
  const form = { ...parseProvenanceEditorParams(params), authorName };
  return applyProvenanceEditor(provenance ? { provenance } : {}, form, settings).provenance || null;
}

const ESSAY_ADMIN_PATH = /^\/admin\/essays\/(catalogue|puzzle)\/([a-z0-9]+(?:-[a-z0-9]+)*)\/(summary\.json|source\.md|sync|credit)$/;

/**
 * GET /admin/essays/<kind>/<id>/summary.json: the essay panel's summary
 * (catalogueStudio.js fetches it). GET …/source.md: the IASP source, the
 * working copy's (else the published one's), for reading. Read-only.
 */
export async function handleEssayAdminRequest(req, res, { loadWorkspace, env = process.env }) {
  const match = ESSAY_ADMIN_PATH.exec(new URL(req.url, "http://local").pathname);
  if (!match) return false;
  const writes = match[3] === "sync" || match[3] === "credit";
  const method = writes ? "POST" : "GET";
  if (req.method !== method) {
    res.writeHead(405, { Allow: method }).end();
    return true;
  }
  const target = { kind: match[1], id: match[2] };
  const send = (status, type, body) => {
    res.writeHead(status, { "Content-Type": type, "Cache-Control": "no-store" });
    res.end(body);
  };
  try {
    if (writes && !isSameOriginRequest({ origin: req.headers?.origin, referer: req.headers?.referer, host: req.headers?.host })) {
      send(403, "application/json; charset=utf-8", JSON.stringify({ [match[3]]: "refused", note: "Cross-origin request." }));
      return true;
    }
    if (match[3] === "credit") {
      const params = await readFormBody(req);
      const workspace = await loadWorkspace();
      const essays = essayServiceFor(workspace, env);
      if (!essays) throw new EssaysUnavailableError();
      const { workingCopy, published } = await essays.get({ for: target, actor: workspace.actor });
      const latest = workingCopy?.document || published?.document;
      if (!latest) {
        send(404, "application/json; charset=utf-8", JSON.stringify({ credit: "failed", note: `No essay for ${target.kind} '${target.id}'.` }));
        return true;
      }
      const provenance = applyEssayCreditForm(latest.provenance, params, { authorName: creditedAuthorName(workspace.actor) });
      const { essay } = await essays.setProvenance({ for: target, provenance, actor: workspace.actor });
      console.log(`[essay] credits for ${essay.id} saved; Ghost draft rendered again`);
      send(200, "application/json; charset=utf-8", JSON.stringify({
        credit: "saved", byline: renderProvenanceL1(provenance, AUTHORING_SETTINGS) || null, revision: essay.revision
      }));
      return true;
    }
    if (match[3] === "sync") {
      const workspace = await loadWorkspace();
      const essays = essayServiceFor(workspace, env);
      if (!essays) {
        send(503, "application/json; charset=utf-8", JSON.stringify({ sync: "unavailable", note: new EssaysUnavailableError().message }));
        return true;
      }
      const result = await syncEssayFromGhost({
        contentDocuments: workspace.contentDocuments,
        puzzleDrafts: workspace.draftRepository,
        actor: workspace.actor,
        essays
      }, target);
      for (const r of result.results || []) {
        console.log(`[ghost essay] sync ${r.action} → ${r.kind} ${r.id}: ${r.error ? `failed: ${r.error}` : r.essay || `published ${r.published}`}`);
      }
      send(result.sync === "failed" ? 500 : 200, "application/json; charset=utf-8", JSON.stringify(result));
      return true;
    }
    const workspace = await loadWorkspace();
    if (match[3] === "summary.json") {
      const summary = await loadEssayPanelSummary({
        contentDocuments: workspace.contentDocuments, target, actor: workspace.actor, env,
        draftStore: workspace.draftStore
      });
      send(200, "application/json; charset=utf-8", JSON.stringify(summary));
      return true;
    }
    const essays = essayServiceFor(workspace, env);
    const essay = essays && await essays.get({ for: target, actor: workspace.actor });
    const source = essay?.workingCopy?.document.source ?? essay?.published?.document.source;
    if (source === undefined) send(404, "text/plain; charset=utf-8", `No essay source is kept for ${target.kind} '${target.id}'.\n`);
    else send(200, "text/markdown; charset=utf-8", source);
  } catch (error) {
    if (writes) {
      // JSON, so the panel can show why; essays without iasp-mcp are unavailable, not broken.
      // A refused credit (no name to credit you by, a part that doesn't fit) is the form's, not the server's.
      const unavailable = error instanceof EssaysUnavailableError;
      send(unavailable ? 503 : error instanceof DraftFieldError ? 400 : 500, "application/json; charset=utf-8",
        JSON.stringify({ [match[3]]: unavailable ? "unavailable" : "failed", note: error.message }));
    } else {
      send(500, "text/plain; charset=utf-8", `${error.message}\n`);
    }
  }
  return true;
}

export function essayServiceFor(workspace, env = process.env) {
  // Essays live only in Postgres; a D1 workspace has none.
  if (!workspace?.contentDocuments || !authoringDatabaseUrl(env)) return null;
  return createEssayService({
    contentDocuments: workspace.contentDocuments,
    puzzleDrafts: workspace.draftRepository || null,
    iasp: iaspClientFromEnv(env)
  });
}
