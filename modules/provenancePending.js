// "Provenance pending": a save whose credit couldn't be stamped yet.
//
// An MCP save never fails over provenance (mcpClientIdentity.js). When
// provenance-mcp can't be reached, or answers without recognizing the client,
// the save lands with its provenance unchanged and a deferred stamp row waits
// to be replayed (deferredStampSweep.js, or the draft's next MCP write). This
// module turns those waiting rows into the non-blocking flag the drafts list,
// the draft page, the publish confirmation and the essay panel show, so the
// gap is visible until it closes.

export const ESSAY_STAMP_TOOL = "save_essay";

// What each reason asks of the editor, if anything.
const REASON_TEXT = Object.freeze({
  unreachable: "the provenance service couldn't be reached; it is retried hourly and on the next save",
  noService: "no provenance service is configured on the server that took the save",
  unidentified: "the provenance service didn't recognize the client; name it in provenance-mcp, then replay"
});

const REASON_ORDER = ["unidentified", "noService", "unreachable"];

export function isEssayStamp(stamp) {
  return stamp?.tool === ESSAY_STAMP_TOOL;
}

/**
 * One document's rows from a stamp log read by id: an essay's (save_essay)
 * or a puzzle draft's (every other tool). The log is keyed by id alone, and
 * an essay id ("puzzle-foo", essays.js essayIdFor) can also be a draft id, so
 * every reader keeps only its own kind. A replay row carries the tool of the
 * row it replays, so it stays with it.
 */
export function stampsOfKind(rows, { essay = false } = {}) {
  return (Array.isArray(rows) ? rows : []).filter(row => isEssayStamp(row) === essay);
}

/**
 * Group listPendingDeferredStamps rows by what they belong to. Puzzle draft
 * stamps are keyed by draft id; essay stamps by essay id (essays.js
 * essayIdFor), in their own map, since an essay id can look like a draft id.
 */
export function groupPendingStamps(stamps = []) {
  const drafts = new Map();
  const essays = new Map();
  for (const stamp of Array.isArray(stamps) ? stamps : []) {
    if (!stamp?.draftId) continue;
    const into = isEssayStamp(stamp) ? essays : drafts;
    into.set(stamp.draftId, addToSummary(into.get(stamp.draftId), stamp));
  }
  return { drafts, essays };
}

function addToSummary(summary = { count: 0, reasons: [], clients: [], since: null }, stamp) {
  const reason = stamp.reason || "unreachable";
  return {
    count: summary.count + 1,
    reasons: summary.reasons.includes(reason)
      ? summary.reasons
      : [...summary.reasons, reason].sort((a, b) => REASON_ORDER.indexOf(a) - REASON_ORDER.indexOf(b)),
    clients: stamp.clientName && !summary.clients.includes(stamp.clientName)
      ? [...summary.clients, stamp.clientName]
      : summary.clients,
    since: summary.since && summary.since <= stamp.capturedAt ? summary.since : (stamp.capturedAt || summary.since)
  };
}

/**
 * Summarize the pending stamps of one draft's own listAssistanceStamps rows
 * (already filtered by pendingDeferredStamps), in the same shape.
 */
export function summarizePendingStamps(pending = []) {
  return (Array.isArray(pending) ? pending : []).reduce((summary, row) => addToSummary(summary, {
    reason: row?.deferred?.reason,
    clientName: row?.clientName,
    capturedAt: row?.capturedAt
  }), undefined) || null;
}

/** Merge summaries (a puzzle's own stamps and its extended lesson's). */
export function mergePendingSummaries(...summaries) {
  return summaries.filter(Boolean).reduce((merged, next) => merged ? {
    count: merged.count + next.count,
    reasons: [...new Set([...merged.reasons, ...next.reasons])]
      .sort((a, b) => REASON_ORDER.indexOf(a) - REASON_ORDER.indexOf(b)),
    clients: [...new Set([...merged.clients, ...next.clients])],
    since: [merged.since, next.since].filter(Boolean).sort()[0] || null
  } : next, null);
}

/** One sentence: how many saves wait, and why. */
export function pendingProvenanceSentence(summary, { what = "this draft" } = {}) {
  if (!summary?.count) return "";
  const saves = summary.count === 1 ? "1 save" : `${summary.count} saves`;
  const clients = summary.clients.length ? ` (from ${summary.clients.join(", ")})` : "";
  const why = summary.reasons.map(reason => REASON_TEXT[reason] || reason).join("; ");
  return `Provenance pending: ${saves} to ${what}${clients} not credited yet: ${why}.`;
}

/** Short tooltip-free label for a list badge. */
export function pendingProvenanceBadgeLabel(summary) {
  if (!summary?.count) return "";
  return summary.reasons.includes("unidentified") ? "credit: name client" : "credit pending";
}
