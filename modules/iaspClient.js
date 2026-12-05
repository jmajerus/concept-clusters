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
import { AUTHORING_SETTINGS } from "./authoringSettings.js";
import {
  AUTHORING_PROVENANCE_COLLABORATION,
  generativeHostKey,
  isClaudeFamilyContributor,
  listGenerativeContributorsForEdit,
  renderProvenanceL1
} from "./authoringProvenance.js";
import { applyProvenanceEditor } from "./draftReviewEdit.js";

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
  const summary = essayPanelSummary({ target, workingCopy, published });
  const latest = workingCopy?.document || published?.document;
  return latest ? { ...summary, credit: essayCreditSummary(latest) } : summary;
}

function knownGenerativeHosts(settings) {
  return [...new Set(Object.values(settings.hosts?.labels || {})
    .map(label => (typeof label?.system === "string" ? label.system.trim() : ""))
    .filter(Boolean))]
    .sort((a, b) => a.localeCompare(b));
}

function claudeCodeKey(settings) {
  return generativeHostKey(settings.hosts?.labels?.["claude-code"]?.system || "Claude Code", settings);
}

/**
 * The essay panel's credits: the byline as Concept Clusters derives it, and
 * the fields the editor sets (the same ones as a puzzle's provenance form).
 */
export function essayCreditSummary(document, settings = AUTHORING_SETTINGS) {
  const provenance = document?.provenance || null;
  const listed = listGenerativeContributorsForEdit(document, settings);
  const listedKeys = new Set(listed.map(row => generativeHostKey(row.host, settings)));
  const creditsClaude = listed.some(row => row.rowKey);
  return {
    byline: renderProvenanceL1(provenance, settings) || null,
    collaboration: provenance?.collaboration || "",
    collaborationOptions: [...AUTHORING_PROVENANCE_COLLABORATION],
    reviewedBy: provenance?.reviewedBy || "",
    // Drafting clients not credited yet, for an essay saved before stamping
    // or by a client the stamp couldn't name (as on a puzzle's form).
    addableAgents: knownGenerativeHosts(settings)
      .filter(host => !listedKeys.has(generativeHostKey(host, settings)))
      .filter(host => !(creditsClaude && isClaudeFamilyContributor(host, settings))),
    agents: listed.map(row => ({
      key: row.rowKey || row.host,
      host: row.host,
      model: row.model || "",
      // Claude rows say which Claude surface ran: only the editor knows Claude Code.
      ...(row.rowKey ? { claudeCode: generativeHostKey(row.host, settings) === claudeCodeKey(settings) } : {})
    }))
  };
}

/**
 * The essay panel's credit form, applied to an essay's provenance the way a
 * puzzle's provenance form is (applyProvenanceEditor): collaboration (which
 * credits the editor by name), reviewer, and each agent's model and surface.
 */
export function applyEssayCreditForm(provenance, body, { authorName, settings = AUTHORING_SETTINGS } = {}) {
  const text = value => (typeof value === "string" ? value : "");
  const agents = Array.isArray(body?.agents) ? body.agents.filter(a => text(a?.key).trim()) : [];
  // Adding a client goes the host-keyed way, which credits it if it isn't yet.
  const added = text(body?.addAgent?.host).trim()
    ? [{ key: text(body.addAgent.host).trim(), model: text(body.addAgent.model) }]
    : [];
  const form = {
    authorName,
    collaboration: text(body?.collaboration),
    reviewedBy: body?.reviewedBy === undefined ? undefined : text(body.reviewedBy),
    models: [...agents, ...added].map(a => ({ host: text(a.key).trim(), model: text(a.model).trim() })),
    reasonings: [],
    switches: [],
    claudeSurfaces: agents
      .filter(a => typeof a.claudeCode === "boolean")
      .map(a => ({ host: text(a.key).trim(), claudeCode: a.claudeCode })),
    addedClaudeRow: null,
    identifyHost: ""
  };
  return applyProvenanceEditor(provenance ? { provenance } : {}, form, settings).provenance || null;
}

function actorName(actor) {
  if (typeof actor?.name === "string" && actor.name.trim()) return actor.name.trim();
  return AUTHORING_SETTINGS.credit?.defaultAuthorName || "";
}

async function readJson(req, limit = 64_000) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) throw new Error("Request is too large.");
    chunks.push(Buffer.from(chunk));
  }
  const text = Buffer.concat(chunks).toString("utf8").trim();
  return text ? JSON.parse(text) : {};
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
      const body = await readJson(req);
      const workspace = await loadWorkspace();
      const essays = essayServiceFor(workspace, env);
      if (!essays) throw new EssaysUnavailableError();
      const { workingCopy, published } = await essays.get({ for: target, actor: workspace.actor });
      const latest = workingCopy?.document || published?.document;
      if (!latest) {
        send(404, "application/json; charset=utf-8", JSON.stringify({ credit: "failed", note: `No essay for ${target.kind} '${target.id}'.` }));
        return true;
      }
      const provenance = applyEssayCreditForm(latest.provenance, body, { authorName: actorName(workspace.actor) });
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
    if (writes) {
      // JSON, so the panel can show why; essays without iasp-mcp are unavailable, not broken.
      const unavailable = error instanceof EssaysUnavailableError;
      send(unavailable ? 503 : 500, "application/json; charset=utf-8",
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
