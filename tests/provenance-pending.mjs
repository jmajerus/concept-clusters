import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createContentInterchangeService } from "../modules/contentInterchangeService.js";
import { createMemoryContentDocumentRepository } from "../modules/contentDocumentRepository.js";
import { createLocalDraftReviewHandler } from "../modules/localDraftReview.js";
import { createPuzzleDraftStore } from "../modules/puzzleDraftStore.js";
import { puzzleToSimplified } from "../modules/puzzleSimplified.js";

export const name = "provenance pending: list flag, publish warning, bulk note, Replay now";

const ORIGIN = "http://127.0.0.1:8787";
const HOST = "127.0.0.1:8787";

function postRequest(url, body) {
  return {
    method: "POST",
    url,
    headers: { origin: ORIGIN, host: HOST, "content-type": "application/x-www-form-urlencoded" },
    async *[Symbol.asyncIterator]() {
      yield Buffer.from(body);
    }
  };
}

function createResponse() {
  return {
    status: 0,
    headers: null,
    body: "",
    writeHead(status, headers) {
      this.status = status;
      this.headers = headers;
    },
    end(body = "") {
      this.body = body;
    }
  };
}

function rowFor(page, id) {
  const match = page.match(new RegExp(`<tr data-puzzle-id="${id}"[^>]*>`));
  assert.ok(match, `row for ${id}`);
  return match[0];
}

export async function run() {
  const directory = await mkdtemp(join(tmpdir(), "cc-provenance-pending-"));
  try {
    const contentService = createContentInterchangeService();
    const fileStore = createPuzzleDraftStore({ directory });
    // The file store keeps no stamp log; this stands in for one. "owed"
    // has a save the service never stamped; its extended lesson has one too.
    const stamps = {
      owed: [{
        stampId: "s1", clientName: "codex", capturedAt: "2026-12-05T00:00:00.000Z",
        tool: "save_puzzle_draft", deferred: { reason: "unreachable", creditWorthy: true, frame: {} }
      }],
      // "lesson-owed"'s extended lesson, under its essay id.
      "puzzle-lesson-owed": [{
        stampId: "e1", clientName: "odd", capturedAt: "2026-12-05T00:00:00.000Z",
        tool: "save_essay", deferred: { reason: "unidentified", creditWorthy: true, frame: {} }
      }]
    };
    const draftStore = {
      ...fileStore,
      async listAssistanceStamps({ draftId }) {
        return stamps[draftId] || [];
      },
      async listPendingDeferredStamps() {
        return [
          { draftId: "owed", ownerSubject: "local", stampId: "s1", tool: "save_puzzle_draft", reason: "unreachable", clientName: "codex", capturedAt: "2026-12-05T00:00:00.000Z" },
          { draftId: "puzzle-lesson-owed", ownerSubject: "local", stampId: "e1", tool: "save_essay", reason: "unidentified", clientName: "odd", capturedAt: "2026-12-05T00:00:00.000Z" }
        ].filter(stamp => !(stamps.owed.length === 0 && stamp.draftId === "owed"));
      }
    };
    const replays = [];
    let replayResult = { pending: 1, replayed: 0, updated: false, reachable: false };
    const contentDocuments = createMemoryContentDocumentRepository();
    const handle = createLocalDraftReviewHandler({
      draftStore,
      contentService,
      contentDocuments,
      repositoryRoot: contentService.repositoryRoot,
      publicationActor: { subject: "local" },
      checkWikiLinks: null,
      replayDeferredStamps: async draftId => {
        replays.push(draftId);
        return replayResult;
      }
    });
    const call = async request => {
      const res = createResponse();
      assert.equal(await handle(request, res), true);
      return res;
    };

    const source = contentService.state.puzzles.find(puzzle => puzzle.id === "energy-flow");
    const base = puzzleToSimplified(source);
    for (const id of ["owed", "clear", "lesson-owed"]) {
      await draftStore.createDraft({ draftId: id, document: { ...base, id, title: `${base.title} (${id})` } });
    }

    // The list flags the puzzle with a pending save and the one whose
    // extended lesson has one; the rest are clear.
    const list = await call({ method: "GET", url: "/admin/drafts", headers: {} });
    assert.equal(list.status, 200);
    assert.match(rowFor(list.body, "owed"), /data-credit-pending="1"/);
    assert.match(rowFor(list.body, "lesson-owed"), /data-credit-pending="1"/);
    assert.match(rowFor(list.body, "clear"), /data-credit-pending="0"/);
    assert.match(list.body, />credit: name client</);

    // Publish asks first, and the answer publishes.
    const asked = await call(postRequest("/admin/drafts/owed", "confirm=publish"));
    assert.equal(asked.status, 200);
    assert.match(asked.body, /This puzzle's credit is still pending/);
    assert.match(asked.body, /Publish anyway/);
    await assert.rejects(contentDocuments.getPublished({ kind: "puzzle", id: "owed" }));
    const published = await call(postRequest("/admin/drafts/owed", "confirm=publish&acknowledge_pending_credit=1"));
    assert.equal(published.status, 303, published.body);
    assert.equal((await contentDocuments.getPublished({ kind: "puzzle", id: "owed" })).revision, 1);
    // A draft with nothing pending publishes without the question; so does
    // one whose only pending credit is its essay's, which publishing the
    // puzzle doesn't change.
    assert.equal((await call(postRequest("/admin/drafts/clear", "confirm=publish"))).status, 303);
    assert.equal((await call(postRequest("/admin/drafts/lesson-owed", "confirm=publish"))).status, 303);

    // Replay now: says what happened, on the draft page.
    const replay = await call(postRequest("/admin/drafts/owed", "confirm=replay-deferred-stamps"));
    assert.equal(replay.status, 303);
    assert.equal(replay.headers.Location, "/admin/drafts/owed?replayed=unreachable");
    assert.deepEqual(replays, ["owed"]);
    replayResult = { pending: 1, replayed: 1, updated: true, reachable: true };
    const done = await call(postRequest("/admin/drafts/owed", "confirm=replay-deferred-stamps"));
    assert.equal(done.headers.Location, "/admin/drafts/owed?replayed=done");
    const page = await call({ method: "GET", url: "/admin/drafts/owed?replayed=done", headers: {} });
    assert.match(page.body, /role="status">Replayed: the provenance service answered/);
    assert.match(page.body, /Replay now/);

    // Bulk publish never refuses over credit; it says so beside the row.
    for (const id of ["owed", "clear", "lesson-owed"]) {
      const record = await draftStore.getDraft(id);
      await draftStore.replaceDraft({
        draftId: id,
        document: { ...record.document, title: `${record.document.title} again` },
        expectedRevision: record.revision
      });
    }
    const bulk = await call(postRequest("/admin/drafts", new URLSearchParams([
      ["confirm", "bulk-publish"], ["draft_id", "owed"], ["draft_id", "clear"], ["draft_id", "lesson-owed"]
    ]).toString()));
    assert.equal(bulk.status, 200, bulk.body);
    assert.match(bulk.body, /<h1>Published 3 of 3<\/h1>/);
    assert.match(bulk.body, /lesson-owed<\/code>[^<]*<span class="badge badge-warn">Its extended lesson&#39;s credit is still pending; it is updated on the essay, not by publishing the puzzle/);
    assert.match(bulk.body, /owed<\/code>[^<]*<span class="badge badge-warn">Published with its credit still pending/);
    assert.doesNotMatch(bulk.body, /clear<\/code>[^<]*<span class="badge badge-warn">/);

    // Once replayed, the flag and the note are gone.
    stamps.owed = [];
    const after = await call({ method: "GET", url: "/admin/drafts", headers: {} });
    assert.match(rowFor(after.body, "owed"), /data-credit-pending="0"/);
    const settled = await call({ method: "GET", url: "/admin/drafts/owed", headers: {} });
    assert.doesNotMatch(settled.body, /Replay now/);

    // Without a stamp log the button still answers, and says why.
    const bare = createLocalDraftReviewHandler({
      draftStore: fileStore,
      contentService,
      contentDocuments,
      repositoryRoot: contentService.repositoryRoot,
      publicationActor: { subject: "local" },
      checkWikiLinks: null
    });
    const res = createResponse();
    await bare(postRequest("/admin/drafts/owed", "confirm=replay-deferred-stamps"), res);
    assert.equal(res.headers.Location, "/admin/drafts/owed?replayed=unavailable");
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}
