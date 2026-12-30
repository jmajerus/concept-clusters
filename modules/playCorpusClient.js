// Browser boot helper: when the authoring server injects the play-corpus
// meta tag, load Library navigation from `/play/corpus.json` instead of
// git puzzle/catalogue modules.

import { createPuzzleLoader } from "./puzzleLoader.js";
import { layoutForMode } from "./layoutDocument.js";

export const PLAY_CORPUS_META_NAME = "cc-play-corpus";

export function playCorpusUrlFromDocument(doc = globalThis.document) {
  const content = doc?.querySelector?.(`meta[name="${PLAY_CORPUS_META_NAME}"]`)
    ?.getAttribute("content");
  return content && content.trim() ? content.trim() : null;
}

export async function loadPublishedPuzzle(entry, { cache = "no-store" } = {}) {
  const response = await fetch(entry.module, { cache });
  let body = {};
  try {
    body = await response.json();
  } catch {
    body = {};
  }
  if (!response.ok || !body.puzzle) {
    throw new Error(body.error || `HTTP ${response.status}`);
  }
  if (body.layout) {
    const starLayout = layoutForMode(body.layout, "star");
    return {
      ...body.puzzle,
      layout: body.layout,
      ...(starLayout ? { starLayout } : {})
    };
  }
  return body.starLayout
    ? { ...body.puzzle, starLayout: body.starLayout }
    : body.puzzle;
}

// "no-cache" keeps the browser's copy but checks it with the server on every
// load, so an unchanged library is not downloaded again and a changed one is.
async function fetchCorpusJson(url, fetchImpl) {
  const response = await fetchImpl(url, { cache: "no-cache" });
  if (!response.ok) {
    let detail = `HTTP ${response.status}`;
    try {
      const body = await response.json();
      if (body?.error) detail = body.error;
    } catch {
      // Keep the status text when the error page is HTML.
    }
    throw new Error(`Could not load authoring play corpus: ${detail}`);
  }
  return response.json();
}

export async function loadPlayCorpus(corpusUrl, { fetchImpl = fetch } = {}) {
  const corpus = await fetchCorpusJson(corpusUrl, fetchImpl);
  if (!Array.isArray(corpus?.puzzles) || !Array.isArray(corpus?.catalogues)) {
    throw new Error("Authoring play corpus is missing puzzles or catalogues");
  }
  return corpus;
}

// The facts, lenses, and lessons the index leaves out, for full-text search.
export async function loadPlayCorpusProse(proseUrl, { fetchImpl = fetch } = {}) {
  const prose = await fetchCorpusJson(proseUrl, fetchImpl);
  if (!prose?.puzzles || !prose?.drafts) {
    throw new Error("Authoring play corpus prose is missing puzzles or drafts");
  }
  return prose;
}

export function createCorpusPuzzleLoader(corpus) {
  const entries = (corpus.puzzles || []).map(browse => ({
    id: browse.id,
    module: `/play/puzzles/${encodeURIComponent(browse.id)}.json`,
    browse
  }));
  return createPuzzleLoader(entries, { loadPuzzle: loadPublishedPuzzle });
}
