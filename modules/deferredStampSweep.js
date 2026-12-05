// Replay deferred provenance stamps on drafts nobody writes to again.
//
// A stamp is deferred when provenance-mcp's stamping service cannot be
// reached, or answers without recognizing the client (mcpClientIdentity.js).
// A draft's next MCP write replays its deferred rows, but a draft created
// while the service was down and never touched again would keep no
// provenance: an AI-written board defaulting to human authorship, the
// shadow-draft failure mode. This sweep closes that gap on the LAN authoring
// server, at startup and then hourly. An unidentified row is only re-asked
// about, without counting as a sighting, until a rule or reviewer names its
// client.
import { AUTHORING_SETTINGS } from "./authoringSettings.js";
import { canonicalizeDocumentProvenance } from "./authoringProvenance.js";
import { buildAssistanceStampRecord } from "./authoringAssistanceLog.js";
import { projectAuthoredDocument } from "./authoringDomains.js";
import { pendingDeferredStamps, replayDeferredStamps } from "./mcpClientIdentity.js";
import { resolveLocalAuthoringWorkspace } from "./localAuthoringWorkspace.js";
import { provenanceStampServiceFromEnv } from "./provenanceStampService.js";
import { ESSAY_KIND, EssaysUnavailableError } from "./essays.js";
import { essayServiceFor } from "./iaspClient.js";
import { isEssayStamp, stampsOfKind } from "./provenancePending.js";

const HOUR_MS = 60 * 60 * 1000;

/**
 * Replay one draft's unreplayed deferred stamps. The replayed provenance is
 * written as a classification save that keeps the shelf as it is, so it
 * takes the normal revision and history path; a draft whose revision moved
 * underneath throws a conflict and is left for its next write or the next
 * pass. Replay rows are written only after the provenance lands.
 *
 * Returns { pending, replayed, updated, reachable }: how many stamps were
 * waiting, how many replay rows were written, whether the provenance changed,
 * and whether the service answered.
 */
export async function replayDraftDeferredStamps({
  draftRepository,
  stampService,
  draftId,
  ownerSubject,
  settings = AUTHORING_SETTINGS
}) {
  const actor = { subject: ownerSubject };
  const pending = pendingDeferredStamps(stampsOfKind(
    await draftRepository.listAssistanceStamps({ draftId, actor })
  ));
  if (!pending.length || !stampService) {
    return { pending: pending.length, replayed: 0, updated: false, reachable: Boolean(stampService) };
  }
  const draft = await draftRepository.get({ draftId, actor });
  const base = canonicalizeDocumentProvenance(draft.document, { settings });
  const replayed = await replayDeferredStamps(base.provenance, pending, {
    stampService,
    settings,
    recordFor: fields => buildAssistanceStampRecord({
      draftId,
      puzzleId: typeof base.id === "string" ? base.id : null,
      transport: "sweep",
      actor,
      ...fields
    })
  });
  let updated = false;
  if (JSON.stringify(replayed.provenance ?? null) !== JSON.stringify(base.provenance ?? null)) {
    await draftRepository.saveDomain({
      draftId,
      domain: "classification",
      projection: projectAuthoredDocument(draft.document, "classification").document,
      provenance: replayed.provenance,
      expectedRevision: draft.revision,
      actor
    });
    updated = true;
  }
  for (const record of replayed.stampRecords) {
    await draftRepository.recordAssistanceStamp({ record, actor });
  }
  return {
    pending: pending.length,
    replayed: replayed.stampRecords.length,
    updated,
    reachable: replayed.reachable
  };
}

/**
 * Replay one essay's unreplayed deferred stamps (save_essay's, kept under the
 * essay id). Changed credits go through essays.setProvenance, which renders
 * the essay to its Ghost draft again, since the credit line is in the body:
 * a post published in Ghost is refused there, and its stamps stay pending
 * until a person unpublishes it or the next save_essay replays them.
 */
export async function replayEssayDeferredStamps({
  draftRepository,
  stampService,
  essays,
  contentDocuments,
  essayId,
  ownerSubject,
  settings = AUTHORING_SETTINGS
}) {
  const actor = { subject: ownerSubject };
  const pending = pendingDeferredStamps(stampsOfKind(
    await draftRepository.listAssistanceStamps({ draftId: essayId, actor }), { essay: true }
  ));
  if (!pending.length || !stampService) {
    return { pending: pending.length, replayed: 0, updated: false, reachable: Boolean(stampService) };
  }
  const read = await essayDocument(contentDocuments, essayId, actor);
  const latest = read?.document;
  if (!latest?.for) return { pending: pending.length, replayed: 0, updated: false, reachable: true, missing: true };
  const base = canonicalizeDocumentProvenance(
    { id: essayId, ...(latest.provenance ? { provenance: latest.provenance } : {}) },
    { settings }
  );
  const replayed = await replayDeferredStamps(base.provenance, pending, {
    stampService,
    settings,
    recordFor: fields => buildAssistanceStampRecord({
      draftId: essayId,
      puzzleId: null,
      transport: "sweep",
      actor,
      ...fields
    })
  });
  let updated = false;
  if (JSON.stringify(replayed.provenance ?? null) !== JSON.stringify(base.provenance ?? null)) {
    // Only onto what was read: an editor's save since then wins, and the
    // stamps stay pending for the next pass.
    await essays.setProvenance({
      for: latest.for, provenance: replayed.provenance, actor, expectedRevision: read.revision
    });
    updated = true;
  }
  for (const record of replayed.stampRecords) {
    await draftRepository.recordAssistanceStamp({ record, actor });
  }
  return {
    pending: pending.length,
    replayed: replayed.stampRecords.length,
    updated,
    reachable: replayed.reachable
  };
}

// The essay's working copy and its revision, else its published document
// (revision null: no working copy); null if neither.
async function essayDocument(contentDocuments, id, actor) {
  try {
    const copy = await contentDocuments.getDraft({ kind: ESSAY_KIND, id, actor });
    return { document: copy.document, revision: copy.revision };
  } catch {
    try {
      return { document: (await contentDocuments.getPublished({ kind: ESSAY_KIND, id })).document, revision: null };
    } catch {
      return null;
    }
  }
}

/**
 * One pass over every owner's drafts with unreplayed deferred stamps
 * (replayDraftDeferredStamps for each), then essays when an essay service is
 * given (replayEssayDeferredStamps). Stops at the first one the service
 * doesn't answer for; the next pass tries again.
 */
export async function sweepDeferredStamps({
  draftRepository,
  stampService,
  essays = null,
  contentDocuments = null,
  settings = AUTHORING_SETTINGS
} = {}) {
  const summary = { drafts: 0, essays: 0, replayed: 0, updated: 0, skipped: 0 };
  if (!stampService || typeof draftRepository?.listDraftsWithDeferredStamps !== "function") {
    return summary;
  }
  const drafts = await draftRepository.listDraftsWithDeferredStamps();
  for (const { draftId, ownerSubject } of drafts) {
    summary.drafts += 1;
    try {
      const outcome = await replayDraftDeferredStamps({
        draftRepository, stampService, draftId, ownerSubject, settings
      });
      if (outcome.updated) summary.updated += 1;
      summary.replayed += outcome.replayed;
      if (outcome.pending && !outcome.reachable) break;
    } catch (error) {
      summary.skipped += 1;
      console.warn(JSON.stringify({
        message: "deferred stamp replay skipped",
        draftId,
        error: error instanceof Error ? error.message : String(error)
      }));
    }
  }
  if (!essays || !contentDocuments || typeof draftRepository.listPendingDeferredStamps !== "function") {
    return summary;
  }
  const essayKeys = new Map();
  for (const stamp of await draftRepository.listPendingDeferredStamps()) {
    if (!isEssayStamp(stamp)) continue;
    essayKeys.set(JSON.stringify([stamp.draftId, stamp.ownerSubject]), stamp);
  }
  for (const { draftId: essayId, ownerSubject } of essayKeys.values()) {
    summary.essays += 1;
    try {
      const outcome = await replayEssayDeferredStamps({
        draftRepository, stampService, essays, contentDocuments, essayId, ownerSubject, settings
      });
      if (outcome.updated) summary.updated += 1;
      summary.replayed += outcome.replayed;
      if (outcome.pending && !outcome.reachable) break;
    } catch (error) {
      // No iasp-mcp: every essay would fail the same way.
      if (error instanceof EssaysUnavailableError) break;
      summary.skipped += 1;
      console.warn(JSON.stringify({
        message: "deferred essay stamp replay skipped",
        essayId,
        error: error instanceof Error ? error.message : String(error)
      }));
    }
  }
  return summary;
}

export function startDeferredStampSweep({
  repositoryRoot,
  env = process.env,
  enabled = true,
  intervalMs = HOUR_MS
} = {}) {
  if (!enabled) return () => {};
  const stampService = provenanceStampServiceFromEnv(env);
  if (!stampService) return () => {};
  let running = false;

  async function tick() {
    if (running) return;
    running = true;
    try {
      const workspace = await resolveLocalAuthoringWorkspace({ repositoryRoot, env });
      const summary = await sweepDeferredStamps({
        draftRepository: workspace.draftRepository,
        stampService,
        // Essays re-render to Ghost, so they need iasp-mcp; without it they
        // wait for their next save_essay.
        essays: essayServiceFor(workspace, env),
        contentDocuments: workspace.contentDocuments || null
      });
      if (summary.replayed || summary.skipped) {
        console.log(`Deferred stamp sweep: ${JSON.stringify(summary)}`);
      }
    } catch (error) {
      console.error("Deferred stamp sweep failed", error);
    } finally {
      running = false;
    }
  }

  const timer = setInterval(() => {
    tick().catch(error => console.error("Deferred stamp sweep failed", error));
  }, intervalMs);
  timer.unref?.();
  tick().catch(error => console.error("Deferred stamp sweep failed", error));
  return () => clearInterval(timer);
}
