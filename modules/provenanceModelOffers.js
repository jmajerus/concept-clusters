function configuredBaseUrl(env = process.env) {
  const configured = typeof env?.PROVENANCE_MCP_URL === "string"
    ? env.PROVENANCE_MCP_URL.trim()
    : "";
  return configured && configured !== "off" ? configured : null;
}

const EMPTY_MODEL_OFFERS = Object.freeze({
  available: false,
  labels: Object.freeze([]),
  offersBySlug: Object.freeze({})
});

let cachedModelOffers = null;
let modelOffersInFlight = null;

export function provenanceSlugForHost(host) {
  const key = String(host || "").trim().toLowerCase();
  const mapped = {
    "github copilot": "copilot",
    "github copilot cli": "copilot-cli",
    "claude": "claude",
    "claude code": "claude-code",
    "codex": "codex",
    "chatgpt": "chatgpt",
    "cursor": "cursor",
    "gemini": "gemini",
    "gemini cli": "gemini-cli",
    "kimi": "kimi",
    "kimi code": "kimi-code",
    "kilo code": "kilo-code",
    "muse": "muse",
    "muse code": "muse-code",
    "zcode": "zcode"
  };
  return mapped[key] || key.replace(/\s+/g, "-");
}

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
      const response = await fetchImpl(`${baseUrl.replace(/\/$/, "")}/api/overlay`, {
        method: "GET",
        headers: { accept: "application/json" },
        signal: AbortSignal.timeout(timeoutMs)
      });
      if (!response.ok) {
        throw new Error(`provenance-mcp model catalog answered ${response.status}`);
      }
      const catalog = await response.json();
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
      cachedModelOffers = { available: true, labels, offersBySlug };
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
