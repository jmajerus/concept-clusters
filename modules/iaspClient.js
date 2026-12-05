// iasp-mcp's Ghost tools, called over MCP from the LAN authoring server
// (modules/essays.js). Configured by IASP_MCP_URL, iasp-mcp's /mcp endpoint;
// unset, essays are unavailable.
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { EssaysUnavailableError, createEssayService } from "./essays.js";
import { isSameOriginRequest } from "./draftReviewSubmit.js";
import { syncEssayFromGhost } from "./ghostEssayLinks.js";
import { essayPanelSummary } from "./essayPanel.js";
import { authoringDatabaseUrl } from "./postgresPool.js";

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
export async function loadEssayPanelSummary({ contentDocuments, target, actor, env = process.env }) {
  if (!contentDocuments || !authoringDatabaseUrl(env)) return { available: false };
  const essays = createEssayService({ contentDocuments, iasp: null });
  const { workingCopy, published } = await essays.get({ for: target, actor });
  return essayPanelSummary({ target, workingCopy, published });
}

const ESSAY_ADMIN_PATH = /^\/admin\/essays\/(catalogue|puzzle)\/([a-z0-9]+(?:-[a-z0-9]+)*)\/(summary\.json|source\.md|sync)$/;

/**
 * GET /admin/essays/<kind>/<id>/summary.json: the essay panel's summary
 * (catalogueStudio.js fetches it). GET …/source.md: the IASP source, the
 * working copy's (else the published one's), for reading. Read-only.
 */
export async function handleEssayAdminRequest(req, res, { loadWorkspace, env = process.env }) {
  const match = ESSAY_ADMIN_PATH.exec(new URL(req.url, "http://local").pathname);
  if (!match) return false;
  const method = match[3] === "sync" ? "POST" : "GET";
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
    if (match[3] === "sync") {
      if (!isSameOriginRequest({ origin: req.headers?.origin, referer: req.headers?.referer, host: req.headers?.host })) {
        send(403, "application/json; charset=utf-8", JSON.stringify({ sync: "refused", note: "Cross-origin request." }));
        return true;
      }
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
        contentDocuments: workspace.contentDocuments, target, actor: workspace.actor, env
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
    if (match[3] === "sync") {
      // JSON, so the panel can show why; essays without iasp-mcp are unavailable, not broken.
      const unavailable = error instanceof EssaysUnavailableError;
      send(unavailable ? 503 : 500, "application/json; charset=utf-8",
        JSON.stringify({ sync: unavailable ? "unavailable" : "failed", note: error.message }));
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
