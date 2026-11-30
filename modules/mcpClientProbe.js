// probe_mcp_client for the stdio server only. provenance-mcp owns client
// calibration (its probe store, initialize check-ins, and draft rules), and
// HTTP clients probe it directly. A stdio client cannot reach it, so this
// server builds the same record from the stdio call frame and forwards it
// (POST /api/probes, provenanceStampService.js).
//
// The record describes the client only: never the user, session id, or
// request content.

const PER_REQUEST_CLIENT_INFO = "io.modelcontextprotocol/clientInfo";

function text(value) {
  return typeof value === "string" && value.trim() ? value.trim().slice(0, 200) : null;
}

function plainObject(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : null;
}

function clientFields(info) {
  return {
    name: text(info?.name),
    title: text(info?.title),
    version: text(info?.version)
  };
}

/** provenance-mcp's ProbeRecord, built from a stdio call frame. */
export function buildStdioProbeRecord({ ctx = null, server = null, label = null, now = new Date() } = {}) {
  const lowLevel = server?.server;
  const perRequest = plainObject(ctx?.mcpReq?.envelope?.[PER_REQUEST_CLIENT_INFO]);
  const initialized = plainObject(
    typeof lowLevel?.getClientVersion === "function" ? lowLevel.getClientVersion() : null
  );
  const meta = plainObject(ctx?.mcpReq?._meta);
  const protocolVersion = typeof lowLevel?.getNegotiatedProtocolVersion === "function"
    ? lowLevel.getNegotiatedProtocolVersion()
    : null;
  return {
    capturedAt: now.toISOString(),
    label: text(label),
    client: clientFields(perRequest || initialized),
    metaKeys: meta ? Object.keys(meta).filter(key => key !== "progressToken").sort() : [],
    perRequestClientInfo: perRequest ? clientFields(perRequest) : null,
    userAgent: null,
    protocolVersion: text(protocolVersion),
    access: null
  };
}

/**
 * Send the record to provenance-mcp. Never throws: the tool result reports
 * whether the record reached the probe store.
 */
export async function forwardStdioProbe(record, stampService) {
  if (!stampService || typeof stampService.probe !== "function") {
    return { ok: false, reason: "PROVENANCE_MCP_URL is not set" };
  }
  try {
    return { ok: true, stored: await stampService.probe(record) };
  } catch (error) {
    return { ok: false, reason: error instanceof Error ? error.message : String(error) };
  }
}
