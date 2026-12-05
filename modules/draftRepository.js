import { nonCryptographicHash } from "./nonCryptographicHash.js";

export const MAX_HOSTED_DRAFT_BYTES = 1_250_000;
// Distinct working-copy saves keep this many previous blobs for the
// drafts-page undo button. OCC revision is a separate counter.
export const MAX_WORKING_COPY_HISTORY = 40;
const TEXT_ENCODER = new TextEncoder();

const DRAFT_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export class DraftConflictError extends Error {
  constructor(message, revision = null) {
    super(message);
    this.name = "DraftConflictError";
    if (Number.isInteger(revision) && revision > 0) this.revision = revision;
  }
}

export class DraftNotFoundError extends Error {
  constructor(draftId) {
    super(`Unknown draft: ${draftId}`);
    this.name = "DraftNotFoundError";
    this.draftId = draftId;
  }
}

/**
 * A draft may not be created from scratch under an id that is already a
 * published puzzle: the new row would sit beside the live document rather
 * than on top of it, invisible in the drafts list and one Publish away from
 * replacing a finished board. Raised by the repository itself, where the
 * check and the insert are a single statement, so there is no window between
 * asking and writing. See docs/dev-briefs/shadow-draft-incident-postmortem.md.
 *
 * The one legitimate draft over a published id is a working copy opened from
 * that board, which the seeding helper marks as such.
 */
export class PublishedIdConflictError extends Error {
  constructor(puzzleId) {
    super(
      `"${puzzleId}" is already a published puzzle, so a fresh draft under that `
      + "id would shadow it rather than edit it. Open a working copy from the "
      + "published snapshot instead, then save over it."
    );
    this.name = "PublishedIdConflictError";
    this.puzzleId = puzzleId;
  }
}

export class DraftEmptyHistoryError extends Error {
  constructor(draftId) {
    super(`Draft "${draftId}" has no previous working copy to revert to`);
    this.name = "DraftEmptyHistoryError";
    this.draftId = draftId;
  }
}

export function assertDraftId(draftId) {
  if (typeof draftId !== "string" || !DRAFT_ID_PATTERN.test(draftId)) {
    throw new Error("draftId must be a lowercase URL-safe slug");
  }
}

// A working-copy list's limit: null when none was given (list them all),
// otherwise bounded to 1..200 for paging tools.
export function boundedListLimit(limit) {
  if (limit == null) return null;
  return Math.max(1, Math.min(Number(limit) || 100, 200));
}

export function normalizeDraftActor(actor) {
  if (!actor || typeof actor.subject !== "string" || !actor.subject.trim()) {
    throw new Error("An authenticated draft actor is required");
  }
  return {
    subject: actor.subject,
    ...(typeof actor.email === "string" && actor.email.trim()
      ? { email: actor.email }
      : {}),
    ...(typeof actor.name === "string" && actor.name.trim()
      ? { name: actor.name }
      : {})
  };
}

export function serializeDraftDocument(document) {
  if (!document || typeof document !== "object" || Array.isArray(document)) {
    throw new Error("Draft document must be a JSON object");
  }
  let text;
  try {
    text = JSON.stringify(document);
  } catch (error) {
    throw new Error(`Draft document is not JSON-serializable: ${error.message}`);
  }
  if (TEXT_ENCODER.encode(text).byteLength > MAX_HOSTED_DRAFT_BYTES) {
    throw new Error(
      `Hosted draft document exceeds ${MAX_HOSTED_DRAFT_BYTES} bytes`
    );
  }
  return text;
}

export function draftContentHash(documentOrText) {
  const text = typeof documentOrText === "string"
    ? documentOrText
    : serializeDraftDocument(documentOrText);
  return nonCryptographicHash(text);
}

// JavaScript has no interface declarations, so this base class is the
// executable contract the D1 implementation follows.
// save() requires expectedRevision: a positive integer from get/create/list
// matching the draft's current generation. The integer is an OCC token.
// Distinct saves also push the previous blob onto a capped working-copy
// stack; popWorkingCopy restores the latest and discards the current one.
//
// saveDomain() updates one agent write-domain column. Domain columns are
// authoritative. materialize() returns the assembled document.
export class DraftRepository {
  async create(_input) { throw new Error("DraftRepository.create is not implemented"); }
  async get(_input) { throw new Error("DraftRepository.get is not implemented"); }
  async save(_input) { throw new Error("DraftRepository.save is not implemented"); }
  async saveDomain(_input) {
    throw new Error("DraftRepository.saveDomain is not implemented");
  }
  async requestBoardLimitWaiver(_input) {
    throw new Error("DraftRepository.requestBoardLimitWaiver is not implemented");
  }
  async listBoardLimitWaiverRequests(_input) {
    throw new Error("DraftRepository.listBoardLimitWaiverRequests is not implemented");
  }
  async decideBoardLimitWaiver(_input) {
    throw new Error("DraftRepository.decideBoardLimitWaiver is not implemented");
  }
  async grantBoardLimitWaiverDirect(_input) {
    throw new Error("DraftRepository.grantBoardLimitWaiverDirect is not implemented");
  }
  async revokeBoardLimitWaiver(_input) {
    throw new Error("DraftRepository.revokeBoardLimitWaiver is not implemented");
  }
  async materialize(_input) {
    throw new Error("DraftRepository.materialize is not implemented");
  }
  async popWorkingCopy(_input) {
    throw new Error("DraftRepository.popWorkingCopy is not implemented");
  }
  async list(_input) { throw new Error("DraftRepository.list is not implemented"); }
  async listChangedSince(_input) {
    throw new Error("DraftRepository.listChangedSince is not implemented");
  }
  async delete(_input) { throw new Error("DraftRepository.delete is not implemented"); }
  async recordValidation(_input) {
    throw new Error("DraftRepository.recordValidation is not implemented");
  }
  async recordAssistanceStamp(_input) {
    throw new Error("DraftRepository.recordAssistanceStamp is not implemented");
  }
}

/**
 * One unreplayed deferred stamp, from a draft_assistance_stamps row
 * (listPendingDeferredStamps): whose draft or essay it is, why it waits
 * ("unreachable", "noService" or "unidentified"), and which tool and client
 * made the call. An unreadable row yields nothing.
 */
export function pendingStampSummary(row) {
  let record;
  try {
    record = JSON.parse(row.record_json);
  } catch {
    return [];
  }
  if (!record?.deferred || typeof record.stampId !== "string") return [];
  return [{
    draftId: row.draft_id,
    ownerSubject: row.owner_subject,
    capturedAt: row.captured_at,
    stampId: record.stampId,
    tool: record.tool || null,
    reason: record.deferred.reason || "unreachable",
    clientName: record.client?.clientName || null
  }];
}
