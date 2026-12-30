// ============================================================
// Concept Clusters — game logic
// ------------------------------------------------------------
// Reads puzzle browse data from D1 on hosted public and authoring play,
// or the git manifest on plain static hosting; full boards load on demand.
// Mechanic: tap a gray term, then tap a node in the cluster it
// belongs to. Seed pairs are pre-connected as the orienting clue.
// Bridge terms normally belong to two clusters; an experimental
// ternary bridge belongs to three and needs a link into each.
// ============================================================

/* global d3 */
import { createPuzzleLoader, PuzzleLoadError } from "./modules/puzzleLoader.js";
import {
  categoriesForPuzzle,
  categorySlugFor,
  replaceCategoriesRegistry,
  subcategoriesForPuzzleSet
} from "./puzzles/categories.js";
import { SHOWCASE_PUZZLE_IDS } from "./puzzles/showcase.js";
import { replaceDomainsRegistry } from "./modules/domainRegistry.js";
import { cataloguesForPuzzle, domainCatalogues, setCatalogueRegistry } from "./modules/catalogueRegistry.js";
import {
  createCorpusPuzzleLoader,
  loadPlayCorpus,
  loadPlayCorpusProse,
  playCorpusUrlFromDocument
} from "./modules/playCorpusClient.js";
import { createPublicPuzzleLoader, loadPublicPlayIndex, publicPlayIndexUrlFromDocument } from "./modules/publicPlayClient.js";
import { encodeMoves, decodeMoves } from "./modules/shareLink.js";
import { linkLabel, normalizeInfo } from "./modules/termInfo.js";
import { trackPuzzleLoad as trackPublishedPuzzleLoad, trackPuzzleCompleted as trackPublishedPuzzleCompleted } from "./modules/analyticsClient.js";
import { buildNodesAndLinks } from "./modules/puzzleGraph.js";
import {
  applyStarBridgePreconnect,
  remainingLinkCount
} from "./modules/starBridgePreconnect.js";
import { starBridgePreconnectEnabled } from "./modules/starLayoutRepository.js";
import { BOARD_CANVAS, boardCanvas, boardDisplayFrame, canonicalBoardSizeFactor, derivedLarge, puzzleNodeCount } from "./modules/puzzleBoardSize.js";
import { createGameEngine } from "./modules/gameLogic.js";
import { createGraphRenderer } from "./modules/graphRenderer.js";
import { createClusterLegend } from "./modules/clusterLegend.js";
import { createClusterMenu } from "./modules/clusterMenu.js";
import { createClusterSummary } from "./modules/clusterSummary.js";
import { createStarRenderer } from "./modules/starRenderer.js";
import { createSetRenderer } from "./modules/setRenderer.js";
import { createTableRenderer } from "./modules/tableRenderer.js";
import { createOverviewRenderer } from "./modules/overviewRenderer.js";
import { createAppNavigation } from "./modules/appNavigation.js";
import { createLayoutAuthoringController } from "./modules/layoutAuthoring.js";
import { layoutPassStatus, saveLayout, saveLayoutBoard, startLayoutPass } from "./modules/layoutApi.js";
import { layoutDocumentWithBoard } from "./modules/layoutDocument.js";
import { recentreLayoutDocument, recentreSavedModes } from "./modules/layoutRecentre.js";
import { classifyDrag, isCrafted, recordDrag } from "./modules/playerLayoutEffort.js";
import { saveSiteSettings } from "./modules/siteSettingsApi.js";
import { authoringBoardFromDocument } from "./modules/authoringBoard.js";
import { createAuthoringStudio } from "./modules/authoringStudio.js";
import { createCatalogueStudio, bindCatalogueCardDrag } from "./modules/catalogueStudio.js";
import "./modules/lensAssignmentElement.js";
import "./modules/learningIntroductionElement.js";

const playCorpusUrl = typeof document !== "undefined"
  ? playCorpusUrlFromDocument()
  : null;
const publicPlayIndexUrl = typeof document !== "undefined"
  ? publicPlayIndexUrlFromDocument()
  : null;
let puzzleLoader;
let PUZZLES;
let CATALOGUES;
let SEARCH_DRAFTS = [];
// Authoring play only: fetches the text its index leaves out.
let loadSearchProse = null;
let playSource = "git";
// Site-wide play settings (modules/siteSettings.js). Git-only play has
// none, so every setting keeps its default.
let siteSettings = {};
let corpusFailures = 0;
let publicIndexSignature = null;
let publicIndexCheckedAt = 0;
// True when public play booted from the static snapshot because the
// publication index did not answer. While it is, one background check at a
// time, at most every 30 seconds, looks for the index; navigation never
// waits on it, and the first navigation after it answers reloads into
// live play.
let publicIndexFallback = false;
let publicIndexProbe = null;
let publicIndexAnswered = false;

function probePublicIndex() {
  if (publicIndexProbe || Date.now() - publicIndexCheckedAt < 30_000) return;
  publicIndexCheckedAt = Date.now();
  publicIndexProbe = loadPublicPlayIndex(publicPlayIndexUrl)
    .then(() => { publicIndexAnswered = true; })
    .catch(() => {})
    .finally(() => { publicIndexProbe = null; });
}

if (playCorpusUrl) {
  const corpus = await loadPlayCorpus(playCorpusUrl);
  playSource = "d1";
  replaceCategoriesRegistry(corpus.categories || {});
  replaceDomainsRegistry(corpus.domains);
  CATALOGUES = corpus.catalogues;
  setCatalogueRegistry(CATALOGUES);
  puzzleLoader = createCorpusPuzzleLoader(corpus);
  PUZZLES = puzzleLoader.browsePuzzles;
  SEARCH_DRAFTS = Array.isArray(corpus.drafts) ? corpus.drafts : [];
  loadSearchProse = () => loadPlayCorpusProse(corpus.proseUrl);
  siteSettings = corpus.settings || {};
  document.body?.classList.add("authoring-play");
} else if (publicPlayIndexUrl) {
  const [
    { PUZZLE_MANIFEST, PUZZLE_MANIFEST_FAILURES },
    index
  ] = await Promise.all([
    import("./puzzles/manifest.js"),
    loadPublicPlayIndex(publicPlayIndexUrl).catch(error => {
      console.error("Publication index unavailable; playing the static snapshot", error);
      return null;
    })
  ]);
  if (index) {
    replaceCategoriesRegistry(index.categories);
    replaceDomainsRegistry(index.domains);
    CATALOGUES = index.catalogues;
    setCatalogueRegistry(CATALOGUES);
    puzzleLoader = createPublicPuzzleLoader(PUZZLE_MANIFEST, index);
    publicIndexSignature = JSON.stringify(index);
    siteSettings = index.settings || {};
    PUZZLES = puzzleLoader.browsePuzzles;
    playSource = "public-d1";
    corpusFailures = PUZZLE_MANIFEST_FAILURES.length;
  } else {
    // D1 is the source of what is published; the deploy's static copy is
    // its backup, as of the last freeze. Navigation retries the index and
    // reloads into it once it answers.
    await useStaticSnapshot(PUZZLE_MANIFEST, PUZZLE_MANIFEST_FAILURES);
    publicIndexFallback = true;
    showSnapshotNotice();
  }
  publicIndexCheckedAt = Date.now();
} else {
  const { PUZZLE_MANIFEST, PUZZLE_MANIFEST_FAILURES } = await import("./puzzles/manifest.js");
  await useStaticSnapshot(PUZZLE_MANIFEST, PUZZLE_MANIFEST_FAILURES);
}

// Play from the puzzle modules and catalogues the deploy carries.
async function useStaticSnapshot(manifest, failures) {
  const { CATALOGUES: gitCatalogues } = await import("./catalogues/index.js");
  CATALOGUES = gitCatalogues;
  setCatalogueRegistry(CATALOGUES);
  puzzleLoader = createPuzzleLoader(manifest);
  PUZZLES = puzzleLoader.browsePuzzles;
  corpusFailures = failures.length;
}

function showSnapshotNotice() {
  const notice = document.getElementById("snapshot-notice");
  if (!notice) return;
  notice.textContent = "The live puzzle library isn’t available right now, so these are the puzzles " +
    "from the last site update. Recent changes will show up once it’s back.";
  notice.hidden = false;
}

let puzzleLoadGeneration = 0;

function logCorpusReady() {
  const count = PUZZLES.length;
  const skippedNote = corpusFailures
    ? `; ${corpusFailures} omitted from manifest at build`
    : playSource === "d1" || playSource === "public-d1"
      ? " from D1"
      : "";
  const payload = playSource === "d1" ? "documents" : playSource === "public-d1" ? "static modules or D1 documents" : "modules";
  console.info(
    `[concept-clusters] ${count} puzzle${count === 1 ? "" : "s"} in corpus` +
    `${skippedNote} (full ${payload} load on demand)`
  );
}
logCorpusReady();
import {
  learningIntroductionGate,
  normalizedLearningIntroduction
} from "./modules/learningIntroduction.js";
import {
  loadLearningIntroductionStatus,
  saveLearningIntroductionStatus
} from "./modules/learningIntroductionStore.js";
import {
  clearPlayerSession,
  loadPlayerSession,
  playerSessionPuzzle,
  savePlayerSession
} from "./modules/playerSessionStore.js";
import {
  assignmentConceptWords,
  currentLens,
  lensAssignmentResult,
  lensAssignmentSummary,
  lensCompletionMessage,
  lensLayoutEditable,
  lensPhaseActive,
  lensReviewIsVisible,
  lensQuizResult,
  lensResult,
  lensSelectInstruction,
  lensSelectionSummary,
  normalizedLensMode,
  quizOptionForNode,
  quizOptionsForDisplay,
  sequentialLensResultText,
  toggleLensSelection
} from "./modules/lensEngine.js";
import {
  clearLensFlowTrace,
  lensFlowTraceEnabled,
  lensFlowTracePlan,
  playLensFlowTrace
} from "./modules/lensFlowTrace.js";
import {
  clearLensRevealCue,
  lensRevealHoverPingEnabled,
  lensRevealTargets,
  pingLensTerm,
  playLensRevealCue,
  resolveLensRevealCue
} from "./modules/lensRevealCue.js";

const svg = d3.select("#board");
// Board coordinate space (viewBox units, not CSS px). The size comes from
// the puzzle (see boardCanvas): a compact board for a small node count,
// the standard canvas for an ordinary Graph board, and a wider one when
// several clusters need room to uncross. Past that floor, a heavy board
// — more nodes, more routed edges, or longer terms — grows the viewBox.
// Circle's large tier stays on the 1050×780 canvas until that growth
// applies; 960×720 was not enough for control-and-exit or after-the-click.
// .wrap.wide only accompanies a wider canvas, and only matters when the
// viewport can use the extra width. A grown canvas also raises the frame's
// max-width so the extra viewBox is not merely scaled back down. A large
// puzzle keeps its expanded canvas on a narrow viewport too: shrinking
// the viewBox there overlaps labels instead of making them easier to read.
let W, H;
const wrapEl = document.querySelector(".wrap");
const msgEl = document.getElementById("message");
const termInfoEl = document.getElementById("term-info");
const termInfoBodyEl = termInfoEl.querySelector(".term-info-body");
const countEl = document.getElementById("progress");
const factsEl = document.getElementById("facts");
const relatedPuzzlesEl = document.getElementById("related-puzzles");
const pickerEl = document.getElementById("puzzle-picker");
const titleEl = document.getElementById("puzzle-title");
const largeBadgeEl = document.getElementById("large-badge");
const lensesBadgeEl = document.getElementById("lenses-badge");
const puzzleInfoEl = document.getElementById("puzzle-info");
const puzzleCatalogueSuggestionEl = document.getElementById("puzzle-catalogue-suggestion");
const puzzleEditLinkEl = document.getElementById("puzzle-edit-link");
const puzzleMetaEl = document.getElementById("puzzle-meta");
const puzzleStatsBtn = document.getElementById("puzzle-stats-btn");
const puzzleStatsReportEl = document.getElementById("puzzle-stats-report");
const showSolutionBtn = document.getElementById("show-solution");
const boardStatusEl = document.getElementById("board-status");
const shareBtn = document.getElementById("share-puzzle");
const shareStatusEl = document.getElementById("share-status");
const puzzleControlsEl = document.getElementById("puzzle-controls");
const browsePuzzlesBtn = document.getElementById("browse-puzzles");
const contextNavEl = document.getElementById("context-nav");
const breadcrumbsEl = document.getElementById("breadcrumbs");
const backToCatalogueBtn = document.getElementById("back-to-catalogue");
const overviewShareRowEl = document.querySelector(".overview-share");
const puzzleViewEl = document.getElementById("puzzle-view");
const overviewEl = document.getElementById("puzzle-overview");
const overviewTitleEl = document.getElementById("overview-title");
const overviewSubtitleEl = document.getElementById("overview-subtitle");
const overviewProgressEl = document.getElementById("overview-progress");
const overviewSearchEl = document.getElementById("overview-search");
const overviewSearchInputEl = document.getElementById("overview-search-input");
const overviewSearchHintEl = document.getElementById("overview-search-admin-hint");
const overviewSearchStatusEl = document.getElementById("overview-search-status");
if (playSource === "d1" && overviewSearchInputEl) {
  overviewSearchInputEl.placeholder = "Search titles, terms, facts, lessons, and drafts…";
}
const overviewListEl = document.getElementById("overview-list");
const overviewRelatedCataloguesEl = document.getElementById("overview-related-catalogues");
const overviewShareBtn = document.getElementById("overview-share-btn");
const overviewShareStatusEl = document.getElementById("overview-share-status");
const lensPanelEl = document.getElementById("lens-panel");
const learningIntroductionEl = document.getElementById("learning-introduction");
const learningReviewBtn = document.getElementById("learning-review");
const lensAssignmentEl = document.getElementById("lens-assignment");
const lensProgressEl = document.getElementById("lens-progress");
const lensPromptEl = document.getElementById("lens-prompt");
const lensQuizOptionsEl = document.getElementById("lens-quiz-options");
const lensCheckBtn = document.getElementById("lens-check");
const lensNextBtn = document.getElementById("lens-next");
const lensResultEl = document.getElementById("lens-result");
const lensExplanationEl = document.getElementById("lens-explanation");
const lensCompletionEl = document.getElementById("lens-completion");

let sim = null;
let state = null; // { nodes, links, selected, made, need }
let currentIndex = 0;
let playerLayoutSaveTimer = null;
const pageParams = new URLSearchParams(location.search);
// &boardSize=<factor> on the D1 authoring player tries a board size without
// saving it: the automatic layout pass's size escalation.
const trialBoardSize = playSource === "d1"
  ? canonicalBoardSizeFactor(pageParams.get("boardSize"))
  : null;
const layoutAuthoringMode = pageParams.get("author") === "layout";
// Undocumented, admin-only: reveals #puzzle-meta (raw optional puzzle
// fields -- tags, creator, license, and the other optional document
// fields) below the puzzle title, collection stats, and Library `text:`
// full-content search. Not linked from anywhere in the UI.
const adminMode = pageParams.has("admin");
// &admin also on production, which has no /admin/drafts route (that lives
// only on the authoring server -- see src/worker.js) -- so the "Edit this
// puzzle" link additionally needs playSource === "d1" to know it's safe
// to link there.
const canEditPuzzles = adminMode && playSource === "d1";
let appNavigation;
let overviewRenderer;
let layoutAuthoring;
let pendingInitialSharedParams = null;
// LAN D1 draft overlay: explicit `?draft=` remains supported, while a
// matching `?puzzle=` resolves to its working copy before a published corpus
// board.
let overlayDraftId = null;
let overlayPuzzle = null;
// The working copy a layout save opened for the published board on screen.
// Later layout saves go to it, and the picker opens it from then on. A
// reply can arrive after the author has moved to another puzzle, so it is
// tied to the puzzle the save was for and adopted only while that puzzle
// is still the one on screen.
let layoutWorkingCopyId = null;
const layoutDraftId = () => overlayDraftId || layoutWorkingCopyId;
function adoptLayoutWorkingCopy(puzzleId, draftId) {
  if (!puzzleId || !draftId) return;
  if (!SEARCH_DRAFTS.some(draft => draft?.id === puzzleId || draft?._draftId === draftId)) {
    SEARCH_DRAFTS.push({ id: puzzleId, _draftId: draftId });
  }
  if (state?.puzzle?.id === puzzleId && !overlayDraftId) layoutWorkingCopyId = draftId;
}
const adoptFor = puzzleId => draftId => adoptLayoutWorkingCopy(puzzleId, draftId);
let authoringStudio = null;
let catalogueStudio = null;
let constructViewMode = "star";

// trackEvent/trackPuzzleLoad/trackPuzzleCompleted now live in
// modules/analyticsClient.js -- see src/worker.js for what happens to
// these server-side. Called below as trackPuzzleLoad(id, mode) /
// trackPuzzleCompleted(id, mode, state), passing this file's own
// mode/state explicitly rather than the module closing over them.

function trackPuzzleLoad(puzzleId, mode) {
  if (overlayDraftId) return;
  trackPublishedPuzzleLoad(puzzleId, mode);
}

function trackPuzzleCompleted(puzzleId, mode, stats) {
  if (overlayDraftId) return;
  trackPublishedPuzzleCompleted(puzzleId, mode, stats);
}

// ---------- rendering mode ----------
// Four rendering/interaction pathways over the same shared
// game state (nodes, links, connected arrays never differ by mode) —
// full graph mode (mode value: "graph") is the original per-term
// force-directed board, connecting each term to whichever specific
// already-placed sibling the player tapped; "star" is the same board,
// but every connection is drawn (and physically pulled) toward its
// cluster's own title node instead — a more legible read of the same
// state at the cost of a bit of the original's challenge (no cluster
// names shown, longer tangled chains); "sets" renders clusters as
// circles containing their terms. "table" is a stable membership matrix
// with a single checkbox activation per connection and no physics.
// Called "full graph mode" rather than
// plain "graph" wherever it could be confused with "star" (also a
// node-link board), since sharing the "graph" name for both would be
// ambiguous. The player's choice is remembered across visits — and
// since modes are validated explicitly, a visitor whose
// localStorage still has the old "traditional" value falls through to
// the default mode unaffected, no migration needed.
//
// A manually-added &mode=graph, &mode=star, &mode=sets, or &mode=table in the URL
// overrides that stored preference for this page view only -- for a
// personal bookmark list where a particular puzzle is preferred in a
// particular mode. Deliberately read-only and not written back to
// localStorage: unlike &puzzle=/&moves=/&solved (which the Share button
// generates), this param is meant to be added by hand to one's own
// saved links, not something the Share button should start forcing on
// other people who open a shared link -- see the note above the Share
// handler.
const VALID_MODES = ["graph", "star", "sets", "table"];

// One cluster and nothing to assemble: the player only picks words for
// the lenses. Circle is a stack of those words in the lower left, next
// to Check selections. Star and Graph stay available when chosen.
function singleClusterVocabulary(puzzle) {
  return puzzle?.puzzleKind === "vocabulary-context" &&
    puzzle.clusters?.length === 1;
}
const urlMode = pageParams.get("mode");
let mode = VALID_MODES.includes(urlMode)
  ? urlMode
  : (VALID_MODES.includes(localStorage.getItem("ccMode")) ? localStorage.getItem("ccMode") : "star");
const modeGraphBtn = document.getElementById("mode-graph");
const modeStarBtn = document.getElementById("mode-star");
const modeSetsBtn = document.getElementById("mode-sets");
const modeTableBtn = document.getElementById("mode-table");
modeTableBtn.hidden = false;
const dragHintEl = document.getElementById("drag-hint");
modeGraphBtn.setAttribute("aria-pressed", String(mode === "graph"));
modeStarBtn.setAttribute("aria-pressed", String(mode === "star"));
modeSetsBtn.setAttribute("aria-pressed", String(mode === "sets"));
modeTableBtn.setAttribute("aria-pressed", String(mode === "table"));
puzzleMetaEl.hidden = !adminMode;
puzzleEditLinkEl.hidden = !canEditPuzzles;
puzzleStatsBtn.hidden = !adminMode;
if (adminMode) puzzleStatsBtn.addEventListener("click", () => overviewRenderer.togglePuzzleStats());

// What's draggable genuinely differs by mode — every node in Graph and
// Star modes, but only circles and bridge pills in Sets (a docked term
// travels with its circle, not on its own).
function updateDragHint() {
  document.getElementById("play-instructions").textContent = mode === "table"
    ? "Check a cell to connect its term to that cluster. Bridges can have checks in several columns."
    : "Tap a gray term, then tap a node in the cluster it belongs to. Bridges belong to multiple clusters and need a connection into each.";
  if (mode === "table") {
    dragHintEl.textContent = lensPhaseActive(state)
      ? state.phase === "lens-selecting" || state.phase === "lens-assigning"
        ? "Activate a term name to work with the current lens."
        : "Select a term name to examine its details."
      : "Use arrow keys to move between cells and Space to check. Select a term name for details.";
    return;
  }
  if (lensPhaseActive(state)) {
    if (lensLayoutEditable(state)) {
      dragHintEl.textContent = state.phase === "lens-assigning"
        ? "Activate any badged term, or drag to tidy the completed map."
        : state.phase === "lens-selecting"
          ? "Select terms that fit this lens, or drag to tidy the completed map."
          : "The completed layout stays still, but you can still drag to tidy it.";
      return;
    }
    dragHintEl.textContent = state.phase === "lens-assigning"
      ? "Activate any badged term to choose its best-fitting lens."
      : state.phase === "lens-selecting"
        ? "Select terms on the completed map that fit the current lens."
        : "The completed layout stays fixed while you examine it.";
    return;
  }
  dragHintEl.textContent = mode === "sets"
    ? "Drag a circle or a bridge to rearrange the layout."
    : "Drag any node to untangle the graph.";
}
updateDragHint();

function boardLayoutStatusText() {
  if (!state) return "";
  if (state.solutionLayout === "animating") return "Detangling… please wait.";
  if (state.solutionLayout === "polishing" || state.modeSwitchPolishing) {
    return "Polishing layout… please wait.";
  }
  if (state.phase === "lens-preparing") return "Detangling… please wait.";
  return "";
}

function updateBoardStatus() {
  const text = boardLayoutStatusText();
  boardStatusEl.hidden = !text;
  boardStatusEl.textContent = text;
}

function updateModeControls() {
  // The short preparation transition still owns the renderer while it
  // awaits the just-completed map's layout. Once a lens is actually being
  // selected or reviewed, however, switching representation is useful:
  // the same answer set can be examined as a Graph, Star, or Circle map.
  const lensPreparing = state?.phase === "lens-preparing";
  const layoutBusy = !!state &&
    (state.modeSwitchPolishing ||
      state.solutionLayout === "animating" ||
      state.solutionLayout === "polishing");
  updateBoardStatus();
  modeGraphBtn.setAttribute("aria-pressed", String(mode === "graph"));
  modeStarBtn.setAttribute("aria-pressed", String(mode === "star"));
  modeSetsBtn.setAttribute("aria-pressed", String(mode === "sets"));
  modeTableBtn.setAttribute("aria-pressed", String(mode === "table"));
  modeGraphBtn.disabled = lensPreparing || layoutBusy;
  modeStarBtn.disabled = lensPreparing || layoutBusy;
  modeSetsBtn.disabled = lensPreparing || layoutBusy || authoringStudio?.isConstruct();
  modeTableBtn.disabled = lensPreparing || layoutBusy || authoringStudio?.isConstruct();
  updateDragHint();
}

function polishedLayoutMessage(layoutMode = mode) {
  const label = layoutMode === "sets"
    ? "Circle"
    : layoutMode === "star"
      ? "Star"
      : "Graph";
  return `Solution shown — ${label} layout polished.`;
}

async function finishSolvedLayoutAfterModeSwitch(switchState, switchMode) {
  switchState.modeSwitchPolishing = true;
  updateSolutionHint();
  try {
    if (switchState.prettyPrint) {
      return await switchState.prettyPrint();
    }
    // Star creates its final pretty-print function as part of the
    // human-like detangler setup. Run that first pass, then continue
    // straight into the final pass without returning control to the
    // button between them.
    if (switchState.detangle) {
      await switchState.detangle();
      if (state !== switchState || mode !== switchMode) return { cancelled: true };
      if (switchState.prettyPrint && switchState.solutionLayout !== "pretty" &&
          !switchState.polishTimedOut) {
        return await switchState.prettyPrint();
      }
      return switchState.detangleStats || { cancelled: false };
    }
    if (switchState.layoutAdapter?.autoLayout) {
      return await switchState.layoutAdapter.autoLayout();
    }
    return { cancelled: true };
  } finally {
    if (state === switchState && mode === switchMode) {
      switchState.modeSwitchPolishing = false;
      updateSolutionHint();
      persistPlayerSession({ captureLayout: true });
    }
  }
}

async function finishLensLayoutAfterModeSwitch(
  switchState,
  switchMode,
  { preserveLayout = false } = {}
) {
  try {
    if (!preserveLayout && switchState.solutionLayout !== "pretty") {
      await finishSolvedLayoutAfterModeSwitch(switchState, switchMode);
    }
  } finally {
    if (state !== switchState || mode !== switchMode) return;
    // Every renderer publishes this hook. Stop any residual simulation
    // after its final layout pass so the lens answer highlights remain on
    // a stable map, just as they did before the representation changed.
    switchState.freezeForLenses?.();
    switchState.paint?.();
    if (switchState.phase === "lens-assigning") {
      const assigned = switchState.lensAssignments.size;
      const total = assignmentConceptWords(switchState.puzzle).length;
      setMessage(
        assigned
          ? `${assigned} of ${total} concepts assigned.`
          : "Assign any badged concepts you recognize, then check your work.",
        "good"
      );
    } else if (switchState.phase === "lens-selecting") {
      setMessage(
        lensSelectionSummary(switchState.puzzle, currentLens(switchState), switchState.lensSelections),
        "good"
      );
    } else if (switchState.phase === "lens-quiz-answering") {
      setMessage(
        switchState.lensQuizSelection
          ? "Answer chosen — check it when you're ready."
          : "Choose the answer you think is correct, then check it.",
        "good"
      );
    } else if (switchState.phase === "lens-revealed") {
      setMessage("Review the highlighted answer set and explanation.", "good");
    } else if (switchState.phase === "complete" &&
        switchState.lensMode === "assignment") {
      setMessage(
        `Lens assignment complete — ${lensAssignmentSummary(switchState.lensAssignmentResult)}`,
        "good"
      );
    } else if (switchState.phase === "complete") {
      setMessage(
        lensCompletionMessage(switchState.puzzle),
        "good"
      );
    }
    updateLensInterface();
    revealLensOnBoard({ redraw: true });
    persistPlayerSession({ captureLayout: true });
  }
}

function semanticMovesForState(currentState) {
  return currentState.moveHistory.flatMap(move => {
    const source = currentState.nodes[move.source];
    const target = currentState.nodes[move.target];
    return source && target ? [{ source: source.word, target: target.word }] : [];
  });
}

function sessionStoragePuzzle(puzzle = state?.puzzle) {
  return playerSessionPuzzle(puzzle, overlayDraftId);
}

function persistPlayerSession({ captureLayout = false } = {}) {
  if (!state || state.restoringSession || layoutAuthoringMode) return false;
  const sessionPuzzle = sessionStoragePuzzle();
  if (!sessionPuzzle) return false;
  const previous = loadPlayerSession(localStorage, sessionPuzzle);
  const layouts = { ...(previous?.layouts || {}) };
  if (captureLayout &&
      state.layoutAdapter?.mode === mode &&
      typeof state.layoutAdapter.capture === "function") {
    layouts[mode] = state.layoutAdapter.capture();
  }
  return savePlayerSession(localStorage, sessionPuzzle, {
    // A hand-authored ?mode= remains a view-only override. If the player
    // explicitly clicks a mode button, setMode updates persistedMode.
    currentMode: state.persistedMode,
    moves: semanticMovesForState(state),
    layouts,
    completed: state.phase === "complete",
    lens: captureLensSession(),
    effort: state.layoutEffort || {},
    tableFeedback: state.tableFeedback
  });
}

function schedulePlayerLayoutSave() {
  if (!state || layoutAuthoringMode) return;
  const scheduledState = state;
  clearTimeout(playerLayoutSaveTimer);
  playerLayoutSaveTimer = setTimeout(() => {
    if (state === scheduledState) persistPlayerSession({ captureLayout: true });
  }, 700);
}

function replaySemanticMoves(moves) {
  if (!Array.isArray(moves)) return;
  state.restoringSession = true;
  try {
    for (const move of moves) {
      const source = state.nodes.find(node => node.word === move.source);
      const target = state.nodes.find(node => node.word === move.target);
      if (source && target && !isDone(source)) {
        handleTap(source);
        handleTap(target);
      }
    }
  } finally {
    state.restoringSession = false;
    state.selected = null;
  }
}

function restorePlayerSession(session) {
  if (!session) return;
  replaySemanticMoves(session.moves);
  const layout = recentreLayoutDocument(session.layouts[mode], { width: W, height: H });
  if (layout &&
      state.layoutAdapter?.mode === mode &&
      typeof state.layoutAdapter.apply === "function") {
    state.layoutAdapter.apply(layout);
  }
  if (state.made === state.need && state.puzzle.lenses?.length) {
    restoreLensSession(session.lens);
    state.paint();
    return;
  }
  setMessage(
    state.made === state.need
      ? "Saved completed puzzle restored."
      : state.made
        ? "Saved progress restored — continue where you left off."
        : mode === "table" ? "Check a cell to connect a term to its cluster." : "Tap a gray term to begin.",
    state.made === state.need ? "good" : undefined
  );
  state.paint();
  updateLearningIntroduction();
}

function setMode(newMode) {
  if (!VALID_MODES.includes(newMode) ||
      (newMode === "table" && authoringStudio?.isConstruct())) return;
  if (authoringStudio?.isConstruct() && newMode === "sets") return;
  if (layoutAuthoringMode && newMode === mode) return;
  if (state?.phase === "lens-preparing") return;
  cancelPendingResize();
  const switchingLensPhase = lensPhaseActive(state);
  clearTimeout(playerLayoutSaveTimer);
  if (state) persistPlayerSession({ captureLayout: true });
  // Layout authoring switches in place too. Each mode's arrangement,
  // unsaved drags included, is kept in memory for this visit (players keep
  // theirs in the session instead); a mode not yet visited polishes from
  // its saved layout, the same clean start a fresh load gives it.
  if (layoutAuthoringMode && state) rememberAuthoringArrangement();
  mode = newMode;
  if (authoringStudio?.isConstruct()) constructViewMode = newMode;
  else if (layoutAuthoringMode) {
    const params = new URLSearchParams(location.search);
    params.set("mode", mode);
    history.replaceState(history.state, "", `${location.pathname}?${params.toString()}`);
  } else localStorage.setItem("ccMode", mode);
  updateModeControls();
  if (state) {
    state.persistedMode = mode;
    // Stop whichever renderer was active before this switch (Sets mode's
    // own live simulation in particular -- see setRenderer.js) before its
    // state gets torn down below, rather than abandoning it to keep
    // ticking a now-orphaned node array in the background.
    if (state.stopRenderer) state.stopRenderer();
    // Every mode shares the board, but the window may have changed width
    // since it was sized (a narrow window falls back to the standard
    // canvas), so size it again rather than trust the last W/H.
    applyBoardSize(state.puzzle);
    state.setLayout = null;
    state.solutionLayout = null;
    state.prettyPrint = null;
    state.prettyPrintPromise = null;
    // Whichever mode we're switching TO just cleared the whole SVG itself
    // (buildGraph/buildStarGraph/buildSetGraph are all self-contained
    // about this) — so any previously-created sets-mode layers are now
    // stale DOM references. Force them to be recreated fresh next time
    // sets mode runs, rather than silently rendering into detached
    // elements.
    state.setLayersReady = false;
    buildForMode();
    // An arrangement kept from another board size is re-centred onto this one.
    const layout = recentreLayoutDocument(layoutAuthoringMode
      ? state.authoringArrangements?.get(mode)
      : loadPlayerSession(localStorage, sessionStoragePuzzle())?.layouts?.[mode], { width: W, height: H });
    let restoredLayout = null;
    if (layout &&
        state.layoutAdapter?.mode === mode &&
        typeof state.layoutAdapter.apply === "function") {
      const applied = state.layoutAdapter.apply(layout);
      if (applied?.valid) restoredLayout = layout;
    }
    // A layout captured on an already-solved board — including one the
    // player has since dragged — is this mode's arrangement. Reuse it.
    // A snapshot from before the solve does not count: the first solved
    // visit to a mode still runs that mode's layout pass once.
    const keepRestoredLayout = !!restoredLayout && (
      state.solutionLayout === "pretty" ||
      (state.made === state.need && restoredLayout.capturedSolved === true)
    );
    // "Show solution" is a decision about the puzzle, not just the
    // renderer that happened to be visible when it was clicked. A mode
    // that does not yet have a solved layout still needs its own
    // geometry, so run that renderer's final layout pass instead of
    // exposing a crossed solved board and making the player press the
    // same control again.
    if (switchingLensPhase) {
      state.modeSwitchLayoutPromise = finishLensLayoutAfterModeSwitch(
        state,
        mode,
        { preserveLayout: keepRestoredLayout }
      );
    } else if (keepRestoredLayout) {
      state.modeSwitchLayoutPromise = null;
      updateSolutionHint();
      if (state.solutionLayout === "pretty") {
        setMessage(polishedLayoutMessage(mode), "good");
      } else if (state.completedViaShowSolution) {
        setMessage("Solution shown.", "good");
      }
    } else if ((state.completedViaShowSolution || layoutAuthoringMode) &&
        state.made === state.need &&
        state.solutionLayout !== "pretty") {
      state.modeSwitchLayoutPromise = finishSolvedLayoutAfterModeSwitch(state, mode);
    } else {
      updateSolutionHint();
    }
    persistPlayerSession();
    if (layoutAuthoringMode) {
      layoutAuthoring.onModeSwitched({
        restored: keepRestoredLayout,
        layoutPromise: state.modeSwitchLayoutPromise
      });
    }
  }
}

// The layout view's per-mode memory, kept on the board state so a new
// puzzle or a reload starts clean. Only a solved board is worth keeping.
function rememberAuthoringArrangement() {
  if (state.made !== state.need ||
      state.layoutAdapter?.mode !== mode ||
      typeof state.layoutAdapter.capture !== "function") return;
  state.authoringArrangements ||= new Map();
  state.authoringArrangements.set(mode, state.layoutAdapter.capture());
}
modeGraphBtn.addEventListener("click", () => setMode("graph"));
modeStarBtn.addEventListener("click", () => setMode("star"));
modeSetsBtn.addEventListener("click", () => setMode("sets"));
modeTableBtn.addEventListener("click", () => setMode("table"));

// ---------- setup: library picker ----------
// This compact global navigation deliberately stops one level above an
// individual puzzle. The complete puzzle list had grown long enough to make
// a native select cumbersome; categories, registered subcategories, and
// curated catalogues provide useful landing points without duplicating the
// Library's scrolling list in the header.
// Disabled, so it's never a choice the picker can be changed *to* --
// only ever what it defaults to showing before any puzzle has actually
// loaded (browsing an overview screen on first load, before loadPuzzle
// ever sets .value). Without this, a bare <select> auto-selects its
// first real option instead, which looked like "Energy flow in living
// systems" was somehow the active puzzle while looking at an unrelated
// category's overview.
const placeholderOpt = document.createElement("option");
placeholderOpt.value = "";
placeholderOpt.textContent = "Browse puzzles…";
placeholderOpt.disabled = true;
// A disabled option doesn't reliably become the default selection on
// its own -- Chromium skips straight to the first *enabled* option
// instead (confirmed live: selectedIndex landed on 1, not 0, without
// this). Forcing it explicitly is what actually makes it the default.
placeholderOpt.selected = true;
pickerEl.appendChild(placeholderOpt);

const pickerDestinations = new Map();
const pickerCategories = [...new Set(PUZZLES.flatMap(categoriesForPuzzle))]
  .sort((a, b) => a.localeCompare(b));

const categoryGroup = document.createElement("optgroup");
categoryGroup.label = "Categories";
pickerCategories.forEach(category => {
  const opt = document.createElement("option");
  opt.value = `category:${categorySlugFor(category)}`;
  opt.textContent = category;
  categoryGroup.appendChild(opt);
  pickerDestinations.set(opt.value, {
    kind: "legacy-category",
    category
  });
});
pickerEl.appendChild(categoryGroup);

const subcategoryGroup = document.createElement("optgroup");
subcategoryGroup.label = "Subcategories";
pickerCategories
  .flatMap(category => subcategoriesForPuzzleSet(PUZZLES, category)
    .map(subcategory => ({ category, ...subcategory })))
  .sort((a, b) =>
    a.category.localeCompare(b.category) || a.title.localeCompare(b.title)
  )
  .forEach(({ category, id, title }) => {
    const opt = document.createElement("option");
    opt.value = `subcategory:${categorySlugFor(category)}:${id}`;
    opt.textContent = `${category} — ${title}`;
    subcategoryGroup.appendChild(opt);
    pickerDestinations.set(opt.value, {
      kind: "legacy-subcategory",
      category,
      subcategoryId: id
    });
  });
if (subcategoryGroup.children.length) pickerEl.appendChild(subcategoryGroup);

// Derived domain catalogues (see domainCatalogues in catalogueRegistry.js)
// are the one synthetic kind listed here: unlike All/New, each names a
// real landing page a player might want to jump to. domainCatalogues
// already returns them alphabetically by title.
const domainGroup = document.createElement("optgroup");
domainGroup.label = "Subject areas";
domainCatalogues(PUZZLES).forEach(catalogue => {
  const opt = document.createElement("option");
  opt.value = `catalogue:${catalogue.id}`;
  opt.textContent = catalogue.title;
  domainGroup.appendChild(opt);
  pickerDestinations.set(opt.value, {
    kind: "catalogue",
    catalogueId: catalogue.id
  });
});
if (domainGroup.children.length) pickerEl.appendChild(domainGroup);

// Curated catalogues are split by level: meta catalogues collect other
// catalogues, so grouping and a compact ◈ marker keep that distinction
// visible both in the open menu and in the select's closed state. Values are
// prefixed ("catalogue:<id>") to stay unambiguous. Synthetic All/New Puzzles
// and Library aren't real catalogue objects, so they're deliberately omitted
// (domain catalogues are the exception, listed above).
const catalogueGroup = document.createElement("optgroup");
catalogueGroup.label = "Catalogues";
const metaCatalogueGroup = document.createElement("optgroup");
metaCatalogueGroup.label = "Catalogue collections";
function appendCatalogueOption(catalogue, group, marker = "") {
  const opt = document.createElement("option");
  opt.value = `catalogue:${catalogue.id}`;
  opt.textContent = marker ? `${marker} ${catalogue.title}` : catalogue.title;
  group.appendChild(opt);
  pickerDestinations.set(opt.value, {
    kind: "catalogue",
    catalogueId: catalogue.id
  });
}
[...CATALOGUES]
  .sort((a, b) => a.title.localeCompare(b.title))
  .forEach(catalogue => appendCatalogueOption(
    catalogue,
    catalogue.kind === "meta" ? metaCatalogueGroup : catalogueGroup,
    catalogue.kind === "meta" ? "◈" : ""
  ));
if (metaCatalogueGroup.children.length) pickerEl.appendChild(metaCatalogueGroup);
pickerEl.appendChild(catalogueGroup);

pickerEl.addEventListener("change", () => {
  const destination = pickerDestinations.get(pickerEl.value);
  if (destination) appNavigation.navigateTo(destination);
});

// Keeps the picker's selection in sync with the active catalogue whenever
// one is being browsed (overview, category, subcategory, or its flat
// puzzle list) -- without this, the picker could keep showing whichever
// library destination was used before opening an individual puzzle.
const CATALOGUE_PICKER_VIEW_KINDS = new Set([
  "catalogue", "catalogue-puzzles", "catalogue-category", "catalogue-subcategory"
]);
function syncPickerToContext(kind, catalogue, category, subcategory) {
  if (kind === "puzzle") return;
  const isListedCatalogue = !!catalogue &&
    (catalogue.domain || CATALOGUES.some(entry => entry.id === catalogue.id));
  if (CATALOGUE_PICKER_VIEW_KINDS.has(kind) && isListedCatalogue) {
    pickerEl.value = `catalogue:${catalogue.id}`;
    return;
  }
  if (kind === "catalogue-subcategory" && category && subcategory) {
    const value = `subcategory:${categorySlugFor(category)}:${subcategory}`;
    pickerEl.value = pickerDestinations.has(value) ? value : "";
    return;
  }
  if (kind === "catalogue-category" && category) {
    const value = `category:${categorySlugFor(category)}`;
    pickerEl.value = pickerDestinations.has(value) ? value : "";
    return;
  }
  pickerEl.value = "";
}
document.getElementById("reset").addEventListener("click", () => {
  clearTimeout(playerLayoutSaveTimer);
  // Draft overlay play uses index -1 (not a corpus slot). Reloading
  // PUZZLES[-1] would no-op after tearing the studio down.
  if (overlayDraftId && authoringStudio) {
    void authoringStudio.restart();
    return;
  }
  if (state) clearPlayerSession(localStorage, state.puzzle);
  loadPuzzle(currentIndex, { restoreSession: false, saveCurrent: false });
});

// ---------- sharing a specific puzzle (and, optionally, its progress) ----------
// A URL like ?puzzle=energy-flow selects that puzzle on load, falling
// back to the default (index 0) if the id is missing or unrecognized
// — a stale/typo'd link should degrade to "just opens the game", not
// an error. Mode isn't part of the link: it's a per-visitor display
// preference (see `mode` above, persisted via localStorage), not
// something the sharer should force on whoever opens the link.
//
// If any connections have been made, the same link also carries
// &moves=<encoded>, letting two people hand a partly-solved board back
// and forth: each connection is a (source, target) pair of node ids
// (state.moveHistory, appended to in handleTap's connect branch), and
// on load those pairs are replayed as simulated taps through handleTap
// itself — the exact same mechanism showSolution() already uses —
// rather than reconstructing board state some other way. Node ids are
// a stable per-puzzle ordering (see loadPuzzle's node-building loop),
// so this only round-trips correctly for the same puzzle content on
// both ends; an edited puzzle after a link was shared is the one case
// this doesn't gracefully handle, same tradeoff as sharing any
// content-addressed link elsewhere.
//
// A fully-completed puzzle shares &solved instead of &moves — a plain
// flag, no node ids at all. It re-runs showSolution() on load, which
// already recomputes the canonical authored solution from whatever the
// current puzzle data is rather than replaying anything id-based, so
// (unlike &moves) a solved link keeps working even after the puzzle
// itself gets revised later. The encoding itself lives in
// modules/shareLink.js -- pure functions, no game-state dependency.
// Shared by every "copy a link" button (the puzzle Share button, the
// overview screen's own Share button, and the completion screen's
// "Share these related puzzles" link) -- each status element gets its
// own timer, tracked on the element itself (a plain DOM property, not a
// module-scope variable) so two of these buttons can be mid-feedback at
// once without stepping on each other's timeout.
async function copyLink(url, statusEl) {
  clearTimeout(statusEl._clearTimer);
  try {
    await navigator.clipboard.writeText(url);
    statusEl.textContent = "Link copied!";
  } catch {
    statusEl.textContent = url;
  }
  statusEl._clearTimer = setTimeout(() => { statusEl.textContent = ""; }, 4000);
}

shareBtn.addEventListener("click", () => {
  const params = new URLSearchParams({ puzzle: state.puzzle.id });
  const currentParams = new URLSearchParams(location.search);
  if (overlayDraftId && (currentParams.has("play") || currentParams.get("view") === "play")) {
    params.set("play", "");
  }
  if (!overlayDraftId) {
    const context = appNavigation.validNavigationContextForPuzzle(state.puzzle);
    if (context) {
      if (context.catalogue.id !== "all") {
        params.set("catalogue", context.catalogue.id);
      }
      if (context.originCategory) {
        params.set("category", categorySlugFor(context.originCategory));
      }
      if (context.originSubcategory) {
        params.set("subcategory", context.originSubcategory);
      }
    }
  }
  if (state.made === state.need) {
    params.set("solved", "1");
  } else if (state.moveHistory.length) {
    params.set("moves", encodeMoves(state.moveHistory));
  }
  const query = params.toString().replace(/(^|&)play=(?=&|$)/, "$1play");
  copyLink(`${location.origin}${location.pathname}?${query}`, shareStatusEl);
});
// showSolution() replays real taps, and state.paint (set below by whichever
// build function is active) is mode-aware — so this single call already
// produces the right result whether the player is in graph or sets
// mode, with no branching needed here.
showSolutionBtn.addEventListener("click", () => {
  // Native disabled buttons do not dispatch ordinary pointer clicks, but
  // retain the guard as the state-machine boundary too (for synthetic
  // events and future callers): a busy or finished solution control is
  // never actionable.
  if (showSolutionBtn.disabled) return;
  // A board the player has arranged themselves (playerLayoutEffort.js)
  // keeps their positions: polishing only repairs real defects. Any other
  // board polishes straight to the saved layout when there is one.
  const crafted = !!state && isCrafted(state.layoutEffort, mode);
  if (mode === "star" && state && state.made === state.need) {
    if (crafted && state.detangle && ["animated", null, undefined].includes(state.solutionLayout)) {
      // Checked first: an earlier pass (a detangle, or the one before
      // lenses) can leave the board "animated", whose next step would
      // otherwise replace the player's arrangement.
      state.preservePlayerLayout = true;
      state.polishToSaved = false;
      state.detangle();
    } else if (state.solutionLayout === "animated" && state.prettyPrint) {
      state.prettyPrint();
    } else if (!state.solutionLayout && state.detangle) {
      state.preservePlayerLayout = false;
      state.polishToSaved = true;
      state.detangle();
    } else {
      showSolution();
    }
  } else if ((mode === "graph" || mode === "sets") &&
             state && state.made === state.need &&
             state.layoutAdapter?.autoLayout &&
             !["polishing", "pretty"].includes(state.solutionLayout)) {
    // Gameplay has already committed the authored bridge topology; a
    // completed board only needs its renderer's optional layout pass.
    if (crafted && state.repairPlayerLayout) state.repairPlayerLayout();
    else state.layoutAdapter.autoLayout();
  } else {
    showSolution();
  }
});

// ---------- helpers ----------
const isBridge = n => n.gs.length > 1;
function isDone(n) {
  if (n.unplaced || (authoringStudio?.isConstruct() && !(n.gs && n.gs.length))) return false;
  return n.connected.length === n.gs.length;
}
// pillWidth (modules/puzzleGraph.js) and rectEdgeDist/segmentDistToPoint
// (modules/geometry.js) are pure functions of plain data -- game.js no
// longer imports them directly, since their only callers (computeSetLayout
// and friends) now live in modules/setRenderer.js, which imports them
// itself. TAG_H/mayCarryIdealTag moved there too, for the same reason.

// handleTap/checkClusterCompletion/showSolution now live in
// modules/gameLogic.js's createGameEngine
// factory (called below, once its DOM-touching dependencies exist) --
// the gameplay rules engine, decoupled from which rendering mode is
// currently active via hooks the active renderer sets on `state`
// itself (see buildGraph/buildSetGraph).

function updateSolutionHint() {
  const stage = state
    ? state.solutionLayout
    : null;
  const modeSwitchPolishing = !!state?.modeSwitchPolishing && stage !== "pretty";
  const usingLenses = !!state?.puzzle?.lenses?.length &&
    state.made === state.need &&
    state.phase !== "complete";
  if (usingLenses) {
    const preparing = state.phase === "lens-preparing";
    const busy = preparing || modeSwitchPolishing;
    showSolutionBtn.disabled = true;
    showSolutionBtn.setAttribute("aria-busy", String(busy));
    showSolutionBtn.textContent = modeSwitchPolishing
      ? "Polishing…"
      : preparing
        ? "Preparing lenses…"
        : "Map complete";
    updateModeControls();
    return;
  }
  const busy = modeSwitchPolishing || stage === "animating" || stage === "polishing";
  if (mode === "table") {
    const complete = !!state && state.made === state.need;
    showSolutionBtn.disabled = complete;
    showSolutionBtn.setAttribute("aria-busy", "false");
    showSolutionBtn.textContent = complete ? "Table complete" : "Show solution";
    updateModeControls();
    return;
  }
  showSolutionBtn.disabled = busy || stage === "pretty";
  showSolutionBtn.setAttribute("aria-busy", String(busy));
  showSolutionBtn.textContent = stage === "animating"
    ? "Untangling…"
    : modeSwitchPolishing
      ? "Polishing…"
      : stage === "animated"
      ? "Polish layout"
      : stage === "polishing"
        ? "Polishing…"
        : stage === "pretty"
          ? "Layout polished"
          : "Show solution";
  updateModeControls();
}

function setMessage(text, tone) {
  msgEl.textContent = text || "";
  msgEl.dataset.tone = tone || "";
}

// Catalogue-card facts for the dialog's About mode and the shared footer:
// the browse projection's titled category, curated catalogues the puzzle
// sits in, term count, and the published row's dates when the play index
// supplied them. A static or draft open has no publication date.
function puzzleAboutFacts(puzzle) {
  const browse = PUZZLES.find(entry => entry.id === puzzle.id);
  const entry = puzzleLoader.entries.find(item => item.id === puzzle.id);
  return {
    category: browse?.category || categoriesForPuzzle(puzzle)[0] || "",
    catalogues: cataloguesForPuzzle(puzzle, PUZZLES, CATALOGUES)
      .map(catalogue => catalogue.title)
      .filter(Boolean),
    termCount: puzzleNodeCount(puzzle),
    firstPublishedAt: entry?.firstPublishedAt || null,
    publishedAt: entry?.publishedAt || null,
    contentRevisedAt: entry?.contentRevisedAt || null
  };
}

// One slot: "Lesson" when the puzzle has an authored introduction (with its
// read/skip gate), "About" otherwise. The dialog shows the whole lesson.
function updateLearningIntroduction() {
  const introduction = state?.learningIntroduction || null;
  const gated = !layoutAuthoringMode && learningIntroductionGate(
    introduction,
    state?.learningIntroductionStatus
  );
  if (state) state.learningGated = gated;
  wrapEl.classList.toggle("learning-gated", gated);
  puzzleViewEl.classList.toggle("learning-gated", gated);
  learningIntroductionEl.hidden = !state?.puzzle;
  learningReviewBtn.hidden = !state?.puzzle || gated;
  learningReviewBtn.textContent = introduction ? "Lesson" : "About";
  const reviewLabel = !introduction
    ? "About this puzzle"
    : state?.learningIntroductionStatus === "read"
      ? "Review introduction"
      : "Read the learning introduction";
  learningReviewBtn.title = reviewLabel;
  learningReviewBtn.setAttribute("aria-label", reviewLabel);
  learningIntroductionEl.model = state?.puzzle ? {
    puzzle: state.puzzle,
    introduction,
    about: puzzleAboutFacts(state.puzzle),
    gate: gated,
    status: state.learningIntroductionStatus
  } : null;
}

function recordLearningIntroductionStatus(status, puzzleId) {
  if (!state?.learningIntroduction || state.puzzle.id !== puzzleId) return;
  const wasGated = state.learningGated;
  saveLearningIntroductionStatus(localStorage, state.puzzle, status);
  state.learningIntroductionStatus = status;
  updateLearningIntroduction();
  if (wasGated && !state.learningGated) {
    const presolvePending = state.autoPresolvePending === true;
    const sharedPending = pendingInitialSharedParams;
    const completePending = state.preconnectedCompletePending === true;
    if (!presolvePending && !sharedPending && !completePending) {
      setMessage(
        status === "read"
          ? "Introduction complete. Organize the ideas on the board."
          : "Introduction skipped. You can review it at any time.",
        "good"
      );
    }
    titleEl.focus();
    if (sharedPending) {
      const params = pendingInitialSharedParams;
      pendingInitialSharedParams = null;
      state.autoPresolvePending = false;
      replayInitialSharedState(params);
    } else if (presolvePending) {
      state.autoPresolvePending = false;
      beginAutomaticPresolve();
    } else if (completePending) {
      state.preconnectedCompletePending = false;
      finishPreconnectedBoard();
    }
  }
}

learningIntroductionEl.addEventListener("learning-introduction-status", event => {
  recordLearningIntroductionStatus(event.detail?.status, event.detail?.puzzleId);
});
learningReviewBtn.addEventListener("click", event => {
  learningIntroductionEl.openLesson(event.currentTarget);
});

function captureLensSession() {
  if (!state?.puzzle?.lenses?.length || state.made !== state.need) return null;
  if (state.lensMode === "assignment") {
    return {
      phase: state.phase,
      assignments: [...state.lensAssignments]
    };
  }
  return {
    index: state.lensIndex || 0,
    phase: state.phase,
    selections: [...(state.lensSelections || [])],
    selection: state.lensQuizSelection ?? null,
    finalLensReview: state.finalLensReview === true
  };
}

function chooseLensForNode(node, lensId) {
  if (state?.phase !== "lens-assigning" ||
      !node?.word ||
      !assignmentConceptWords(state.puzzle).includes(node.word)) {
    return;
  }
  if (lensId) state.lensAssignments.set(node.word, lensId);
  else state.lensAssignments.delete(node.word);
  const assigned = state.lensAssignments.size;
  const total = assignmentConceptWords(state.puzzle).length;
  setMessage(
    assigned === total
      ? "Every badged concept has a lens. Review your assignments, then check them."
      : `${assigned} of ${total} concepts assigned.`,
    "good"
  );
  updateLensInterface();
  persistPlayerSession();
}

function openLensAssignment(node) {
  if (state?.phase !== "lens-assigning" ||
      !node?.word ||
      !assignmentConceptWords(state.puzzle).includes(node.word)) {
    return false;
  }
  return lensAssignmentEl.openChooser(node.word, document.activeElement);
}

function chooseLensQuizOption(optionId) {
  if (state?.phase !== "lens-quiz-answering") return;
  state.lensQuizSelection = optionId;
  updateLensInterface();
  persistPlayerSession();
}

function renderLensQuizOptions(lens) {
  lensQuizOptionsEl.replaceChildren();
  if (!lens) return;
  const revealed = lensReviewIsVisible(state);
  for (const option of quizOptionsForDisplay(state.puzzle, lens)) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "lens-quiz-option";
    button.textContent = option.label;
    button.disabled = revealed;
    const selected = state.lensQuizSelection === option.id;
    button.setAttribute("aria-pressed", String(selected));
    if (selected) button.classList.add("selected");
    if (revealed) button.classList.add(option.correct ? "correct" : "incorrect");
    button.addEventListener("click", () => chooseLensQuizOption(option.id));
    lensQuizOptionsEl.appendChild(button);
  }
}

function renderLensExplanation(lens) {
  lensExplanationEl.replaceChildren();
  lensExplanationEl.classList.toggle("lens-hover-ping", lensRevealHoverPingEnabled(siteSettings));
  if (!lens) return;
  const explanation = document.createElement("div");
  explanation.textContent = lens.explanation;
  lensExplanationEl.appendChild(explanation);
  if (!lens.reasons) return;
  const list = document.createElement("ul");
  lens.targets.forEach(word => {
    if (!lens.reasons[word]) return;
    const item = document.createElement("li");
    const term = document.createElement("strong");
    term.textContent = `${word}: `;
    term.dataset.lensTerm = word;
    item.append(term, lens.reasons[word]);
    list.appendChild(item);
  });
  if (list.children.length) lensExplanationEl.appendChild(list);
}

// Site setting lensRevealHoverPing: pointing at an answer named in the
// explanation pings its pill on the board, and a tap does the same.
function pingExplainedTerm(event) {
  if (!lensRevealHoverPingEnabled(siteSettings)) return;
  const term = event.target.closest?.("[data-lens-term]");
  if (!term || !lensExplanationEl.contains(term)) return;
  if (event.type === "pointerover" && term.contains(event.relatedTarget)) return;
  if (mode === "table") state.tableLensEffects?.ping(term.dataset.lensTerm, { reducedMotion: prefersReducedMotion() });
  else pingLensTerm(svg, term.dataset.lensTerm, { reducedMotion: prefersReducedMotion() });
}
lensExplanationEl.addEventListener("pointerover", pingExplainedTerm);
lensExplanationEl.addEventListener("click", pingExplainedTerm);

function renderLensReview(lens) {
  if (state.lensMode === "quiz") {
    renderLensQuizOptions(lens);
    const result = lensQuizResult(lens, state.lensQuizSelection);
    lensResultEl.textContent = result.correct
      ? `Correct — ${result.correctOption?.label}.`
      : `Not quite — the correct answer was ${result.correctOption?.label}.`;
  } else {
    const result = lensResult(lens, state.lensSelections);
    lensResultEl.textContent = sequentialLensResultText(state.puzzle, lens, result);
  }
  renderLensExplanation(lens);
}

function updateLensInterface({ paint = true } = {}) {
  svg.classed(
    "lens-assignment-focus",
    state?.lensMode === "assignment" && state.phase !== "assembling"
  );
  if (!state?.puzzle?.lenses?.length || state.phase === "assembling") {
    lensPanelEl.hidden = true;
    lensAssignmentEl.hidden = true;
    return;
  }
  const lenses = state.puzzle.lenses;
  const lens = currentLens(state);

  if (state.lensMode === "assignment") {
    lensPanelEl.hidden = true;
    lensAssignmentEl.hidden = false;
    let result = null;
    if (state.phase === "lens-preparing") {
      state.progressLabel = "Preparing lenses…";
    } else if (state.phase === "lens-assigning") {
      state.progressLabel =
        `${state.lensAssignments.size} of ${assignmentConceptWords(state.puzzle).length} assigned`;
    } else if (state.phase === "complete") {
      result = state.lensAssignmentResult ||
        lensAssignmentResult(state.puzzle, state.lensAssignments);
      state.lensAssignmentResult = result;
      state.progressLabel = "Lens assignment complete";
    }
    lensAssignmentEl.model = {
      puzzle: state.puzzle,
      assignments: state.lensAssignments,
      phase: state.phase,
      result
    };
    updateModeControls();
    updateSolutionHint();
    if (paint) state.paint?.();
    return;
  }

  const quizMode = state.lensMode === "quiz";
  lensPanelEl.hidden = false;
  lensAssignmentEl.hidden = true;
  lensCheckBtn.hidden = true;
  lensCheckBtn.disabled = false;
  lensCheckBtn.textContent = quizMode ? "Check answer" : "Check selections";
  lensNextBtn.hidden = true;
  lensResultEl.textContent = "";
  lensExplanationEl.replaceChildren();
  lensCompletionEl.hidden = true;
  lensCompletionEl.textContent = "";
  lensPromptEl.hidden = false;
  lensQuizOptionsEl.hidden = !quizMode;
  if (!quizMode) lensQuizOptionsEl.replaceChildren();

  if (state.phase === "lens-preparing") {
    lensProgressEl.textContent = "Concept lenses";
    lensPromptEl.textContent = "Preparing the completed map…";
    state.progressLabel = "Preparing lenses…";
  } else if (state.phase === "complete") {
    // Keep the player oriented to the lens they just completed while its
    // result and explanation remain visible below.
    lensProgressEl.textContent = state.finalLensReview
      ? `Lens ${state.lensIndex + 1} of ${lenses.length}`
      : "Lenses complete";
    // The final lens feedback is the resolution of the action the player
    // just took. Keep it contiguous, then mark the whole sequence complete
    // before the related-puzzle cards that follow this panel.
    lensPromptEl.textContent = "";
    lensPromptEl.hidden = true;
    state.progressLabel = `${lenses.length} lenses complete`;
    if (state.finalLensReview && lens) renderLensReview(lens);
    lensCompletionEl.textContent = lensCompletionMessage(state.puzzle);
    lensCompletionEl.hidden = false;
  } else if (lens) {
    lensProgressEl.textContent = `Lens ${state.lensIndex + 1} of ${lenses.length}`;
    lensPromptEl.textContent = lens.prompt;
    state.progressLabel = `Lens ${state.lensIndex + 1} of ${lenses.length}`;
    if (quizMode) {
      renderLensQuizOptions(lens);
      if (state.phase === "lens-quiz-answering") {
        lensCheckBtn.hidden = false;
        lensCheckBtn.disabled = !state.lensQuizSelection;
      } else if (lensReviewIsVisible(state)) {
        renderLensReview(lens);
      }
    } else if (state.phase === "lens-selecting") {
      lensCheckBtn.hidden = false;
    } else if (lensReviewIsVisible(state)) {
      renderLensReview(lens);
    }
    // Legacy saved final reveals still need their old exit route.
    if (state.phase === "lens-revealed") {
      lensNextBtn.hidden = false;
      lensNextBtn.textContent = state.lensIndex === lenses.length - 1
        ? "Finish lenses"
        : "Next lens";
    }
  }
  updateModeControls();
  updateSolutionHint();
  if (paint) state.paint?.();
}

// Pre-connect can leave a board with nothing left to place. Completion
// normally runs from the tap that makes the last link, so a board that
// loads already finished would stay in "assembling" and never open lenses,
// related puzzles, or the completed session. This is that same ending,
// without inventing a tap.
function finishPreconnectedBoard() {
  if (!state || state.phase !== "assembling" || state.made !== state.need) return;
  const alreadyRecorded = state.skipPreconnectedCompletionTrack === true;
  const hasLenses = !!state.puzzle.lenses?.length;
  if (!alreadyRecorded) {
    setMessage(
      hasLenses
        ? "Map complete. Now examine it through a different lens."
        : "Concept map complete. Well done.",
      "good"
    );
    state.onPuzzleSolved?.();
    if (hasLenses) {
      state.detangle?.();
      state.beginLensSequence?.();
      return;
    }
    trackPuzzleCompleted(state.puzzle.id, mode, state);
  }
  if (hasLenses) return;
  state.phase = "complete";
  overviewRenderer.showRelatedPuzzles(state.puzzle);
  updateLearningIntroduction();
  if (!alreadyRecorded) persistPlayerSession({ captureLayout: true });
  state.paint?.();
}

function beginAutomaticPresolve() {
  if (!state || state.made === state.need) return;
  state.restoringSession = true;
  try {
    showSolution();
  } finally {
    state.restoringSession = false;
  }
  if (state.lensStartPending) {
    state.lensStartPending = false;
    beginLensSequence();
  }
}

async function beginLensSequence() {
  if (!state?.puzzle?.lenses?.length || state.made !== state.need) return;
  if (lensPhaseActive(state) && state.phase !== "lens-preparing") return;
  const lensState = state;
  state.phase = "lens-preparing";
  state.lensIndex = 0;
  state.lensSelections = new Set();
  state.lensQuizSelection = null;
  state.finalLensReview = false;
  state.lensAssignments = new Map();
  state.lensAssignmentResult = null;
  state.selected = null;
  updateLensInterface();
  const pendingLayout = state.detanglePromise || state.prettyPrintPromise;
  if (pendingLayout) {
    try {
      await pendingLayout;
    } catch {
      // A readable, frozen live layout is still a valid stage if optional
      // polish fails; the lens activity itself should remain available.
    }
  }
  if (state !== lensState) return;
  // Show Solution already continues from the Star detangler into polish.
  // Lenses still wait for that pass before they freeze the map. A live
  // player completion already ran detangle before this freeze (an
  // uncrossing pass on Star; Graph/Circle's pretty-printer) so the last
  // connection is not locked in crossed.
  // A polish that ran out of time (layoutBudget.js) is not run again.
  if (state.completedViaShowSolution &&
      state.solutionLayout !== "pretty" &&
      !state.polishTimedOut &&
      typeof state.prettyPrint === "function") {
    try {
      await state.prettyPrint();
    } catch {
      // The stable detangled layout remains usable if optional polish
      // fails; lens selection should not be lost over presentation.
    }
  }
  if (state !== lensState) return;
  state.freezeForLenses?.();
  state.phase = state.lensMode === "assignment"
    ? "lens-assigning"
    : state.lensMode === "quiz"
      ? "lens-quiz-answering"
      : "lens-selecting";
  setMessage(
    state.lensMode === "assignment"
      ? "Map complete. Assign any badged concepts you recognize, then check your work."
      : state.lensMode === "quiz"
        ? "Map complete. Choose the answer you think is correct, then check it."
        : lensSelectInstruction(state.puzzle, currentLens(state)),
    "good"
  );
  updateLensInterface();
  persistPlayerSession({ captureLayout: true });
}

function restoreLensSession(savedLens) {
  if (!state.puzzle.lenses?.length) return;
  const count = state.puzzle.lenses.length;
  state.lensStartPending = false;
  if (!savedLens) {
    beginLensSequence();
    return;
  }
  if (state.lensMode === "assignment") {
    state.lensAssignments = new Map(savedLens.assignments || []);
    state.lensAssignmentResult = null;
    state.selected = null;
    state.freezeForLenses?.();
    if (savedLens.phase === "complete") {
      state.phase = "complete";
      state.lensAssignmentResult = lensAssignmentResult(
        state.puzzle,
        state.lensAssignments
      );
      overviewRenderer.showRelatedPuzzles(state.puzzle);
      setMessage("Saved completed lens assignment restored.", "good");
    } else {
      state.phase = "lens-assigning";
      setMessage("Saved lens assignments restored — continue classifying the map.", "good");
    }
    updateLensInterface();
    updateLearningIntroduction();
    if (state.solutionLayout === "animated") {
      state.modeSwitchLayoutPromise = finishLensLayoutAfterModeSwitch(state, mode);
    }
    return;
  }
  state.lensIndex = Math.max(0, Math.min(count - 1, Number(savedLens.index) || 0));
  state.lensSelections = new Set(savedLens.selections || []);
  state.lensQuizSelection = savedLens.selection ?? null;
  state.finalLensReview = savedLens.finalLensReview === true;
  state.selected = null;
  state.freezeForLenses?.();
  const quizMode = state.lensMode === "quiz";
  if (savedLens.phase === "complete") {
    state.phase = "complete";
    overviewRenderer.showRelatedPuzzles(state.puzzle);
    setMessage(`Saved completed puzzle restored — ${count} lenses complete.`, "good");
  } else {
    state.phase = savedLens.phase === "lens-revealed"
      ? "lens-revealed"
      : quizMode ? "lens-quiz-answering" : "lens-selecting";
    setMessage(
      state.phase === "lens-revealed"
        ? "Saved lens result restored."
        : quizMode
          ? "Saved lens progress restored — continue choosing your answer."
          : "Saved lens progress restored — continue your selections.",
      "good"
    );
  }
  updateLensInterface();
  updateLearningIntroduction();
  // A session saved before the automatic final pass may contain the
  // detangler's "animated" Star layout. Upgrade only that generated
  // state on restore; a player's organically completed custom layout
  // has no solutionLayout marker and remains untouched.
  if (state.solutionLayout === "animated") {
    state.modeSwitchLayoutPromise = finishLensLayoutAfterModeSwitch(state, mode);
  }
}

// Experimental (board.lensFlowTrace). Plays on the reveal and again
// whenever the board is rebuilt under a still-visible explanation (a mode
// switch, or reopening a saved session there): the new representation
// is worth seeing the flow in too, and a rebuild clears the old overlay.
function traceRevealedLens({ redraw = false } = {}) {
  if (!lensFlowTraceEnabled(state?.puzzle)) return;
  if (redraw && !lensReviewIsVisible(state)) return;
  if (mode === "table") {
    state.tableLensEffects?.trace({ legs: lensFlowTracePlan(state.puzzle, currentLens(state)),
      puzzle: state.puzzle, lens: currentLens(state), reducedMotion: prefersReducedMotion() });
    return;
  }
  playLensFlowTrace(
    svg,
    lensFlowTracePlan(state.puzzle, currentLens(state)),
    state.bridgeArmSegment,
    { reducedMotion: prefersReducedMotion() }
  );
}

function prefersReducedMotion() {
  return !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

// A reveal's board effects, in order: the reveal cue points at the answer
// pills, then the flow trace (when on) runs along the bridges they name.
// A rebuild under a still-visible explanation plays both again, since the
// pills have moved.
function revealLensOnBoard({ redraw = false } = {}) {
  if (!state || (redraw && !lensReviewIsVisible(state))) return;
  const revealState = state;
  const revealMode = mode;
  const quiz = state.lensMode === "quiz";
  const options = {
    cue: state.lensMode === "assignment" ? "none" : resolveLensRevealCue({
      puzzle: state.puzzle,
      settings: siteSettings,
      reducedMotion: prefersReducedMotion()
    }),
    targets: lensRevealTargets(currentLens(state), quiz ? null : state.lensSelections),
    reducedMotion: prefersReducedMotion(),
    onDone: () => {
      if (state === revealState && mode === revealMode) traceRevealedLens({ redraw });
    }
  };
  if (mode === "table") state.tableLensEffects?.reveal(options);
  else playLensRevealCue(svg, options);
}

// The layout view's Try: one cue on one lens's answers, saved nowhere.
// It is asked for, so it plays even with reduced motion on, and it brings
// the first answer into view, since the cue waits until one is on screen.
function previewLensRevealCue({ cue, lensIndex, traceOnly = false }) {
  const lens = state?.puzzle?.lenses?.[lensIndex];
  if (!lens) return;
  const targets = lensRevealTargets(lens);
  clearLensFlowTrace(svg);
  state.tableLensEffects?.clear();
  const previewState = state;
  const previewMode = mode;
  const trace = () => {
    if (state !== previewState || mode !== previewMode || (!traceOnly && !lensFlowTraceEnabled(state.puzzle))) return;
    const legs = lensFlowTracePlan(state.puzzle, lens);
    if (mode === "table") state.tableLensEffects?.trace({ legs, puzzle: state.puzzle, lens, reducedMotion: prefersReducedMotion() });
    else playLensFlowTrace(svg, legs, state.bridgeArmSegment, { reducedMotion: prefersReducedMotion() });
  };
  if (traceOnly) { clearLensRevealCue(svg); trace(); }
  else if (mode === "table") state.tableLensEffects?.reveal({ cue, targets, reducedMotion: prefersReducedMotion(), onDone: trace });
  else playLensRevealCue(svg, { cue, targets, onDone: trace });
  const pill = mode === "table"
    ? [...document.querySelectorAll("#table-board .table-row")].find(row => row.dataset.term === targets[0]?.word)?.querySelector(".table-term")
    : svg.selectAll("g.node")
    .filter(node => node?.word === targets[0]?.word)
    .node();
  const box = pill?.getBoundingClientRect();
  if (box && (box.top < 0 || box.bottom > window.innerHeight)) {
    pill.scrollIntoView({ block: "center", behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }
}

function finishLensSequence() {
  if (!state?.puzzle?.lenses?.length) return;
  state.phase = "complete";
  state.finalLensReview = true;
  state.freezeForLenses?.();
  setMessage(
    lensCompletionMessage(state.puzzle),
    "good"
  );
  overviewRenderer.showRelatedPuzzles(state.puzzle);
  trackPuzzleCompleted(state.puzzle.id, mode, state);
  updateLensInterface();
  revealLensOnBoard();
  updateLearningIntroduction();
  persistPlayerSession({ captureLayout: true });
}

function finishLensAssignment() {
  if (state?.phase !== "lens-assigning") return;
  lensAssignmentEl.closeChooser();
  state.lensAssignmentResult = lensAssignmentResult(
    state.puzzle,
    state.lensAssignments
  );
  state.phase = "complete";
  state.freezeForLenses?.();
  setMessage(
    `Lens assignment complete — ${lensAssignmentSummary(state.lensAssignmentResult)}`,
    "good"
  );
  overviewRenderer.showRelatedPuzzles(state.puzzle);
  trackPuzzleCompleted(state.puzzle.id, mode, state);
  updateLensInterface();
  updateLearningIntroduction();
  persistPlayerSession({ captureLayout: true });
}

lensAssignmentEl.addEventListener("lens-assignment-change", event => {
  const node = state?.nodes.find(candidate => candidate.word === event.detail?.word);
  chooseLensForNode(node, event.detail?.lensId || null);
});

lensAssignmentEl.addEventListener("lens-assignment-check", () => {
  finishLensAssignment();
});

lensCheckBtn.addEventListener("click", () => {
  if (state?.phase === "lens-quiz-answering") {
    if (!state.lensQuizSelection) return;
    if (state.lensIndex === state.puzzle.lenses.length - 1) {
      finishLensSequence();
      return;
    }
    state.phase = "lens-revealed";
    setMessage("Review the highlighted answer and explanation.", "good");
    updateLensInterface();
    revealLensOnBoard();
    persistPlayerSession();
    return;
  }
  if (state?.phase !== "lens-selecting") return;
  if (state.lensIndex === state.puzzle.lenses.length - 1) {
    finishLensSequence();
    return;
  }
  state.phase = "lens-revealed";
  setMessage("Review the highlighted answer set and explanation.", "good");
  updateLensInterface();
  revealLensOnBoard();
  persistPlayerSession();
});

lensNextBtn.addEventListener("click", () => {
  if (state?.phase !== "lens-revealed") return;
  if (state.lensIndex >= state.puzzle.lenses.length - 1) {
    finishLensSequence();
    return;
  }
  clearLensFlowTrace(svg);
  clearLensRevealCue(svg);
  state.tableLensEffects?.clear();
  state.lensIndex++;
  if (state.lensMode === "quiz") {
    state.lensQuizSelection = null;
    state.phase = "lens-quiz-answering";
    setMessage("Choose the answer you think is correct for the next lens.", "good");
  } else {
    state.lensSelections = new Set();
    state.phase = "lens-selecting";
    setMessage("Apply the next lens to the same completed map.", "good");
  }
  updateLensInterface();
  persistPlayerSession();
});

// Purely a display side effect, kept in its own line rather than folded
// into #message — it must never clobber (or be clobbered by) the game's
// own status text, since a hover can happen at any point mid-interaction.
// resolveLink/normalizeInfo/searchLink/linkLabel now live in
// modules/termInfo.js -- pure functions, no game-state dependency.

// A node's info can include real links, so simply clearing on
// mouseleave would yank them out from under the pointer the instant it
// moves from the node down toward #term-info to click one — this grace
// period, canceled if the pointer actually reaches the panel (see the
// mouseenter/mouseleave wiring on termInfoEl below), is what makes that
// trip possible. Deliberately not gated behind any dwell/intent delay on
// the *show* side, even though a busy board can put another info node
// on the direct path down to the panel: the common case is a player
// sweeping across several nodes to read them in quick succession, and
// that has to stay instant.
//
// A busy board can still put another info node on the direct path down
// to the panel, which — since hover has to stay instant for the common
// case above — would otherwise hijack the display the moment the
// pointer merely passes over it en route. Clicking (or tab-focusing) a
// node already draws a visible focus ring around it for free, with no
// extra state to invent — reusing exactly that as a lock is what
// resolves this without costing hover any latency: while some node is
// focused, further hover events are ignored entirely (see
// focusedInfoNode below), so the display only changes when focus itself
// moves to a different node. Plain mouse-only browsing, with nothing
// ever clicked, is completely unaffected and stays instant throughout.
let clearInfoTimer = null;
let focusedInfoNode = null;
let termInfoSubject = null;
// A node gets an outbound chip only when it authored a primary `link`
// (or seeAlso/citations). Missing-link Wikipedia search is deprecated:
// it looked unique and often landed on the wrong sense. Bridges have no
// automatic fallback. The info-dot still marks hand-written text
// specifically — a link-only override with no note shouldn't look like a
// definition.
function appendInfoAnchor(container, href, label = null) {
  const anchor = document.createElement("a");
  anchor.href = href;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  anchor.textContent = `${label || linkLabel(href)} ↗`;
  container.appendChild(anchor);
}

// Quiz mode's comparative reveal can put up to three different incorrect
// options' evidence on the board at once, all sharing the identical dotted
// style (see lens-quiz-incorrect in styles.css) -- nothing about the board
// itself says which option a given dotted node belongs to. Hovering already
// works unconditionally, in every phase, on every node (see the renderers'
// mouseenter wiring), so this rides that existing path rather than adding a
// new interaction just for quiz mode.
function quizEvidenceNote(n) {
  if (!state || !lensReviewIsVisible(state) ||
      normalizedLensMode(state.puzzle) !== "quiz") {
    return null;
  }
  const option = quizOptionForNode(n, currentLens(state));
  if (!option) return null;
  return option.correct
    ? `Evidence for ${option.label}, the correct answer. `
    : `Evidence for ${option.label}, not the correct answer. `;
}

function reservedTermInfoHeight() {
  return parseFloat(getComputedStyle(termInfoEl).lineHeight) * 2;
}
// Two lines stay reserved. A longer note sets an explicit height so the
// slot can ease open and closed; a short note leaves the stylesheet height
// alone, which is what keeps a sweep across ordinary nodes from resizing
// the page.
function fitTermInfo() {
  const copy = termInfoEl.querySelector(".term-info-copy");
  const reserved = reservedTermInfoHeight();
  termInfoEl.classList.add("expanded");
  const needed = copy.scrollHeight;
  if (needed > reserved + 1) {
    termInfoEl.style.height = `${Math.ceil(needed)}px`;
    return;
  }
  termInfoEl.classList.remove("expanded");
  termInfoEl.style.height = "";
}
function showTermInfo(n) {
  clearTimeout(clearInfoTimer);
  termInfoSubject = n;
  termInfoBodyEl.replaceChildren();
  const info = n.info || {};
  // One inline run, so the text and each link wrap as a single paragraph.
  // Citations are not part of this slot: they live in the Lesson or About
  // dialog. Notes that fit stay inside the reserved two lines; longer
  // ones grow the slot until the pointer leaves.
  const inner = document.createElement("span");
  const quizNote = quizEvidenceNote(n);
  const links = Array.isArray(info.links) ? info.links : [];
  const primary = links[0] || (info.link ? { href: info.link, label: info.linkLabel || null } : null);
  const rest = primary && links.length ? links.slice(1) : (info.seeAlso || []);
  const hasContent = !!(quizNote || info.text || primary || rest.length);
  if (!hasContent) {
    termInfoEl.classList.remove("visible", "expanded");
    termInfoEl.style.height = "";
    return;
  }
  if (quizNote) inner.append(quizNote);
  inner.append(info.text ? `${n.word}: ${info.text} ` : `${n.word} `);
  if (primary) appendInfoAnchor(inner, primary.href, primary.label);
  if (rest.length) {
    inner.append(" See also: ");
    rest.forEach((entry, index) => {
      if (index) inner.append(" · ");
      appendInfoAnchor(inner, entry.href, entry.label);
    });
  }
  termInfoBodyEl.append(inner);
  termInfoEl.classList.add("visible");
  fitTermInfo();
}
function clearTermInfo() {
  clearTimeout(clearInfoTimer);
  // Only smooths over brief gaps in pure mouse-only browsing now (a
  // small jitter between adjacent elements) — reaching a link reliably
  // is the focus lock's job (see focusTermInfo/blurTermInfo below), not
  // this timer's, so it no longer has to cover a full trip down to the
  // panel the way it once did. The slot eases back to two lines.
  clearInfoTimer = setTimeout(() => {
    if (focusedInfoNode) return;
    termInfoBodyEl.replaceChildren();
    termInfoEl.classList.remove("visible", "expanded");
    termInfoEl.style.height = "";
    termInfoSubject = null;
  }, 300);
}
// The pointer's trip from the node down to a link inside the panel
// passes through here — canceling the pending clear on arrival is what
// keeps it open for that trip; leaving again just resumes the same
// grace-period clear as leaving the node itself.
termInfoEl.addEventListener("mouseenter", () => clearTimeout(clearInfoTimer));
termInfoEl.addEventListener("mouseleave", () => clearTermInfo());

// Clicking (or tab-focusing) a node already draws a visible focus ring
// around it — reusing that as the "this display is locked" signal (see
// the comment above clearInfoTimer) rather than inventing a parallel
// selected/pinned concept of our own.
function focusTermInfo(n) {
  focusedInfoNode = n;
  showTermInfo(n);
}
function blurTermInfo(n) {
  if (focusedInfoNode !== n) return;
  focusedInfoNode = null;
  clearTermInfo();
}

// The puzzle title above the board gets the exact same hover/tap info
// popup a term or (in Star mode) a cluster title does -- same
// showTermInfo/focusTermInfo path. Missing authored links no longer
// synthesize a Wikipedia search chip. A single stable object, not a
// fresh one per hover, both for the focus-lock identity check in
// blurTermInfo (see its comment) and so this wiring only needs to happen
// once here rather than redone on every puzzle load -- loadPuzzle just
// updates its word/info in place.
const titlePopoverNode = { word: "", info: null };
titleEl.addEventListener("mouseenter", () => { if (!focusedInfoNode) showTermInfo(titlePopoverNode); });
titleEl.addEventListener("mouseleave", () => { if (!focusedInfoNode) clearTermInfo(); });
titleEl.addEventListener("focus", () => focusTermInfo(titlePopoverNode));
titleEl.addEventListener("blur", () => blurTermInfo(titlePopoverNode));

// `relation` (optional, bridges only) is { label, description } from
// RELATION_KINDS. `direction` is the earned source → bridge → destination
// reading for a directed bridge. Both remain secondary lines on the same
// card and appear at the exact moment the bridge fact itself does.
function addFactCard(kind, title, fact, relation, direction) {
  const card = document.createElement("div");
  card.className = `fact-card ${kind}`;
  card.innerHTML = `<strong>${title}</strong><span>${fact}</span>`;
  if (relation) {
    const line = document.createElement("span");
    line.className = "relation-kind";
    line.innerHTML = `<strong>${relation.label}.</strong> ${relation.description}`;
    card.appendChild(line);
  }
  if (direction) {
    const line = document.createElement("span");
    line.className = "bridge-direction";
    line.innerHTML = `<strong>Direction.</strong> ${direction}`;
    card.appendChild(line);
  }
  factsEl.appendChild(card);
}

// Where an explicit but stale or unrecognized route lands. The parameterless
// root is handled by the Library route; this fallback keeps old puzzle,
// category, and related-set links from becoming a blank or broken page.
//
// - A remembered last-played puzzle (localStorage.ccLastPuzzle, set by
//   loadPuzzle) that itself lists a relatedPuzzles entry advances to
//   that entry -- the one deliberately-authored "what's next" signal
//   this catalog has, so a returning visitor with one available moves
//   forward through it rather than replaying the same puzzle again.
// - Everything else -- no remembered puzzle, or a remembered puzzle with no
//   relatedPuzzles to advance into --
//   picks a random puzzle from puzzles/showcase.js's SHOWCASE_PUZZLE_IDS,
//   a short hand-picked sample rather than the whole catalog -- see that
//   file's own comment. Falls back to the whole catalog if that pool is
//   somehow empty, so this never dead-ends the page.
//
// Both lookups are fresh, not trusted blindly, in case the puzzle or
// its listed relatedPuzzles entry has since been removed from the
// catalog.
function goToDefaultLanding() {
  const lastId = localStorage.getItem("ccLastPuzzle");
  const lastPuzzle = lastId ? PUZZLES.find(p => p.id === lastId) : null;
  const nextId = lastPuzzle?.relatedPuzzles?.entries?.[0]?.id;
  const nextIndex = nextId ? PUZZLES.findIndex(p => p.id === nextId) : -1;
  if (nextIndex >= 0) {
    return loadPuzzle(nextIndex);
  }
  const pool = PUZZLES.filter(p => SHOWCASE_PUZZLE_IDS.has(p.id));
  const candidates = pool.length ? pool : PUZZLES;
  const chosen = candidates[Math.floor(Math.random() * candidates.length)];
  return loadPuzzle(PUZZLES.indexOf(chosen));
}

overviewRenderer = createOverviewRenderer({
  puzzles: PUZZLES,
  catalogues: CATALOGUES,
  storage: localStorage,
  layoutAuthoringMode,
  adminMode,
  authoringSearch: playSource === "d1",
  searchDrafts: SEARCH_DRAFTS,
  loadSearchProse,
  elements: {
    termInfoEl,
    messageEl: msgEl,
    relatedPuzzlesEl,
    puzzleInfoEl,
    puzzleCatalogueSuggestionEl,
    puzzleMetaEl,
    puzzleStatsReportEl,
    puzzleViewEl,
    puzzleControlsEl,
    browsePuzzlesBtn,
    contextNavEl,
    breadcrumbsEl,
    backToCatalogueBtn,
    overviewEl,
    overviewTitleEl,
    overviewSubtitleEl,
    overviewProgressEl,
    overviewSearchEl,
    overviewSearchInputEl,
    overviewSearchHintEl,
    overviewSearchStatusEl,
    overviewListEl,
    overviewRelatedCataloguesEl,
    overviewShareRowEl,
    overviewShareBtn,
    overviewShareStatusEl
  },
  getNavigationContext: () => appNavigation.getContext(),
  navigateTo: (...args) => appNavigation.navigateTo(...args),
  openPuzzle: (...args) => appNavigation.openPuzzle(...args),
  openDraft: draftId => {
    const id = String(draftId || "").trim();
    if (!id) return;
    const current = new URLSearchParams(location.search);
    const next = new URLSearchParams();
    next.set("puzzle", id);
    // The admin shortcut is the reviewer board. A working-copy card opened
    // from that session stays on that board instead of Construct.
    if (current.has("admin")) {
      next.set("admin", "");
      next.set("play", "");
    }
    const query = next.toString()
      .replace(/(^|&)admin=(?=&|$)/, "$1admin")
      .replace(/(^|&)play=(?=&|$)/, "$1play");
    window.location.assign(`${location.pathname}?${query}`);
  },
  persistCurrentPuzzle: () => {
    if (state) persistPlayerSession({ captureLayout: true });
  },
  copyLink,
  showTermInfo,
  clearTermInfo,
  focusTermInfo,
  blurTermInfo,
  getFocusedInfoNode: () => focusedInfoNode,
  shareUrlForRoute: route => appNavigation.shareUrlForRoute(route)
});

appNavigation = createAppNavigation({
  puzzles: PUZZLES,
  beforeRenderRoute: publicPlayIndexUrl ? async ({ initial }) => {
    if (initial) return true;
    if (publicIndexFallback) {
      if (publicIndexAnswered) {
        location.reload();
        return false;
      }
      probePublicIndex();
      return true;
    }
    if (Date.now() - publicIndexCheckedAt < 30_000) return true;
    // Claimed before the request, so navigations meanwhile skip the check
    // instead of each starting one.
    publicIndexCheckedAt = Date.now();
    try {
      const next = await loadPublicPlayIndex(publicPlayIndexUrl);
      if (JSON.stringify(next) === publicIndexSignature) return true;
    } catch (error) {
      console.error("Could not refresh published puzzles", error);
    }
    // A changed or unavailable index cannot safely use the old route data.
    // The current session has already been saved by navigation.
    location.reload();
    return false;
  } : null,
  drafts: SEARCH_DRAFTS,
  draftPriority: playSource === "d1",
  catalogues: CATALOGUES,
  layoutAuthoringMode,
  validModes: VALID_MODES,
  browsePuzzlesBtn,
  getState: () => state,
  persistCurrentPuzzle: () => {
    if (state) persistPlayerSession({ captureLayout: true });
  },
  loadPuzzle,
  loadDraftOverlay,
  loadCatalogueOverlay,
  leaveCatalogueAuthoring: () => catalogueStudio?.hide(),
  goToDefaultLanding,
  views: overviewRenderer,
  onContextChange: syncPickerToContext
});

// getState/getMode are accessors, not one-time values, since both
// `state` and `mode` are reassigned after this call (a fresh state
// object per loadPuzzle, a new mode string per setMode) -- the engine
// always needs whatever's current, not a stale snapshot from whenever
// createGameEngine happened to run.
const { handleTap, connectToCluster, checkClusterCompletion, canFillCluster, fillCluster, showSolution } = createGameEngine({
  getState: () => state,
  getMode: () => mode,
  isDone,
  isBridge,
  showTermInfo,
  setMessage,
  addFactCard,
  trackPuzzleCompleted,
  showRelatedPuzzles: overviewRenderer.showRelatedPuzzles,
  onPuzzleComplete: () => updateLearningIntroduction()
});

function onBoardTap(node, event) {
  if (authoringStudio?.isConstruct()) {
    authoringStudio.handleTap(node, event);
    return;
  }
  handleTap(node);
}

// A tap on a cluster's own label (a Star title, Graph's legend chip,
// Circle's circle) while a term is selected connects that term there: it
// forwards to the cluster's first seed, so the engine and share-link
// history see an ordinary member tap. Alt+Shift on a label fills the
// whole cluster instead. Returns whether the tap was used; an unused one
// keeps the label's info-only behavior.
function onClusterLabelTap(ci, event) {
  if (authoringStudio?.isConstruct()) {
    const cluster = state?.puzzle?.clusters?.[ci];
    if (cluster?.id) authoringStudio.handleClusterTap(cluster.id, event);
    return true;
  }
  if (!state || lensPhaseActive(state)) return false;
  if (event?.altKey && event?.shiftKey) return fillCluster(ci);
  if (!state.selected) return false;
  const seedWord = state.puzzle.clusters[ci]?.seeds?.[0];
  const seed = state.nodes.find(n => n.gs.length === 1 && n.gs[0] === ci && n.word === seedWord);
  if (!seed) return false;
  handleTap(seed);
  return true;
}

// ---------- cluster label menu ----------
// Right-click, long-press, or the Menu key on a cluster's label opens
// Solve / Reset / Summary for that cluster (clusterMenu.js).

// The saved moves without this cluster's: its members' placements and
// each bridge's link into it. Star's pre-connected bridges aren't moves,
// so a restart puts them back on its own.
function movesWithoutCluster(ci) {
  return semanticMovesForState(state).filter(move => {
    const source = state.nodes.find(n => n.word === move.source);
    const target = state.nodes.find(n => n.word === move.target);
    return isBridge(source) ? target?.gs[0] !== ci : source?.gs[0] !== ci;
  });
}

function canResetCluster(ci) {
  if (!state || authoringStudio?.isConstruct() || layoutAuthoringMode || overlayDraftId) return false;
  if (lensPhaseActive(state) || state.made === state.need) return false;
  return movesWithoutCluster(ci).length < state.moveHistory.length;
}

// Restarts the board and replays every other move, so the result is
// exactly the board the player would have if they had never placed this
// cluster's terms -- fact cards included: this cluster's comes back when
// it's finished again. The board lays itself out fresh, as Start over
// does; a saved arrangement still has the reset terms in their old spots.
function resetCluster(ci) {
  if (!canResetCluster(ci)) return false;
  const moves = movesWithoutCluster(ci);
  const keepMode = mode;
  const carried = {
    incorrectMoveCount: state.incorrectMoveCount,
    startedAt: state.startedAt,
    filledClusterCount: state.filledClusterCount,
    resetClusterCount: (state.resetClusterCount || 0) + 1,
    summaryBeforeCompleteCount: state.summaryBeforeCompleteCount,
    persistedMode: state.persistedMode,
    tableFeedback: state.tableFeedback
  };
  clearPlayerSession(localStorage, sessionStoragePuzzle());
  restartBoard();
  Object.assign(state, carried);
  if (mode !== keepMode) setMode(keepMode);
  replaySemanticMoves(moves);
  state.paint();
  persistPlayerSession({ captureLayout: true });
  setMessage(`${state.puzzle.clusters[ci].name} reset — its terms are back in play.`);
  return true;
}

const clusterSummary = createClusterSummary({ appendInfoAnchor });

function openClusterSummary(ci) {
  const unfinished = state.nodes.some(n => isBridge(n)
    ? n.gs.includes(ci) && !n.connected.includes(ci)
    : n.gs[0] === ci && !isDone(n));
  if (unfinished) state.summaryBeforeCompleteCount = (state.summaryBeforeCompleteCount || 0) + 1;
  clusterSummary.open(state, ci, { isDone, isBridge });
}

const clusterMenu = createClusterMenu({
  items: [
    {
      label: "Solve cluster",
      hint: "Alt+Shift+click",
      enabled: ci => !!state && !lensPhaseActive(state) && !authoringStudio?.isConstruct() && canFillCluster(ci),
      run: ci => fillCluster(ci)
    },
    { label: "Reset cluster", enabled: canResetCluster, run: resetCluster },
    {
      label: "Cluster summary",
      hint: "shows all terms",
      keepsFocus: true,
      enabled: () => !!state,
      run: openClusterSummary
    }
  ]
});

// Returns whether the menu took the event; otherwise the browser's own
// menu shows, as it does in authoring construct mode.
function onClusterContextMenu(ci, event, anchor) {
  if (!state?.puzzle?.clusters?.[ci] || authoringStudio?.isConstruct()) return false;
  event.preventDefault();
  clusterMenu.open(ci, event, anchor);
  return true;
}

const clusterLegend = createClusterLegend({
  container: document.getElementById("cluster-legend"),
  svg, isDone, isBridge,
  showTermInfo, clearTermInfo, focusTermInfo, blurTermInfo,
  getFocusedInfoNode: () => focusedInfoNode,
  onClusterTap: onClusterLabelTap,
  onClusterContextMenu
});

const { buildGraph } = createGraphRenderer({
  svg,
  getState: () => state,
  getW: () => W,
  getH: () => H,
  getSim: () => sim,
  setSim: newSim => { sim = newSim; },
  isDone, isBridge, handleTap: onBoardTap, showTermInfo, clearTermInfo, focusTermInfo, blurTermInfo,
  getFocusedInfoNode: () => focusedInfoNode,
  updateSolutionHint, countEl, setMessage,
  onBackgroundClick: event => authoringStudio?.handleBackgroundClick(event),
  onPaint: paintedState => clusterLegend.update(paintedState)
});

const { buildStarGraph } = createStarRenderer({
  svg,
  getState: () => state,
  getW: () => W,
  getH: () => H,
  getSim: () => sim,
  setSim: newSim => { sim = newSim; },
  isDone, isBridge, handleTap: onBoardTap, showTermInfo, clearTermInfo, focusTermInfo, blurTermInfo,
  getFocusedInfoNode: () => focusedInfoNode,
  updateSolutionHint, countEl, setMessage,
  onBackgroundClick: event => authoringStudio?.handleBackgroundClick(event),
  onClusterTitleTap: (title, event) => onClusterLabelTap(title.ci, event),
  onClusterContextMenu
});

const { buildSetGraph } = createSetRenderer({
  svg,
  getState: () => state,
  getW: () => W,
  getH: () => H,
  getSim: () => sim,
  isDone, isBridge, handleTap: onBoardTap, showTermInfo, clearTermInfo, focusTermInfo, blurTermInfo,
  getFocusedInfoNode: () => focusedInfoNode,
  updateSolutionHint, countEl, setMessage,
  onClusterTap: onClusterLabelTap,
  onClusterContextMenu
});

const { buildTable } = createTableRenderer({
  container: document.getElementById("table-board"),
  storage: localStorage,
  svg, getState: () => state, getSim: () => sim,
  isDone, isBridge, connectToCluster, handleTap: onBoardTap,
  showTermInfo, clearTermInfo, focusTermInfo, blurTermInfo,
  updateSolutionHint, countEl, onClusterContextMenu
});

// Single dispatch point for "build whatever the current `mode` is",
// used by both loadPuzzle and setMode rather than repeating the same
// mode branch in each.
function buildForMode() {
  clearLensRevealCue(svg);
  clearLensFlowTrace(svg);
  state.tableLensEffects?.clear();
  svg.node().style.display = mode === "table" ? "none" : "";
  document.getElementById("table-board").hidden = mode !== "table";
  if (mode !== "graph") clusterLegend.hide();
  (mode === "graph" ? buildGraph : mode === "star" ? buildStarGraph : mode === "table" ? buildTable : buildSetGraph)();
}

layoutAuthoring = createLayoutAuthoringController({
  layoutAuthoringMode,
  adminMode,
  storage: localStorage,
  getState: () => state,
  getMode: () => mode,
  getBoard: () => ({ width: W, height: H }),
  showSolution,
  saveLayout: playSource === "d1"
    ? args => saveLayout({ ...args, draftId: layoutDraftId(), onWorkingCopy: adoptFor(args.puzzleId) })
    : null,
  saveLayoutBoard: playSource === "d1"
    ? args => saveLayoutBoard({ ...args, draftId: layoutDraftId(), onWorkingCopy: adoptFor(args.puzzleId) })
    : null,
  // The automatic layout pass needs the local authoring server.
  layoutPass: playSource === "d1"
    ? { start: startLayoutPass, status: layoutPassStatus }
    : null,
  getDraftId: () => layoutDraftId(),
  previewBoardSize,
  previewLensRevealCue,
  getSiteSettings: () => siteSettings,
  saveSiteSettings: playSource === "d1"
    ? async patch => {
      siteSettings = await saveSiteSettings({ settings: patch });
      if (state && lensReviewIsVisible(state)) renderLensExplanation(currentLens(state));
      return siteSettings;
    }
    : null,
  restartBoard
});

// ---------- layout authoring ----------
// The ?author=layout panel and ?admin layout actions live in
// modules/layoutAuthoring.js. Same gate on production and on the
// authoring server: reviewers at `/` see the player, not these tools.
// Player-loop policy (skip sessions and the learning gate) stays here.

function puzzleUsesLargeBoard(puzzle) {
  return derivedLarge(puzzleNodeCount(puzzle));
}

let boardSizeRebuildTimer = null;

// The layout view's arrangement while the board is being resized: taken
// once, before the first preview changes the size, and put back re-centred
// on the rebuilt board, so a resize adds or removes margin all round
// instead of asking for a new layout.
let resizeArrangement = null;

// A mode switch or a new puzzle cancels a scheduled resize rebuild and the
// arrangement taken for it: neither belongs to the new board.
function cancelPendingResize() {
  clearTimeout(boardSizeRebuildTimer);
  resizeArrangement = null;
}

function rebuildBoardForSize() {
  if (!state) return;
  if (state.stopRenderer) state.stopRenderer();
  state.setLayout = null;
  state.solutionLayout = null;
  state.prettyPrint = null;
  state.prettyPrintPromise = null;
  state.setLayersReady = false;
  buildForMode();
  const kept = resizeArrangement;
  resizeArrangement = null;
  if (!layoutAuthoringMode) return;
  let restored = false;
  // Only on the board it was taken from: a mode switch or another puzzle
  // in between drops it (and cancels the pending rebuild; see
  // cancelPendingResize).
  if (kept && kept.state === state && kept.mode === mode && state.made === state.need &&
      typeof state.layoutAdapter?.apply === "function") {
    restored = state.layoutAdapter.apply(recentreLayoutDocument(kept.layout, { width: W, height: H }))?.valid === true;
    if (restored) updateSolutionHint();
  }
  // Kept arrangements for the other modes are re-centred when they return.
  layoutAuthoring.onBoardResized({ restored });
}

// Live administration preview. The viewBox changes immediately. The layout
// follows on a short delay so dragging the factor stays responsive, and a
// committed value rebuilds at once.
function previewBoardSize(factor, { rebuild = "schedule" } = {}) {
  if (!state?.puzzle) return null;
  if (layoutAuthoringMode && !resizeArrangement && state.made === state.need &&
      state.solutionLayout === "pretty" && typeof state.layoutAdapter?.capture === "function") {
    resizeArrangement = { state, mode, layout: state.layoutAdapter.capture() };
  }
  // Board size is a layout setting, read from the layout document first,
  // so the preview stages it there. A failed save previews the saved
  // factor again, which restores it.
  state.puzzle.layout = layoutDocumentWithBoard({ sizeFactor: factor }, state.puzzle.layout);
  applyBoardSize(state.puzzle);
  clearTimeout(boardSizeRebuildTimer);
  if (rebuild === "now") rebuildBoardForSize();
  else if (rebuild === "schedule") {
    boardSizeRebuildTimer = setTimeout(rebuildBoardForSize, 180);
  }
  return { width: W, height: H };
}

function applyBoardSize(puzzle) {
  const chosen = boardCanvas(puzzle);
  const expanded = chosen.width > BOARD_CANVAS.standard.width;
  wrapEl.classList.toggle("wide", expanded);
  const frame = boardDisplayFrame(puzzle);
  if (frame) wrapEl.style.setProperty("--board-max-width", `${frame}px`);
  else wrapEl.style.removeProperty("--board-max-width");
  // A narrow viewport cannot show the wider container, so a non-large
  // puzzle falls back to the standard canvas. Measure the viewport, not
  // the wrap: a size factor sets the wrap's max-width, and that width
  // would otherwise look like a narrow window. A large puzzle keeps the
  // expanded viewBox anyway: that size is what keeps its labels apart.
  const narrow = expanded && window.innerWidth < 900;
  const size = expanded && narrow && !puzzleUsesLargeBoard(puzzle)
    ? BOARD_CANVAS.standard
    : chosen;
  [W, H] = [size.width, size.height];
  svg.attr("viewBox", `0 0 ${W} ${H}`);
  // A saved layout from another board size, for an unchanged puzzle, is
  // re-centred onto this board so it stays exact (in memory only). Every
  // mode shares the board, so every mode's layout moves together.
  puzzle.layout = recentreSavedModes(puzzle.layout, puzzle, { width: W, height: H });
}

// ---------- load / reset ----------
function showPuzzleLoadFailure(browsePuzzle, error) {
  overviewRenderer.hideOverview();
  puzzleViewEl.classList.add("puzzle-load-failed");
  titleEl.textContent = browsePuzzle?.title || browsePuzzle?.id || "Puzzle";
  factsEl.innerHTML = "";
  relatedPuzzlesEl.innerHTML = "";
  svg.selectAll("*").remove();
  const modulePath = error instanceof PuzzleLoadError ? error.modulePath : "";
  setMessage(
    modulePath
      ? `This puzzle could not be loaded (${modulePath}). The rest of the library is still available.`
      : "This puzzle could not be loaded. The rest of the library is still available.",
    "error"
  );
  console.error("[concept-clusters] puzzle load failed", error);
}

function applyLoadedPuzzle(puzzle, index, {
  restoreSession = true,
  saveCurrent = true,
  persistInitial = true,
  focus = false,
  overlay = false,
  authoringConstruct = false,
  authoringBoard = null,
  selectedWord = null,
  selectedClusterId = null
} = {}) {
  puzzleViewEl.classList.remove("puzzle-load-failed");
  cancelPendingResize();
  if (state && state.puzzle.id !== puzzle.id) pendingInitialSharedParams = null;
  const learningIntroduction = normalizedLearningIntroduction(puzzle);
  const learningIntroductionStatus = learningIntroduction
    ? loadLearningIntroductionStatus(localStorage, puzzle)
    : null;
  const learningGated = !layoutAuthoringMode && !authoringConstruct && learningIntroductionGate(
    learningIntroduction,
    learningIntroductionStatus
  );
  wrapEl.classList.toggle("learning-gated", learningGated);
  puzzleViewEl.classList.toggle("learning-gated", learningGated);
  learningIntroductionEl.closeLesson();
  appNavigation.notePuzzleLoaded();
  browsePuzzlesBtn.disabled = false;
  const savedSession = !layoutAuthoringMode && !authoringConstruct && restoreSession
    ? loadPlayerSession(localStorage, sessionStoragePuzzle(puzzle))
    : null;
  if (authoringConstruct) {
    mode = constructViewMode === "graph" ? "graph" : "star";
    updateModeControls();
  } else if (!layoutAuthoringMode && !VALID_MODES.includes(urlMode) && savedSession) {
    mode = savedSession.currentMode;
    updateModeControls();
  } else if (!layoutAuthoringMode && !VALID_MODES.includes(urlMode) &&
      singleClusterVocabulary(puzzle)) {
    // No saved mode for this puzzle, and no &mode= view override. Use
    // Circle for this visit only — do not write the global ccMode preference.
    mode = "sets";
    updateModeControls();
  }
  overviewRenderer.hideOverview();
  // Info shown for the previous overview or puzzle is stale as soon as a
  // different puzzle loads. Clear it synchronously rather than leaving its
  // citation/link layout around for the normal mouseleave grace period.
  clearTimeout(clearInfoTimer);
  focusedInfoNode = null;
  termInfoSubject = null;
  termInfoBodyEl.replaceChildren();
  termInfoEl.classList.remove("visible", "expanded");
  termInfoEl.style.height = "";
  currentIndex = index;
  // Individual puzzles no longer have picker options; once one is opened,
  // return the global navigation control to its neutral prompt.
  pickerEl.value = "";
  // Remembered so a later root-URL visit with no params can pick up
  // where this visitor left off, instead of always landing on whatever
  // happens to be array index 0 -- see the bootstrap below for why that
  // default stopped making sense once the catalog covers genuinely
  // unrelated subjects (a visitor here for one topic has no reason to
  // want a random other one first). Every path into a puzzle goes
  // through this function, so this is the one place that needs it.
  // Overlay plays must not become last-played: `/` would look the draft
  // id up in the published manifest and miss.
  if (!overlay) {
    localStorage.setItem("ccLastPuzzle", puzzle.id);
    trackPuzzleLoad(puzzle.id, mode);
  }
  titleEl.textContent = puzzle.title;
  titlePopoverNode.word = puzzle.title;
  // Normalized, not the raw puzzle.info -- showTermInfo reads
  // n.info.text/.link/.linkLabel/.seeAlso directly (every other node reaching it
  // is pre-normalized by puzzleGraph.js), so a raw "wiki:" shorthand or
  // plain-string info here would render broken (an unresolved wiki:
  // href, or missing text) the moment a puzzle actually authors it that
  // way -- untriggered so far only because no puzzle has authored info
  // yet, not because it was actually handled.
  titlePopoverNode.info = normalizeInfo(puzzle.info);
  largeBadgeEl.classList.toggle("shown", puzzleUsesLargeBoard(puzzle));
  lensesBadgeEl.classList.toggle("shown", !!puzzle.lenses?.length);
  overviewRenderer.showPuzzleInfo(puzzle);
  overviewRenderer.showPuzzleCatalogueSuggestion(puzzle);
  overviewRenderer.showPuzzleMeta(puzzle);
  if (canEditPuzzles) {
    puzzleEditLinkEl.href = `/admin/drafts/${encodeURIComponent(puzzle.id)}`;
  }
  if (trialBoardSize != null) {
    puzzle.layout = layoutDocumentWithBoard({ sizeFactor: trialBoardSize }, puzzle.layout);
  }
  applyBoardSize(puzzle);
  factsEl.innerHTML = "";
  relatedPuzzlesEl.innerHTML = "";
  svg.classed("lens-assignment-focus", false);
  lensPanelEl.hidden = true;
  lensAssignmentEl.hidden = true;
  lensAssignmentEl.closeChooser();
  lensAssignmentEl.model = null;
  lensProgressEl.textContent = "";
  lensPromptEl.textContent = "";
  lensResultEl.textContent = "";
  lensExplanationEl.replaceChildren();
  setMessage(authoringConstruct
    ? "Construct: add a term, or tap an unplaced term then a cluster member to join."
    : mode === "table" ? "Check a cell to connect a term to its cluster." : "Tap a gray term to begin.");
  if (sim) sim.stop();
  // Stop the previous puzzle's own renderer-specific state too (Sets
  // mode's live simulation in particular) before it's replaced below --
  // otherwise switching puzzles (or hitting Start Over) while in Sets
  // mode would leave the old puzzle's simulation ticking in the
  // background against now-detached DOM.
  if (state && state.stopRenderer) state.stopRenderer();
  svg.selectAll("*").remove();

  const built = authoringBoard || buildNodesAndLinks(puzzle);
  // The connection is part of the shared board, not of one renderer.
  // Applying it only for the mode that happened to load would drop those
  // bridges when the player switches layout.
  if (!authoringConstruct && starBridgePreconnectEnabled(puzzle)) {
    applyStarBridgePreconnect(puzzle, built.nodes, built.links);
    built.need = remainingLinkCount(built.nodes);
  }
  const { nodes, links, need } = built;
  state = {
    puzzle, nodes, links, selected: null, made: 0,
    need: authoringConstruct ? 0 : need, shownClusters: new Set(),
    // Difficulty-signal tracking for trackPuzzleCompleted.
    incorrectMoveCount: 0,
    startedAt: Date.now(),
    completedViaShowSolution: false,
    hadProgressBeforeShowSolution: false,
    filledClusterCount: 0,
    resetClusterCount: 0,
    summaryBeforeCompleteCount: 0,
    solutionLayout: null,
    prettyPrint: null,
    prettyPrintPromise: null,
    modeSwitchPolishing: false,
    modeSwitchLayoutPromise: null,
    layoutAuthoring: layoutAuthoringMode,
    // Deliberate post-solve drags per mode (playerLayoutEffort.js).
    layoutEffort: savedSession?.effort || {},
    tableFeedback: savedSession?.tableFeedback || { rememberWrongChoices: false, wrongChoices: [] },
    // &layoutBudget=extended: the offline layout pass's larger search, which
    // can take most of a minute. Only the D1 authoring player honours it, so
    // a shared public link cannot make a player's Show Solution run it.
    layoutBudget: playSource === "d1" && pageParams.get("layoutBudget") === "extended"
      ? "extended"
      : "standard",
    restoringSession: false,
    learningIntroduction,
    learningIntroductionStatus,
    learningGated,
    phase: "assembling",
    lensMode: normalizedLensMode(puzzle),
    lensIndex: 0,
    lensSelections: new Set(),
    lensQuizSelection: null,
    lensAssignments: new Map(),
    lensAssignmentResult: null,
    finalLensReview: false,
    lensStartPending: false,
    progressLabel: authoringConstruct
      ? (authoringBoard?.unplacedCount
        ? `${authoringBoard.unplacedCount} unplaced`
        : "Construct")
      : null,
    persistedMode: VALID_MODES.includes(urlMode)
      ? (savedSession?.currentMode ||
        (VALID_MODES.includes(localStorage.getItem("ccMode")) ? localStorage.getItem("ccMode") : "star"))
      : mode,
    // Every successful connection, in order, as (source, target) node ids
    // — see handleTap's connect branch. This is exactly what a shared
    // "current progress" link encodes (see encodeMoves/decodeMoves
    // below), so it's ok that showSolution's simulated taps append here
    // too: sharing a link right after Show Solution faithfully replays
    // that too, rather than needing a special case.
    moveHistory: []
  };
  if (selectedWord) {
    state.selected = state.nodes.find(node => node.word === selectedWord) || null;
  }
  state.selectedClusterId = selectedClusterId || null;
  countEl.textContent = authoringConstruct
    ? (authoringBoard?.unplacedCount
      ? `${authoringBoard.unplacedCount} unplaced`
      : "Construct")
    : `0 of ${need} links`;

  buildForMode();
  state.beginLensSequence = beginLensSequence;
  state.openLensAssignment = openLensAssignment;
  state.assignLens = chooseLensForNode;
  state.toggleLensSelection = node => {
    if (state.phase !== "lens-selecting" || !node?.word) return;
    const lens = currentLens(state);
    toggleLensSelection(state.puzzle, lens, state.lensSelections, node.word);
    setMessage(lensSelectionSummary(state.puzzle, lens, state.lensSelections));
    updateLensInterface();
    persistPlayerSession();
  };
  state.onProgressChanged = () => persistPlayerSession();
  state.onPlayerLayoutChanged = () => schedulePlayerLayoutSave();
  // A player's drag is measured from start to end: how far the pill
  // travelled and whether the board got worse. Drags while the board is
  // still being built count at reduced weight (playerLayoutEffort.js).
  // That record decides whether polishing keeps the player's arrangement.
  let playerDrag = null;
  state.onPlayerDragStart = node => {
    playerDrag = null;
    if (state.layoutAuthoring) return;
    const metrics = state.layoutAdapter?.metrics?.();
    if (!metrics) return;
    playerDrag = {
      node,
      x: node.x,
      y: node.y,
      mode: state.layoutAdapter.mode,
      before: metrics,
      building: state.made !== state.need
    };
  };
  state.onPlayerDragEnd = node => {
    const start = playerDrag;
    playerDrag = null;
    if (!start || start.node !== node || state.layoutAdapter?.mode !== start.mode) return;
    const kind = classifyDrag({
      mode: start.mode,
      before: start.before,
      after: state.layoutAdapter.metrics(),
      displacement: Math.hypot(node.x - start.x, node.y - start.y)
    });
    if (!kind) return;
    state.layoutEffort = recordDrag(state.layoutEffort, start.mode, kind, { building: start.building });
    schedulePlayerLayoutSave();
  };
  updateModeControls();
  updateSolutionHint();
  updateLearningIntroduction();
  restorePlayerSession(savedSession);
  // A single-cluster Vocabulary board has no grouping decision, so it always
  // opens at its contextual lenses without asking the author to set preSolve.
  // Other puzzle kinds keep the explicit per-puzzle choice. Neither path is a
  // player action. Explicit preSolve still waits for a fresh session; the
  // single-cluster rule may finish an older partial grouping session because
  // that grouping has no player decision, while already-completed lens state
  // is preserved. Reuse the same solution replay as &solved links, suppressing
  // its intermediate progress messages before handing off to the lens flow.
  // While the learning introduction hides the board, wait to start that
  // replay. Running it underneath display:none finishes and freezes the
  // Star layout before the player can see it move.
  const automaticallyPreSolved = singleClusterVocabulary(puzzle) &&
    puzzle.lenses?.length > 0;
  if (!authoringConstruct && (!savedSession || automaticallyPreSolved) &&
      (puzzle.preSolve || automaticallyPreSolved) && state.made !== state.need) {
    if (state.learningGated) state.autoPresolvePending = true;
    else beginAutomaticPresolve();
  }
  if (!authoringConstruct && state.phase === "assembling" && state.made === state.need) {
    state.skipPreconnectedCompletionTrack = savedSession?.completed === true;
    if (state.learningGated) state.preconnectedCompletePending = true;
    else finishPreconnectedBoard();
  }
  if (persistInitial && !savedSession) persistPlayerSession();
  layoutAuthoring.onPuzzleLoaded();
  overviewRenderer.renderPuzzleBreadcrumb(puzzle);
  if (focus) titleEl.focus();
}

// Starts the open board again from the puzzle in memory, as opening it
// does but without a page load. The layout view's controls for how a board
// starts (bridge pre-connect, the Star free-term strip) have already put
// their change into state.puzzle. A restart is not a new visit, so it
// neither becomes last-played nor counts as a load.
function restartBoard() {
  if (!state?.puzzle) return;
  applyLoadedPuzzle(state.puzzle, currentIndex, {
    restoreSession: false,
    persistInitial: false,
    overlay: true
  });
}

async function loadPuzzle(index, options = {}) {
  const browsePuzzle = PUZZLES[index];
  if (!browsePuzzle) return;
  overlayDraftId = null;
  overlayPuzzle = null;
  layoutWorkingCopyId = null;
  authoringStudio?.hide();
  const generation = ++puzzleLoadGeneration;
  clearTimeout(playerLayoutSaveTimer);
  if (state && options.saveCurrent !== false) {
    persistPlayerSession({ captureLayout: true });
  }
  puzzleViewEl.classList.add("puzzle-loading");
  setMessage("Loading puzzle…");
  let puzzle;
  try {
    // Browse records deliberately contain enough content for Library and
    // search, but are not a gameplay contract. Both Git modules and D1
    // documents therefore enter the board through the same loader, which
    // supplies the runtime puzzle (including numeric bridge cluster refs).
    puzzle = await puzzleLoader.loadPuzzleAtIndex(index);
  } catch (error) {
    if (generation !== puzzleLoadGeneration) return;
    showPuzzleLoadFailure(browsePuzzle, error);
    return;
  } finally {
    if (generation === puzzleLoadGeneration) {
      puzzleViewEl.classList.remove("puzzle-loading");
    }
  }
  if (generation !== puzzleLoadGeneration) return;
  applyLoadedPuzzle(puzzle, index, options);
}

async function loadDraftOverlay(draftId, options = {}) {
  const generation = ++puzzleLoadGeneration;
  clearTimeout(playerLayoutSaveTimer);
  if (state && options.saveCurrent !== false) {
    persistPlayerSession({ captureLayout: true });
  }
  overlayDraftId = draftId;
  overlayPuzzle = null;
  layoutWorkingCopyId = null;
  catalogueStudio?.hide();
  constructViewMode = "star";
  puzzleViewEl.classList.add("puzzle-loading");
  setMessage("Loading draft…");
  try {
    if (!authoringStudio) throw new Error("Authoring studio is not available");
    const routeParams = new URLSearchParams(location.search);
    const play = options.play === true
      || routeParams.has("play")
      || routeParams.get("view") === "play"
      || layoutAuthoringMode;
    const requestedRevision = Number.parseInt(
      new URLSearchParams(location.search).get("revision") || "", 10
    );
    await authoringStudio.load(draftId, {
      play,
      ...(Number.isInteger(requestedRevision) && requestedRevision > 0
        ? { expectedRevision: requestedRevision }
        : {})
    });
    if (generation !== puzzleLoadGeneration) return;
  } catch (error) {
    if (generation !== puzzleLoadGeneration) return;
    showPuzzleLoadFailure(
      { id: draftId, title: "Draft" },
      error
    );
  } finally {
    if (generation === puzzleLoadGeneration) {
      puzzleViewEl.classList.remove("puzzle-loading");
    }
  }
}

async function loadCatalogueOverlay(catalogueId) {
  const generation = ++puzzleLoadGeneration;
  clearTimeout(playerLayoutSaveTimer);
  if (state) persistPlayerSession({ captureLayout: true });
  overlayDraftId = null;
  overlayPuzzle = null;
  layoutWorkingCopyId = null;
  authoringStudio?.hide();
  setMessage("Loading catalogue…");
  try {
    if (!catalogueStudio) throw new Error("Catalogue studio is not available");
    const routeParams = new URLSearchParams(location.search);
    const revision = Number.parseInt(routeParams.get("revision") || "", 10);
    const publicationNotice = routeParams.get("notice") === "published"
      && routeParams.get("catalogue_id") === catalogueId
      && Number.isInteger(revision) && revision > 0
      ? `Published ${catalogueId} as D1 revision ${revision}.${
        routeParams.get("cued") === "1" ? " Cued for the next freeze." : ""
      }`
      : "";
    await catalogueStudio.load(catalogueId, { message: publicationNotice });
    if (generation !== puzzleLoadGeneration) return;
    if (publicationNotice) {
      const cleanUrl = new URL(location.href);
      cleanUrl.searchParams.delete("notice");
      cleanUrl.searchParams.delete("catalogue_id");
      cleanUrl.searchParams.delete("revision");
      cleanUrl.searchParams.delete("cued");
      history.replaceState(
        history.state,
        "",
        cleanUrl.pathname + cleanUrl.search + cleanUrl.hash
      );
    }
  } catch (error) {
    if (generation !== puzzleLoadGeneration) return;
    setMessage(error instanceof Error ? error.message : String(error), "error");
  }
}

window.addEventListener("pagehide", () => {
  clearTimeout(playerLayoutSaveTimer);
  persistPlayerSession({ captureLayout: true });
});

// ---------- graph ----------
// buildGraph lives in modules/graphRenderer.js (see the
// createGraphRenderer call above); buildStarGraph lives in
// modules/starRenderer.js (see the createStarRenderer call above).

// ---------- interaction ----------
// handleTap/checkClusterCompletion/showSolution live in
// modules/gameLogic.js (see the createGameEngine call above).

// ---------- set-graph view ----------
// buildSetGraph and its helpers (computeSetLayout, pillClass,
// clusterPos, safePartialOffset, pillBasePosition, pillTarget,
// keepOutsideCircles, bridgeLineSegments, bridgeLineObstructed,
// renderBridgeLines) all live in modules/setRenderer.js (see the
// createSetRenderer call above).

// ---------- test/debug hooks ----------
// A module's top-level scope doesn't leak onto `window` the way the old
// classic <script> did -- this is the one deliberate, documented
// exception, so tests/*.mjs can still read live game state via
// page.evaluate(() => CC.state...) and devtools can poke at it by hand.
// Getters, not a one-time snapshot, since `state`/`mode` are reassigned
// (a fresh object per loadPuzzle call, a new string per setMode call).
// PUZZLES itself is included here for the same reason -- it used to be
// a genuine bare global (puzzles.js was a classic <script>, sharing the
// page's script-scope with every other classic script on it), but now
// that it's imported like everything else, it's just as private to
// this module as `state`/`mode` are, and every tests/*.mjs reference to
// bare `PUZZLES` had to move to `CC.PUZZLES` accordingly.
window.CC = {
  get state() { return state; },
  get mode() { return mode; },
  // Whether a background check found the publication index answering while
  // playing the static snapshot.
  get publicIndexAnswered() { return publicIndexAnswered; },
  isDone,
  isBridge,
  handleTap,
  showSolution,
  openPuzzle: (index, options) => appNavigation.openPuzzle(index, options),
  loadPuzzle,
  // Test seam: register a fixture board at runtime and get its index back,
  // for CC.openPuzzle(index). See puzzleLoader.registerPuzzle.
  registerPuzzle: puzzle => puzzleLoader.registerPuzzle(puzzle),
  get puzzleLoader() { return puzzleLoader; },
  get playSource() { return playSource; },
  waitForCurrentPuzzle: () => {
    if (overlayPuzzle) return Promise.resolve(overlayPuzzle);
    if (!Number.isInteger(currentIndex) || currentIndex < 0) {
      return Promise.resolve(null);
    }
    return puzzleLoader.loadPuzzleAtIndex(currentIndex);
  },
  get PUZZLES() { return PUZZLES; },
  get CATALOGUES() { return CATALOGUES; },
  SHOWCASE_PUZZLE_IDS,
  categorySlugFor,
  get activeCatalogue() { return appNavigation.getContext().catalogue; },
  get activeViewKind() { return appNavigation.getContext().viewKind; }
};

// Shared moves/solved are intentionally replayed exactly once, after
// the initial route has selected a puzzle. Same-document navigation and
// popstate only call renderCurrentRoute, so Back/Forward cannot replay
// stale one-time state.
function replayInitialSharedState(initialParams) {
  if (!state || (!initialParams.has("solved") && !initialParams.has("moves"))) return;
  if (state.learningGated) {
    pendingInitialSharedParams = new URLSearchParams(initialParams);
    return;
  }
  if (initialParams.has("solved")) {
    state.restoringSession = true;
    try {
      showSolution();
    } finally {
      state.restoringSession = false;
    }
    if (state.lensStartPending) {
      state.lensStartPending = false;
      beginLensSequence();
    }
    persistPlayerSession();
  } else {
    const sharedMoves = decodeMoves(initialParams.get("moves"), state.nodes.length);
    if (sharedMoves) {
      state.restoringSession = true;
      try {
        for (const m of sharedMoves) {
          const source = state.nodes[m.source];
          const target = state.nodes[m.target];
          if (source && target && !isDone(source)) {
            handleTap(source);
            handleTap(target);
          }
        }
      } catch {
        // Corrupt or incompatible move list (e.g. shared from a puzzle
        // that's since been edited) -- leave whatever partial state got
        // reconstructed rather than failing the whole page load over it.
      } finally {
        state.restoringSession = false;
      }
      state.selected = null;
      if (state.lensStartPending) {
        state.lensStartPending = false;
        beginLensSequence();
      } else {
        setMessage(state.made === state.need ? "Concept map complete. Well done."
          : mode === "table" ? "Check a cell to connect a term to its cluster." : "Tap a gray term to continue.");
        state.paint();
      }
      persistPlayerSession();
    }
  }
}

authoringStudio = createAuthoringStudio({
  root: document.getElementById("authoring-studio"),
  setMessage,
  applyConstructBoard(document, { draftId, selectedWord, selectedClusterId } = {}) {
    overlayDraftId = draftId;
    overlayPuzzle = null;
    const board = authoringBoardFromDocument(document);
    applyLoadedPuzzle(board.puzzle, -1, {
      restoreSession: false,
      persistInitial: false,
      overlay: true,
      authoringConstruct: true,
      authoringBoard: board,
      selectedWord,
      selectedClusterId
    });
  },
  applyPlayPuzzle(puzzle, { draftId } = {}) {
    overlayDraftId = draftId;
    overlayPuzzle = puzzle;
    applyLoadedPuzzle(puzzle, -1, {
      restoreSession: false,
      persistInitial: false,
      overlay: true
    });
  }
});

catalogueStudio = createCatalogueStudio({
  root: document.getElementById("catalogue-studio"),
  puzzles: PUZZLES,
  setMessage,
  paintOverview(document, extras = {}) {
    overviewRenderer.showAuthoringCatalogue(document, extras);
  }
});
bindCatalogueCardDrag(overviewListEl, {
  getEntries: () => catalogueStudio?.getDocument()?.entries,
  onMove: (fromIndex, toIndex) => catalogueStudio?.move(fromIndex, toIndex)
});

appNavigation.renderCurrentRoute({ initial: true }).then(() => {
  replayInitialSharedState(pageParams);
});
