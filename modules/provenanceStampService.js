// Client for provenance-mcp's stamping service (POST /api/stamp,
// POST /api/identify for a lookup that writes no stamp, and POST /api/probes
// to relay a stdio probe_mcp_client record).
//
// provenance-mcp owns client identification (the generative-systems match
// table) and the contributor upsert. Concept Clusters keeps its own credit
// policy (creditWorthy), the draft_assistance_stamps audit, and the editors.
// See provenance-mcp docs/DESIGN.md, "Stamping service".
//
// Only the LAN authoring server makes this call: the public Worker answers
// 410 at /mcp, so MCP always terminates on the LAN.

export const PROVENANCE_STAMP_APP = "concept-clusters";
const DEFAULT_TIMEOUT_MS = 2000;
// Codex puts its model and reasoning effort here. The service reads no other
// _meta value, so no other value is sent.
const CODEX_TURN_METADATA = "x-codex-turn-metadata";

// The last call any stamping client in this process made, for /admin. A
// client is built per request, so this lives at module level.
const lastServiceCall = { at: null, ok: null, error: null };

/** Test hook: forget the last call. */
export function resetStampServiceCallStatus() {
  Object.assign(lastServiceCall, { at: null, ok: null, error: null });
}

// Node's fetch says only "fetch failed"; the cause names the network error
// (ECONNREFUSED, ENOTFOUND, a timeout).
function describeError(error) {
  if (!(error instanceof Error)) return String(error);
  const cause = error.cause;
  const detail = cause instanceof Error ? (cause.code ? `${cause.code}: ${cause.message}` : cause.message) : null;
  return detail && detail !== error.message ? `${error.message} (${detail})` : error.message;
}

function text(value) {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function plainObject(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : null;
}

export function mcpClientInfo(ctx, server) {
  const envelopeInfo =
    ctx?.mcpReq?.envelope?.["io.modelcontextprotocol/clientInfo"] || null;
  const version = typeof server?.server?.getClientVersion === "function"
    ? server.server.getClientVersion()
    : null;
  return envelopeInfo || version || null;
}

/**
 * The client-describing part of an MCP call, as the service's Frame type
 * expects it. Never carries the user: no Access subject, email, session id,
 * IP, or request content.
 */
export function buildStampFrame({ ctx = null, server = null, actor = null } = {}) {
  const info = plainObject(mcpClientInfo(ctx, server));
  const meta = plainObject(ctx?.mcpReq?._meta);
  const userAgent = text(ctx?.http?.req?.headers?.get?.("user-agent"));
  const turn = plainObject(meta?.[CODEX_TURN_METADATA]);
  const oauth = plainObject(actor?.oauth);
  const clientInfo = info
    ? Object.fromEntries(
      ["name", "title", "version", "model"]
        .map(key => [key, text(info[key])])
        .filter(([, value]) => value)
    )
    : null;
  return {
    ...(clientInfo && Object.keys(clientInfo).length ? { clientInfo } : {}),
    ...(userAgent ? { userAgent } : {}),
    ...(meta ? { metaKeys: Object.keys(meta) } : {}),
    ...(turn ? { meta: { [CODEX_TURN_METADATA]: turn } } : {}),
    ...(oauth && (text(oauth.clientId) || text(oauth.redirectUri))
      ? {
        oauth: {
          ...(text(oauth.clientId) ? { clientId: text(oauth.clientId) } : {}),
          ...(text(oauth.redirectUri) ? { redirectUri: text(oauth.redirectUri) } : {})
        }
      }
      : {})
  };
}

/** What the client called itself, from a frame, for an audit row the service never saw. */
export function frameClientName(frame) {
  return text(frame?.clientInfo?.name) || text(frame?.clientInfo?.title) ||
    text(frame?.userAgent);
}

// baseUrl is the service root, e.g. http://provenance-mcp.localdomain:8000.
export function createProvenanceStampService({
  baseUrl,
  fetch: fetchImpl = globalThis.fetch,
  timeoutMs = DEFAULT_TIMEOUT_MS
} = {}) {
  if (!text(baseUrl)) throw new Error("provenance-mcp baseUrl is required");
  if (typeof fetchImpl !== "function") throw new Error("fetch is required");
  const url = new URL("/api/stamp", baseUrl).href;
  const identifyUrl = new URL("/api/identify", baseUrl).href;
  const probeUrl = new URL("/api/probes", baseUrl).href;
  async function post(target, body) {
    try {
      const response = await fetchImpl(target, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(timeoutMs)
      });
      if (!response.ok) {
        throw new Error(`provenance stamp service answered ${response.status}`);
      }
      const result = await response.json();
      Object.assign(lastServiceCall, { at: new Date().toISOString(), ok: true, error: null });
      return result;
    } catch (error) {
      Object.assign(lastServiceCall, {
        at: new Date().toISOString(),
        ok: false,
        error: describeError(error)
      });
      throw error;
    }
  }
  return {
    url,
    identifyUrl,
    probeUrl,
    // A stdio probe_mcp_client record (mcpClientProbe.js), relayed into the
    // service's probe store because a stdio client cannot reach it.
    async probe(record) {
      return post(probeUrl, { probe: record, transport: "stdio", via: PROVENANCE_STAMP_APP });
    },
    // Who the frame is, with no provenance and no stamp row. An unrecognized
    // name still reaches the service's sightings queue, except with
    // observe: false: a replay re-asking about a frame the service already
    // saw, whose answer then carries the name's `sighting.status`.
    async identify({ frame = {}, observe = true } = {}) {
      const result = await post(identifyUrl, { frame, ...(observe === false ? { observe: false } : {}) });
      if (!plainObject(result?.client)) {
        throw new Error("provenance identify returned no client");
      }
      return result;
    },
    async stamp({ tool = null, creditWorthy, provenance = null, frame = {} }) {
      const result = await post(url, {
        app: PROVENANCE_STAMP_APP,
        ...(tool ? { tool } : {}),
        creditWorthy: Boolean(creditWorthy),
        mixedDefault: "aiPrimary",
        modelForm: "label",
        // Every row the stamp writes carries kind, so CC renders bylines with no lookup.
        storeKind: true,
        provenance: plainObject(provenance),
        frame
      });
      if (!plainObject(result?.client) || !plainObject(result?.provenance)) {
        throw new Error("provenance stamp service returned no client or provenance");
      }
      return result;
    }
  };
}

/**
 * The LAN server's stamping client, opt-in: PROVENANCE_MCP_URL names the
 * service root (http://provenance-mcp.localdomain:8000 on the LAN). Unset or
 * "off" means no client, so every write is deferred and nothing reaches a live
 * service by default. tests/isolate-env.mjs pins it to "off".
 */
export function provenanceStampServiceFromEnv(env = process.env, { fetch: fetchImpl } = {}) {
  const configured = text(env?.PROVENANCE_MCP_URL);
  if (!configured || configured === "off") return null;
  return createProvenanceStampService({
    baseUrl: configured,
    ...(fetchImpl ? { fetch: fetchImpl } : {})
  });
}

/**
 * For /admin: whether this server is set up to ask provenance-mcp who its
 * agents are, whether the service answers now (GET /api/health), and how the
 * last real call went. `configured: false` means every agent write is stored
 * without asking (deferred, reason "noService").
 */
export async function provenanceStampServiceStatus(env = process.env, {
  fetch: fetchImpl = globalThis.fetch,
  timeoutMs = DEFAULT_TIMEOUT_MS
} = {}) {
  const configured = text(env?.PROVENANCE_MCP_URL);
  const lastCall = lastServiceCall.at ? { ...lastServiceCall } : null;
  if (!configured || configured === "off") {
    return { configured: false, off: configured === "off", lastCall };
  }
  let healthUrl;
  try {
    healthUrl = new URL("/api/health", configured).href;
  } catch {
    return { configured: true, url: configured, reachable: false, error: "PROVENANCE_MCP_URL is not a URL", lastCall };
  }
  try {
    const response = await fetchImpl(healthUrl, { signal: AbortSignal.timeout(timeoutMs) });
    if (!response.ok) {
      return { configured: true, url: configured, reachable: false, error: `health answered ${response.status}`, lastCall };
    }
    const health = await response.json().catch(() => ({}));
    return { configured: true, url: configured, reachable: true, version: text(health?.version), lastCall };
  } catch (error) {
    return {
      configured: true,
      url: configured,
      reachable: false,
      error: describeError(error),
      lastCall
    };
  }
}
