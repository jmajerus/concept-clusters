import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { gunzipSync } from "node:zlib";
import { createMemoryContentDocumentRepository } from "../modules/contentDocumentRepository.js";
import { seedPublishedPuzzles } from "../modules/contentDocumentSeed.js";
import { createLocalDraftReviewHandler } from "../modules/localDraftReview.js";
import {
  assemblePlayCorpus,
  assemblePlayCorpusProse,
  catalogueFromDocument,
  categoriesRegistryFromDocuments,
  compilePublishedPuzzle,
  htmlWithPlayCorpusMeta,
  PLAY_CORPUS_META_NAME
} from "../modules/playCorpus.js";
import { createLayoutPassJobs } from "../modules/layoutPassJobs.js";
import { createLocalPlayCorpusHandler } from "../modules/localPlayCorpus.js";
import { createPuzzleDraftStore } from "../modules/puzzleDraftStore.js";
import { createPuzzleLoader } from "../modules/puzzleLoader.js";
import {
  expectedStarLayoutNodeKeys,
  starLayoutRevision
} from "../modules/starLayoutSchema.js";
import {
  expectedCircleLayoutBridgeKeys,
  expectedCircleLayoutClusterKeys
} from "../modules/circleLayoutSchema.js";
import { expectedGraphLayoutNodeKeys } from "../modules/graphLayoutSchema.js";
import {
  emptyLayoutDocument,
  layoutDocumentForMode,
  parseLayoutDocument
} from "../modules/layoutDocument.js";
import { startServer, serverURL } from "./lib/server.mjs";
import { createServerTiming } from "../modules/serverTiming.js";

export const heavy = true; // among the longest browser tests; the runner starts it first
// Save endpoints stamp each mode's layout with savedAt (see
// stampLayoutSaved); compare the layout itself.
const unstamped = value => {
  if (!value || typeof value !== "object") return value;
  const { savedAt, ...rest } = value;
  return rest;
};

export const name = "authoring play corpus: D1 Library navigation without git modules";

const actor = { subject: "local-author" };

const labPuzzle = {
  id: "lab-d1-play",
  title: "Lab D1 play",
  category: "Science",
  provenance: {
    collaboration: "ai",
    contributors: [{ name: "Claude", model: "Claude Opus 4.7", reasoning: "high" }]
  },
  clusters: [
    { name: "Alpha", fact: "Alpha fact.", seeds: ["a1", "a2"], floatingTerms: ["a3"] },
    { name: "Beta", fact: "Beta fact.", seeds: ["b1", "b2"], floatingTerms: ["b3"] }
  ],
  bridges: [
    { term: "lab-bridge", clusters: ["alpha", "beta"], fact: "Connects the two." }
  ]
};

function createResponse() {
  return {
    status: 0,
    headers: null,
    body: "",
    headersSent: false,
    writeHead(status, headers) {
      this.status = status;
      this.headers = headers;
      this.headersSent = true;
    },
    end(body = "") {
      this.body = body;
    }
  };
}

export async function run(page) {
  {
    let clock = 0;
    const timing = createServerTiming(() => clock);
    clock = 5;
    timing.phase("fetch");
    timing.measure("compare", () => { clock += 2; });
    timing.measure("compare", () => { clock += 3; });
    assert.equal(timing.header(), "fetch;dur=5.0, compare;dur=5.0", "phases, then per-row sums");
    const headers = {};
    timing.apply({ setHeader: (name, value) => { headers[name] = value; }, headersSent: false });
    assert.equal(headers["Server-Timing"], timing.header());
  }

  const { puzzle, errors } = compilePublishedPuzzle(labPuzzle);
  assert.equal(errors.length, 0, errors.join("; "));
  assert.equal(puzzle.id, "lab-d1-play");
  assert.equal(puzzle.bridges[0].term, "lab-bridge");
  const layout = {
    schemaVersion: 1,
    puzzleId: puzzle.id,
    puzzleRevision: starLayoutRevision(puzzle),
    board: { width: 1000, height: 500 },
    nodes: Object.fromEntries(expectedStarLayoutNodeKeys(puzzle).map((key, index) => [
      key,
      { x: 40 + index * 20, y: 40 }
    ])),
    metrics: { lineCrossings: 0, edgeNodeIntersections: 0, overlaps: 0 }
  };
  const graphLayout = {
    schemaVersion: 1,
    puzzleId: puzzle.id,
    puzzleRevision: starLayoutRevision(puzzle),
    board: { width: 1000, height: 500 },
    nodes: Object.fromEntries(expectedGraphLayoutNodeKeys(puzzle).map((key, index) => [
      key,
      { x: 80 + index * 24, y: 180, pinned: true }
    ])),
    metrics: { lineCrossings: 0, edgeNodeIntersections: 0, overlaps: 0 }
  };
  const circleLayout = {
    schemaVersion: 1,
    puzzleId: puzzle.id,
    puzzleRevision: starLayoutRevision(puzzle),
    board: { width: 1000, height: 500 },
    stripHeight: 54,
    circles: Object.fromEntries(expectedCircleLayoutClusterKeys(puzzle).map((key, index) => [
      key,
      { x: index ? 720 : 280, y: 280, pinned: true }
    ])),
    bridges: Object.fromEntries(expectedCircleLayoutBridgeKeys(puzzle).map(key => [
      key,
      { x: 500, y: 280, pinned: true }
    ])),
    metrics: {
      hardOverlaps: 0,
      circleOverlaps: 0,
      headingOverlaps: 0,
      bridgeCircleOverlaps: 0,
      bridgeHeadingOverlaps: 0,
      bridgeBridgeOverlaps: 0,
      boundsViolations: 0,
      lineCrossings: 0,
      lineHeadingIntersections: 0,
      lineCircleIntersections: 0
    }
  };
  assert.throws(
    () => parseLayoutDocument("{"),
    /contains invalid JSON/
  );
  assert.throws(
    () => parseLayoutDocument(JSON.stringify({ schemaVersion: 1 })),
    /has an unsupported shape/
  );

  assert.equal(catalogueFromDocument({ id: "all", title: "All", entries: [] }), null);
  assert.equal(catalogueFromDocument({ id: "level-introductory", title: "Intro", entries: [] }), null);
  const meta = catalogueFromDocument({
    id: "holding-lab",
    title: "Holding lab",
    kind: "meta",
    ordered: false,
    entries: [{ id: "lab-set", reason: "nested" }],
    relatedCatalogues: { entries: [{ id: "other-meta" }] }
  });
  assert.equal(meta.kind, "meta");
  assert.equal(meta.ordered, false);
  assert.equal(meta.entries[0].id, "lab-set");

  const categories = categoriesRegistryFromDocuments([
    {
      id: "science",
      title: "Science",
      domain: "sciences-mathematics",
      info: { text: "From D1." }
    }
  ]);
  assert.equal(categories.Science.slug, "science");
  assert.equal(categories.Science.info.text, "From D1.");

  const assembled = assemblePlayCorpus({
    puzzleRows: [
      { id: "zebra-puzzle", publishedAt: "2026-01-01", document: { ...labPuzzle, id: "zebra-puzzle", title: "Zebra" } },
      { id: "lab-d1-play", publishedAt: "2026-01-02", document: labPuzzle }
    ],
    catalogueRows: [
      { document: { id: "all", title: "All", entries: [] } },
      { document: { id: "lab-set", title: "Lab set", entries: [{ id: "lab-d1-play" }] } }
    ],
    categoryRows: [{ document: { id: "science", title: "Science" } }],
    puzzleOrder: ["lab-d1-play", "zebra-puzzle"]
  });
  assert.deepEqual(assembled.puzzles.map(item => item.id), ["lab-d1-play", "zebra-puzzle"]);
  assert.equal(assembled.catalogues.length, 1);
  assert.equal(assembled.catalogues[0].id, "lab-set");
  assert.ok(assembled.puzzles[0]._searchTerms.includes("lab-bridge"));
  // The index leaves facts, lenses, and lessons to the prose download.
  assert.equal(assembled.proseUrl, "/play/corpus-prose.json");
  assert.equal("clusters" in assembled.puzzles[0], false);
  assert.doesNotMatch(JSON.stringify(assembled), /Alpha fact\./);
  assert.deepEqual(assembled.drafts, []);
  assert.deepEqual(assembled.settings, {});
  assert.deepEqual(assemblePlayCorpus({
    settings: { lensRevealCue: "ripple", unknown: true }
  }).settings, { lensRevealCue: "ripple" }, "the corpus carries known site settings only");
  const withDrafts = assemblePlayCorpus({
    puzzleRows: [{ id: "lab-d1-play", document: labPuzzle }],
    draftRows: [{
      draftId: "lab-d1-play",
      document: { ...labPuzzle, title: "Draft lab" }
    }]
  });
  assert.equal(withDrafts.drafts[0]._draftId, "lab-d1-play");
  assert.equal(withDrafts.drafts[0].title, "Draft lab");
  const lesson = { requirement: "optional", content: { text: "A lesson." } };
  const prose = assemblePlayCorpusProse({
    puzzleRows: [{ id: "lab-d1-play", document: labPuzzle }],
    draftRows: [{ draftId: "lab-draft", document: { ...labPuzzle, learningIntroduction: lesson } }]
  });
  assert.equal(prose.puzzles["lab-d1-play"].clusters[0].fact, "Alpha fact.");
  assert.deepEqual(prose.puzzles["lab-d1-play"].clusters[0].terms, ["a1", "a2", "a3"]);
  assert.deepEqual(prose.drafts["lab-draft"].learningIntroduction, lesson, "drafts are keyed by draft id");

  const injected = htmlWithPlayCorpusMeta("<html><head></head><body></body></html>");
  assert.match(injected, new RegExp(`name="${PLAY_CORPUS_META_NAME}"`));
  assert.equal(htmlWithPlayCorpusMeta(injected), injected);

  const fetched = [];
  const jsonLoader = createPuzzleLoader(
    [{ id: "lab-d1-play", module: "/play/puzzles/lab-d1-play.json", browse: { id: "lab-d1-play", title: "Lab D1 play" } }],
    {
      async loadPuzzle(entry) {
        fetched.push(entry.module);
        return puzzle;
      }
    }
  );
  const loaded = await jsonLoader.loadPuzzleById("lab-d1-play");
  assert.equal(loaded.id, "lab-d1-play");
  assert.deepEqual(fetched, ["/play/puzzles/lab-d1-play.json"]);

  const repo = createMemoryContentDocumentRepository();
  await seedPublishedPuzzles(repo, {
    async getPuzzleDocumentForPublication(id) {
      if (id !== "lab-d1-play") throw new Error(`unknown ${id}`);
      return labPuzzle;
    },
    getPuzzleLayoutForPublication() {
      return layoutDocumentForMode("star", layout);
    }
  }, ["lab-d1-play", "lab-d1-play", "missing-ignored"]);
  assert.equal((await repo.getPublished({ kind: "puzzle", id: "lab-d1-play" })).document.title, "Lab D1 play");
  assert.deepEqual(
    (await repo.getPublished({ kind: "puzzle", id: "lab-d1-play" })).layout,
    layoutDocumentForMode("star", layout)
  );
  await repo.publish({
    kind: "catalogue",
    id: "lab-set",
    document: { id: "lab-set", title: "Lab set", entries: [{ id: "lab-d1-play", reason: "Proof" }] },
    actor
  });
  await repo.publish({
    kind: "category",
    id: "science",
    document: { id: "science", title: "Science", domain: "sciences-mathematics", info: { text: "From D1." } },
    actor
  });

  const root = join(dirname(fileURLToPath(import.meta.url)), "..");
  const handleRequest = createLocalPlayCorpusHandler({
    contentDocuments: repo,
    contentService: { puzzles: [{ id: "lab-d1-play" }], catalogues: [], categories: {} },
    repositoryRoot: root
  });

  const index = createResponse();
  assert.equal(await handleRequest({ method: "GET", url: "/" }, index), true);
  assert.equal(index.status, 200);
  assert.match(index.body, new RegExp(`name="${PLAY_CORPUS_META_NAME}"`));

  const corpus = createResponse();
  assert.equal(await handleRequest({ method: "GET", url: "/play/corpus.json" }, corpus), true);
  assert.equal(corpus.status, 200);
  const payload = JSON.parse(corpus.body);
  assert.equal(payload.source, "d1");
  assert.equal(payload.puzzles[0].id, "lab-d1-play");
  assert.equal(payload.catalogues[0].title, "Lab set");
  assert.equal(payload.categories.Science.slug, "science");
  assert.equal(corpus.headers["Content-Encoding"], undefined, "plain JSON unless the client accepts gzip");

  for (const [acceptEncoding, compressed] of [
    ["gzip, deflate, br", true],
    ["br;q=1.0, gzip;q=0.8", true],
    ["gzip;q=0", false],
    ["br", false]
  ]) {
    const response = createResponse();
    await handleRequest({
      method: "GET", url: "/play/corpus.json", headers: { "accept-encoding": acceptEncoding }
    }, response);
    assert.equal(response.headers["Content-Encoding"], compressed ? "gzip" : undefined, acceptEncoding);
    assert.equal(response.headers.Vary, "Accept-Encoding");
    const text = compressed ? gunzipSync(response.body).toString("utf8") : response.body;
    assert.deepEqual(JSON.parse(text), payload, `${acceptEncoding} carries the same corpus`);
  }

  // The browser keeps its copy and asks whether it is current: an unchanged
  // library is a 304 without a body, and a changed one is sent whole.
  for (const url of ["/play/corpus.json", "/play/corpus-prose.json"]) {
    const ask = async headers => {
      const response = createResponse();
      assert.equal(await handleRequest({ method: "GET", url, headers }, response), true);
      return response;
    };
    const first = await ask({});
    assert.equal(first.status, 200);
    assert.equal(first.headers["Cache-Control"], "private, no-cache");
    const etag = first.headers.ETag;
    assert.match(etag, /^W\/"[\w-]+"$/);
    for (const known of [etag, `"other", ${etag}`, etag.slice(2)]) {
      const unchanged = await ask({ "if-none-match": known, "accept-encoding": "gzip" });
      assert.equal(unchanged.status, 304, `${url} ${known}`);
      assert.equal(unchanged.body, "");
      assert.equal(unchanged.headers.ETag, etag);
    }
    const published = await repo.getPublished({ kind: "puzzle", id: "lab-d1-play" });
    const publishTitled = (title, fact) => repo.publish({
      kind: "puzzle",
      id: "lab-d1-play",
      document: {
        ...published.document,
        title,
        clusters: published.document.clusters.map((cluster, index) => index ? cluster : { ...cluster, fact })
      },
      actor
    });
    await publishTitled("Lab retitled", "Alpha revised.");
    const changed = await ask({ "if-none-match": etag });
    assert.equal(changed.status, 200, `${url} is sent again after an edit`);
    assert.notEqual(changed.headers.ETag, etag);
    await publishTitled(published.document.title, published.document.clusters[0].fact);
  }

  // Seeding git content into D1 runs once per process, even when the
  // default handler builds a fresh handler for every request: the seed
  // pass lists every kind once more than the corpus itself does.
  let listCalls = 0;
  const countingRepo = new Proxy(repo, {
    get(target, property) {
      const value = target[property];
      if (property === "listPublished") return (...args) => { listCalls += 1; return value.apply(target, args); };
      return typeof value === "function" ? value.bind(target) : value;
    }
  });
  const seedState = { seeded: false };
  const perRequestHandler = () => createLocalPlayCorpusHandler({
    contentDocuments: countingRepo,
    contentService: { puzzles: [{ id: "lab-d1-play" }], catalogues: [], categories: {} },
    repositoryRoot: root,
    seedState
  });
  const corpusCalls = [];
  for (let request = 0; request < 2; request += 1) {
    const before = listCalls;
    const response = createResponse();
    assert.equal(await perRequestHandler()({ method: "GET", url: "/play/corpus.json" }, response), true);
    assert.equal(response.status, 200);
    corpusCalls.push(listCalls - before);
  }
  assert.ok(corpusCalls[0] > corpusCalls[1], `the first corpus request seeds: ${corpusCalls.join(", ")}`);
  assert.equal(corpusCalls[1], 4, "a later request only lists the four kinds it serves");
  assert.equal(seedState.seeded, true);
  // Concurrent first requests share one seed rather than each running it.
  const concurrentState = { seeded: false };
  const concurrentHandler = () => createLocalPlayCorpusHandler({
    contentDocuments: countingRepo,
    contentService: { puzzles: [{ id: "lab-d1-play" }], catalogues: [], categories: {} },
    repositoryRoot: root,
    seedState: concurrentState
  });
  const beforeConcurrent = listCalls;
  const concurrent = [createResponse(), createResponse()];
  await Promise.all(concurrent.map(response =>
    concurrentHandler()({ method: "GET", url: "/play/corpus.json" }, response)
  ));
  assert.deepEqual(concurrent.map(response => response.status), [200, 200]);
  assert.equal(listCalls - beforeConcurrent, corpusCalls[0] + corpusCalls[1],
    "two concurrent first requests seeded once between them");
  // A failed seed is not remembered as done.
  const failingState = { seeded: false };
  const failingRepo = new Proxy(repo, {
    get(target, property) {
      if (property === "listPublished") return async () => { throw new Error("D1 unavailable"); };
      const value = target[property];
      return typeof value === "function" ? value.bind(target) : value;
    }
  });
  await assert.rejects(() => createLocalPlayCorpusHandler({
    contentDocuments: failingRepo,
    contentService: { puzzles: [{ id: "lab-d1-play" }], catalogues: [], categories: {} },
    repositoryRoot: root,
    seedState: failingState
  })({ method: "GET", url: "/play/corpus.json" }, createResponse()), /D1 unavailable/);
  assert.deepEqual(failingState, { seeded: false, pending: null });

  const board = createResponse();
  assert.equal(await handleRequest({
    method: "GET",
    url: "/play/puzzles/lab-d1-play.json"
  }, board), true);
  assert.equal(board.status, 200);
  const compiled = JSON.parse(board.body);
  assert.equal(compiled.puzzle.id, "lab-d1-play");
  const minimumClusters = compiled.puzzle.puzzleKind === "vocabulary-context" ? 1 : 2;
  assert.ok(compiled.puzzle.clusters.length >= minimumClusters);
  assert.deepEqual(compiled.puzzle.bridges[0].clusters, [0, 1]);
  assert.deepEqual(compiled.puzzle.provenance, labPuzzle.provenance);

  // Layout writes addressed to the published puzzle land on its working
  // copy (localDraftReview.js), opened from the published puzzle; the play
  // handler only reads layouts.
  const layoutCopyDirectory = await mkdtemp(join(tmpdir(), "cc-play-corpus-layout-copy-"));
  const layoutCopies = createPuzzleDraftStore({ directory: layoutCopyDirectory });
  const layoutCopyHandler = draftStore => createLocalDraftReviewHandler({
    draftStore,
    contentDocuments: repo,
    contentService: { puzzles: [{ id: "lab-d1-play" }], catalogues: [], categories: {} },
    publicationActor: actor,
    repositoryRoot: root
  });
  const handleLayoutCopy = layoutCopyHandler(layoutCopies);
  const handleLayout = async (req, res) => (await handleRequest(req, res)) || handleLayoutCopy(req, res);
  const copyLayout = async () => (await layoutCopies.getDraft("lab-d1-play")).layout;
  const JSON_HEADERS = { host: "127.0.0.1:8787", origin: "http://127.0.0.1:8787", "content-type": "application/json" };
  const publishedBeforeLayoutWrites = (await repo.getPublished({ kind: "puzzle", id: "lab-d1-play" })).layout;

  const saveLayoutResponse = createResponse();
  assert.equal(await handleLayout({
    method: "PUT",
    url: "/admin/puzzles/lab-d1-play/layout.json",
    headers: JSON_HEADERS,
    async *[Symbol.asyncIterator]() {
      yield Buffer.from(JSON.stringify({ layout }));
    }
  }, saveLayoutResponse), true);
  assert.equal(saveLayoutResponse.status, 200, saveLayoutResponse.body);
  assert.deepEqual(
    JSON.parse(saveLayoutResponse.body).layout,
    layoutDocumentForMode("star", layout)
  );
  assert.equal(JSON.parse(saveLayoutResponse.body).draftId, "lab-d1-play");
  assert.equal(JSON.parse(saveLayoutResponse.body).openedWorkingCopy, true);
  assert.deepEqual(
    (await copyLayout()),
    layoutDocumentForMode("star", layout)
  );
  const boardWithLayout = createResponse();
  assert.equal(await handleRequest({
    method: "GET",
    url: "/play/puzzles/lab-d1-play.json"
  }, boardWithLayout), true);
  assert.deepEqual(JSON.parse(boardWithLayout.body).layout, layoutDocumentForMode("star", layout));
  assert.deepEqual(JSON.parse(boardWithLayout.body).starLayout, layout);

  // The browser sends one renderer payload at a time. The route must merge
  // it into the existing envelope so adding Graph and Circle overrides never
  // erases the already-confirmed Star layout.
  for (const [mode, modeLayout] of [["graph", graphLayout], ["sets", circleLayout]]) {
    const response = createResponse();
    assert.equal(await handleLayout({
      method: "PUT",
      url: `/admin/puzzles/lab-d1-play/layout.json?mode=${mode}`,
      headers: JSON_HEADERS,
      async *[Symbol.asyncIterator]() {
        yield Buffer.from(JSON.stringify({ mode, layout: modeLayout }));
      }
    }, response), true);
    assert.equal(response.status, 200, response.body);
  }
  const mergedPublishedLayout = await copyLayout();
  assert.deepEqual(unstamped(mergedPublishedLayout.modes.star), layout);
  assert.deepEqual(unstamped(mergedPublishedLayout.modes.graph), graphLayout);
  assert.deepEqual(unstamped(mergedPublishedLayout.modes.sets), circleLayout);

  // The automatic layout pass never replaces an author's layout.
  const autoOverAuthor = createResponse();
  assert.equal(await handleLayout({
    method: "PUT",
    url: "/admin/puzzles/lab-d1-play/layout.json?mode=graph",
    headers: JSON_HEADERS,
    async *[Symbol.asyncIterator]() {
      yield Buffer.from(JSON.stringify({ mode: "graph", layout: { ...graphLayout, source: "auto", fixed: false } }));
    }
  }, autoOverAuthor), true);
  assert.equal(autoOverAuthor.status, 409, autoOverAuthor.body);
  assert.match(autoOverAuthor.body, /never replaces/);
  // ...including when the write sends a whole layout document, no mode.
  const unscopedAuto = createResponse();
  assert.equal(await handleLayout({
    method: "PUT",
    url: "/admin/puzzles/lab-d1-play/layout.json",
    headers: JSON_HEADERS,
    async *[Symbol.asyncIterator]() {
      yield Buffer.from(JSON.stringify({
        layout: { schemaVersion: 1, modes: { graph: { ...graphLayout, source: "auto", fixed: false } } }
      }));
    }
  }, unscopedAuto), true);
  assert.equal(unscopedAuto.status, 409, unscopedAuto.body);
  assert.equal(
    (await copyLayout()).modes.graph.source,
    undefined
  );

  // Board settings save with the layout, beside the per-mode layouts.
  const putBoard = async board => {
    const response = createResponse();
    assert.equal(await handleLayout({
      method: "PUT",
      url: "/admin/puzzles/lab-d1-play/layout.json",
      headers: JSON_HEADERS,
      async *[Symbol.asyncIterator]() {
        yield Buffer.from(JSON.stringify({ board }));
      }
    }, response), true);
    return response;
  };
  const sizedBoard = await putBoard({ sizeFactor: 1.1 });
  assert.equal(sizedBoard.status, 200, sizedBoard.body);
  const afterBoard = (await copyLayout());
  assert.equal(afterBoard.board.sizeFactor, 1.1);
  assert.equal(afterBoard.board.source, "author");
  assert.ok(afterBoard.modes.star && afterBoard.modes.graph, "a board save keeps the mode layouts");
  assert.equal((await putBoard({ sizeFactor: 1.13 })).status, 400);
  const autoBoard = await putBoard({ sizeFactor: 1.2, source: "auto" });
  assert.equal(autoBoard.status, 409, autoBoard.body);
  assert.equal((await copyLayout()).board.sizeFactor, 1.1);
  // Experiments change play; they save on the working copy like the rest.
  const experiment = await putBoard({ lensFlowTrace: true });
  assert.equal(experiment.status, 200, experiment.body);
  assert.equal((await copyLayout()).board.lensFlowTrace, true);
  // An explicit null where the setting is unset is allowed.
  assert.equal((await putBoard({ sizeFactor: 1.1, lensRevealCue: null })).status, 200);

  // The layout-pass route checks the puzzle on reads as well as starts, and
  // never turns a malformed request into a dry run.
  const endpointPass = createLocalPlayCorpusHandler({
    contentDocuments: repo,
    contentService: { puzzles: [{ id: "lab-d1-play" }], catalogues: [], categories: {} },
    repositoryRoot: root,
    layoutPassJobs: createLayoutPassJobs({ run: async () => ({ rows: [] }) })
  });
  const callPass = async (method, id, payload) => {
    const response = createResponse();
    assert.equal(await endpointPass({
      method,
      url: `/admin/puzzles/${id}/layouts-auto`,
      headers: { host: "127.0.0.1:8787", origin: "http://127.0.0.1:8787" },
      async *[Symbol.asyncIterator]() {
        if (payload !== undefined) yield Buffer.from(payload);
      }
    }, response), true);
    return response;
  };
  assert.equal((await callPass("GET", "no-such-puzzle")).status, 404);
  assert.equal((await callPass("POST", "no-such-puzzle", "{}")).status, 404);
  assert.equal((await callPass("POST", "lab-d1-play", "{not json")).status, 400);
  assert.equal(JSON.parse((await callPass("GET", "lab-d1-play")).body).status, "none");
  const startedPass = await callPass("POST", "lab-d1-play", JSON.stringify({ write: false }));
  assert.equal(startedPass.status, 202, startedPass.body);
  assert.equal(JSON.parse(startedPass.body).write, false);
  // A run narrowed to some modes from a start size keeps both on the job;
  // a malformed scope is refused rather than widened to a full run.
  const scopedPassHandler = createLocalPlayCorpusHandler({
    contentDocuments: repo,
    contentService: { puzzles: [{ id: "lab-d1-play" }], catalogues: [], categories: {} },
    repositoryRoot: root,
    layoutPassJobs: createLayoutPassJobs({ run: async () => ({ rows: [] }) })
  });
  const postScope = async payload => {
    const response = createResponse();
    await scopedPassHandler({
      method: "POST",
      url: "/admin/puzzles/lab-d1-play/layouts-auto",
      headers: { host: "127.0.0.1:8787", origin: "http://127.0.0.1:8787" },
      async *[Symbol.asyncIterator]() { yield Buffer.from(JSON.stringify(payload)); }
    }, response);
    return response;
  };
  assert.equal((await postScope({ modes: ["table"] })).status, 400);
  assert.equal((await postScope({ modes: [] })).status, 400);
  assert.equal((await postScope({ minSize: 1.07 })).status, 400);
  const scopedStart = await postScope({ modes: ["sets"], minSize: 1.1 });
  assert.equal(scopedStart.status, 202, scopedStart.body);
  assert.deepEqual(
    (({ modes, minSize }) => ({ modes, minSize }))(JSON.parse(scopedStart.body)),
    { modes: ["sets"], minSize: 1.1 }
  );

  // With a working copy open the pass runs on that working copy, under its
  // own job key, published or not; a malformed working copy id is refused.
  const draftPassJobs = createLayoutPassJobs({ run: async () => ({ rows: [] }) });
  const draftPass = createLocalPlayCorpusHandler({
    contentDocuments: repo,
    contentService: { puzzles: [{ id: "lab-d1-play" }], catalogues: [], categories: {} },
    repositoryRoot: root,
    layoutPassJobs: draftPassJobs
  });
  const callDraftPass = async (method, puzzleId, draftId, payload) => {
    const response = createResponse();
    assert.equal(await draftPass({
      method,
      url: `/admin/puzzles/${puzzleId}/layouts-auto?draft=${draftId}`,
      headers: { host: "127.0.0.1:8787", origin: "http://127.0.0.1:8787" },
      async *[Symbol.asyncIterator]() {
        if (payload !== undefined) yield Buffer.from(payload);
      }
    }, response), true);
    return response;
  };
  assert.equal(JSON.parse((await callDraftPass("GET", "never-published", "new-copy")).body).status, "none");
  const draftStarted = await callDraftPass("POST", "never-published", "new-copy", JSON.stringify({ write: true }));
  assert.equal(draftStarted.status, 202, draftStarted.body);
  const draftJob = JSON.parse(draftStarted.body);
  assert.equal(draftJob.id, "draft:new-copy");
  assert.equal(draftJob.draft, "new-copy");
  assert.equal(draftJob.trigger, "manual");
  assert.equal(draftPassJobs.get("draft:new-copy").status === "none", false);
  assert.equal((await callDraftPass("GET", "lab-d1-play", "Bad_Id")).status, 400);

  // Writes are conditional on the row the request read: a stale write is
  // refused, and the endpoint re-reads and retries so a save that landed in
  // between is kept rather than erased.
  const readBefore = await repo.getPublished({ kind: "puzzle", id: "lab-d1-play" });
  await new Promise(resolve => setTimeout(resolve, 2));
  await repo.saveLayout({ id: "lab-d1-play", layout: readBefore.layout });
  await assert.rejects(
    repo.saveLayout({ id: "lab-d1-play", layout: readBefore.layout, expectedUpdatedAt: readBefore.updatedAt }),
    error => error.name === "LayoutConflictError"
  );
  let interleaved = false;
  const racingCopies = {
    ...layoutCopies,
    saveLayout: async args => {
      if (!interleaved && args.expectedUpdatedAt) {
        interleaved = true;
        // Another author save lands after this request read the copy.
        const current = await layoutCopies.getDraft("lab-d1-play");
        await new Promise(resolve => setTimeout(resolve, 2));
        await layoutCopies.saveLayout({
          draftId: "lab-d1-play",
          layout: { ...current.layout, board: { ...current.layout.board, starFreeStrip: true } }
        });
      }
      return layoutCopies.saveLayout(args);
    }
  };
  const racingCopyHandler = layoutCopyHandler(racingCopies);
  const racingHandler = async (req, res) => (await handleRequest(req, res)) || racingCopyHandler(req, res);
  const raced = createResponse();
  assert.equal(await racingHandler({
    method: "PUT",
    url: "/admin/puzzles/lab-d1-play/layout.json",
    headers: JSON_HEADERS,
    async *[Symbol.asyncIterator]() {
      yield Buffer.from(JSON.stringify({ board: { sizeFactor: 1.15 } }));
    }
  }, raced), true);
  assert.equal(raced.status, 200, raced.body);
  assert.ok(interleaved);
  const afterRace = (await copyLayout()).board;
  assert.equal(afterRace.sizeFactor, 1.15, "the retried save applied");
  assert.equal(afterRace.starFreeStrip, true, "the save that landed in between was kept");

  for (const [mode, modeLayout] of [
    ["graph", { ...graphLayout, metrics: { ...graphLayout.metrics, lineCrossings: 1 } }],
    ["sets", { ...circleLayout, metrics: { ...circleLayout.metrics, lineCrossings: 1 } }]
  ]) {
    const rejected = createResponse();
    assert.equal(await handleLayout({
      method: "PUT",
      url: `/admin/puzzles/lab-d1-play/layout.json?mode=${mode}`,
      headers: JSON_HEADERS,
      async *[Symbol.asyncIterator]() {
        yield Buffer.from(JSON.stringify({ mode, layout: modeLayout }));
      }
    }, rejected), true);
    assert.equal(rejected.status, 400, rejected.body);
    assert.match(rejected.body, /zero line crossings/);
  }

  const unsupportedMode = createResponse();
  assert.equal(await handleLayout({
    method: "PUT",
    url: "/admin/puzzles/lab-d1-play/layout.json?mode=bogus",
    headers: JSON_HEADERS,
    async *[Symbol.asyncIterator]() {
      yield Buffer.from(JSON.stringify({ mode: "bogus", layout: graphLayout }));
    }
  }, unsupportedMode), true);
  assert.equal(unsupportedMode.status, 400, unsupportedMode.body);
  assert.match(unsupportedMode.body, /Unsupported layout mode/);

  const clearGraph = createResponse();
  assert.equal(await handleLayout({
    method: "DELETE",
    url: "/admin/puzzles/lab-d1-play/layout.json?mode=graph",
    headers: { host: "127.0.0.1:8787", origin: "http://127.0.0.1:8787" }
  }, clearGraph), true);
  assert.equal(clearGraph.status, 200, clearGraph.body);
  const afterGraphClear = await copyLayout();
  assert.equal(afterGraphClear.modes.graph, undefined);
  assert.deepEqual(unstamped(afterGraphClear.modes.star), layout);
  assert.deepEqual(unstamped(afterGraphClear.modes.sets), circleLayout);

  // None of these writes touched the published puzzle. Publishing the
  // working copy is what shows its layouts to players.
  assert.deepEqual((await repo.getPublished({ kind: "puzzle", id: "lab-d1-play" })).layout, publishedBeforeLayoutWrites);
  await repo.saveLayout({ id: "lab-d1-play", layout: await copyLayout() });
  await rm(layoutCopyDirectory, { recursive: true, force: true });

  // A working copy starts without its own layout column. Its first selected
  // mode save must inherit the published envelope, or publishing that draft
  // would accidentally drop the other already-confirmed modes.
  const existingDraftDirectory = await mkdtemp(
    join(tmpdir(), "cc-play-corpus-existing-layout-")
  );
  try {
    const draftStore = createPuzzleDraftStore({ directory: existingDraftDirectory });
    await draftStore.createDraft({
      draftId: "lab-d1-play-draft",
      document: labPuzzle
    });
    const handleExistingDraft = createLocalDraftReviewHandler({
      draftStore,
      contentDocuments: repo,
      publicationActor: actor,
      repositoryRoot: root
    });
    const saveExistingGraph = createResponse();
    assert.equal(await handleExistingDraft({
      method: "PUT",
      url: "/admin/drafts/lab-d1-play-draft/layout.json?mode=graph",
      headers: {
        host: "127.0.0.1:8787",
        origin: "http://127.0.0.1:8787",
        "content-type": "application/json"
      },
      async *[Symbol.asyncIterator]() {
        yield Buffer.from(JSON.stringify({ mode: "graph", layout: graphLayout }));
      }
    }, saveExistingGraph), true);
    assert.equal(saveExistingGraph.status, 200, saveExistingGraph.body);
    const existingDraftLayout = (await draftStore.getDraft("lab-d1-play-draft")).layout;
    assert.deepEqual(unstamped(existingDraftLayout.modes.star), layout);
    assert.deepEqual(unstamped(existingDraftLayout.modes.graph), graphLayout);
    assert.deepEqual(unstamped(existingDraftLayout.modes.sets), circleLayout);

    for (const mode of ["star", "sets", "graph"]) {
      const clearDraftMode = createResponse();
      assert.equal(await handleExistingDraft({
        method: "DELETE",
        url: `/admin/drafts/lab-d1-play-draft/layout.json?mode=${mode}`,
        headers: { host: "127.0.0.1:8787", origin: "http://127.0.0.1:8787" }
      }, clearDraftMode), true);
      assert.equal(clearDraftMode.status, 200, clearDraftMode.body);
    }
    // Clearing every mode leaves the inherited board settings in place:
    // they are not a mode layout.
    const clearedLayout = (await draftStore.getDraft("lab-d1-play-draft")).layout;
    assert.deepEqual(clearedLayout.modes, emptyLayoutDocument().modes);
    assert.equal(clearedLayout.board.sizeFactor, 1.15);
    const clearedDraftLayout = createResponse();
    assert.equal(await handleExistingDraft({
      method: "GET",
      url: "/admin/drafts/lab-d1-play-draft/layout.json",
      headers: { host: "127.0.0.1:8787", origin: "http://127.0.0.1:8787" }
    }, clearedDraftLayout), true);
    assert.deepEqual(JSON.parse(clearedDraftLayout.body).layout, clearedLayout);
  } finally {
    await rm(existingDraftDirectory, { recursive: true, force: true });
  }

  const unpublishedDraftDirectory = await mkdtemp(
    join(tmpdir(), "cc-play-corpus-unpublished-layout-")
  );
  try {
    const draftStore = createPuzzleDraftStore({ directory: unpublishedDraftDirectory });
    const unpublishedDocument = {
      ...labPuzzle,
      id: "lab-unpublished-layout",
      title: "Lab unpublished layout"
    };
    await draftStore.createDraft({
      draftId: "lab-unpublished-layout-draft",
      document: unpublishedDocument
    });
    const { puzzle: unpublishedPuzzle } = compilePublishedPuzzle(unpublishedDocument);
    const unpublishedLayout = {
      ...layout,
      puzzleId: unpublishedPuzzle.id,
      puzzleRevision: starLayoutRevision(unpublishedPuzzle),
      nodes: Object.fromEntries(
        expectedStarLayoutNodeKeys(unpublishedPuzzle).map((key, index) => [
          key,
          { x: 40 + index * 20, y: 40 }
        ])
      )
    };
    const unpublishedGraphLayout = {
      ...graphLayout,
      puzzleId: unpublishedPuzzle.id,
      puzzleRevision: starLayoutRevision(unpublishedPuzzle),
      nodes: Object.fromEntries(expectedGraphLayoutNodeKeys(unpublishedPuzzle).map((key, index) => [
        key,
        { x: 80 + index * 24, y: 180, pinned: true }
      ]))
    };
    const handleUnpublishedDraft = createLocalDraftReviewHandler({
      draftStore,
      contentDocuments: repo,
      publicationActor: actor,
      repositoryRoot: root
    });
    const saveUnpublishedLayout = createResponse();
    assert.equal(await handleUnpublishedDraft({
      method: "PUT",
      url: "/admin/drafts/lab-unpublished-layout-draft/layout.json",
      headers: {
        host: "127.0.0.1:8787",
        origin: "http://127.0.0.1:8787",
        "content-type": "application/json"
      },
      async *[Symbol.asyncIterator]() {
        yield Buffer.from(JSON.stringify({
          layout: layoutDocumentForMode("star", unpublishedLayout)
        }));
      }
    }, saveUnpublishedLayout), true);
    assert.equal(saveUnpublishedLayout.status, 200, saveUnpublishedLayout.body);
    assert.deepEqual(
      (await draftStore.getDraft("lab-unpublished-layout-draft")).layout,
      layoutDocumentForMode("star", unpublishedLayout)
    );
    const saveUnpublishedGraph = createResponse();
    assert.equal(await handleUnpublishedDraft({
      method: "PUT",
      url: "/admin/drafts/lab-unpublished-layout-draft/layout.json?mode=graph",
      headers: {
        host: "127.0.0.1:8787",
        origin: "http://127.0.0.1:8787",
        "content-type": "application/json"
      },
      async *[Symbol.asyncIterator]() {
        yield Buffer.from(JSON.stringify({ mode: "graph", layout: unpublishedGraphLayout }));
      }
    }, saveUnpublishedGraph), true);
    assert.equal(saveUnpublishedGraph.status, 200, saveUnpublishedGraph.body);
    const unpublishedMergedLayout = (await draftStore.getDraft(
      "lab-unpublished-layout-draft"
    )).layout;
    assert.deepEqual(unstamped(unpublishedMergedLayout.modes.star), unpublishedLayout);
    assert.deepEqual(unstamped(unpublishedMergedLayout.modes.graph), unpublishedGraphLayout);
    await assert.rejects(
      repo.getPublished({ kind: "puzzle", id: "lab-unpublished-layout" }),
      /Unknown puzzle/
    );

    const unpublishedPlay = createResponse();
    assert.equal(await handleUnpublishedDraft({
      method: "GET",
      url: "/admin/drafts/lab-unpublished-layout-draft/play.json"
    }, unpublishedPlay), true);
    assert.deepEqual(JSON.parse(unpublishedPlay.body).puzzle.layout, unpublishedMergedLayout);
    assert.deepEqual(JSON.parse(unpublishedPlay.body).puzzle.starLayout, unpublishedLayout);

    const publishUnpublished = createResponse();
    assert.equal(await handleUnpublishedDraft({
      method: "POST",
      url: "/admin/drafts/lab-unpublished-layout-draft",
      headers: {
        host: "127.0.0.1:8787",
        origin: "http://127.0.0.1:8787",
        "content-type": "application/x-www-form-urlencoded"
      },
      async *[Symbol.asyncIterator]() {
        yield Buffer.from("confirm=publish");
      }
    }, publishUnpublished), true);
    assert.equal(publishUnpublished.status, 303, publishUnpublished.body);
    assert.deepEqual(
      (await repo.getPublished({ kind: "puzzle", id: "lab-unpublished-layout" })).layout,
      unpublishedMergedLayout
    );
    await repo.unpublish({ kind: "puzzle", id: "lab-unpublished-layout", actor });
  } finally {
    await rm(unpublishedDraftDirectory, { recursive: true, force: true });
  }

  const missing = createResponse();
  assert.equal(await handleRequest({
    method: "GET",
    url: "/play/puzzles/does-not-exist.json"
  }, missing), true);
  assert.equal(missing.status, 404);

  await repo.publish({
    kind: "puzzle",
    id: "lab-gone",
    document: { ...labPuzzle, id: "lab-gone", title: "Gone" },
    actor
  });
  await repo.unpublish({ kind: "puzzle", id: "lab-gone", actor });
  const withdrawnCorpus = createResponse();
  assert.equal(await handleRequest({ method: "GET", url: "/play/corpus.json" }, withdrawnCorpus), true);
  assert.ok(!JSON.parse(withdrawnCorpus.body).puzzles.some(item => item.id === "lab-gone"));
  const withdrawnBoard = createResponse();
  assert.equal(await handleRequest({
    method: "GET",
    url: "/play/puzzles/lab-gone.json"
  }, withdrawnBoard), true);
  assert.equal(withdrawnBoard.status, 404);

  if (!page?.goto) return;
  const draftDir = await mkdtemp(join(tmpdir(), "cc-play-corpus-drafts-"));
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(String(error)));
  page.on("console", message => {
    if (message.type() === "error") pageErrors.push(message.text());
  });
  try {
    const draftStore = createPuzzleDraftStore({ directory: draftDir });
    await draftStore.createDraft({
      draftId: "lab-browser-unpublished-draft",
      document: {
        ...labPuzzle,
        id: "lab-browser-unpublished",
        title: "Lab browser unpublished"
      }
    });
    await draftStore.createDraft({
      draftId: "vocabulary-single-cluster-draft",
      document: {
        id: "vocabulary-single-cluster",
        title: "Single-cluster Vocabulary",
        category: "science",
        puzzleKind: "vocabulary-context",
        clusters: [{
          id: "near-synonyms",
          name: "Near Synonyms",
          fact: "These words overlap in meaning but differ in usage.",
          terms: ["innate", "intrinsic", "inherent"]
        }],
        lenses: [{
          id: "innate-context",
          prompt: "The response was ___ rather than learned.",
          targets: ["innate"],
          explanation: "Innate describes a quality or response present from birth or arising naturally."
        }],
        lensMode: "sequential"
      }
    });
    // The panel's layout pass, with the tool replaced by a canned report.
    const passRuns = [];
    const fakeLayoutPass = createLayoutPassJobs({
      run: async options => {
        passRuns.push(options);
        await new Promise(resolve => setTimeout(resolve, 50));
        return {
          id: options.id,
          size: 1.1,
          sizeOwner: "auto",
          suggestedSize: null,
          // The write run has its board-size save refused, as a concurrent
          // author save would; the panel must report it, not claim success.
          ...(options.write ? { sizeAction: "not saved (409: An author's board settings are saved)" } : {}),
          rows: [
            { mode: "graph", defects: { total: 0 }, strategy: "live search", action: options.write ? "saved" : "dry run" },
            { mode: "star", defects: { total: 0 }, action: "author layout kept" }
          ]
        };
      }
    });
    const handleBrowserPlay = createLocalPlayCorpusHandler({
      contentDocuments: repo,
      contentService: { puzzles: [{ id: "lab-d1-play" }], catalogues: [], categories: {} },
      listDrafts: () => draftStore.listDrafts({ includeDocument: true }),
      repositoryRoot: root,
      layoutPassJobs: fakeLayoutPass
    });
    const handleDrafts = createLocalDraftReviewHandler({
      draftStore,
      contentDocuments: repo,
      contentService: { puzzles: [{ id: "lab-d1-play" }], catalogues: [], categories: {} },
      publicationActor: actor,
      repositoryRoot: root
    });
    const corpusResponses = [];
    const handleBrowserRequest = async (req, res) => {
      const path = req.url.split("?")[0];
      if (path.startsWith("/play/corpus")) {
        res.on("finish", () => corpusResponses.push(`${path} ${res.statusCode}`));
      }
      return (await handleBrowserPlay(req, res)) || (await handleDrafts(req, res));
    };
    const server = await startServer(root, { handleRequest: handleBrowserRequest });
    const baseURL = serverURL(server);
    try {
      // The whole-corpus routes say where a navigation spends its time.
      for (const [path, phases] of [
        ["/play/corpus.json", ["working-copies", "fetch", "assemble", "encode"]],
        ["/play/corpus-prose.json", ["working-copies", "fetch", "assemble", "encode"]],
        ["/admin/drafts", ["lists", "rows", "render"]]
      ]) {
        const timingHeader = (await fetch(`${baseURL}${path}`)).headers.get("server-timing") || "";
        for (const phase of phases) {
          assert.match(timingHeader, new RegExp(`(^|, )${phase};dur=\\d`), `${path} Server-Timing names ${phase}`);
        }
      }
      // While the corpus is on its way, the page says so.
      let releaseCorpus;
      const corpusHeld = new Promise(resolve => { releaseCorpus = resolve; });
      await page.route("**/play/corpus.json", async route => {
        await corpusHeld;
        await route.continue();
      });
      try {
        await page.goto(`${baseURL}/index.html`, { waitUntil: "commit" });
        await page.locator("#boot-loading").waitFor({ state: "visible" });
        assert.equal(await page.textContent("#boot-loading"), "Loading library…");
      } finally {
        releaseCorpus();
      }
      await page.waitForFunction(() => !document.body.classList.contains("booting"));
      assert.equal(await page.locator("#boot-loading").isHidden(), true, "the loading line goes once play starts");
      await page.unroute("**/play/corpus.json");

      // A puzzle page takes the index alone; Stats fetches the rest on demand.
      corpusResponses.length = 0;
      await page.goto(`${baseURL}/?puzzle=lab-d1-play&play&admin`, { waitUntil: "networkidle" });
      await page.waitForFunction(() => window.CC?.state?.puzzle?.id === "lab-d1-play");
      assert.deepEqual(corpusResponses.map(entry => entry.split(" ")[0]), ["/play/corpus.json"]);
      await page.click("#puzzle-stats-btn");
      await page.locator("#puzzle-stats-report table").first().waitFor();
      assert.equal(corpusResponses.filter(entry => entry.startsWith("/play/corpus-prose.json")).length, 1);

      // The Library searches the index at once, says the prose is still on
      // its way, and adds the prose matches when it arrives.
      let releaseProse;
      const proseHeld = new Promise(resolve => { releaseProse = resolve; });
      await page.route("**/play/corpus-prose.json", async route => {
        await proseHeld;
        await route.continue();
      });
      const cardIds = () => page.locator("#overview-list [data-puzzle-id]")
        .evaluateAll(cards => cards.map(card => card.dataset.puzzleId));
      try {
        await page.goto(`${baseURL}/?library`, { waitUntil: "commit" });
        await page.locator("#overview-search-input").waitFor({ state: "visible" });
        assert.equal(await page.textContent("#overview-search-status"), "", "no status without a query");
        await page.fill("#overview-search-input", "Lab D1");
        assert.ok((await cardIds()).includes("lab-d1-play"), "titles match before the prose arrives");
        await page.fill("#overview-search-input", "alpha fact");
        assert.deepEqual(await cardIds(), []);
        assert.match(await page.textContent("#overview-search-status"), /Still loading full-text search/);
      } finally {
        releaseProse();
      }
      await page.locator('#overview-list [data-puzzle-id="lab-d1-play"]').waitFor();
      assert.equal(await page.textContent("#overview-search-status"), "");
      await page.unroute("**/play/corpus-prose.json");

      // An unchanged library is not downloaded twice.
      await page.goto(`${baseURL}/?library`, { waitUntil: "networkidle" });
      corpusResponses.length = 0;
      await page.goto(`${baseURL}/?library`, { waitUntil: "networkidle" });
      assert.deepEqual(corpusResponses, ["/play/corpus.json 304", "/play/corpus-prose.json 304"]);

      await page.goto(`${baseURL}/index.html`, { waitUntil: "networkidle" });
      await page.evaluate(() => localStorage.clear());
      await page.goto(
        `${baseURL}/?puzzle=vocabulary-single-cluster-draft&play&mode=graph`,
        { waitUntil: "networkidle" }
      );
      await page.waitForFunction(() =>
        window.CC?.state?.puzzle?.id === "vocabulary-single-cluster" &&
        CC.state.phase === "lens-selecting",
      null, { timeout: 15000 });
      assert.equal(await page.evaluate(() => CC.state.puzzle.preSolve), true);
      assert.deepEqual(
        await page.evaluate(() => [CC.state.made, CC.state.need]),
        [1, 1],
        "single-cluster Vocabulary should be solved automatically before its lens"
      );
      const graphCentroid = await page.evaluate(() => {
        const box = document.querySelector("#board").viewBox.baseVal;
        const nodes = CC.state.nodes;
        const x = nodes.reduce((sum, node) => sum + node.x, 0) / nodes.length;
        const y = nodes.reduce((sum, node) => sum + node.y, 0) / nodes.length;
        return { x, y, left: x < box.width / 2, low: y > box.height / 2 };
      });
      assert.ok(
        graphCentroid.left && graphCentroid.low,
        `graph lone cluster should rest lower-left, got (${graphCentroid.x}, ${graphCentroid.y})`
      );

      for (const mode of ["star", "sets"]) {
        await page.goto(
          `${baseURL}/?puzzle=vocabulary-single-cluster-draft&play&mode=${mode}`,
          { waitUntil: "networkidle" }
        );
        await page.waitForFunction(() =>
          window.CC?.state?.puzzle?.id === "vocabulary-single-cluster" &&
          CC.state.phase === "lens-selecting",
        null, { timeout: 20000 });
        const place = await page.evaluate(modeName => {
          const box = document.querySelector("#board").viewBox.baseVal;
          const point = modeName === "sets"
            ? CC.state.setLayout.csNodes[0]
            : null;
          const x = point
            ? point.x
            : CC.state.nodes.reduce((sum, node) => sum + node.x, 0) / CC.state.nodes.length;
          const y = point
            ? point.y
            : CC.state.nodes.reduce((sum, node) => sum + node.y, 0) / CC.state.nodes.length;
          return { x, y, left: x < box.width / 2, low: y > box.height / 2 };
        }, mode);
        assert.ok(
          place.left && place.low,
          `${mode} lone cluster should rest lower-left, got (${place.x}, ${place.y})`
        );
      }

      // The layout view of a working copy enters Play in place: the page
      // loads once (no reload to add &play), and play.json is read once.
      const layoutViewRequests = [];
      const countLayoutViewRequest = request => {
        const url = new URL(request.url());
        if (request.resourceType() === "document" || url.pathname.endsWith("/play.json")) {
          layoutViewRequests.push(request.resourceType() === "document" ? "document" : "play.json");
        }
      };
      page.on("request", countLayoutViewRequest);
      await page.goto(
        `${baseURL}/?puzzle=lab-browser-unpublished-draft&author=layout`,
        { waitUntil: "networkidle" }
      );
      await page.waitForFunction(() =>
        window.CC?.state?.puzzle?.id === "lab-browser-unpublished"
        && !document.getElementById("layout-authoring")?.hidden,
      null, { timeout: 15000 });
      page.off("request", countLayoutViewRequest);
      assert.deepEqual(layoutViewRequests, ["document", "play.json"],
        "the layout view loaded the page or the playable board more than once");
      assert.match(page.url(), /[?&]play(&|$)/, "the URL records Play without a reload");

      await page.goto(
        `${baseURL}/?puzzle=lab-browser-unpublished-draft&play&author=layout`,
        { waitUntil: "networkidle" }
      );
      await page.waitForFunction(() =>
        window.CC?.state?.puzzle?.id === "lab-browser-unpublished"
        && !document.getElementById("layout-authoring")?.hidden,
      null, { timeout: 15000 });
      await page.click("#layout-authoring-prepare");
      await page.waitForFunction(() => window.CC?.state?.solutionLayout === "pretty", null, {
        timeout: 15000
      });
      await page.click("#layout-authoring-save-layout");
      await page.waitForFunction(() =>
        document.getElementById("layout-authoring-status")?.textContent?.includes("saved to working copy"),
      null, { timeout: 15000 });
      assert.ok(
        (await draftStore.getDraft("lab-browser-unpublished-draft")).layout,
        "Save Layout did not persist the unpublished draft override"
      );

      // Each mode saves its own override: a mode click switches in place on
      // the same working copy, and the save keeps the Star entry.
      await page.evaluate(() => { window.__sameLayoutPage = true; });
      await page.click("#mode-graph");
      await page.waitForFunction(() =>
        window.CC?.mode === "graph"
        && window.CC?.state?.puzzle?.id === "lab-browser-unpublished"
        && !document.getElementById("layout-authoring")?.hidden,
      null, { timeout: 15000 });
      assert.equal(await page.evaluate(() => window.__sameLayoutPage), true, "a mode switch must not reload the page");
      assert.equal(new URL(page.url()).searchParams.get("mode"), "graph", "the URL follows the mode");
      // The solved board polishes into Graph on its own; Prepare would
      // generate a fresh one.
      await page.waitForFunction(() =>
        window.CC?.state?.solutionLayout === "pretty"
        && /Graph layout; generated one|Loaded saved Graph/.test(document.getElementById("layout-authoring-status")?.textContent || ""),
      null, { timeout: 15000 });
      await page.click("#layout-authoring-save-layout");
      await page.waitForFunction(() =>
        document.getElementById("layout-authoring-status")?.textContent?.startsWith("Graph layout as a hint saved to working copy"),
      null, { timeout: 15000 });
      const draftModes = (await draftStore.getDraft("lab-browser-unpublished-draft")).layout?.modes || {};
      assert.ok(draftModes.star && draftModes.graph, "Graph save should keep the Star override");
      // New Graph saves default to a hint; Star stays exact.
      assert.equal(draftModes.graph.fixed, false);
      assert.notEqual(draftModes.star.fixed, false);

      // Returning to a mode visited this session restores its arrangement
      // at once; a fresh load starts from the saved override unprompted.
      await page.click("#mode-star");
      await page.waitForFunction(() =>
        window.CC?.mode === "star"
        && document.getElementById("layout-authoring-status")?.textContent?.startsWith("Back to this visit's Star arrangement"),
      null, { timeout: 15000 });
      assert.equal(await page.evaluate(() => window.__sameLayoutPage), true);
      await page.reload({ waitUntil: "networkidle" });
      await page.waitForFunction(() =>
        window.CC?.mode === "star"
        && document.getElementById("layout-authoring-status")?.textContent?.startsWith("Loaded saved Star layout"),
      null, { timeout: 15000 });

      await page.goto(`${baseURL}/index.html?library`, { waitUntil: "networkidle" });
      await page.waitForFunction(() => window.CC?.playSource === "d1", null, { timeout: 60000 });
      assert.equal(await page.evaluate(() => CC.playSource), "d1");
      assert.equal(await page.evaluate(() => document.body.classList.contains("authoring-play")), true);
      assert.equal(await page.evaluate(() => CC.PUZZLES.map(item => item.id).join(",")), "lab-d1-play");
      await page.waitForSelector('[data-catalogue-id="lab-set"]', { timeout: 15000 });
      await page.click('[data-catalogue-id="lab-set"]');
      await page.waitForSelector('[data-puzzle-id="lab-d1-play"]', { timeout: 15000 });
      await page.click('[data-puzzle-id="lab-d1-play"]');
      await page.waitForFunction(() =>
        window.CC?.state?.puzzle?.id === "lab-d1-play"
        && !document.querySelector("#puzzle-view")?.classList.contains("hidden"),
      null, { timeout: 15000 });
      assert.equal(await page.evaluate(() => CC.state.puzzle.bridges[0].term), "lab-bridge");
      assert.deepEqual(
        await page.evaluate(() => CC.state.puzzle.bridges[0].clusters),
        [0, 1],
        "D1 play must use the compiled board rather than the corpus browse record"
      );
      assert.notEqual(await page.getAttribute("#admin-layout-actions", "hidden"), null);

      await page.goto(`${baseURL}/?puzzle=lab-d1-play&author=layout`, {
        waitUntil: "networkidle"
      });
      await page.waitForFunction(() =>
        window.CC?.state?.puzzle?.id === "lab-d1-play"
        && document.getElementById("layout-authoring")
        && !document.getElementById("layout-authoring").hidden,
      null, { timeout: 15000 });
      assert.equal(await page.textContent("#layout-authoring-save-layout"), "Save Layout");
      // Board settings sit beside the layout card. Every control saves on
      // the working copy, opening one for a published board; the free-term
      // strip is Star's alone.
      assert.equal(await page.isVisible("#board-settings"), true, "board settings card");
      assert.equal(
        await page.evaluate(() => document.getElementById("board-stage").nextElementSibling?.classList.contains("layout-authoring-row")),
        true,
        "the layout view's cards follow the board"
      );
      assert.equal(await page.isVisible("#board-size-factor-input"), true, "board size");
      assert.equal(await page.isDisabled("#star-bridge-preconnect-btn"), false, "pre-connect saves on the working copy");
      const layoutViewMode = await page.evaluate(() => window.CC.state.layoutAdapter?.mode);
      assert.equal(await page.isVisible("#star-free-strip-btn"), layoutViewMode === "star", "free-term strip is Star's");
      await page.click("#layout-authoring-prepare");
      await page.waitForFunction(() => window.CC?.state?.solutionLayout === "pretty", null, {
        timeout: 15000
      });
      await page.click("#layout-authoring-save-layout");
      await page.waitForFunction(() =>
        document.getElementById("layout-authoring-status")?.textContent?.includes('saved to working copy "lab-d1-play"'),
      null, { timeout: 15000 });
      assert.ok(
        (await draftStore.getDraft("lab-d1-play")).layout,
        "Save Layout on a published board did not open and save the working copy"
      );

      // Run layout pass is a dry run with a per-mode report; Save automatic
      // layouts confirms, runs with write, and reloads to show the result.
      assert.equal(await page.isHidden("#layout-authoring-run-pass"), false);
      assert.equal(await page.isHidden("#layout-authoring-save-pass"), true);
      await page.click("#layout-authoring-run-pass");
      await page.waitForFunction(() =>
        document.getElementById("layout-authoring-pass")?.textContent?.includes("Dry run finished"),
      null, { timeout: 15000 });
      const dryReport = await page.textContent("#layout-authoring-pass");
      assert.match(dryReport, /Board size \+10%/);
      assert.match(dryReport, /Graph: clean — live search/);
      assert.match(dryReport, /Star: clean — your layout, kept/);
      assert.equal(await page.isHidden("#layout-authoring-save-pass"), false);
      // Only state changes reach the screen-reader announcement.
      assert.equal(await page.textContent("#layout-authoring-pass-announce"), "Dry run finished; nothing saved yet.");
      page.once("dialog", dialog => dialog.accept());
      await Promise.all([
        page.waitForNavigation({ timeout: 20000 }),
        page.click("#layout-authoring-save-pass")
      ]);
      await page.waitForFunction(() =>
        document.getElementById("layout-authoring-pass")?.textContent?.includes("Automatic layouts saved"),
      null, { timeout: 15000 });
      assert.match(await page.textContent("#layout-authoring-pass"), /saved with 1 not saved/);
      assert.equal(
        await page.getAttribute("#layout-authoring-pass > div", "data-tone"),
        "error",
        "a partly refused save must not read as success"
      );
      // The save above opened the working copy, so the pass runs on it.
      assert.deepEqual(passRuns.map(run => [run.id, run.write]), [["draft:lab-d1-play", false], ["draft:lab-d1-play", true]]);
      assert.match(passRuns[0].base, /^http:\/\/127\.0\.0\.1:/);

      // Choosing the puzzle from the layout view's picker opens its working
      // copy, as the `?puzzle=` route does, so layouts keep saving there.
      await page.goto(`${baseURL}/?puzzle=lab-d1-play&author=layout`, { waitUntil: "networkidle" });
      await page.evaluate(() => {
        document.getElementById("layout-authoring-draft-state").textContent = "";
        CC.openPuzzle(CC.PUZZLES.findIndex(puzzle => puzzle.id === "lab-d1-play"));
      });
      await page.waitForFunction(() =>
        document.getElementById("layout-authoring-draft-state")?.textContent?.startsWith("Saved on working copy"),
      null, { timeout: 15000 });

      // The checks below play the published board, which `?puzzle=` opens
      // only while the puzzle has no working copy.
      await draftStore.deleteDraft("lab-d1-play");
      await page.goto(`${baseURL}/?puzzle=lab-d1-play`, { waitUntil: "networkidle" });
      await page.waitForFunction(() =>
        window.CC?.state?.puzzle?.id === "lab-d1-play"
        && !document.getElementById("show-solution")?.disabled,
      null, { timeout: 15000 });

      await page.click("#show-solution");
      await page.waitForFunction(() =>
        window.CC?.state?.puzzle?.id === "lab-d1-play"
        && CC.state.made === CC.state.need
        && CC.state.need > 0,
      null, { timeout: 15000 });
      await page.click("#reset");
      await page.waitForFunction(() =>
        window.CC?.state?.puzzle?.id === "lab-d1-play"
        && CC.state.made === 0
        && CC.state.need > 0,
      null, { timeout: 15000 });
      const adminPlayUrl = new URL(page.url());
      adminPlayUrl.searchParams.set("admin", "");
      await page.goto(adminPlayUrl.toString(), { waitUntil: "networkidle" });
      await page.waitForFunction(() =>
        window.CC?.state?.puzzle?.id === "lab-d1-play"
        && document.getElementById("admin-layout-actions")
        && !document.getElementById("admin-layout-actions").hidden,
      null, { timeout: 15000 });
      assert.equal(await page.isVisible("#puzzle-edit-link"), true);
      assert.equal(
        await page.getAttribute("#puzzle-edit-link", "href"),
        "/admin/drafts/lab-d1-play"
      );

      // D1 always wins on the authoring surface, including over the
      // published row with the same puzzle id. The unified `?puzzle=` URL
      // must still enter Construct rather than the normal player loader.
      await draftStore.createDraft({
        draftId: "lab-d1-play-draft",
        document: { ...labPuzzle, title: "Draft Lab D1 play" }
      });
      await page.goto(`${baseURL}/?puzzle=lab-d1-play`, { waitUntil: "networkidle" });
      await page.waitForSelector('#authoring-studio button[data-mode="play"]:not([disabled])', {
        timeout: 15000
      });
      assert.equal(await page.evaluate(() => CC.state.puzzle.title), "Draft Lab D1 play");
      assert.equal(await page.isVisible("#show-solution"), false);
      assert.notEqual(await page.getAttribute("#admin-layout-actions", "hidden"), null);

      await page.click('#authoring-studio button[data-mode="play"]');
      await page.waitForFunction(() =>
        window.CC?.state?.puzzle?.id === "lab-d1-play"
        && CC.state.need > 0
        && !document.body.classList.contains("authoring-construct")
        && new URL(location.href).searchParams.get("puzzle") === "lab-d1-play"
        && new URL(location.href).searchParams.has("play")
        && document.getElementById("authoring-studio")?.hidden,
      null, { timeout: 15000 });
      await page.goBack();
      await page.waitForFunction(() =>
        document.body.classList.contains("authoring-construct")
        && document.getElementById("authoring-studio")
        && !document.getElementById("authoring-studio").hidden
        && !new URL(location.href).searchParams.has("play")
        // The studio shows before its reload settles; wait for the draft
        // load to finish so the next goto cannot abort its play.json fetch.
        && !document.getElementById("puzzle-view")?.classList.contains("puzzle-loading"),
      null, { timeout: 15000 });

      await page.goto(`${baseURL}/?puzzle=lab-d1-play&play`, { waitUntil: "networkidle" });
      await page.waitForFunction(() =>
        window.CC?.state?.puzzle?.id === "lab-d1-play"
        && CC.state.need > 0
        && !document.body.classList.contains("authoring-construct"),
      null, { timeout: 15000 });
      assert.deepEqual(
        await page.evaluate(() => CC.state.puzzle.bridges[0].clusters),
        [0, 1],
        "an unpublished D1 draft preview must compile bridge references"
      );
      assert.equal(await page.isVisible("#show-solution"), true);
      assert.equal(await page.isVisible("#authoring-studio"), false);
      assert.notEqual(await page.getAttribute("#admin-layout-actions", "hidden"), null);
      await page.click("#show-solution");
      await page.waitForFunction(() =>
        window.CC?.state?.made === CC.state.need && CC.state.need > 0,
      null, { timeout: 15000 });
      await page.click("#reset");
      await page.waitForFunction(() =>
        window.CC?.state?.puzzle?.id === "lab-d1-play"
        && CC.state.made === 0
        && CC.state.need > 0
        && new URL(location.href).searchParams.get("puzzle") === "lab-d1-play"
        && document.getElementById("authoring-studio")?.hidden,
      null, { timeout: 15000 });

      // Existing explicit-draft bookmarks retain their exact behavior.
      await page.goto(`${baseURL}/?draft=lab-d1-play-draft`, { waitUntil: "networkidle" });
      await page.waitForSelector('#authoring-studio button[data-mode="play"]:not([disabled])', {
        timeout: 15000
      });
    } finally {
      server.close();
    }
  } finally {
    await rm(draftDir, { recursive: true, force: true });
  }
  assert.equal(pageErrors.length, 0, `console errors:\n${pageErrors.join("\n")}`);
}
