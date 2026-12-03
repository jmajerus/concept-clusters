import { validateCatalogueContent } from "./contentValidation.js";
import { isDerivedCatalogueId, reservedCatalogueIdError } from "./catalogueRegistry.js";
import { slugify } from "../puzzles/categories.js";

function clone(value) {
  return value === undefined ? undefined : JSON.parse(JSON.stringify(value));
}

// `article: null` asks to remove the companion essay; validation sees the
// document without it.
function withoutClearedArticle(raw) {
  if (!raw || typeof raw !== "object" || raw.article !== null) return raw;
  const { article: _cleared, ...rest } = raw;
  return rest;
}

function updatedCatalogue(existing, candidate, id, clearsArticle) {
  const next = { ...existing, ...clone(candidate), id };
  if (clearsArticle) delete next.article;
  return next;
}

// Registry-aware rules live outside contentValidation because a portable
// catalogue document can be checked before a repository's catalogue
// registry is available -- the same split categoryValidation.js uses for
// D1 category documents. validateCatalogueContent already covers id/title/info
// shape, nonempty entries, per-entry id/reason shape, duplicate entries
// within this one catalogue, and (given puzzleIds) each entry resolving
// to a real puzzle; this layer adds only what depends on the existing
// catalogue registry, mirroring validate.mjs's own catalogue loop.
export function validateCatalogueCreation(
  raw,
  { puzzles = null, puzzleIds = null, catalogues = [] } = {}
) {
  // puzzleIds wins when provided. Passing puzzles: null / puzzleIds: null
  // skips membership checks (shape and registry rules still run). An empty
  // Set still means "no published puzzles," so every entry fails resolution.
  const resolvedPuzzleIds = puzzleIds instanceof Set
    ? puzzleIds
    : puzzles
      ? new Set(puzzles.map(puzzle => puzzle.id))
      : null;
  // "all"/"new" are synthesized on demand (modules/catalogueRegistry.js's
  // catalogueById), never present in `catalogues`, so they're already
  // excluded here without special-casing -- a meta entry referencing
  // either simply won't resolve, the same as any other unknown id.
  const catalogueIds = new Set(catalogues.map(catalogue => catalogue.id));
  const metaCatalogueIds = new Set(
    catalogues.filter(catalogue => catalogue.kind === "meta").map(catalogue => catalogue.id)
  );
  const candidate = withoutClearedArticle(raw);
  const errors = validateCatalogueContent(candidate, {
    puzzleIds: resolvedPuzzleIds,
    catalogueIds,
    metaCatalogueIds
  });
  const id = typeof raw?.id === "string" ? raw.id.trim() : "";

  if (id) {
    if (isDerivedCatalogueId(id)) {
      errors.push(reservedCatalogueIdError(id));
    }
    if (catalogues.some(catalogue => catalogue.id === id)) {
      errors.push(`Catalogue "${id}" already exists`);
    }
    const normalized = slugify(id);
    if (normalized !== id) {
      errors.push(`id "${id}" must already be a URL-safe slug (try "${normalized}")`);
    }
    for (const existing of catalogues) {
      if (existing.id === id) continue;
      if (slugify(existing.id) === normalized) {
        errors.push(`id "${id}" collides with "${existing.id}" after normalization`);
        break;
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    catalogue: errors.length ? null : clone(candidate)
  };
}

// update_catalogue's counterpart to validateCatalogueCreation: a
// catalogue is edited by resubmitting its complete {id, title, info,
// entries} document (add, remove, and reorder are all just differences
// in that entries list), the same way replacing a puzzle document
// replaces its whole canonical file rather than patching one field --
// nothing about a catalogue is more privileged than a puzzle here. The
// registry-level rules invert creation's: `id` must already resolve to
// an existing, non-meta catalogue rather than being new. Meta catalogues
// use validateMetaCatalogueUpdate below: their entries mean other catalogue
// ids, and their complete document has a required `kind: "meta"` field.
export function validateCatalogueUpdate(
  raw,
  { puzzles = null, puzzleIds = null, catalogues = [] } = {}
) {
  const resolvedPuzzleIds = puzzleIds instanceof Set
    ? puzzleIds
    : puzzles
      ? new Set(puzzles.map(puzzle => puzzle.id))
      : null;
  const catalogueIds = new Set(catalogues.map(catalogue => catalogue.id));
  const metaCatalogueIds = new Set(
    catalogues.filter(catalogue => catalogue.kind === "meta").map(catalogue => catalogue.id)
  );
  const clearsArticle = raw?.article === null;
  const candidate = withoutClearedArticle(raw);
  const errors = validateCatalogueContent(candidate, {
    puzzleIds: resolvedPuzzleIds,
    catalogueIds,
    metaCatalogueIds
  });
  const rawId = typeof raw?.id === "string" ? raw.id : "";
  const id = rawId.trim();
  const existing = id ? catalogues.find(catalogue => catalogue.id === id) ?? null : null;

  if (rawId && rawId !== id) {
    errors.push("id must not include leading or trailing whitespace");
  }

  if (id) {
    if (!existing) {
      errors.push(`Catalogue "${id}" does not exist -- use create_catalogue for a new catalogue`);
    } else if (existing.kind === "meta") {
      errors.push(`Catalogue "${id}" is a meta catalogue; update_catalogue does not support meta catalogues yet`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    // Non-content fields the {id, title, info, entries} document can't
    // even express (kind, ordered, showInLibrary, relatedCatalogues)
    // carry over from the existing catalogue untouched, rather than
    // silently dropping out of the regenerated file just because this
    // narrower update schema has no way to ask for them.
    // article follows the same rule: omitting it keeps the existing
    // essay link, and null removes it.
    catalogue: errors.length ? null : updatedCatalogue(existing, candidate, id, clearsArticle)
  };
}

// Meta catalogues have their own update-only MCP tool. Unlike ordinary
// catalogues, their entries are catalogue ids and their complete document can
// also carry navigation fields such as showInLibrary and relatedCatalogues.
// Creation and deletion intentionally remain outside this validation path.
export function validateMetaCatalogueUpdate(raw, { catalogues = [] } = {}) {
  const candidate = clone(raw);
  const clearsRelatedCatalogues = candidate?.relatedCatalogues === null;
  if (clearsRelatedCatalogues) delete candidate.relatedCatalogues;
  const clearsArticle = candidate?.article === null;
  if (clearsArticle) delete candidate.article;
  const catalogueIds = new Set(catalogues.map(catalogue => catalogue.id));
  const metaCatalogueIds = new Set(
    catalogues.filter(catalogue => catalogue.kind === "meta").map(catalogue => catalogue.id)
  );
  const errors = validateCatalogueContent(candidate, {
    catalogueIds,
    metaCatalogueIds
  });
  if (candidate?.kind !== "meta") {
    errors.push('kind must be "meta"');
  }
  const rawId = typeof candidate?.id === "string" ? candidate.id : "";
  const id = rawId.trim();
  const existing = id ? catalogues.find(catalogue => catalogue.id === id) ?? null : null;

  if (rawId && rawId !== id) {
    errors.push("id must not include leading or trailing whitespace");
  }

  if (id) {
    if (!existing) {
      errors.push(`Meta catalogue "${id}" does not exist; creation is not supported by MCP`);
    } else if (existing.kind !== "meta") {
      errors.push(`Catalogue "${id}" is not a meta catalogue; use update_catalogue instead`);
    }
  }

  const catalogue = errors.length
    ? null
    : { ...existing, ...candidate, id, kind: "meta" };
  if (catalogue && clearsRelatedCatalogues) delete catalogue.relatedCatalogues;
  if (catalogue && clearsArticle) delete catalogue.article;
  return { valid: errors.length === 0, errors, catalogue };
}
