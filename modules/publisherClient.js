// The publishing app's API (iasp-publisher), which keeps essays and takes them
// through review (publisherEssays.js). Configured by ESSAY_PUBLISHER_URL, the
// essay instance's address, and ESSAY_PUBLISHER_KEY, the key it has for
// Concept Clusters. Naming the address is what moves essays there: without it,
// Concept Clusters keeps them itself (essays.js).
//
// The API can read, save and send for review. It can't approve or publish:
// that takes a person, in the app.

const SAVE_TIMEOUT_MS = 15_000;
// Sending has the piece checked and its Ghost draft made.
const SEND_TIMEOUT_MS = 75_000;
const PAGE = 200;

/** The app couldn't be reached, or didn't answer as it should. */
export class PublisherError extends Error {
  constructor(message) {
    super(message);
    this.name = "PublisherError";
  }
}

export function createPublisherClient({ url, key, fetch: fetchImpl = globalThis.fetch, readTimeoutMs = 5_000 }) {
  const base = URL.canParse(url) && /^https?:$/.test(new URL(url).protocol) ? new URL(url).origin : null;

  // `accept` lists the refusals that the caller explains itself; any other one throws.
  async function call(path, { body = null, accept = [], timeoutMs = readTimeoutMs, doing = "" } = {}) {
    // Said on each call: a mistake in the settings must not bring essays back into Concept Clusters' own store.
    if (!base) throw new PublisherError("ESSAY_PUBLISHER_URL isn't an address such as http://iasp-essay.localdomain:8000.");
    if (!key) throw new PublisherError("ESSAY_PUBLISHER_KEY isn't set: the publishing app needs Concept Clusters' key.");
    let response;
    let answer = null;
    try {
      response = await fetchImpl(`${base}/api/agent/${path}`, {
        method: body ? "POST" : "GET",
        headers: {
          authorization: `Bearer ${key}`,
          accept: "application/json",
          ...(body ? { "content-type": "application/json" } : {})
        },
        ...(body ? { body: JSON.stringify(body) } : {}),
        redirect: "error",
        signal: AbortSignal.timeout(timeoutMs)
      });
      const text = await response.text();
      try {
        answer = JSON.parse(text);
      } catch {
        // Not from the app itself.
      }
    } catch (error) {
      console.error(`[essay] the publishing app (${path.split("?")[0]}): ${error?.cause?.message || error?.message || error}`);
      throw new PublisherError(`The publishing app can't be reached right now.${doing}`);
    }
    if (response.ok && answer) return answer;
    if (response.status === 401) throw new PublisherError("The publishing app doesn't accept Concept Clusters' key. Its owner needs to set the same one on both.");
    if (answer && accept.includes(response.status)) return answer;
    const reason = typeof answer?.error === "string" && response.status < 500 ? answer.error : null;
    throw new PublisherError(reason
      ? `The publishing app answered: ${reason}`
      : `The publishing app failed to answer (${response.status}).${doing}`);
  }

  const piece = name => `pieces/${encodeURIComponent(name)}`;
  return {
    /** A page of the app, for a person. */
    pageUrl: (name, part = "") => base ? `${base}/${piece(name)}${part ? `/${part}` : ""}` : null,

    /** The piece for this catalogue or puzzle, as the app lists it, or null. */
    async pieceFor({ kind, id }) {
      const { pieces } = await call(`pieces?${new URLSearchParams({ for: `${kind}:${id}` })}`);
      return pieces[0] || null;
    },

    /** Every piece, without its source. */
    async listAll() {
      const all = [];
      for (;;) {
        const { total, pieces } = await call(`pieces?${new URLSearchParams({ limit: PAGE, offset: all.length })}`);
        all.push(...pieces);
        if (!pieces.length || all.length >= total) return all;
      }
    },

    /** One piece: its current version, its review, and where it is published. */
    read: name => call(piece(name)),

    /** `result` is saved, unchanged or stale. */
    save: (name, body) => call(piece(name), {
      body,
      accept: [409],
      timeoutMs: SAVE_TIMEOUT_MS,
      doing: " The save may or may not have been made: call get_essay before trying again."
    }),

    /** `result` is sent, in-review, approved, stale, changes-requested, errors or not-sent. */
    sendForReview: (name, body) => call(`${piece(name)}/review`, {
      body,
      accept: [409, 422],
      timeoutMs: SEND_TIMEOUT_MS,
      doing: " Whether it was sent for review isn't known: get_essay shows its state."
    })
  };
}

export function essaysInPublisher(env = globalThis.process?.env) {
  return Boolean(env?.ESSAY_PUBLISHER_URL?.trim());
}

export function publisherClientFromEnv(env = process.env) {
  return essaysInPublisher(env)
    ? createPublisherClient({ url: env.ESSAY_PUBLISHER_URL.trim(), key: env.ESSAY_PUBLISHER_KEY?.trim() || null })
    : null;
}
