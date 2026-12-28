import assert from "node:assert/strict";
import { createMemoryContentDocumentRepository } from "../modules/contentDocumentRepository.js";
import { seedPublishedCategories } from "../modules/contentDocumentSeed.js";
import { createHostedAuthoringContentService } from "../modules/hostedAuthoringContentService.js";
import { createHostedMcpAuthoringServer } from "../modules/hostedMcpAuthoringServer.js";
import { PUZZLES } from "../puzzles/index.js";
import { connect } from "./wiki-link-check.mjs";

export const name = "review workflow over MCP: queue order, served steps, and no completion with unfiled edits";

const actor = { subject: "review-workflow-tests" };

function memoryDrafts() {
  const records = new Map();
  const baselines = new Map();
  const read = id => {
    if (!records.has(id)) throw new Error(`Unknown draft: ${id}`);
    return { ...structuredClone(records.get(id)), hasReviewBaseline: baselines.has(id) };
  };
  return {
    put(document) {
      records.set(document.id, {
        draftId: document.id, puzzleId: document.id, revision: 1, status: "draft",
        document: structuredClone(document), updatedAt: "2026-12-01T00:00:00.000Z"
      });
    },
    async list() { return [...records.keys()].map(read); },
    async get({ draftId }) { return read(draftId); },
    async save({ draftId, document, expectedRevision }) {
      const record = records.get(draftId);
      assert.equal(expectedRevision, record.revision);
      record.document = structuredClone(document);
      record.revision += 1;
      return read(draftId);
    },
    async rememberReviewBaseline({ draftId, document, basePublishedRevision }) {
      baselines.set(draftId, structuredClone(document));
      records.get(draftId).reviewBasePublishedRevision = basePublishedRevision;
      return read(draftId);
    },
    async readReviewBaseline({ draftId }) { return baselines.get(draftId) || null; }
  };
}

export async function run() {
  // Any valid library puzzles do; the ids are ours so order is ours too.
  const [source] = PUZZLES.filter(puzzle => !puzzle.puzzleKind && !puzzle.relatedPuzzles);
  const contentService = createHostedAuthoringContentService();
  const contentDocuments = createMemoryContentDocumentRepository();
  const drafts = memoryDrafts();
  const loaded = await contentService.getPuzzleDocument(source.id);
  const base = loaded.document || loaded;
  await seedPublishedCategories(contentDocuments, contentService.categories);
  const documentFor = id => ({ ...structuredClone(base), id, title: `Fixture ${id}` });
  const reviewedOn = { "review-a": "2026-10-03", "review-b": "2026-10-01", "review-c": "2026-10-02" };
  for (const [id, date] of Object.entries(reviewedOn)) {
    await contentDocuments.seedPublishedIfAbsent({ kind: "puzzle", id, document: documentFor(id) });
    await contentDocuments.recordPuzzleAgentReview({
      id, outcome: "unchanged", reviewedAt: `${date}T00:00:00.000Z`
    });
  }

  const session = await connect(createHostedMcpAuthoringServer({
    draftRepository: drafts, contentService, contentDocuments, actor
  }));
  const queue = args => session.call("list_puzzles", { sort: "oldest_review", ...args });
  const review = (draft_id, args) => session.call("record_agent_puzzle_review", { draft_id, ...args });
  const edit = async (draftId, title) => {
    const stored = await drafts.get({ draftId });
    await drafts.save({ draftId, document: { ...stored.document, title }, expectedRevision: stored.revision });
  };

  try {
    const { markdown } = await session.call("get_workflow_guidance", { topic: "puzzle-review" });
    assert.match(markdown, /sort=oldest_review[\s\S]*action="begin"[\s\S]*action="propose"[\s\S]*action="complete"/);

    const all = await queue();
    assert.deepEqual(all.puzzles.map(puzzle => puzzle.id), ["review-b", "review-c", "review-a"]);
    assert.equal(all.puzzles[0].lastAgentReviewedAt, "2026-10-01T00:00:00.000Z");
    assert.deepEqual(all.skipped, { openProposal: 0, unpublishedChanges: 0 });
    const next = await queue({ limit: 1 });
    assert.deepEqual([next.total, next.puzzles.length, next.next_offset], [3, 1, 1]);

    // A working copy that matches the published puzzle does not hide it.
    drafts.put(documentFor("review-b"));
    assert.equal((await queue({ limit: 1 })).puzzles[0].id, "review-b");

    // Edits after begin have to be filed before the review can be recorded.
    await review("review-b", { action: "begin" });
    await edit("review-b", "Sharper title");
    const refused = await review("review-b", { outcome: "changed" });
    assert.match(refused.error, /not recorded[\s\S]*title[\s\S]*action=propose/);
    assert.match((await review("review-b", { outcome: "open-questions" })).error, /not recorded/);
    const before = await contentDocuments.getPublished({ kind: "puzzle", id: "review-b" });
    assert.equal(before.lastAgentReviewedAt, "2026-10-01T00:00:00.000Z", "a refusal records nothing");

    const proposed = await review("review-b", { action: "propose", comments: "Clearer." });
    assert.deepEqual(proposed.changes, ["title"]);
    assert.equal((await drafts.get({ draftId: "review-b" })).document.title, "Fixture review-b");
    const completed = await review("review-b", { outcome: "changed" });
    assert.equal(completed.error, undefined);
    assert.equal(completed.unproposedReminder, undefined);

    // The filed proposal now waits for a person, so the queue moves on.
    const afterProposal = await queue();
    assert.deepEqual(afterProposal.puzzles.map(puzzle => puzzle.id), ["review-c", "review-a"]);
    assert.equal(afterProposal.skipped.openProposal, 1);

    // Edits that were there before the review do not block an unchanged one,
    // but the result says they exist.
    drafts.put(documentFor("review-c"));
    await review("review-c", { action: "begin" });
    await edit("review-c", "Someone else's title");
    assert.equal((await queue()).skipped.unpublishedChanges, 1);
    const unchanged = await review("review-c", { outcome: "unchanged" });
    assert.match(unchanged.unproposedReminder, /no proposal holds: title/);

    // Without begin there is nothing to compare, so completion only warns.
    drafts.put(documentFor("review-a"));
    assert.equal((await review("review-a", { outcome: "changed" })).unproposedReminder, undefined);
    await edit("review-a", "Edited without begin");
    for (const outcome of ["changed", "unchanged", "open-questions"]) {
      assert.match((await review("review-a", { outcome })).unproposedReminder, /no action=begin/, outcome);
    }
  } finally {
    await session.close();
  }
}
