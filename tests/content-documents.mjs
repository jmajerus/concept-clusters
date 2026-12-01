import assert from "node:assert/strict";
import {
  D1ContentDocumentRepository,
  PublishedRevisionConflictError,
  createMemoryContentDocumentRepository
} from "../modules/contentDocumentRepository.js";
import {
  categoryDocumentFromRegistry,
  existingPuzzleOptions,
  listPuzzleCorpusRows,
  openPuzzleWorkingCopy,
  seedPublishedCatalogues,
  upsertCatalogueDraft,
  upsertCategoryDraft
} from "../modules/contentDocumentSeed.js";
import { DraftNotFoundError } from "../modules/draftRepository.js";
import { createCatalogueSkeleton } from "../modules/catalogueAuthorEngine.js";
import { readFile } from "node:fs/promises";
import { DatabaseSync } from "node:sqlite";
export const name = "content documents: memory published row, history, revert";

export async function run() {
  const repo = createMemoryContentDocumentRepository();
  const actor = { subject: "author-1" };
  const skeleton = createCatalogueSkeleton({ id: "lab-docs", title: "Lab docs" });
  const created = await repo.createDraft({
    kind: "catalogue",
    id: "lab-docs",
    document: skeleton,
    actor
  });
  assert.equal(created.revision, 1);

  const saved = await repo.saveDraft({
    kind: "catalogue",
    id: "lab-docs",
    document: { ...skeleton, title: "Lab docs revised" },
    actor,
    expectedRevision: 1
  });
  assert.equal(saved.revision, 2);
  assert.equal(saved.document.title, "Lab docs revised");

  const published = await repo.publish({
    kind: "catalogue",
    id: "lab-docs",
    document: saved.document,
    actor
  });
  assert.equal(published.revision, 1);
  assert.equal(published.publishedBy, "author-1");
  assert.equal(published.cuedForFreezeAt, null);

  const marked = await repo.setFreezeCue({
    kind: "catalogue",
    id: "lab-docs",
    actor,
    cued: true
  });
  assert.ok(marked.cuedForFreezeAt);
  assert.equal(marked.cuedForFreezeBy, "author-1");
  const identical = await repo.publish({
    kind: "catalogue",
    id: "lab-docs",
    document: saved.document,
    actor
  });
  assert.equal(identical.revision, published.revision);
  assert.equal(identical.cuedForFreezeAt, marked.cuedForFreezeAt);
  const uncleared = await repo.setFreezeCue({
    kind: "catalogue",
    id: "lab-docs",
    actor,
    cued: false
  });
  assert.equal(uncleared.cuedForFreezeAt, null);

  await repo.saveDraft({
    kind: "catalogue",
    id: "lab-docs",
    document: { ...saved.document, title: "typo" },
    actor,
    expectedRevision: 2
  });
  const reverted = await repo.revertDraft({ kind: "catalogue", id: "lab-docs", actor });
  assert.equal(reverted.document.title, "Lab docs revised");

  const category = categoryDocumentFromRegistry("Science", { domain: "sciences-mathematics" });
  await repo.seedPublishedIfAbsent({
    kind: "category",
    id: category.id,
    document: category
  });
  const again = await repo.seedPublishedIfAbsent({
    kind: "category",
    id: category.id,
    document: { ...category, title: "Should not overwrite" }
  });
  assert.equal(again.document.title, "Science");
  assert.equal(again.cuedForFreezeBy, "git-seed");

  const upserted = await upsertCatalogueDraft(repo, {
    document: { ...skeleton, id: "mcp-catalogue", title: "From MCP" },
    actor
  });
  assert.equal(upserted.document.title, "From MCP");
  const upsertedAgain = await upsertCatalogueDraft(repo, {
    document: { ...skeleton, id: "mcp-catalogue", title: "From MCP again" },
    actor
  });
  assert.equal(upsertedAgain.document.title, "From MCP again");

  const categoryDraft = await upsertCategoryDraft(repo, {
    document: { id: "lab-subject", title: "Lab Subject", info: { text: "Lab" } },
    actor
  });
  assert.equal(categoryDraft.document.title, "Lab Subject");
  const categoryAgain = await upsertCategoryDraft(repo, {
    document: { id: "lab-subject", title: "Lab Subject revised", info: { text: "Lab" } },
    actor
  });
  assert.equal(categoryAgain.document.title, "Lab Subject revised");

  let seededIds = [];
  const innerSeedMany = repo.seedPublishedManyIfAbsent.bind(repo);
  repo.seedPublishedManyIfAbsent = async items => {
    seededIds = items.map(item => item.id);
    return innerSeedMany(items);
  };
  await seedPublishedCatalogues(repo, [
    { id: "all", title: "All", entries: [] },
    { id: "leaf-one", title: "Leaf one", entries: [] },
    { id: "leaf-two", title: "Leaf two", kind: "meta", entries: [] },
    { id: "leaf-one", title: "Should not duplicate", entries: [] }
  ]);
  assert.deepEqual(seededIds, ["leaf-one", "leaf-two"]);
  assert.equal(
    (await repo.getPublished({ kind: "catalogue", id: "leaf-two" })).document.kind,
    "meta"
  );
  seededIds = ["not-called"];
  await seedPublishedCatalogues(repo, [
    { id: "leaf-one", title: "Changed title must not overwrite", entries: [] },
    { id: "leaf-three", title: "Leaf three", entries: [] }
  ]);
  assert.deepEqual(seededIds, ["leaf-three"]);
  assert.equal((await repo.getPublished({ kind: "catalogue", id: "leaf-one" })).title, "Leaf one");

  const withdrawn = await repo.unpublish({
    kind: "catalogue",
    id: "leaf-one",
    actor
  });
  assert.ok(withdrawn.withdrawnAt);
  assert.deepEqual(
    (await repo.listPublished({ kind: "catalogue" })).map(row => row.id).sort(),
    ["lab-docs", "leaf-three", "leaf-two"]
  );
  assert.ok(
    (await repo.listPublished({ kind: "catalogue", includeWithdrawn: true }))
      .some(row => row.id === "leaf-one" && row.withdrawnAt)
  );
  seededIds = ["not-called"];
  await seedPublishedCatalogues(repo, [
    { id: "leaf-one", title: "Must not resurrect", entries: [] }
  ]);
  assert.deepEqual(seededIds, ["not-called"]);
  assert.ok((await repo.getPublished({ kind: "catalogue", id: "leaf-one" })).withdrawnAt);

  const restored = await repo.publish({
    kind: "catalogue",
    id: "leaf-one",
    document: { id: "leaf-one", title: "Leaf one restored", entries: [] },
    actor
  });
  assert.equal(restored.withdrawnAt, null);
  assert.equal(restored.title, "Leaf one restored");

  await repo.deleteDraft({ kind: "catalogue", id: "lab-docs", actor });
  await assert.rejects(
    () => repo.getDraft({ kind: "catalogue", id: "lab-docs", actor }),
    error => error.name === "DraftNotFoundError"
  );

  const publishedPuzzle = {
    id: "old-git-puzzle",
    title: "Published Title",
    category: "Science",
    clusters: [],
    bridges: [],
    dateCreated: "2026-01-01",
    dateModified: "2026-01-02",
    version: 7,
    learningIntroduction: {
      requirement: "optional",
      content: { text: "A short introduction." },
      revision: 4
    }
  };
  await assert.rejects(
    () => repo.seedPublishedIfAbsent({
      kind: "puzzle",
      id: "jsonld-row",
      document: {
        "@context": "https://concept-clusters.org/context/v1",
        id: "jsonld-row",
        title: "Legacy JSON-LD row"
      }
    }),
    /JSON-LD.*simplified/
  );
  await repo.seedPublishedIfAbsent({
    kind: "puzzle",
    id: "old-git-puzzle",
    document: publishedPuzzle
  });
  const initiallyReviewed = await repo.getPublished({ kind: "puzzle", id: "old-git-puzzle" });
  const publishedSnapshot = await repo.getPublishedAtRevision({
    kind: "puzzle",
    id: "old-git-puzzle",
    revision: initiallyReviewed.revision
  });
  assert.equal(publishedSnapshot.revision, initiallyReviewed.revision);
  assert.equal(publishedSnapshot.document.title, initiallyReviewed.document.title);
  assert.equal(await repo.getPublishedAtRevision({
    kind: "puzzle",
    id: "old-git-puzzle",
    revision: initiallyReviewed.revision + 1
  }), null);
  assert.equal(initiallyReviewed.document.dateCreated, undefined);
  assert.equal(initiallyReviewed.document.dateModified, undefined);
  assert.ok(initiallyReviewed.firstPublishedAt);
  const datedBody = {
    id: "dated-puzzle",
    title: "Dated",
    category: "Science",
    clusters: [],
    bridges: []
  };
  const seededDated = await repo.seedPublishedIfAbsent({
    kind: "puzzle",
    id: "dated-puzzle",
    document: {
      ...datedBody,
      dateCreated: "2026-01-01",
      dateModified: "2026-01-02"
    }
  });
  assert.equal(seededDated.document.dateCreated, undefined);
  assert.equal(seededDated.document.dateModified, undefined);
  const unchanged = await repo.publish({
    kind: "puzzle",
    id: "dated-puzzle",
    document: { ...datedBody, dateCreated: "1999-01-01", dateModified: "1999-01-02" },
    actor
  });
  assert.equal(unchanged.document.dateCreated, undefined);
  assert.equal(unchanged.document.dateModified, undefined);
  assert.equal(unchanged.firstPublishedAt, seededDated.firstPublishedAt);
  const edited = await repo.publish({
    kind: "puzzle",
    id: "dated-puzzle",
    document: { ...datedBody, title: "Dated revised" },
    actor
  });
  assert.equal(edited.document.dateCreated, undefined);
  assert.equal(edited.document.dateModified, undefined);
  assert.equal(edited.title, "Dated revised");
  assert.equal(edited.firstPublishedAt, seededDated.firstPublishedAt);
  const backfilled = await repo.seedPublishedIfAbsent({
    kind: "puzzle",
    id: "existing-corpus",
    document: {
      id: "existing-corpus",
      title: "Existing",
      category: "Science",
      clusters: [],
      bridges: []
    }
  });
  assert.equal(backfilled.document.dateCreated, undefined);
  assert.equal(backfilled.document.dateModified, undefined);
  assert.ok(backfilled.firstPublishedAt);
  const backfilledRevision = await repo.getPublishedAtRevision({
    kind: "puzzle",
    id: "existing-corpus",
    revision: backfilled.revision
  });
  assert.equal(backfilledRevision.document.dateCreated, undefined);
  assert.equal(backfilledRevision.document.dateModified, undefined);
  assert.equal(initiallyReviewed.document.version, undefined);
  assert.equal(initiallyReviewed.document.learningIntroduction.revision, undefined);
  assert.ok(initiallyReviewed.lastAgentReviewedAt);
  const reviewTime = "2026-09-08T12:00:00.000Z";
  const reviewed = await repo.recordPuzzleAgentReview({
    id: "old-git-puzzle",
    reviewedAt: reviewTime,
    outcome: "changed",
    comments: "Clarified the bridge facts.",
    guidance: { major: 5, minor: 1 }
  });
  assert.equal(reviewed.lastAgentReviewedAt, reviewTime);
  assert.equal(reviewed.revision, initiallyReviewed.revision);
  const humanReviewTime = "2026-09-09T12:00:00.000Z";
  const humanReviewed = await repo.recordPuzzleHumanReview({
    id: "old-git-puzzle",
    reviewedAt: humanReviewTime,
    comments: "Keep the revised bridge wording."
  });
  assert.equal(humanReviewed.lastHumanReviewedAt, humanReviewTime);
  assert.equal(humanReviewed.lastAgentReviewedAt, reviewTime);
  const rejectedProposal = {
    id: "old-git-puzzle",
    title: "Rejected wording",
    category: "science",
    clusters: []
  };
  const rejectedAt = "2026-09-09T13:00:00.000Z";
  await repo.recordPuzzleHumanReview({
    id: "old-git-puzzle",
    reviewedAt: rejectedAt,
    eventType: "rejected",
    draftRevision: 2,
    basePublishedRevision: reviewed.revision,
    proposal: rejectedProposal
  });
  const afterRejection = await repo.getPublished({ kind: "puzzle", id: "old-git-puzzle" });
  assert.equal(afterRejection.lastHumanReviewedAt, humanReviewTime);
  assert.equal(afterRejection.revision, reviewed.revision);
  const [rejectedEvent] = await repo.listPuzzleReviewEvents({ id: "old-git-puzzle" });
  assert.equal(rejectedEvent.eventType, "rejected");
  assert.equal(rejectedEvent.basePublishedRevision, reviewed.revision);
  assert.deepEqual(rejectedEvent.proposal, rejectedProposal);
  const acceptedAt = "2026-09-09T14:00:00.000Z";
  await repo.recordPuzzleHumanReview({
    id: "old-git-puzzle",
    reviewedAt: acceptedAt,
    eventType: "accepted",
    publishedRevision: reviewed.revision,
    draftRevision: 3
  });
  const [acceptedEvent] = await repo.listPuzzleReviewEvents({ id: "old-git-puzzle" });
  assert.equal(acceptedEvent.eventType, "accepted");
  assert.equal(acceptedEvent.publishedRevision, reviewed.revision);
  assert.equal(acceptedEvent.proposal, undefined);
  assert.deepEqual(await repo.listPuzzleReviewEvents({ id: "old-git-puzzle" }), [{
    id: 4,
    puzzleId: "old-git-puzzle",
    reviewerKind: "human",
    reviewedAt: acceptedAt,
    issueId: null,
    eventType: "accepted",
    comments: null,
    outcome: null,
    draftRevision: 3,
    guidance: null,
    publishedRevision: reviewed.revision
  }, {
    id: 3,
    puzzleId: "old-git-puzzle",
    reviewerKind: "human",
    reviewedAt: rejectedAt,
    issueId: null,
    eventType: "rejected",
    comments: null,
    outcome: null,
    draftRevision: 2,
    guidance: null,
    proposal: rejectedProposal,
    basePublishedRevision: reviewed.revision
  }, {
    id: 2,
    puzzleId: "old-git-puzzle",
    reviewerKind: "human",
    reviewedAt: humanReviewTime,
    issueId: null,
    eventType: "review",
    comments: "Keep the revised bridge wording.",
    outcome: null,
    draftRevision: null,
    guidance: null
  }, {
    id: 1,
    puzzleId: "old-git-puzzle",
    reviewerKind: "agent",
    reviewedAt: reviewTime,
    issueId: null,
    eventType: "review",
    comments: "Clarified the bridge facts.",
    outcome: "changed",
    draftRevision: null,
    guidance: { major: 5, minor: 1 }
  }]);
  const handoffTime = "2026-09-10T12:00:00.000Z";
  await repo.recordPuzzleAgentReview({
    id: "unpublished-handoff",
    reviewedAt: handoffTime,
    issueId: "issue-unpublished-handoff",
    eventType: "open",
    comments: "Verify the primary source before publishing."
  });
  assert.deepEqual(await repo.listPuzzleReviewIssues({ id: "unpublished-handoff" }), [{
    issueId: "issue-unpublished-handoff",
    number: 1,
    status: "open",
    openedAt: handoffTime,
    openedBy: "agent",
    summary: "Verify the primary source before publishing.",
    lastActivityAt: handoffTime,
    openingRevision: null,
    lastRecordedRevision: null,
    draftRevisedSinceOpening: false,
    events: [{
      id: 5,
      puzzleId: "unpublished-handoff",
      reviewerKind: "agent",
      reviewedAt: handoffTime,
      issueId: "issue-unpublished-handoff",
      eventType: "open",
      comments: "Verify the primary source before publishing.",
      outcome: null,
      draftRevision: null,
      guidance: null
    }]
  }]);
  await repo.recordPuzzleAgentReview({
    id: "unpublished-handoff",
    reviewedAt: "2026-09-11T12:00:00.000Z",
    issueId: "issue-unpublished-handoff",
    eventType: "resolved",
    comments: "Primary source verified."
  });
  assert.deepEqual(await repo.listPuzzleReviewIssues({ id: "unpublished-handoff" }), []);
  const resolvedIssue = (await repo.listPuzzleReviewIssues({
    id: "unpublished-handoff",
    includeResolved: true
  }))[0];
  assert.equal(resolvedIssue.status, "resolved");
  assert.equal(resolvedIssue.events.length, 2);
  assert.equal(resolvedIssue.events[1].eventType, "resolved");
  await repo.recordPuzzleAgentReview({
    id: "unpublished-handoff",
    reviewedAt: "2026-09-12T12:00:00.000Z",
    issueId: "issue-revision-evidence",
    eventType: "open",
    draftRevision: 3,
    comments: "Reconsider the bridge structure."
  });
  await repo.recordPuzzleAgentReview({
    id: "unpublished-handoff",
    reviewedAt: "2026-09-13T12:00:00.000Z",
    issueId: "issue-revision-evidence",
    eventType: "resolved",
    draftRevision: 5,
    comments: "Rebuilt the bridge structure."
  });
  const revisionIssue = (await repo.listPuzzleReviewIssues({
    id: "unpublished-handoff",
    includeResolved: true
  })).find(issue => issue.issueId === "issue-revision-evidence");
  assert.equal(revisionIssue.openingRevision, 3);
  assert.equal(revisionIssue.lastRecordedRevision, 5);
  assert.equal(revisionIssue.draftRevisedSinceOpening, true);
  assert.equal(revisionIssue.number, 2);
  const numberedHandoff = (await repo.listPuzzleReviewIssues({
    id: "unpublished-handoff",
    includeResolved: true
  })).find(issue => issue.issueId === "issue-unpublished-handoff");
  assert.equal(numberedHandoff.number, 1);

  const beforeProposals = await repo.getPublished({ kind: "puzzle", id: "old-git-puzzle" });
  const proposal = {
    id: "old-git-puzzle",
    title: "Candidate title",
    clusters: [{ id: "alpha", fact: "A narrower fact." }]
  };
  const filed = await repo.recordPuzzleAgentReview({
    id: "old-git-puzzle",
    reviewedAt: "2026-09-14T12:00:00.000Z",
    eventType: "proposed",
    draftRevision: 6,
    basePublishedRevision: beforeProposals.revision,
    proposal,
    comments: "The fact was broader than the cluster.",
    clientSystem: "Codex gpt-5.4",
    clientModel: "gpt-5.4",
    clientName: "Codex"
  });
  const afterProposal = await repo.getPublished({ kind: "puzzle", id: "old-git-puzzle" });
  assert.equal(afterProposal.lastAgentReviewedAt, beforeProposals.lastAgentReviewedAt);
  assert.equal(afterProposal.lastHumanReviewedAt, beforeProposals.lastHumanReviewedAt);
  assert.equal(afterProposal.revision, beforeProposals.revision);
  assert.equal(filed.eventType, "proposed");
  assert.equal(filed.clientSystem, "Codex gpt-5.4");
  assert.equal(filed.clientUnchecked, undefined);
  await assert.rejects(repo.recordPuzzleAgentReview({
    id: "old-git-puzzle", eventType: "review", clientUnchecked: "maybe"
  }), /clientUnchecked must be/);
  assert.deepEqual(filed.proposal, proposal);
  const rival = await repo.recordPuzzleAgentReview({
    id: "old-git-puzzle",
    reviewedAt: "2026-09-14T12:05:00.000Z",
    eventType: "proposed",
    draftRevision: 7,
    basePublishedRevision: beforeProposals.revision,
    proposal: { ...proposal, title: "Other candidate" },
    clientName: "Other agent"
  });
  assert.deepEqual(
    (await repo.listOpenReviewProposals({ id: "old-git-puzzle" })).map(event => event.id),
    [filed.id, rival.id]
  );
  assert.deepEqual(await repo.listPuzzleIdsWithOpenReviewProposals(), ["old-git-puzzle"]);
  await repo.recordPuzzleHumanReview({
    id: "old-git-puzzle",
    reviewedAt: "2026-09-14T12:10:00.000Z",
    eventType: "accepted",
    publishedRevision: beforeProposals.revision,
    sourceEventId: filed.id
  });
  await repo.recordPuzzleHumanReview({
    id: "old-git-puzzle",
    reviewedAt: "2026-09-14T12:10:01.000Z",
    eventType: "rejected",
    basePublishedRevision: beforeProposals.revision,
    proposal: rival.proposal,
    sourceEventId: rival.id
  });
  const stillOpen = await repo.listOpenReviewProposals({ id: "old-git-puzzle" });
  assert.deepEqual(stillOpen, []);
  assert.deepEqual(await repo.listPuzzleIdsWithOpenReviewProposals(), []);
  const acceptedProposal = await repo.getPuzzleReviewEvent({ id: "old-git-puzzle", eventId: filed.id });
  assert.equal(acceptedProposal.eventType, "proposed");
  assert.deepEqual(acceptedProposal.proposal, proposal);
  const decided = await repo.getPublished({ kind: "puzzle", id: "old-git-puzzle" });
  assert.equal(decided.lastHumanReviewedAt, beforeProposals.lastHumanReviewedAt);
  await assert.rejects(
    () => repo.publish({
      kind: "puzzle",
      id: "old-git-puzzle",
      document: decided.document,
      actor,
      expectedRevision: decided.revision + 9
    }),
    PublishedRevisionConflictError
  );
  assert.equal(
    (await repo.getPublished({ kind: "puzzle", id: "old-git-puzzle" })).revision,
    decided.revision
  );
  const eventsBeforeChoice = await repo.listPuzzleReviewEvents({ id: "old-git-puzzle", limit: 100 });
  await assert.rejects(
    () => repo.publish({
      kind: "puzzle",
      id: "old-git-puzzle",
      document: decided.document,
      actor,
      expectedRevision: decided.revision + 9,
      reviewDecisions: [{ eventType: "accepted", sourceEventId: filed.id }]
    }),
    PublishedRevisionConflictError
  );
  assert.equal(
    (await repo.listPuzzleReviewEvents({ id: "old-git-puzzle", limit: 100 })).length,
    eventsBeforeChoice.length
  );
  const choice = await repo.publish({
    kind: "puzzle",
    id: "old-git-puzzle",
    document: decided.document,
    actor,
    expectedRevision: decided.revision,
    reviewDecisions: [
      { eventType: "accepted", sourceEventId: filed.id, draftRevision: 6 },
      {
        eventType: "rejected",
        sourceEventId: rival.id,
        proposal: rival.proposal,
        basePublishedRevision: decided.revision,
        draftRevision: 7
      }
    ]
  });
  assert.equal(choice.revision, decided.revision);
  const choiceEvents = await repo.listPuzzleReviewEvents({ id: "old-git-puzzle", limit: 5 });
  assert.equal(choiceEvents.some(event =>
    event.eventType === "accepted" &&
    event.sourceEventId === filed.id &&
    event.publishedRevision === choice.revision
  ), true);
  assert.equal(choiceEvents.some(event =>
    event.eventType === "rejected" && event.sourceEventId === rival.id
  ), true);
  await assertD1OpenReviewProposalIds();
  const proposalRows = [];
  let proposalSeq = 1;
  const proposalDatabase = {
    prepare(sql) {
      let params = [];
      return {
        bind(...next) {
          params = next;
          return this;
        },
        async run() {
          const eventId = proposalSeq++;
          proposalRows.push({
            id: eventId,
            puzzle_id: params[0],
            reviewer_kind: params[1],
            reviewed_at: params[2],
            comments: params[3],
            outcome: params[4],
            draft_revision: params[5],
            guidance_major: params[6],
            guidance_minor: params[7],
            issue_id: params[8],
            event_type: params[9],
            proposal_json: params[10],
            base_published_revision: params[11],
            published_revision: params[12],
            client_system: params[13],
            client_model: params[14],
            client_name: params[15],
            client_unchecked: params[16],
            source_event_id: params[17]
          });
          proposalRows.push({
            ...proposalRows.at(-1),
            id: proposalSeq++,
            client_name: "later-agent"
          });
          return { meta: { changes: 1, last_row_id: eventId } };
        },
        async first() {
          return proposalRows.find(row => row.id === params[0]) || null;
        }
      };
    }
  };
  const filedOnD1 = await new D1ContentDocumentRepository(proposalDatabase).recordPuzzleAgentReview({
    id: "old-git-puzzle",
    eventType: "proposed",
    proposal: { id: "old-git-puzzle", title: "Filed first" },
    basePublishedRevision: decided.revision,
    clientName: "first-agent"
  });
  assert.equal(filedOnD1.clientName, "first-agent");
  assert.equal(filedOnD1.id, proposalRows[0].id);
  assert.notEqual(filedOnD1.id, proposalRows.at(-1).id);
  await assert.rejects(
    repo.recordPuzzleAgentReview({ id: "unpublished-handoff", eventType: "open", issueId: "issue-no-comment" }),
    /comments/
  );
  const drafts = new Map();
  const getDraft = async draftId => {
    const row = drafts.get(draftId);
    if (!row) throw new DraftNotFoundError(draftId);
    return row;
  };
  const createDraft = async ({ draftId, document }) => {
    if (drafts.has(draftId)) throw new Error(`Draft "${draftId}" already exists`);
    const row = { draftId, document, revision: 1 };
    drafts.set(draftId, row);
    return row;
  };
  const opened = await openPuzzleWorkingCopy({
    getDraft,
    createDraft,
    contentDocuments: repo,
    contentService: {
      getPuzzleDocument() {
        throw new Error("should not hit git when published exists");
      }
    },
    puzzleId: "old-git-puzzle"
  });
  assert.equal(opened.created, true);
  assert.equal(opened.draft.document.title, "Published Title");

  const reused = await openPuzzleWorkingCopy({
    getDraft,
    createDraft,
    contentDocuments: repo,
    contentService: { getPuzzleDocument: () => null },
    puzzleId: "old-git-puzzle"
  });
  assert.equal(reused.created, false);
  assert.equal(reused.draft.revision, 1);

  const fromGit = await openPuzzleWorkingCopy({
    getDraft,
    createDraft,
    contentDocuments: repo,
    contentService: {
      getPuzzleDocument(id) {
        if (id !== "git-only") throw new Error(`Unknown puzzle: ${id}`);
        return { id: "git-only", title: "Git Only", category: "Science" };
      },
      listPuzzles() {
        return [
          { id: "git-only", title: "Git Only" },
          { id: "old-git-puzzle", title: "Git Title" }
        ];
      }
    },
    puzzleId: "git-only"
  });
  assert.equal(fromGit.created, true);
  assert.equal(
    (await repo.getPublished({ kind: "puzzle", id: "git-only" })).document.title,
    "Git Only"
  );

  await assert.rejects(
    () => openPuzzleWorkingCopy({
      getDraft,
      createDraft,
      contentDocuments: repo,
      contentService: { getPuzzleDocument() { throw new Error("missing"); } },
      puzzleId: "does-not-exist"
    }),
    error => error.status === 404 && /Unknown puzzle/.test(error.message)
  );

  const options = existingPuzzleOptions({
    contentService: {
      listPuzzles() {
        return [
          { id: "git-only", title: "Git Only" },
          { id: "old-git-puzzle", title: "Git Title" }
        ];
      }
    },
    publishedRows: [{ id: "old-git-puzzle", document: { title: "Published Title" } }]
  });
  assert.deepEqual(options.map(item => item.id), ["git-only", "old-git-puzzle"]);
  assert.equal(options.find(item => item.id === "old-git-puzzle").title, "Published Title");

  const corpus = listPuzzleCorpusRows({
    gitPuzzles: [
      { id: "git-only", title: "Git Only", category: "Science" },
      {
        id: "old-git-puzzle",
        title: "Git Title",
        category: "Science",
        subcategories: { Science: "lab" }
      }
    ],
    publishedRows: [{
      id: "old-git-puzzle",
      document: {
        title: "Published Title",
        category: "Science",
        categories: ["Science", "Math"],
        subcategories: { Science: "published-lab" }
      }
    }],
    drafts: [{
      draftId: "old-git-puzzle-wip",
      puzzleId: "old-git-puzzle",
      document: {
        id: "old-git-puzzle",
        title: "Working Title",
        category: "Science",
        categories: ["Science", "Math", "Physics"],
        subcategories: { Science: "working-lab" }
      },
      title: "Working Title",
      status: "draft",
      updatedAt: "2026-01-01T00:00:00.000Z"
    }]
  });
  const overlay = corpus.find(item => item.id === "old-git-puzzle");
  const gitOnly = corpus.find(item => item.id === "git-only");
  assert.equal(corpus.length, 2);
  assert.equal(overlay.hasWorkingCopy, true);
  assert.equal(overlay.draftId, "old-git-puzzle-wip");
  assert.equal(overlay.title, "Working Title");
  assert.deepEqual(overlay.subcategories, { Science: "working-lab" });
  assert.deepEqual(overlay.categories, ["Science", "Math", "Physics"],
    "working copy overlays the published secondary categories");
  assert.equal(overlay.published, true);
  assert.equal(gitOnly.categories, null);
  assert.equal(gitOnly.hasWorkingCopy, false);
  assert.equal(gitOnly.inGit, true);

  const revised = { ...createCatalogueSkeleton({ id: "race-docs", title: "Race" }), title: "Race revised" };
  const colliding = createCollidingPublishedDatabase({ conflict: "same" });
  const d1 = new D1ContentDocumentRepository(colliding.database);
  const adopted = await d1.publish({
    kind: "catalogue",
    id: "race-docs",
    document: revised,
    actor
  });
  assert.equal(adopted.revision, 2);
  assert.equal(adopted.document.title, "Race revised");
  assert.match(colliding.updateSql, /AND revision = \?/);

  const diverged = createCollidingPublishedDatabase({ conflict: "different" });
  const d1Diverged = new D1ContentDocumentRepository(diverged.database);
  await assert.rejects(
    () => d1Diverged.publish({
      kind: "catalogue",
      id: "race-docs",
      document: revised,
      actor
    }),
    error => error instanceof PublishedRevisionConflictError
      && error.status === 409
      && !error.message.includes("UNIQUE constraint failed")
      && !/SQLITE/i.test(error.message)
  );

  const unmarkedRace = createCollidingPuzzleDatabase({ stamp: "lost" });
  const unmarkedAdopted = await new D1ContentDocumentRepository(unmarkedRace.database).publish({
    kind: "puzzle",
    id: "race-puzzle",
    document: { id: "race-puzzle", title: "Race revised" },
    actor,
    markRevised: false
  });
  assert.equal(unmarkedAdopted.revision, 2);
  assert.equal(unmarkedAdopted.contentRevisedAt, null);

  const droppedMark = createCollidingPuzzleDatabase({ stamp: "lost" });
  await assert.rejects(
    () => new D1ContentDocumentRepository(droppedMark.database).publish({
      kind: "puzzle",
      id: "race-puzzle",
      document: { id: "race-puzzle", title: "Race revised" },
      actor,
      markRevised: true
    }),
    error => error instanceof PublishedRevisionConflictError
      && !error.message.includes("UNIQUE constraint failed")
  );

  const keptMark = createCollidingPuzzleDatabase({ stamp: "kept" });
  const markedAdopted = await new D1ContentDocumentRepository(keptMark.database).publish({
    kind: "puzzle",
    id: "race-puzzle",
    document: { id: "race-puzzle", title: "Race revised" },
    actor,
    markRevised: true
  });
  assert.equal(markedAdopted.contentRevisedAt, "2026-10-06T00:00:00.000Z");
}

const PUBLISHED_REVISION_PRIMARY_KEY = "UNIQUE constraint failed: published_document_revisions.kind, published_document_revisions.id, published_document_revisions.revision: SQLITE_CONSTRAINT (extended: SQLITE_CONSTRAINT_PRIMARYKEY)";

function createCollidingPublishedDatabase({ conflict }) {
  const initial = createCatalogueSkeleton({ id: "race-docs", title: "Race" });
  const store = {
    updateSql: "",
    row: {
      kind: "catalogue",
      id: "race-docs",
      title: initial.title,
      document: JSON.stringify({ ...initial, id: "race-docs" }),
      content_hash: "fnv1a64:initial",
      revision: 1,
      published_by: "author-1",
      published_at: "2026-09-26T00:00:00.000Z",
      updated_at: "2026-09-26T00:00:00.000Z",
      withdrawn_at: null,
      layout_json: null,
      cued_for_freeze_at: null,
      cued_for_freeze_by: null
    }
  };
  function statement(sql, params = []) {
    return {
      sql,
      params,
      bind(...next) {
        return statement(sql, next);
      },
      async first() {
        return store.row;
      },
      async run() {
        return { meta: { changes: 1 } };
      }
    };
  }
  return {
    get updateSql() {
      return store.updateSql;
    },
    database: {
      prepare(sql) {
        return statement(sql);
      },
      async batch(statements) {
        const update = statements[0];
        store.updateSql = update.sql;
        if (conflict === "same") {
          store.row = {
            ...store.row,
            title: update.params[0],
            document: update.params[1],
            content_hash: update.params[2],
            revision: update.params[3],
            published_by: update.params[4],
            published_at: update.params[5],
            updated_at: update.params[6],
            withdrawn_at: null,
            cued_for_freeze_by: update.params[7],
            layout_json: update.params[8]
          };
        } else {
          store.row = {
            ...store.row,
            title: "Someone else",
            document: JSON.stringify({ ...initial, title: "Someone else" }),
            content_hash: "fnv1a64:someone-else",
            revision: 2
          };
        }
        throw new Error(PUBLISHED_REVISION_PRIMARY_KEY);
      }
    }
  };
}

function createCollidingPuzzleDatabase({ stamp }) {
  const initial = { id: "race-puzzle", title: "Race" };
  const store = {
    row: {
      kind: "puzzle",
      id: "race-puzzle",
      title: initial.title,
      document: JSON.stringify(initial),
      content_hash: "fnv1a64:initial",
      revision: 1,
      published_by: "author-1",
      published_at: "2026-01-15T00:00:00.000Z",
      first_published_at: "2026-01-15T00:00:00.000Z",
      content_revised_at: null,
      updated_at: "2026-01-15T00:00:00.000Z",
      withdrawn_at: null,
      layout_json: null,
      cued_for_freeze_at: null,
      cued_for_freeze_by: null
    }
  };
  function statement(sql, params = []) {
    return {
      sql,
      params,
      bind(...next) {
        return statement(sql, next);
      },
      async first() {
        return store.row;
      },
      async run() {
        return { meta: { changes: 1 } };
      }
    };
  }
  return {
    database: {
      prepare(sql) {
        return statement(sql);
      },
      async batch(statements) {
        const update = statements[0];
        store.row = {
          ...store.row,
          title: update.params[0],
          document: update.params[1],
          content_hash: update.params[2],
          revision: update.params[3],
          published_by: update.params[4],
          published_at: update.params[5],
          updated_at: update.params[6],
          withdrawn_at: null,
          cued_for_freeze_by: update.params[7],
          layout_json: update.params[8],
          content_revised_at: stamp === "kept" ? "2026-10-06T00:00:00.000Z" : null
        };
        throw new Error(PUBLISHED_REVISION_PRIMARY_KEY);
      }
    }
  };
}

// The D1 query runs on real SQLite built from the review-event migrations,
// so its NOT EXISTS is checked apart from the in-memory helper.
async function assertD1OpenReviewProposalIds() {
  const sqlite = new DatabaseSync(":memory:");
  for (const migration of [
    "0017_puzzle_review_events.sql",
    "0018_puzzle_review_issue_threads.sql",
    "0026_review_decision_chronicle.sql",
    "0027_review_candidates.sql"
  ]) {
    const text = await readFile(new URL(`../d1/migrations/${migration}`, import.meta.url), "utf8");
    for (const statement of text.replace(/--.*$/gm, "").split(";")) {
      if (statement.includes("puzzle_review_events")) sqlite.exec(statement);
    }
  }
  const insert = sqlite.prepare(`
    INSERT INTO puzzle_review_events
      (id, puzzle_id, reviewer_kind, reviewed_at, event_type, source_event_id)
    VALUES (?, ?, ?, '2026-10-19T00:00:00.000Z', ?, ?)
  `);
  for (const row of [
    [1, "open-puzzle", "agent", "proposed", null],
    [2, "two-open", "agent", "proposed", null],
    [10, "two-open", "agent", "proposed", null],
    [3, "decided-puzzle", "agent", "proposed", null],
    [4, "decided-puzzle", "human", "accepted", 3],
    [5, "partly-decided", "agent", "proposed", null],
    [6, "partly-decided", "agent", "proposed", null],
    [7, "partly-decided", "human", "rejected", 5],
    [8, "reviewed-only", "agent", "review", null],
    // A decision on another puzzle that happens to cite id 1 does not
    // decide open-puzzle's proposal.
    [9, "elsewhere", "human", "rejected", 1]
  ]) insert.run(...row);
  const database = {
    prepare(sql) {
      const statement = sqlite.prepare(sql);
      let params = [];
      return {
        bind(...next) { params = next; return this; },
        async all() { return { results: statement.all(...params) }; }
      };
    }
  };
  const ids = await new D1ContentDocumentRepository(database).listPuzzleIdsWithOpenReviewProposals();
  assert.deepEqual([...ids].sort(), ["open-puzzle", "partly-decided", "two-open"]);
  sqlite.close();
}
