// Choose the LAN authoring server in a Cloudflare MCP portal catalog and
// decide whether a capability sync replaced that catalog.

// The LAN authoring server's public host (e.g. cc-authoring.example.org) is a
// deployment setting, MCP_PORTAL_ORIGIN_HOST, passed in by the caller.

export function mcpServerHost(hostname) {
  if (typeof hostname !== "string" || !hostname) return "";
  try {
    return new URL(hostname).host;
  } catch {
    return "";
  }
}

function isMcpEndpoint(hostname) {
  try {
    const path = new URL(hostname).pathname.replace(/\/+$/, "");
    return path.endsWith("/mcp");
  } catch {
    return false;
  }
}

/** The one portal server whose hostname is the LAN authoring /mcp endpoint. */
export function portalServerForOrigin(servers, originHost) {
  if (typeof originHost !== "string" || !originHost.trim()) {
    throw new Error("MCP_PORTAL_ORIGIN_HOST is required: the LAN authoring server's public host.");
  }
  const all = Array.isArray(servers) ? servers : [];
  const matches = all.filter(server => mcpServerHost(server?.hostname) === originHost);
  const endpoints = matches.filter(server => isMcpEndpoint(server.hostname));
  if (endpoints.length === 1) return endpoints[0];
  const listed = all.map(server => server?.hostname).filter(Boolean);
  if (!matches.length) {
    throw new Error(
      `No MCP server for ${originHost}. Found: ${listed.join(", ") || "none"}.`
    );
  }
  if (!endpoints.length) {
    throw new Error(
      `No /mcp server for ${originHost}. Found: ${matches.map(server => server.hostname).join(", ")}.`
    );
  }
  throw new Error(
    `Several MCP servers use ${originHost}: ${endpoints.map(server => server.hostname).join(", ")}.`
  );
}

export function portalSyncReady(body) {
  const result = body?.result;
  return body?.success === true && result?.status === "ready" && !result?.error;
}

export function portalSyncFailure(body) {
  const result = body?.result || {};
  const cause = result.error_details?.cause;
  const parts = [result.status, result.error, cause].filter(Boolean);
  return parts.join(": ") || "portal sync did not report ready";
}
