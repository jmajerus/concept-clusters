// Minimal test runner — no framework, matching validate.mjs's own
// plain-Node style. Add a new test by writing a module that exports
// `name` and an async `run(page, baseURL)`, then listing it below.
// A module can also export `viewport` ({ width, height }) to run at a
// non-default size — see mobile-layout.mjs for a real example.
//
// Three suites, selected by CLI flag (see package.json). Each tier earns
// its name by its budget, and a tier that blows its budget has to shed a
// test, not keep the name:
//   quick    (`npm run test:quick`) -- under roughly 15 seconds. Node-only:
//            no Chromium, no dev server. Engines, schemas, canonicalization,
//            freeze planning, draft review rendering, MCP tool contracts.
//   standard (`npm test`) -- under roughly 60 seconds. Quick plus the
//            routinely affordable browser tests and the process-spawning
//            local dev checks. The everyday pre-commit run.
//   extended (`npm run test:extended`) -- every test, no budget: corpus-wide
//            browser sweeps, layout-quality searches, broad navigation
//            scenarios, and the JSON-LD interchange tests (JSON-LD is a
//            roadmap item, not an operational feature, so its tests are
//            extended-only by decision, not by cost).
// `npm run test:all` remains a compatibility alias for extended.
//
// Every suite also accepts `--side=play`, `--side=authoring`, or
// `--side=shared`. Play and authoring slices include shared tests; the shared
// slice is available when only cross-cutting infrastructure is relevant.
// Must stay the first import: see isolate-env.mjs.
import "./isolate-env.mjs";
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { startServer, serverURL } from "./lib/server.mjs";
import * as smoke from "./smoke.mjs";
import * as clusterLabelConnect from "./cluster-label-connect.mjs";
import * as clusterMenu from "./cluster-menu.mjs";
import * as tableMode from "./table-mode.mjs";
import * as tableSorting from "./table-sorting.mjs";
import * as tableFeedback from "./table-feedback.mjs";
import * as tableInfo from "./table-info.mjs";
import * as tablePanels from "./table-panels.mjs";
import * as tableLensEffects from "./table-lens-effects.mjs";
import * as solution from "./solution.mjs";
import * as layoutSanity from "./layout-sanity.mjs";
import * as mobileLayout from "./mobile-layout.mjs";
import * as sharing from "./sharing.mjs";
import * as bridgeOptional from "./bridge-optional.mjs";
import * as contentValidation from "./content-validation.mjs";
import * as nAryBridges from "./n-ary-bridges.mjs";
import * as bridgeDirection from "./bridge-direction.mjs";
import * as canonicalBridgeEndpoints from "./canonical-bridge-endpoints.mjs";
import * as starDetangle from "./star-detangle.mjs";
import * as starPrettyPrint from "./star-pretty-print.mjs";
import * as starLayoutAuthoring from "./star-layout-authoring.mjs";
import * as layoutAuthoringModes from "./layout-authoring-modes.mjs";
import * as starFreeStrip from "./star-free-strip.mjs";
import * as starBridgePreconnect from "./star-bridge-preconnect.mjs";
import * as layoutKeepBest from "./layout-keep-best.mjs";
import * as playerSessions from "./player-sessions.mjs";
import * as circlePrettyPrint from "./circle-pretty-print.mjs";
import * as graphPrettyPrint from "./graph-pretty-print.mjs";
import * as disconnectedLayoutQuality from "./disconnected-layout-quality.mjs";
import * as conceptLenses from "./concept-lenses.mjs";
import * as lensEngine from "./lens-engine.mjs";
import * as lensFlowTrace from "./lens-flow-trace.mjs";
import * as lensRevealCue from "./lens-reveal-cue.mjs";
import * as lensAssignment from "./lens-assignment.mjs";
import * as lensQuiz from "./lens-quiz.mjs";
import * as learningIntroductionEngine from "./learning-introduction-engine.mjs";
import * as learningIntroduction from "./learning-introduction.mjs";
import * as learningLessonSection from "./learning-lesson-section.mjs";
import * as jsonLdEngine from "./jsonld-engine.mjs";
import * as jsonLdCli from "./jsonld-cli.mjs";
import * as simplifiedPuzzleSchema from "./simplified-puzzle-schema.mjs";
import * as puzzleSymmetryFlags from "./puzzle-symmetry-flags.mjs";
import * as nodeCaseAudit from "./node-case-audit.mjs";
import * as learningLevel from "./learning-level.mjs";
import * as domainCatalogues from "./domain-catalogues.mjs";
import * as contentServices from "./content-services.mjs";
import * as authoringBoard from "./authoring-board.mjs";
import * as catalogueAuthorEngine from "./catalogue-author-engine.mjs";
import * as catalogueArticle from "./catalogue-article.mjs";
import * as ghostEssayLinks from "./ghost-essay-links.mjs";
import * as essays from "./essays.mjs";
import * as essayPanel from "./essay-panel.mjs";
import * as publisherEssays from "./publisher-essays.mjs";
import * as essayCopy from "./essay-copy.mjs";
import * as catalogueReviewPage from "./catalogue-review-page.mjs";
import * as authoringAdminIndex from "./authoring-admin-index.mjs";
import * as localCatalogueReview from "./local-catalogue-review.mjs";
import * as contentDocuments from "./content-documents.mjs";
import * as playerFacingRevision from "./player-facing-revision.mjs";
import * as contentDocumentCitations from "./content-document-citations.mjs";
import * as categoryRenamePreviousTitles from "./category-rename-previous-titles.mjs";
import * as categoryRenamePropagation from "./category-rename-propagation.mjs";
import * as categoryReferenceMigration from "./category-reference-migration.mjs";
import * as contentCanonicalization from "./content-canonicalization.mjs";
import * as contentFreezePlan from "./content-freeze-plan.mjs";
import * as contentFreezeApply from "./content-freeze-apply.mjs";
import * as freezePublication from "./freeze-publication.mjs";
import * as githubProductionManifest from "./github-production-manifest.mjs";
import * as authoringDeployGuards from "./authoring-deploy-guards.mjs";
import * as authorEngine from "./author-engine.mjs";
import * as draftReviewPage from "./draft-review-page.mjs";
import * as layoutWorkPending from "./layout-work-pending.mjs";
import * as draftReviewDiff from "./draft-review-diff.mjs";
import * as reviewPatch from "./review-patch.mjs";
import * as draftReviewEdit from "./draft-review-edit.mjs";
import * as localDraftReview from "./local-draft-review.mjs";
import * as draftIdRename from "./draft-id-rename.mjs";
import * as adminLessonBulkPublish from "./admin-lesson-bulk-publish.mjs";
import * as provenancePending from "./provenance-pending.mjs";
import * as provenanceEditService from "./provenance-edit-service.mjs";
import * as mcpAuthoring from "./mcp-authoring.mjs";
import * as mcpAuthoringDomains from "./mcp-authoring-domains.mjs";
import * as mcpAuthoringContract from "./mcp-authoring-contract.mjs";
import * as mcpAuthoringAnalytics from "./mcp-authoring-analytics.mjs";
import * as mcpTaxonomy from "./mcp-taxonomy.mjs";
import * as mcpClientIdentity from "./mcp-client-identity.mjs";
import * as mcpCallInvocation from "./mcp-call-invocation.mjs";
import * as authoringProvenance from "./authoring-provenance.mjs";
import * as authoringPuzzleSearch from "./authoring-puzzle-search.mjs";
import * as authoringInventoryCompleteness from "./authoring-inventory-completeness.mjs";
import * as authoringFitCompleteness from "./authoring-fit-completeness.mjs";
import * as authoringIntegratedCompleteness from "./authoring-integrated-completeness.mjs";
import * as authoringPlanBoards from "./authoring-plan-boards.mjs";
import * as puzzleBoardSize from "./puzzle-board-size.mjs";
import * as authoringSplitBoardPlanner from "./authoring-split-board-planner.mjs";
import * as authoringRecordSplitPlan from "./authoring-record-split-plan.mjs";
import * as authoringAssistanceLog from "./authoring-assistance-log.mjs";
import * as authoringChangeScore from "./authoring-change-score.mjs";
import * as authoringDomains from "./authoring-domains.mjs";
import * as authoringFieldOwnership from "./authoring-field-ownership.mjs";
import * as draftDomainColumns from "./draft-domain-columns.mjs";
import * as localGitHubConfig from "./local-github-config.mjs";
import * as localD1Workspace from "./local-d1-workspace.mjs";
import * as loadProjectEnv from "./load-project-env.mjs";
import * as authoringWorkspace from "./authoring-workspace.mjs";
import * as saveWorkingDraft from "./save-working-draft.mjs";
import * as stagingPlayLinks from "./staging-play-links.mjs";
import * as localDevHttp from "./local-dev-http.mjs";
import * as localDevHousekeep from "./local-dev-housekeep.mjs";
import * as boot from "./boot.mjs";
import * as puzzleManifest from "./puzzle-manifest.mjs";
import * as playCorpus from "./play-corpus.mjs";
import * as boardAdministration from "./board-administration.mjs";
import * as publicPlay from "./public-play.mjs";
import * as publicPlayBrowser from "./public-play-browser.mjs";
import * as catalogues from "./catalogues.mjs";
import * as catalogueNavigation from "./catalogue-navigation.mjs";
import * as metaCatalogues from "./meta-catalogues.mjs";
import * as multiCategory from "./multi-category.mjs";
import * as subcategories from "./subcategories.mjs";
import * as domains from "./domains.mjs";
import * as infoLinks from "./info-links.mjs";
import * as librarySearch from "./library-search.mjs";
import * as librarySearchEngine from "./library-search-engine.mjs";
import * as geometryVisibleSegment from "./geometry-visible-segment.mjs";
import * as circleMemberOrder from "./circle-member-order.mjs";
import * as layoutHints from "./layout-hints.mjs";
import * as layoutBoardSettings from "./layout-board-settings.mjs";
import * as graphLayoutRepair from "./graph-layout-repair.mjs";
import * as playerLayoutEffort from "./player-layout-effort.mjs";
import * as playerLayoutPolish from "./player-layout-polish.mjs";
import * as layoutPassJobs from "./layout-pass-jobs.mjs";
import * as autoLayoutWatcher from "./auto-layout-watcher.mjs";
import * as singleClusterLayout from "./single-cluster-layout.mjs";
import * as nonCryptographicHash from "./non-cryptographic-hash.mjs";
import * as skillRevisionStamp from "./skill-revision-stamp.mjs";
import * as wikiLinkCheck from "./wiki-link-check.mjs";
import * as reviewWorkflow from "./review-workflow.mjs";
import * as boardLimitWaivers from "./board-limit-waivers.mjs";
import * as mcpWaiverChatApproval from "./mcp-waiver-chat-approval.mjs";
import * as legacyBoardLift from "./legacy-board-lift.mjs";
import * as firstPublishedBackfill from "./first-published-backfill.mjs";
import * as d1LargeColumnCache from "./d1-large-column-cache.mjs";
import * as d1LostResponse from "./d1-lost-response.mjs";
import * as derivedRowMemo from "./derived-row-memo.mjs";
import * as lanAuthoringAccess from "./lan-authoring-access.mjs";
import * as postgresDraftTransaction from "./postgres-draft-transaction.mjs";
import * as constructionRecord from "./construction-record.mjs";
import * as citationBackfill from "./citation-backfill.mjs";
import * as zoteroBibtexFiling from "./zotero-bibtex-filing.mjs";
import * as taxonomySnapshot from "./taxonomy-snapshot.mjs";
import * as ontologyGraph from "./ontology-graph.mjs";
import * as ontologySync from "./ontology-sync.mjs";
import * as subjectsSubscriber from "./subjects-subscriber.mjs";
import * as domainRegistry from "./domain-registry.mjs";
import * as subjectCopyEditor from "./subject-copy-editor.mjs";
import * as mcpOntology from "./mcp-ontology.mjs";
import * as publishedReplica from "./published-replica.mjs";
import * as dispatchPlayDeploy from "./dispatch-play-deploy.mjs";
import * as mcpPortalSync from "./mcp-portal-sync.mjs";
import * as mcpToolCatalog from "./mcp-tool-catalog.mjs";

const allTests = [
  tableMode, tableSorting, tableFeedback, tableInfo, tablePanels, tableLensEffects,
  mcpAuthoringDomains, boardLimitWaivers, mcpWaiverChatApproval,
  smoke, solution, layoutSanity, mobileLayout, sharing, clusterLabelConnect, clusterMenu, bridgeOptional, contentValidation, nAryBridges, bridgeDirection, canonicalBridgeEndpoints,
  starDetangle, starPrettyPrint, starLayoutAuthoring, layoutAuthoringModes, starFreeStrip, starBridgePreconnect, layoutKeepBest, playerSessions,
  circlePrettyPrint, graphPrettyPrint, disconnectedLayoutQuality,
  conceptLenses, lensEngine, lensFlowTrace, lensRevealCue, lensAssignment, lensQuiz, catalogues, catalogueNavigation, metaCatalogues,
  learningIntroductionEngine, learningIntroduction, learningLessonSection,
  jsonLdEngine, jsonLdCli, simplifiedPuzzleSchema, puzzleSymmetryFlags, nodeCaseAudit, learningLevel, contentServices, authoringBoard, authorEngine, catalogueAuthorEngine, catalogueArticle, ghostEssayLinks, essays, essayPanel, publisherEssays, essayCopy, catalogueReviewPage, authoringAdminIndex, draftReviewPage, layoutWorkPending, draftReviewDiff, reviewPatch, draftReviewEdit, localDraftReview, draftIdRename, adminLessonBulkPublish, provenancePending, provenanceEditService, localCatalogueReview, contentDocuments, playerFacingRevision, contentDocumentCitations, categoryRenamePreviousTitles, categoryRenamePropagation, contentFreezePlan, contentFreezeApply, freezePublication, githubProductionManifest, authoringDeployGuards,   mcpAuthoring, mcpAuthoringContract, mcpAuthoringAnalytics, mcpTaxonomy, mcpClientIdentity, mcpCallInvocation, authoringProvenance, authoringPuzzleSearch, authoringInventoryCompleteness, authoringFitCompleteness, authoringIntegratedCompleteness, authoringPlanBoards, puzzleBoardSize, authoringSplitBoardPlanner, authoringRecordSplitPlan, authoringAssistanceLog, authoringChangeScore, authoringDomains, authoringFieldOwnership, draftDomainColumns, localGitHubConfig, localD1Workspace, loadProjectEnv, authoringWorkspace, saveWorkingDraft, stagingPlayLinks, localDevHttp, localDevHousekeep, boot, puzzleManifest, playCorpus, boardAdministration, publicPlay, publicPlayBrowser,
  multiCategory, subcategories, domains, infoLinks, librarySearch, librarySearchEngine,
  categoryReferenceMigration,
  contentCanonicalization,
  geometryVisibleSegment, circleMemberOrder, layoutHints, layoutBoardSettings, legacyBoardLift, firstPublishedBackfill, graphLayoutRepair, playerLayoutEffort, playerLayoutPolish, layoutPassJobs, autoLayoutWatcher, singleClusterLayout,
  nonCryptographicHash,
  skillRevisionStamp,
  wikiLinkCheck, reviewWorkflow, d1LargeColumnCache, d1LostResponse, derivedRowMemo,
  lanAuthoringAccess, postgresDraftTransaction, constructionRecord, citationBackfill, zoteroBibtexFiling, taxonomySnapshot, ontologyGraph, ontologySync, subjectsSubscriber, domainRegistry, subjectCopyEditor, mcpOntology, publishedReplica, dispatchPlayDeploy,
  mcpPortalSync, mcpToolCatalog
];

// Keep these lists intentional rather than making every new test quick or
// standard by default. Adding a test to allTests guarantees extended
// coverage; add it to standardTests when it is routinely affordable, and to
// quickTests only if it never touches the browser or the dev server.
const quickTests = [
  mcpAuthoringDomains, boardLimitWaivers, mcpWaiverChatApproval, lensEngine, lensFlowTrace, lensRevealCue, learningIntroductionEngine, simplifiedPuzzleSchema,
  puzzleSymmetryFlags, nodeCaseAudit, learningLevel, domainCatalogues, contentServices, authoringBoard, authorEngine,
  catalogueAuthorEngine, catalogueArticle, ghostEssayLinks, essays, essayPanel, publisherEssays, essayCopy, catalogueReviewPage, draftReviewPage, draftReviewDiff, reviewPatch, draftReviewEdit, localDraftReview, draftIdRename, adminLessonBulkPublish, provenancePending, provenanceEditService,
  contentDocuments, playerFacingRevision, contentDocumentCitations, categoryRenamePreviousTitles, categoryRenamePropagation, contentFreezePlan, contentFreezeApply,
  freezePublication, githubProductionManifest, authoringDeployGuards, mcpAuthoring, mcpAuthoringContract, mcpAuthoringAnalytics, mcpTaxonomy,
  mcpClientIdentity, mcpCallInvocation, authoringProvenance, authoringPuzzleSearch, authoringInventoryCompleteness,
  authoringFitCompleteness, authoringIntegratedCompleteness, authoringPlanBoards, puzzleBoardSize, authoringSplitBoardPlanner, authoringRecordSplitPlan, authoringChangeScore,
  authoringDomains, authoringFieldOwnership, draftDomainColumns, localGitHubConfig, localD1Workspace, loadProjectEnv,
  authoringWorkspace, saveWorkingDraft, stagingPlayLinks, boot, puzzleManifest, publicPlay, librarySearchEngine, catalogueNavigation, geometryVisibleSegment,
  circleMemberOrder, layoutHints, layoutBoardSettings, legacyBoardLift, firstPublishedBackfill, graphLayoutRepair, playerLayoutEffort, layoutPassJobs, autoLayoutWatcher, singleClusterLayout,
  categoryReferenceMigration, contentCanonicalization, nonCryptographicHash, skillRevisionStamp, wikiLinkCheck, reviewWorkflow, d1LargeColumnCache, d1LostResponse, derivedRowMemo,
  lanAuthoringAccess, postgresDraftTransaction, constructionRecord, citationBackfill, zoteroBibtexFiling, taxonomySnapshot, ontologyGraph, ontologySync, subjectsSubscriber, domainRegistry, subjectCopyEditor, mcpOntology, publishedReplica, dispatchPlayDeploy,
  mcpPortalSync, mcpToolCatalog
];

const standardTests = [
  ...quickTests,
  layoutWorkPending,
  tableMode, tableSorting, tableFeedback, tableInfo, tablePanels, tableLensEffects,
  mobileLayout, clusterLabelConnect, clusterMenu, bridgeOptional, nAryBridges, bridgeDirection, canonicalBridgeEndpoints, starFreeStrip, starBridgePreconnect, layoutKeepBest,
  learningLessonSection,
  authoringAdminIndex, localCatalogueReview, localDevHttp, localDevHousekeep, playCorpus, boardAdministration, publicPlayBrowser
];

// Side ownership is intentionally kept here, next to the suite membership,
// so adding a test cannot silently make one side's command incomplete. A
// shared test is included in both play and authoring slices because it checks
// a contract consumed by both surfaces.
const sideTests = {
  play: new Set([
    tableMode, tableSorting, tableFeedback, tableInfo, tablePanels, tableLensEffects,
    smoke, solution, layoutSanity, mobileLayout, sharing, clusterLabelConnect, clusterMenu,
    bridgeOptional, nAryBridges, bridgeDirection, canonicalBridgeEndpoints,
    starDetangle, starPrettyPrint, playerSessions,
    circlePrettyPrint, graphPrettyPrint, disconnectedLayoutQuality,
    conceptLenses, lensEngine, lensFlowTrace, lensAssignment, lensQuiz,
    catalogues, catalogueNavigation, metaCatalogues, learningIntroduction, learningLessonSection,
    learningIntroductionEngine, learningLevel, domainCatalogues,
    multiCategory, subcategories, domains, infoLinks,
    librarySearch, librarySearchEngine, boot, puzzleManifest, publicPlay,
    starFreeStrip, starBridgePreconnect, layoutKeepBest, playCorpus, publicPlayBrowser, geometryVisibleSegment, circleMemberOrder, graphLayoutRepair, playerLayoutEffort, playerLayoutPolish, singleClusterLayout
  ]),
  authoring: new Set([
    tableLensEffects,
    mcpAuthoringDomains, starLayoutAuthoring, layoutAuthoringModes,
    starFreeStrip, starBridgePreconnect, puzzleSymmetryFlags, nodeCaseAudit, contentServices,
    authoringBoard, authorEngine, catalogueAuthorEngine, catalogueReviewPage,
    authoringAdminIndex, draftReviewPage, layoutWorkPending, draftReviewDiff, reviewPatch, draftReviewEdit,
    localDraftReview, draftIdRename, adminLessonBulkPublish, provenancePending, provenanceEditService, localCatalogueReview, contentDocuments,
    playerFacingRevision,
    contentDocumentCitations, categoryRenamePreviousTitles,
    categoryRenamePropagation, contentFreezePlan, contentFreezeApply,
    freezePublication, githubProductionManifest, authoringDeployGuards, mcpAuthoring,
    mcpAuthoringContract, mcpAuthoringAnalytics, mcpTaxonomy,
    mcpClientIdentity, mcpCallInvocation, authoringProvenance,
    authoringPuzzleSearch, authoringInventoryCompleteness,
    authoringFitCompleteness, authoringIntegratedCompleteness,
    authoringPlanBoards, puzzleBoardSize, authoringSplitBoardPlanner, authoringRecordSplitPlan,
    authoringAssistanceLog, authoringChangeScore, authoringDomains,
    authoringFieldOwnership, draftDomainColumns, localGitHubConfig,
    localD1Workspace, loadProjectEnv, authoringWorkspace, saveWorkingDraft, stagingPlayLinks,
    localDevHttp, localDevHousekeep, playCorpus, boardAdministration, domains, wikiLinkCheck, reviewWorkflow,
    boardLimitWaivers, mcpWaiverChatApproval, layoutPassJobs, autoLayoutWatcher, legacyBoardLift, firstPublishedBackfill, d1LargeColumnCache, d1LostResponse, derivedRowMemo,
    lanAuthoringAccess, postgresDraftTransaction, constructionRecord, citationBackfill, zoteroBibtexFiling, taxonomySnapshot, ontologyGraph, ontologySync, subjectsSubscriber, domainRegistry, subjectCopyEditor, mcpOntology, publishedReplica, dispatchPlayDeploy,
    mcpPortalSync, mcpToolCatalog
  ]),
  shared: new Set([
    contentValidation, catalogueArticle, ghostEssayLinks, essays, essayPanel, publisherEssays, essayCopy,
    jsonLdEngine, jsonLdCli, simplifiedPuzzleSchema,
    categoryReferenceMigration, contentCanonicalization,
    nonCryptographicHash, skillRevisionStamp,
    puzzleBoardSize, geometryVisibleSegment, layoutHints, layoutBoardSettings, wikiLinkCheck, reviewWorkflow,
    lensRevealCue
  ])
};

const classifiedTests = new Set([
  ...sideTests.play,
  ...sideTests.authoring,
  ...sideTests.shared
]);
const unclassifiedTests = allTests.filter(test => !classifiedTests.has(test));
if (unclassifiedTests.length) {
  throw new Error(
    `Missing side classification for: ${unclassifiedTests.map(test => test.name).join(", ")}`
  );
}

const SUITES = {
  "--quick": ["quick", quickTests],
  "--standard": ["standard", standardTests],
  "--extended": ["extended", allTests],
  "--all": ["extended", allTests]
};

let suiteFlag = "--standard";
let side = null;
// Browser and process-spawning tests mostly wait on I/O, so several can be
// in flight at once in this one Node process; each gets its own page in its
// own context, the static server is stateless, and the spawning tests pick
// free ports and kill only their own children. `--lanes=1` (or TEST_LANES=1)
// restores the old one-at-a-time order when chasing a suspected
// cross-test interaction.
let lanes = Number(process.env.TEST_LANES) || 4;
const args = process.argv.slice(2);
for (let index = 0; index < args.length; index++) {
  const arg = args[index];
  if (Object.hasOwn(SUITES, arg)) {
    if (suiteFlag !== "--standard" && suiteFlag !== arg) {
      throw new Error(`Choose only one test suite: ${args.join(" ")}`);
    }
    suiteFlag = arg;
    continue;
  }
  if (arg === "--side") {
    if (side !== null) throw new Error("Specify --side only once");
    side = args[++index];
    if (!side) throw new Error("--side requires play, authoring, or shared");
    continue;
  }
  if (arg.startsWith("--side=")) {
    if (side !== null) throw new Error("Specify --side only once");
    side = arg.slice("--side=".length);
    continue;
  }
  if (arg.startsWith("--lanes=")) {
    lanes = Number(arg.slice("--lanes=".length));
    if (!Number.isInteger(lanes) || lanes < 1) throw new Error("--lanes needs a positive integer");
    continue;
  }
  throw new Error(`Unknown test-runner argument: ${arg}`);
}

if (side !== null && !Object.hasOwn(sideTests, side)) {
  throw new Error(`Unknown test side: ${side}; use play, authoring, or shared`);
}

const [which, suite] = SUITES[suiteFlag];
const selectedTests = side === null
  ? suite
  : suite.filter(test => sideTests[side].has(test) ||
      (side !== "shared" && sideTests.shared.has(test)));
if (!selectedTests.length) {
  throw new Error(`${which} suite has no tests for the ${side} side`);
}
console.log(`Running ${which}${side ? ` (${side} side)` : ""} suite (${selectedTests.length}/${suite.length} tests)\n`);

const DEFAULT_VIEWPORT = { width: 1400, height: 900 };
const root = join(dirname(fileURLToPath(import.meta.url)), "..");

// The quick suite is node-only: no server, no browser. A quick test that
// reaches for the page gets a clear failure, not a hang or a null error.
const headless = which === "quick";
const noBrowserPage = new Proxy({}, {
  get(_target, property) {
    if (property === "then") return undefined;
    throw new Error(
      `quick suite has no browser (page.${String(property)} was used); move this test to standardTests`
    );
  }
});

// Node-only tests run first, one at a time, while the server and Chromium
// come up behind them; the rest drain from one queue across the lanes,
// heaviest first (a test exports `heavy = true`) so the longest one is not
// the last to start.
const nodeOnly = new Set(quickTests);
const phaseOne = selectedTests.filter(test => nodeOnly.has(test));
const phaseTwo = selectedTests.filter(test => !nodeOnly.has(test))
  .sort((left, right) => Number(Boolean(right.heavy)) - Number(Boolean(left.heavy)));

const suiteStart = Date.now();
let failed = 0;
async function runOne(test, page, baseURL) {
  const start = Date.now();
  try {
    await test.run(page, baseURL);
    console.log(`ok   ${test.name} (${Date.now() - start}ms)`);
  } catch (err) {
    failed++;
    console.log(`FAIL ${test.name} (${Date.now() - start}ms)`);
    console.log(err.message.split("\n").map(l => `     ${l}`).join("\n"));
  }
}

const browserReady = headless || !phaseTwo.length
  ? null
  : Promise.all([startServer(root), chromium.launch()]);

for (const test of phaseOne) await runOne(test, noBrowserPage, null);

let server = null;
let browser = null;
if (browserReady) {
  [server, browser] = await browserReady;
  const baseURL = serverURL(server);
  const queue = [...phaseTwo];
  const laneCount = Math.min(lanes, queue.length);
  await Promise.all(Array.from({ length: laneCount }, async () => {
    while (queue.length) {
      const test = queue.shift();
      const page = await browser.newPage({ viewport: test.viewport || DEFAULT_VIEWPORT });
      try {
        await runOne(test, page, baseURL);
      } finally {
        await page.close();
      }
    }
  }));
}

if (browser) await browser.close();
if (server) server.close();

const seconds = ((Date.now() - suiteStart) / 1000).toFixed(1);
console.log(`\n${selectedTests.length - failed}/${selectedTests.length} passed in ${seconds}s${
  browserReady ? ` (${Math.min(lanes, phaseTwo.length)} lane${lanes === 1 ? "" : "s"})` : ""}`);
process.exit(failed ? 1 : 0);
