import { draftContentHash, normalizeDraftActor } from "./draftRepository.js";

function record(draft) {
  return {
    draftId: draft.draftId,
    puzzleId: draft.puzzleId ?? null,
    title: draft.title ?? null,
    status: draft.status,
    revision: draft.revision,
    contentHash: draft.contentHash,
    installedContentHash: draft.installedContentHash ?? null,
    createdAt: draft.createdAt,
    updatedAt: draft.updatedAt,
    workingCopyHistoryCount: Number(draft.workingCopyHistoryCount || 0),
    openedFromPublished: draft.openedFromPublished === true,
    hasReviewBaseline: draft.hasReviewBaseline === true,
    reviewBasePublishedRevision: Number.isInteger(draft.reviewBasePublishedRevision)
      ? draft.reviewBasePublishedRevision
      : null,
    validation: draft.validation ?? null,
    layout: draft.layout ?? null,
    ...(draft.construction !== undefined ? { construction: draft.construction } : {}),
    ...(draft.domainCitations ? { domainCitations: draft.domainCitations } : {}),
    document: draft.document
  };
}

function unknownCheckoutColumn(error) {
  const message = error instanceof Error ? error.message : String(error);
  return /installed_content_hash|no such column/i.test(message);
}

// Adapts DraftRepository (D1DraftRepository) to the local MCP /admin/drafts
// draftStore shape. D1 status stays the pull-request ledger. Checkout install
// records installed_content_hash so the local drafts page can tell that this
// revision was written to a working tree.
export function createRepositoryDraftStore({ repository, actor }) {
  if (!repository) throw new Error("draft repository is required");
  if (!actor) throw new Error("draft actor is required");

  async function getDraft(draftId) {
    return record(await repository.get({ draftId, actor }));
  }

  return {
    async createDraft({
      draftId,
      document,
      seededFromPublished = false,
      basePublishedRevision = null
    }) {
      return record(await repository.create({
        draftId,
        document,
        actor,
        seededFromPublished,
        basePublishedRevision
      }));
    },
    getDraft,
    async replaceDraft({ draftId, document, expectedRevision }) {
      return record(await repository.save({
        draftId,
        document,
        actor,
        expectedRevision
      }));
    },
    async replaceDomain({ draftId, domain, projection, expectedRevision, provenance }) {
      if (typeof repository.saveDomain !== "function") {
        throw new Error("Draft repository does not support saveDomain");
      }
      return record(await repository.saveDomain({
        draftId,
        domain,
        projection,
        actor,
        expectedRevision,
        provenance
      }));
    },
    async requestBoardLimitWaiver(input) {
      return repository.requestBoardLimitWaiver({ ...input, actor });
    },
    async listBoardLimitWaiverRequests(input) {
      const draftId = typeof input === "string" ? input : input?.draftId;
      return repository.listBoardLimitWaiverRequests({ draftId, actor });
    },
    async listAssistanceStamps(input) {
      const draftId = typeof input === "string" ? input : input?.draftId;
      if (typeof repository.listAssistanceStamps !== "function") return [];
      return repository.listAssistanceStamps({ draftId, actor });
    },
    // This owner's unreplayed deferred stamps, puzzle drafts and essays.
    async listPendingDeferredStamps() {
      if (typeof repository.listPendingDeferredStamps !== "function") return [];
      const owner = normalizeDraftActor(actor).subject;
      return (await repository.listPendingDeferredStamps())
        .filter(stamp => stamp.ownerSubject === owner);
    },
    async decideBoardLimitWaiver(input) {
      return record(await repository.decideBoardLimitWaiver({ ...input, actor }));
    },
    async grantBoardLimitWaiverDirect(input) {
      return record(await repository.grantBoardLimitWaiverDirect({ ...input, actor }));
    },
    async revokeBoardLimitWaiver(input) {
      return record(await repository.revokeBoardLimitWaiver({ ...input, actor }));
    },
    async materializeDraft(draftId) {
      if (typeof repository.materialize !== "function") {
        return getDraft(draftId);
      }
      return record(await repository.materialize({ draftId, actor }));
    },
    async popWorkingCopy({ draftId, expectedRevision }) {
      if (typeof repository.popWorkingCopy !== "function") {
        throw new Error("Working-copy history is not available.");
      }
      return record(await repository.popWorkingCopy({
        draftId,
        actor,
        expectedRevision
      }));
    },
    async listDrafts(options = {}) {
      return repository.list({ actor, ...options });
    },
    async listChangedSince(options = {}) {
      return repository.listChangedSince({ actor, ...options });
    },
    async rememberReviewBaseline({
      draftId,
      document,
      expectedRevision,
      basePublishedRevision = null
    }) {
      if (typeof repository.rememberReviewBaseline !== "function") {
        throw new Error("Review baseline storage is not available.");
      }
      return record(await repository.rememberReviewBaseline({
        draftId,
        document,
        actor,
        expectedRevision,
        basePublishedRevision
      }));
    },
    async readReviewBaseline(draftId) {
      if (typeof repository.readReviewBaseline !== "function") return null;
      return repository.readReviewBaseline({ draftId, actor });
    },
    async releaseReviewSession(draftId) {
      if (typeof repository.releaseReviewSession !== "function") {
        return getDraft(draftId);
      }
      return record(await repository.releaseReviewSession({ draftId, actor }));
    },
    async deleteDraft(draftId, { expectedRevision = null } = {}) {
      return repository.delete({ draftId, actor, expectedRevision });
    },
    async recordValidation(draftId, validation) {
      return repository.recordValidation({ draftId, validation, actor });
    },
    async saveLayout({ draftId, layout, expectedUpdatedAt = null }) {
      if (typeof repository.saveLayout !== "function") {
        throw new Error("Draft layout storage is not available.");
      }
      return record(await repository.saveLayout({ draftId, layout, actor, expectedUpdatedAt }));
    },
    async clearLayout(draftId) {
      if (typeof repository.clearLayout !== "function") {
        throw new Error("Draft layout storage is not available.");
      }
      return record(await repository.clearLayout({ draftId, actor }));
    },
    async markInstalled(draftId) {
      if (typeof repository.recordCheckoutInstall !== "function") {
        return getDraft(draftId);
      }
      try {
        return record(await repository.recordCheckoutInstall({ draftId, actor }));
      } catch (error) {
        if (!unknownCheckoutColumn(error)) throw error;
        return getDraft(draftId);
      }
    },
    async markUninstalled(draftId) {
      if (typeof repository.clearCheckoutInstall !== "function") {
        return getDraft(draftId);
      }
      try {
        return record(await repository.clearCheckoutInstall({ draftId, actor }));
      } catch (error) {
        if (!unknownCheckoutColumn(error)) throw error;
        return getDraft(draftId);
      }
    },
    async markSubmitted(draftId) {
      return getDraft(draftId);
    },
    contentHash: draftContentHash
  };
}

export default createRepositoryDraftStore;
