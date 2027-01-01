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
import { essaysInPublisher, publisherClientFromEnv } from "./publisherClient.js";
import { createPublisherEssayService } from "./publisherEssays.js";
import { authoringAdminNav, authoringAdminPage } from "./authoringAdminIndex.js";
import { renderProvenanceL1, renderProvenanceL2 } from "./authoringProvenance.js";
import {
  applyProvenanceFields,
  creditedAuthorName,
  postedProvenanceFields,
  provenanceEditClientFromEnv,
  readBoundedForm,
  RequestTooLargeError
} from "./provenanceEditService.js";

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[char]);
}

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
 * The essay panel's summary for a catalogue or puzzle (modules/essayPanel.js),
 * or `{ available: false }` without the Postgres store. Reading needs no
 * iasp-mcp. Essays in the publishing app are read from there, and the summary
 * says so when it can't be reached.
 */
export async function loadEssayPanelSummary({ contentDocuments, target, actor, env = process.env, draftStore = null }) {
  const service = essayServiceFor({ contentDocuments }, env);
  if (!service) return { available: false };
  if (service.inPublisher) return service.summary({ for: target, actor });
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
  return { ...summary, credit: essayCreditSummary(latest) };
}

/**
 * The essay panel's credits: the stored provenance, which the panel's
 * <provenance-editor> edits, and the lines Concept Clusters derives from it
 * (the byline, and what shows while provenance-mcp is down).
 */
export function essayCreditSummary(document) {
  const provenance = document?.provenance || null;
  return {
    provenance,
    current: renderProvenanceL2(provenance) || null,
    byline: renderProvenanceL1(provenance) || null
  };
}

const ESSAY_ADMIN_PATH = /^\/admin\/essays\/(catalogue|puzzle)\/([a-z0-9]+(?:-[a-z0-9]+)*)\/(summary\.json|source\.md|sync|credit)$/;

/**
 * /admin/essays, when the publishing app keeps the essays: those that match no
 * catalogue or puzzle here, which nobody would otherwise notice.
 */
export function renderUnmatchedEssays({ total, unmatched, problem = null }) {
  const rows = (unmatched || []).map(essay => `<tr>
      <td><a href="${escapeHtml(essay.pageUrl)}" target="_blank" rel="noopener">${escapeHtml(essay.title)} ↗</a><br><span class="meta">${escapeHtml(essay.name)}</span></td>
      <td>${escapeHtml(essay.reason)}</td>
      <td>${escapeHtml(String(essay.savedAt || "").slice(0, 10))}</td></tr>`).join("");
  return authoringAdminPage("Essays", `<h1>Essays</h1>
    <p class="meta">${authoringAdminNav()}</p>
    ${problem
      ? `<p><strong>The essays can't be listed.</strong> ${escapeHtml(problem)}</p>`
      : rows
        ? `<p>${unmatched.length} of ${total} essays in the publishing app can't be linked to anything here. Open one there to change what it is for.</p>
    <table><thead><tr><th>Essay</th><th>Why</th><th>Last saved</th></tr></thead><tbody>${rows}</tbody></table>`
        : `<p>Every essay in the publishing app (${total}) has its catalogue or puzzle here.</p>`}`);
}

/**
 * GET /admin/essays/<kind>/<id>/summary.json: the essay panel's summary
 * (catalogueStudio.js fetches it). GET …/source.md: the IASP source, the
 * working copy's (else the published one's), for reading. Read-only.
 */
export async function handleEssayAdminRequest(req, res, {
  loadWorkspace,
  env = process.env,
  // provenance-mcp's editor endpoint (provenanceEditService.js); a test passes its own.
  provenanceEdits = currentEnv => provenanceEditClientFromEnv(currentEnv)
}) {
  const { pathname } = new URL(req.url, "http://local");
  if (pathname === "/admin/essays" && essaysInPublisher(env)) {
    if (req.method !== "GET") {
      res.writeHead(405, { Allow: "GET" }).end();
      return true;
    }
    const workspace = await loadWorkspace();
    const essays = essayServiceFor(workspace, env);
    const list = essays
      ? await essays.unmatched({ actor: workspace.actor }).catch(error => ({ problem: error.message }))
      : { problem: new EssaysUnavailableError().message };
    res.writeHead(list.problem ? 503 : 200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
    res.end(renderUnmatchedEssays(list));
    return true;
  }
  const match = ESSAY_ADMIN_PATH.exec(pathname);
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
      const params = await readBoundedForm(req);
      const workspace = await loadWorkspace();
      const essays = essayServiceFor(workspace, env);
      if (!essays) throw new EssaysUnavailableError();
      if (essays.inPublisher) {
        send(409, "application/json; charset=utf-8", JSON.stringify({ credit: "refused", note: "Essays are in the publishing app now. Change the credit there." }));
        return true;
      }
      const { workingCopy, published } = await essays.get({ for: target, actor: workspace.actor });
      const latest = workingCopy?.document || published?.document;
      if (!latest) {
        send(404, "application/json; charset=utf-8", JSON.stringify({ credit: "failed", note: `No essay for ${target.kind} '${target.id}'.` }));
        return true;
      }
      // The editor's fields, applied by provenance-mcp to the credits stored
      // here. Credits are all this form saves, so no answer saves nothing.
      const edit = await applyProvenanceFields({
        provenance: latest.provenance ?? null,
        fields: postedProvenanceFields(params),
        authorName: creditedAuthorName(workspace.actor),
        client: provenanceEdits(env)
      });
      if (edit.outcome !== "applied") {
        const [status, note] = {
          untouched: [200, "Nothing changed."],
          refused: [400, edit.message],
          unavailable: [503, "The provenance service didn't answer; the credits are unchanged. Try again once it is back."]
        }[edit.outcome];
        send(status, "application/json; charset=utf-8", JSON.stringify({ credit: edit.outcome, note }));
        return true;
      }
      const provenance = edit.provenance;
      // Only onto the essay as read: credits saved meanwhile aren't overwritten.
      const { essay } = await essays.setProvenance({
        for: target, provenance, actor: workspace.actor, expectedRevision: workingCopy?.revision ?? null
      });
      console.log(`[essay] credits for ${essay.id} saved; Ghost draft rendered again`);
      send(200, "application/json; charset=utf-8", JSON.stringify({
        credit: "saved", byline: renderProvenanceL1(provenance) || null, revision: essay.revision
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
    const source = essays?.inPublisher ? essay?.source : essay?.workingCopy?.document.source ?? essay?.published?.document.source;
    if (source === undefined) send(404, "text/plain; charset=utf-8", `No essay source is kept for ${target.kind} '${target.id}'.\n`);
    else send(200, "text/markdown; charset=utf-8", source);
  } catch (error) {
    if (writes) {
      // JSON, so the panel can show why; essays without iasp-mcp are unavailable, not broken.
      // Credits saved meanwhile (the essay changed since it was read) are a conflict, not a failure.
      const unavailable = error instanceof EssaysUnavailableError;
      send(unavailable ? 503 : error?.name === "DraftConflictError" ? 409 : error instanceof RequestTooLargeError ? 413 : 500, "application/json; charset=utf-8",
        JSON.stringify({ [match[3]]: unavailable ? "unavailable" : "failed", note: error.message }));
    } else {
      send(500, "text/plain; charset=utf-8", `${error.message}\n`);
    }
  }
  return true;
}

/**
 * The essay service for a LAN workspace, or null when it has no Postgres
 * content store. With ESSAY_PUBLISHER_URL, essays are in the publishing app
 * (`inPublisher`), and that service has no setProvenance, publishFromGhost or
 * rerender: the app does what those did. Without it they are kept here, and
 * without IASP_MCP_URL too, a kept source is still published when Ghost
 * publishes its post, but essays can't be saved or rendered.
 */
export function essayServiceFor(workspace, env = process.env) {
  // Essays live only in Postgres; a D1 workspace has none.
  if (!workspace?.contentDocuments || !authoringDatabaseUrl(env)) return null;
  const publisher = publisherClientFromEnv(env);
  if (publisher) {
    return createPublisherEssayService({
      publisher,
      contentDocuments: workspace.contentDocuments,
      puzzleDrafts: workspace.draftRepository || null,
      iasp: iaspClientFromEnv(env)
    });
  }
  return createEssayService({
    contentDocuments: workspace.contentDocuments,
    puzzleDrafts: workspace.draftRepository || null,
    iasp: iaspClientFromEnv(env)
  });
}
