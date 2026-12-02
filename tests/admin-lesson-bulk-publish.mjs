import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createContentInterchangeService } from "../modules/contentInterchangeService.js";
import { createMemoryContentDocumentRepository } from "../modules/contentDocumentRepository.js";
import { createLocalDraftReviewHandler } from "../modules/localDraftReview.js";
import { createPuzzleDraftStore } from "../modules/puzzleDraftStore.js";
import { puzzleToSimplified } from "../modules/puzzleSimplified.js";

export const name = "admin lesson view and bulk publish: player lesson without the board, Publish selected skips what needs a person";

const ORIGIN = "http://127.0.0.1:8787";
const HOST = "127.0.0.1:8787";

function postRequest(url, body, { origin = ORIGIN } = {}) {
  return {
    method: "POST",
    url,
    headers: { origin, host: HOST, "content-type": "application/x-www-form-urlencoded" },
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

function rowFor(page, draftId) {
  const match = page.match(new RegExp(`<tr data-puzzle-id="[^"]*" data-draft-id="${draftId}"[^>]*>`));
  assert.ok(match, `row for ${draftId}`);
  return match[0];
}

const LESSON = {
  requirement: "optional",
  title: "Before the board",
  content: { text: "## Why energy moves\n\nLesson prose for review." }
};

export async function run() {
  const directory = await mkdtemp(join(tmpdir(), "cc-admin-lesson-bulk-"));
  try {
    const contentService = createContentInterchangeService();
    const repositoryRoot = contentService.repositoryRoot;
    const draftStore = createPuzzleDraftStore({ directory });
    const contentDocuments = createMemoryContentDocumentRepository();
    const handle = createLocalDraftReviewHandler({
      draftStore,
      contentService,
      contentDocuments,
      repositoryRoot,
      publicationActor: { subject: "local" },
      checkWikiLinks: null
    });
    const call = async request => {
      const res = createResponse();
      assert.equal(await handle(request, res), true);
      return res;
    };
    const get = url => call({ method: "GET", url, headers: {} });

    const source = contentService.state.puzzles.find(puzzle => puzzle.id === "energy-flow");
    const { learningIntroduction: _existingLesson, ...base } = puzzleToSimplified(source);
    const fixture = id => ({ ...base, id, title: `${base.title} (${id})` });
    // lesson: gains a lesson after publication. same: unchanged since.
    // fresh: never published. pending: has an open review proposal.
    for (const id of ["bulk-lesson", "bulk-same", "bulk-pending"]) {
      await draftStore.createDraft({ draftId: id, document: fixture(id) });
      const published = await call(postRequest(`/admin/drafts/${id}`, "confirm=publish"));
      assert.equal(published.status, 303, published.body);
    }
    await draftStore.createDraft({ draftId: "bulk-fresh", document: fixture("bulk-fresh") });

    for (const id of ["bulk-lesson", "bulk-pending"]) {
      const record = await draftStore.getDraft(id);
      await draftStore.replaceDraft({
        draftId: id,
        document: { ...record.document, learningIntroduction: LESSON },
        expectedRevision: record.revision
      });
    }
    const pendingRecord = await draftStore.getDraft("bulk-pending");
    await contentDocuments.recordPuzzleAgentReview({
      id: "bulk-pending",
      eventType: "proposed",
      proposal: {
        envelope: "review-patch",
        baseDraftRevision: pendingRecord.revision,
        stacksOn: null,
        changes: [{ path: "title", op: "replace", before: pendingRecord.document.title, after: "Proposed title" }]
      },
      clientName: "mcp-client"
    });

    // The list: a checkbox only where Publish selected may go, a Lesson
    // link only where there is a lesson, and the two new filters.
    const list = await get("/admin/drafts");
    assert.equal(list.status, 200);
    assert.match(rowFor(list.body, "bulk-lesson"), /data-publishable="1"/);
    assert.match(rowFor(list.body, "bulk-lesson"), /data-lesson-href="\/admin\/drafts\/bulk-lesson\/lesson"/);
    assert.match(list.body, /data-bulk-select autocomplete="off" value="bulk-lesson"/);
    assert.match(rowFor(list.body, "bulk-same"), /data-publishable="0"/);
    assert.doesNotMatch(rowFor(list.body, "bulk-same"), /data-lesson-href/);
    assert.match(rowFor(list.body, "bulk-pending"), /data-publishable="0"/);
    assert.match(rowFor(list.body, "bulk-pending"), /data-review-pending="1"/);
    assert.match(rowFor(list.body, "bulk-fresh"), /data-publishable="0"/);
    assert.match(rowFor(list.body, "bulk-lesson"), /data-recency="today"/);
    assert.match(list.body, /value="ready"> Ready to publish/);
    assert.match(list.body, /<select id="puzzle-corpus-recency">/);
    assert.match(list.body, /value="bulk-publish" disabled>Publish selected/);

    // The lesson page mounts the player's element, inline, on the saved
    // working copy, and can show the published version beside it.
    const lesson = await get("/admin/drafts/bulk-lesson/lesson");
    assert.equal(lesson.status, 200);
    assert.match(lesson.body, /<cc-learning-introduction id="lesson-view" inline>/);
    assert.match(lesson.body, /import "\/modules\/learningIntroductionElement\.js"/);
    assert.match(lesson.body, /Lesson prose for review/);
    assert.match(lesson.body, /lesson differs from the published one/);
    assert.match(lesson.body, /<strong>Working copy<\/strong>/);
    const publishedLesson = await get("/admin/drafts/bulk-lesson/lesson?version=published");
    assert.equal(publishedLesson.status, 200);
    assert.match(publishedLesson.body, /The published puzzle has no lesson\./);
    assert.doesNotMatch(publishedLesson.body, /Lesson prose for review/);
    // Reading a lesson never seeds a working copy.
    const missing = await get("/admin/drafts/no-such-puzzle/lesson");
    assert.equal(missing.status, 404);
    await assert.rejects(draftStore.getDraft("no-such-puzzle"));
    // The edit page links to it.
    const editPage = await get("/admin/drafts/bulk-lesson");
    assert.match(editPage.body, /href="\/admin\/drafts\/bulk-lesson\/lesson"[^>]*>Lesson</);
    assert.match(editPage.body, /Read as players see it/);

    // Cross-origin bulk posts are refused like every other admin POST.
    const forged = await call(postRequest("/admin/drafts", "confirm=bulk-publish&draft_id=bulk-lesson", {
      origin: "https://evil.example"
    }));
    assert.equal(forged.status, 403);

    // Publish selected: the server asks again, publishes what qualifies,
    // and names a reason for everything it left.
    const bulk = await call(postRequest("/admin/drafts", new URLSearchParams([
      ["confirm", "bulk-publish"],
      ["draft_id", "bulk-lesson"],
      ["draft_id", "bulk-same"],
      ["draft_id", "bulk-fresh"],
      ["draft_id", "bulk-pending"],
      ["draft_id", "bulk-gone"]
    ]).toString()));
    assert.equal(bulk.status, 200, bulk.body);
    assert.match(bulk.body, /<h1>Published 1 of 5<\/h1>/);
    assert.match(bulk.body, /bulk-lesson<\/code> · D1 revision 2/);
    assert.match(bulk.body, /bulk-same[\s\S]*?No unpublished changes/);
    assert.match(bulk.body, /bulk-fresh[\s\S]*?Not published yet/);
    assert.match(bulk.body, /bulk-pending[\s\S]*?1 review pending/);
    assert.match(bulk.body, /bulk-gone[\s\S]*?Working copy no longer exists/);
    const live = await contentDocuments.getPublished({ kind: "puzzle", id: "bulk-lesson" });
    assert.equal(live.revision, 2);
    assert.equal(live.document.learningIntroduction?.title, LESSON.title);
    assert.equal(live.cuedForFreezeAt || null, null);
    assert.equal((await contentDocuments.getPublished({ kind: "puzzle", id: "bulk-pending" })).revision, 1);
    assert.equal((await contentDocuments.getPublished({ kind: "puzzle", id: "bulk-fresh" }).catch(() => null)), null);

    // Publish & Cue selected cues each one it publishes.
    const again = await draftStore.getDraft("bulk-lesson");
    await draftStore.replaceDraft({
      draftId: "bulk-lesson",
      document: {
        ...again.document,
        learningIntroduction: { ...LESSON, content: { text: "Revised lesson prose." } }
      },
      expectedRevision: again.revision
    });
    const cued = await call(postRequest("/admin/drafts", "confirm=bulk-publish-and-cue&draft_id=bulk-lesson"));
    assert.equal(cued.status, 200, cued.body);
    assert.match(cued.body, /<h1>Published and cued 1 of 1<\/h1>/);
    const cuedRow = await contentDocuments.getPublished({ kind: "puzzle", id: "bulk-lesson" });
    assert.equal(cuedRow.revision, 3);
    assert.ok(cuedRow.cuedForFreezeAt);

    // A working copy that drops its lesson keeps the Lesson link: the
    // published lesson is still there to compare against.
    const dropped = await draftStore.getDraft("bulk-lesson");
    const { learningIntroduction: _dropped, ...withoutLesson } = dropped.document;
    await draftStore.replaceDraft({
      draftId: "bulk-lesson",
      document: withoutLesson,
      expectedRevision: dropped.revision
    });
    const listAfterDrop = await get("/admin/drafts");
    assert.match(rowFor(listAfterDrop.body, "bulk-lesson"), /data-lesson-href="\/admin\/drafts\/bulk-lesson\/lesson"/);
    const droppedLesson = await get("/admin/drafts/bulk-lesson/lesson");
    assert.match(droppedLesson.body, /The working copy has no lesson\./);
    assert.match(droppedLesson.body, /lesson differs from the published one/);

    // Fails closed: when open proposals cannot be read, the puzzle is
    // skipped, never treated as having none.
    const withFailures = ({ proposals = false, cue = false } = {}) => createLocalDraftReviewHandler({
      draftStore,
      contentService,
      contentDocuments: new Proxy(contentDocuments, {
        get(target, key) {
          if (proposals && key === "listOpenReviewProposals") {
            return async () => { throw new Error("proposal store unreachable"); };
          }
          if (cue && key === "setFreezeCue") {
            return async () => { throw new Error("cue write failed"); };
          }
          const value = target[key];
          return typeof value === "function" ? value.bind(target) : value;
        }
      }),
      repositoryRoot,
      publicationActor: { subject: "local" },
      checkWikiLinks: null
    });
    const unreadable = createResponse();
    await withFailures({ proposals: true })(postRequest("/admin/drafts", "confirm=bulk-publish&draft_id=bulk-lesson"), unreadable);
    assert.match(unreadable.body, /<h1>Published 0 of 1<\/h1>/);
    assert.match(unreadable.body, /proposal store unreachable/);
    assert.equal((await contentDocuments.getPublished({ kind: "puzzle", id: "bulk-lesson" })).revision, 3);

    // A failure after the snapshot is written still reports it as published.
    const cueFails = createResponse();
    await withFailures({ cue: true })(postRequest("/admin/drafts", "confirm=bulk-publish-and-cue&draft_id=bulk-lesson"), cueFails);
    assert.match(cueFails.body, /<h1>Published and cued 1 of 1<\/h1>/);
    assert.match(cueFails.body, /D1 revision 4[\s\S]*Published, but cueing or recording the review decision failed: cue write failed/);
    assert.doesNotMatch(cueFails.body, /Skipped/);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}
