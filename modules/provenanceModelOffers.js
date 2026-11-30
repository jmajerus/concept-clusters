function configuredBaseUrl(env = process.env) {
  const configured = typeof env?.PROVENANCE_MCP_URL === "string"
    ? env.PROVENANCE_MCP_URL.trim()
    : "";
  // Reading the model catalog is a harmless GET, so unset falls back to the
  // LAN service (stamping stays opt-in). "off" disables it -- tests pin that.
  if (configured === "off") return null;
  return configured || "http://provenance-mcp.localdomain:8000";
}

const EMPTY_MODEL_OFFERS = Object.freeze({
  available: false,
  labels: Object.freeze([]),
  offersByName: Object.freeze({})
});

let cachedModelOffers = null;
let modelOffersInFlight = null;

export async function loadProvenanceModelOffers({
  env = process.env,
  fetch: fetchImpl = globalThis.fetch,
  timeoutMs = 750
} = {}) {
  if (cachedModelOffers) return cachedModelOffers;
  if (modelOffersInFlight) return modelOffersInFlight;
  const baseUrl = configuredBaseUrl(env);
  if (!baseUrl || typeof fetchImpl !== "function") {
    cachedModelOffers = EMPTY_MODEL_OFFERS;
    return cachedModelOffers;
  }
  modelOffersInFlight = (async () => {
    try {
      const root = baseUrl.replace(/\/$/, "");
      const [systemsResponse, overlayResponse] = await Promise.all([
        fetchImpl(`${root}/api/systems`, {
          method: "GET",
          headers: { accept: "application/json" },
          signal: AbortSignal.timeout(timeoutMs)
        }),
        fetchImpl(`${root}/api/overlay`, {
        method: "GET",
        headers: { accept: "application/json" },
        signal: AbortSignal.timeout(timeoutMs)
        })
      ]);
      if (!systemsResponse.ok) {
        throw new Error(`provenance-mcp systems catalog answered ${systemsResponse.status}`);
      }
      if (!overlayResponse.ok) {
        throw new Error(`provenance-mcp model catalog answered ${overlayResponse.status}`);
      }
      const [systemsCatalog, catalog] = await Promise.all([
        systemsResponse.json(),
        overlayResponse.json()
      ]);
      const systemNameBySlug = new Map(
        (Array.isArray(systemsCatalog?.systems) ? systemsCatalog.systems : [])
          .map(system => [String(system?.slug || "").trim().toLowerCase(), String(system?.label || "").trim()])
          .filter(([slug, label]) => slug && label)
      );
      const entries = Array.isArray(catalog?.entries) ? catalog.entries : [];
      const labels = [...new Set(entries
        .map(entry => typeof entry?.label === "string" ? entry.label.trim() : "")
        .filter(Boolean))]
        .sort((left, right) => left.localeCompare(right));
      const offersBySlug = {};
      for (const entry of entries) {
        for (const slug of (Array.isArray(entry?.offeredTo) ? entry.offeredTo : [])) {
          if (!offersBySlug[slug]) offersBySlug[slug] = [];
          offersBySlug[slug].push(entry.label);
        }
      }
      for (const [slug, offered] of Object.entries(offersBySlug)) {
        offersBySlug[slug] = [...new Set(offered)].sort((left, right) => left.localeCompare(right));
      }
      const offersByName = {};
      for (const [slug, offered] of Object.entries(offersBySlug)) {
        const name = systemNameBySlug.get(slug);
        if (name) offersByName[name.toLowerCase()] = offered;
      }
      cachedModelOffers = { available: true, labels, offersBySlug, offersByName };
      return cachedModelOffers;
    } catch (error) {
      throw error;
    } finally {
      modelOffersInFlight = null;
    }
  })();
  try {
    return await modelOffersInFlight;
  } catch (error) {
    return EMPTY_MODEL_OFFERS;
  }
}
