import { CATALOGUES } from "../catalogues/index.js";
import { PUZZLES } from "../puzzles/index.js";
import {
  CATEGORIES,
  puzzleBelongsToCategory,
  slugify
} from "../puzzles/categories.js";
import { categorySummaries, categorySummary } from "./categoryDiscovery.js";
import { validateSubcategoryAssignments } from "./categoryValidation.js";
import { validatePuzzleContent } from "./contentValidation.js";
import { validateLearningIntroductionStructure } from "./learningIntroductionValidationCore.js";
import { HOSTED_AUTHORING_GUIDANCE } from "./authoringDesignGuidance.js";
import { computeAuthoringFlags, computeUserOnlyAuthoringFlags } from "./puzzleSymmetryFlags.js";
import { searchAuthoringPuzzles } from "./authoringPuzzleSearch.js";
import {
  createPuzzleSkeleton,
  documentForEditor,
  normalizeAuthoredDocument
} from "./authoredPuzzleDocument.js";
import { puzzleFromAuthoredDocument, puzzleToSimplified } from "./simplifiedPuzzleSchema.js";
import { derivedLarge, puzzleNodeCount } from "./puzzleBoardSize.js";
import { layoutDocumentForMode } from "./layoutDocument.js";

export { HOSTED_AUTHORING_GUIDANCE };

function clone(value) {
  return value === undefined ? undefined : JSON.parse(JSON.stringify(value));
}

export function createHostedAuthoringContentService({
  puzzles = PUZZLES,
  catalogues = CATALOGUES,
  categories = CATEGORIES,
  learningContentByPuzzle = new Map()
} = {}) {
  const puzzleById = new Map(puzzles.map(puzzle => [puzzle.id, puzzle]));
  const catalogueById = new Map(catalogues.map(item => [item.id, item]));
  const knownPuzzleIds = new Set(puzzleById.keys());

  function listPuzzles({ category = null, catalogueId = null } = {}) {
    let members = puzzles;
    if (catalogueId && catalogueId !== "all") {
      const catalogue = catalogueById.get(catalogueId);
      if (!catalogue) throw new Error(`Unknown catalogue: ${catalogueId}`);
      const ids = new Set(catalogue.entries.map(entry => entry.id));
      members = members.filter(puzzle => ids.has(puzzle.id));
    }
    return members
      .filter(puzzle => !category || puzzleBelongsToCategory(puzzle, category, categories))
      .map(puzzle => ({
        id: puzzle.id,
        title: puzzle.title,
        category: puzzle.category,
        ...(puzzle.categories ? { categories: [...puzzle.categories] } : {}),
        ...(puzzle.subcategories
          ? { subcategories: JSON.parse(JSON.stringify(puzzle.subcategories)) }
          : {}),
        large: derivedLarge(puzzleNodeCount(puzzle)),
        hasLenses: !!puzzle.lenses?.length,
        hasLearningIntroduction: !!puzzle.learningIntroduction
      }));
  }

  function listCategories() {
    return categorySummaries(puzzles, categories);
  }

  function listCatalogues() {
    return catalogues.map(catalogue => ({
      id: catalogue.id,
      title: catalogue.title,
      ...(catalogue.info ? { info: JSON.parse(JSON.stringify(catalogue.info)) } : {}),
      entryCount: catalogue.entries.length,
      puzzleCount: catalogue.entries.length
    }));
  }

  function getCategory(name) {
    return categorySummary(puzzles, categories, name);
  }

  function searchPuzzles({
    query,
    category = null,
    catalogueId = null,
    fullText = false,
    limit = 10
  } = {}) {
    return searchAuthoringPuzzles(puzzles, categories, {
      query,
      category,
      catalogueId,
      catalogues,
      fullText,
      limit
    });
  }

  function getPuzzleDocument(puzzleId) {
    const puzzle = puzzleById.get(puzzleId);
    if (!puzzle) throw new Error(`Unknown puzzle: ${puzzleId}`);
    const embedded = learningContentByPuzzle.get(puzzleId);
    return puzzleToSimplified(puzzle, {
      ...(embedded === undefined ? {} : { learningContent: embedded })
    });
  }

  function getPuzzleLayoutForPublication(puzzleId) {
    const puzzle = puzzleById.get(puzzleId);
    if (!puzzle) throw new Error(`Unknown puzzle: ${puzzleId}`);
    if (puzzle.layout) return clone(puzzle.layout);
    return puzzle.starLayout
      ? layoutDocumentForMode("star", puzzle.starLayout)
      : null;
  }

  // Plain equivalent of the old JSON-LD catalogue manifest (no @context/
  // @id/@type envelope) -- catalogues have no simplified-format authoring
  // surface of their own (create_catalogue takes its own plain input
  // shape), so this is just that same plain shape for reads.
  function getCatalogueDocument(catalogueId) {
    const catalogue = catalogueById.get(catalogueId);
    if (!catalogue) throw new Error(`Unknown catalogue: ${catalogueId}`);
    return {
      id: catalogue.id,
      title: catalogue.title,
      ...(catalogue.kind === "meta" ? { kind: "meta" } : {}),
      ...(catalogue.showInLibrary === true ? { showInLibrary: true } : {}),
      ...(catalogue.info ? { info: JSON.parse(JSON.stringify(catalogue.info)) } : {}),
      ...(catalogue.article ? { article: JSON.parse(JSON.stringify(catalogue.article)) } : {}),
      ...(catalogue.kind === "meta" ? { ordered: catalogue.ordered !== false } : {}),
      entries: catalogue.entries.map(entry => ({
        id: entry.id,
        ...(entry.reason ? { reason: entry.reason } : {})
      })),
      ...(catalogue.kind === "meta" && catalogue.relatedCatalogues
        ? { relatedCatalogues: JSON.parse(JSON.stringify(catalogue.relatedCatalogues)) }
        : {})
    };
  }

  // create_puzzle_draft/save_puzzle_draft's early "does this even parse"
  // feedback. Storage never converts format -- see authoredPuzzleDocument.js.

  /**
   * @param {any} document
   * @param {{ categoryRegistry?: Record<string, any>, knownPuzzleIds?: Iterable<string> }} options
   */
  function validatePuzzleDraft(
    document,
    { categoryRegistry = categories, knownPuzzleIds: validationPuzzleIds = null } = {}
  ) {
    // Safety net: a draft may have been saved with input that didn't
    // convert (create/save store it as given rather than rejecting).
    // Re-running the same conversion here means this reports formatted,
    // field-scoped errors either way instead of a separate, confusing
    // failure mode.
    let authoredDocument = document;
    try {
      authoredDocument = documentForEditor(document, { categoryRegistry });
    } catch {
      // Keep the raw document for the schema conversion below so malformed
      // input still produces the normal field-scoped validation errors.
    }
    const { puzzle, errors: conversionErrors } = puzzleFromAuthoredDocument(authoredDocument, {
      categoryRegistry
    });
    // flags stays a consistently-shaped array on every path, including
    // this early return -- a caller destructuring the response shouldn't
    // have to special-case "conversion failed" as a different shape.
    if (!puzzle) return { valid: false, errors: conversionErrors, flags: [] };
    const errors = [...conversionErrors];
    try {
      const relatedIds = new Set(validationPuzzleIds || knownPuzzleIds);
      relatedIds.add(puzzle.id);
      for (const entry of puzzle.relatedPuzzles?.entries || []) {
        if (entry?.id) relatedIds.add(entry.id);
      }
      errors.push(...validatePuzzleContent(puzzle, {
        knownPuzzleIds: relatedIds
      }));
      errors.push(...validateLearningIntroductionStructure(puzzle, {
        requireEmbedded: true
      }));
      validateSubcategoryAssignments([puzzle], categoryRegistry)
        .forEach(error => errors.push(`${error.scope}: ${error.message}`));
    } catch (error) {
      errors.push(error.message);
    }
    // flags are informational, independent of pass/fail -- computed even
    // when errors are present, since the authoring agent is looking at
    // both at once anyway. See puzzleSymmetryFlags.js.
    return { valid: errors.length === 0, errors, flags: computeAuthoringFlags(puzzle) };
  }

  // Deliberately not part of validatePuzzleDraft's return value: that
  // result is what an MCP client sees and what gets persisted via
  // recordValidation (and so can be read back through get_puzzle_draft).
  // User-only flags are for the draft review page's own render path to
  // call directly, so they never round-trip through MCP. See
  // puzzleSymmetryFlags.js.
  /**
   * @param {any} document
   * @returns {Array<any>}
   */
  function computeUserOnlyFlags(document) {
    let authoredDocument = document;
    try {
      authoredDocument = documentForEditor(document, { categoryRegistry: categories });
    } catch {
      // Fall through to the ordinary shape conversion for malformed input.
    }
    const { puzzle } = puzzleFromAuthoredDocument(authoredDocument, {
      categoryRegistry: categories
    });
    return puzzle ? computeUserOnlyAuthoringFlags(puzzle) : [];
  }

  function previewRepositoryImport(document, { categoryRegistry = categories } = {}) {
    const validation = validatePuzzleDraft(document, { categoryRegistry });
    if (!validation.valid) return { ...validation, preview: null };
    const { puzzle } = puzzleFromAuthoredDocument(document, { categoryRegistry });
    const action = knownPuzzleIds.has(puzzle.id) ? "replace" : "create";
    const affectedPaths = [
      `content/puzzles/${puzzle.id}.ccpuzzle.json`,
      `puzzles/${slugify(puzzle.category)}/${puzzle.id}.js`,
      ...(action === "create" ? ["puzzles/index.js"] : [])
    ];
    return {
      valid: true,
      errors: [],
      preview: {
        action,
        puzzleId: puzzle.id,
        title: puzzle.title,
        affectedPaths,
        publicationMode: "github-pull-request",
        repositoryChanged: false,
        note: "CI will generate compatibility files and run repository validation before merge."
      }
    };
  }

  return {
    categories,
    catalogues,
    getCatalogueDocument,
    getCategory,
    getPuzzleDocument,
    getPuzzleLayoutForPublication,
    guidance: HOSTED_AUTHORING_GUIDANCE,
    knownPuzzleIds,
    listPuzzles,
    searchPuzzles,
    listCategories,
    listCatalogues,
    normalizeAuthoredDocument,
    previewRepositoryImport,
    puzzles,
    createPuzzleSkeleton,
    validatePuzzleDraft,
    computeUserOnlyFlags
  };
}

export default createHostedAuthoringContentService;
