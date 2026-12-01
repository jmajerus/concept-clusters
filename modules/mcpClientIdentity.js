// Stamp a draft's provenance from the MCP call frame.
//
// provenance-mcp's stamping service identifies the client and upserts the
// contributor (provenanceStampService.js). This module keeps what is Concept
// Clusters' own: which calls earn credit, the frame it sends, and the
// draft_assistance_stamps audit, including deferred stamps: ones the service
// could not be reached for, and ones whose client it did not recognize. Both
// replay later, the second once a rule or a reviewer names that client.
import { AUTHORING_SETTINGS } from "./authoringSettings.js";
import { CREDITED_WRITE_DOMAINS } from "./authoringChangeScore.js";
import {
  canonicalizeDocumentProvenance,
  isUnidentifiedGenerativeContributor
} from "./authoringProvenance.js";
import {
  assistanceStampScopes,
  buildAssistanceStampRecord
} from "./authoringAssistanceLog.js";
import {
  buildStampFrame,
  frameClientName,
  mcpClientInfo
} from "./provenanceStampService.js";

/**
 * The raw client label a host presented, for the audit trail only. A write
 * with no attribution at all is worse than one attributed to "something we
 * did not recognize": before unidentified rows existed, an unrecognized
 * client could create drafts leaving no stamp, which is why the shadow-draft
 * incident could not be attributed afterwards. See
 * docs/dev-briefs/shadow-draft-incident-postmortem.md.
 */
export function observedMcpClientLabel({ ctx = null, server = null } = {}) {
  const info = mcpClientInfo(ctx, server);
  const name = typeof info?.name === "string" ? info.name.trim() : "";
  const title = typeof info?.title === "string" ? info.title.trim() : "";
  const httpUa = ctx?.http?.req?.headers?.get?.("user-agent") || null;
  return name || title || (typeof httpUa === "string" && httpUa.trim()
    ? httpUa.trim()
    : null);
}

/**
 * Concept Clusters' credit policy. Role "drafted" (create_puzzle_draft)
 * always earns credit: it is the one unambiguous moment an MCP client
 * originated a puzzle's content. Role "edited" (save_puzzle_draft) earns it
 * only for a substantial change -- computed upstream from computeChangeScore /
 * isSubstantialChange (authoringChangeScore.js) against what was stored --
 * confined to a credited write domain. A trivial save (a one-field fix, a
 * metadata tweak) is the same act as a human editing the working copy on
 * /admin/drafts, which never credits a contributor; a classification or
 * administration save never does, whatever the caller scored.
 */
export function isCreditWorthyStamp({ role = "edited", substantial = false, domain = "complete" } = {}) {
  const creditedDomain = domain === "complete" || CREDITED_WRITE_DOMAINS.includes(domain);
  return role === "drafted" || (role === "edited" && substantial === true && creditedDomain);
}

/**
 * Deferred stamps on a draft that no later row has replayed, oldest first.
 * Takes the draft repository's listAssistanceStamps output.
 */
export function pendingDeferredStamps(stamps = []) {
  const rows = Array.isArray(stamps) ? stamps : [];
  const replayed = new Set(rows.map(row => row?.replayOf).filter(Boolean));
  return rows.filter(row =>
    row?.deferred && typeof row.stampId === "string" && !replayed.has(row.stampId)
  );
}

function clientFromService(client) {
  if (!client || typeof client !== "object") return null;
  if (!client.system) {
    return { unidentified: true, clientName: client.clientName ?? null };
  }
  return {
    system: client.system,
    ...(client.matched ? { hostId: client.matched } : {}),
    ...(client.via ? { via: client.via } : {}),
    ...(client.model ? { model: client.model } : {}),
    ...(client.reasoning ? { reasoning: client.reasoning } : {}),
    ...(client.clientName ? { clientName: client.clientName } : {})
  };
}

async function callService(stampService, request, method = "stamp") {
  if (!stampService || typeof stampService[method] !== "function") return null;
  try {
    return await stampService[method](request);
  } catch (error) {
    console.warn(JSON.stringify({
      message: "provenance stamp deferred",
      tool: request.tool ?? null,
      error: error instanceof Error ? error.message : String(error)
    }));
    return null;
  }
}

/**
 * Who called, as the service identifies the frame, without touching any
 * provenance. For audit rows that are not a draft write (agent reviews).
 * Null when the service is unreachable.
 */
export async function identifyMcpClientViaService({
  ctx = null,
  server = null,
  actor = null,
  tool = null,
  stampService = null
} = {}) {
  const result = await callService(stampService, {
    tool,
    frame: buildStampFrame({ ctx, server, actor })
  }, "identify");
  return result ? clientFromService(result.client) : null;
}

// A reviewer settled these names as never a generative system: an unidentified
// stamp from one stops replaying.
const SETTLED_UNIDENTIFIED_STATUSES = new Set(["ignored", "infrastructure"]);

function placeholderIndex(provenance, settings) {
  const contributors = Array.isArray(provenance?.contributors) ? provenance.contributors : [];
  return contributors.findIndex(entry => isUnidentifiedGenerativeContributor(entry, settings));
}

/**
 * Stamp a replay whose original write added the unnamed placeholder: the
 * identified client takes the placeholder's place, the same as an editor
 * choosing a drafting client for it, rather than becoming a second
 * contributor beside it.
 */
async function stampInPlaceOfPlaceholder(stampService, request, settings) {
  const index = placeholderIndex(request.provenance, settings);
  if (index < 0) return callService(stampService, request);
  const contributors = [...request.provenance.contributors];
  contributors.splice(index, 1);
  const result = await callService(stampService, {
    ...request,
    provenance: { ...request.provenance, contributors }
  });
  if (!result) return null;
  const stamped = Array.isArray(result.provenance?.contributors)
    ? [...result.provenance.contributors]
    : [];
  if (stamped.length === contributors.length + 1) {
    stamped.splice(index, 0, stamped.pop());
  }
  // The placeholder is gone even when the service changed nothing else.
  return {
    ...result,
    provenance: { ...result.provenance, contributors: stamped },
    changed: true
  };
}

/**
 * Replay a draft's deferred stamps, oldest first, each against the provenance
 * the previous one produced. Stops at the first failure (the service is still
 * down) and replays nothing further. `recordFor` builds each replay's audit
 * row, which names the deferred row it replays (`replayOf`).
 *
 * An unidentified stamp (`deferred.reason: "unidentified"`) first asks the
 * service, without counting a sighting, whether its client is known now. Not
 * yet: it stays pending. A name a reviewer marked ignored or infrastructure:
 * a closing row ends it. Known: it is stamped as the original write would have
 * been, unless that write added the placeholder and the placeholder is gone,
 * meaning an editor already named that contributor; the editor's choice
 * stands and a closing row records who it was.
 */
export async function replayDeferredStamps(provenance, pendingStamps, {
  stampService = null,
  recordFor = () => null,
  date = todayStamp(),
  settings = AUTHORING_SETTINGS
} = {}) {
  let current = provenance ?? null;
  const stampRecords = [];
  let reachable = Boolean(stampService);
  // One question per distinct frame per pass. Keyed by the whole frame, not
  // the client name: the service also identifies by user agent, metadata
  // keys, and OAuth redirect host, so two rows sharing a name can differ.
  const answers = new Map();
  for (const pending of pendingStamps || []) {
    if (!reachable) break;
    const deferred = pending.deferred || {};
    const frame = deferred.frame || {};
    const rowFields = {
      role: pending.role ?? "edited",
      date: pending.date ?? date,
      tool: pending.tool ?? null,
      replayOf: pending.stampId,
      scopes: Array.isArray(pending.scopes) ? pending.scopes : ["puzzle"]
    };
    const unidentified = deferred.reason === "unidentified";
    if (unidentified) {
      const key = JSON.stringify(frame);
      if (!answers.has(key)) {
        answers.set(key, await callService(stampService, {
          tool: pending.tool ?? null,
          frame,
          observe: false
        }, "identify"));
      }
      const answer = answers.get(key);
      if (!answer) {
        reachable = false;
        break;
      }
      if (!answer.client?.system) {
        if (SETTLED_UNIDENTIFIED_STATUSES.has(answer.sighting?.status)) {
          const closed = recordFor({
            ...rowFields,
            client: clientFromService(answer.client),
            provenance: current,
            resolution: "dismissed"
          });
          if (closed) stampRecords.push(closed);
        }
        continue;
      }
      if (deferred.placeholderAdded && placeholderIndex(current, settings) < 0) {
        const closed = recordFor({
          ...rowFields,
          client: clientFromService(answer.client),
          provenance: current,
          resolution: "editorResolved"
        });
        if (closed) stampRecords.push(closed);
        continue;
      }
    }
    const request = {
      tool: pending.tool ?? null,
      creditWorthy: deferred.creditWorthy === true,
      provenance: current,
      frame
    };
    const result = unidentified && deferred.placeholderAdded
      ? await stampInPlaceOfPlaceholder(stampService, request, settings)
      : await callService(stampService, request);
    if (!result) {
      reachable = false;
      break;
    }
    if (result.changed !== false) current = result.provenance;
    const replay = recordFor({
      ...rowFields,
      client: clientFromService(result.client),
      provenance: current
    });
    if (replay) stampRecords.push(replay);
  }
  return { provenance: current, stampRecords, reachable };
}

function todayStamp() {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Stamp one MCP write. Returns the document to store and the audit rows to
 * persist once the write lands (`stampRecords`, the current call's last).
 *
 * Whether the call earns credit is decided here (isCreditWorthyStamp); the
 * service only identifies the client and upserts the contributor. Its
 * returned provenance is stored as is.
 *
 * If the service fails or times out (or none is configured), provenance stays
 * as it was and the call is recorded as a deferred row carrying its filtered
 * frame and `reason` "unreachable" (or "noService"). Never "generative
 * assistance" as a fallback. If the service answers but does not recognize
 * the client, its provenance is stored and the row is deferred too, with
 * `reason: "unidentified"`, so the write is credited once the client is named.
 * Deferred rows passed in `pendingStamps` (this draft's, from
 * pendingDeferredStamps) are replayed first, oldest first, so a draft catches
 * up on its next write. A stamp never fails the authoring call.
 */
export async function stampDocumentAssistanceFromMcp(document, {
  ctx = null,
  server = null,
  actor = null,
  role = "edited",
  substantial = false,
  domain = "complete",
  date = todayStamp(),
  settings = AUTHORING_SETTINGS,
  log = null,
  stampService = null,
  pendingStamps = []
} = {}) {
  if (!document || typeof document !== "object") {
    return { document, stampRecord: null, stampRecords: [] };
  }
  const base = canonicalizeDocumentProvenance(document, { settings });
  const recordFor = (fields) => log
    ? buildAssistanceStampRecord({
      draftId: log.draftId ?? null,
      puzzleId: log.puzzleId ?? (typeof base.id === "string" ? base.id : null),
      tool: log.tool ?? null,
      transport: log.transport ?? null,
      actor: log.actor ?? null,
      ...fields
    })
    : null;

  const replayed = await replayDeferredStamps(base.provenance, pendingStamps, {
    stampService,
    recordFor,
    date,
    settings
  });
  let provenance = replayed.provenance;
  const reachable = replayed.reachable;
  const stampRecords = replayed.stampRecords;

  const creditWorthy = isCreditWorthyStamp({ role, substantial, domain });
  const frame = buildStampFrame({ ctx, server, actor });
  const result = reachable
    ? await callService(stampService, {
      tool: log?.tool ?? null,
      creditWorthy,
      provenance,
      frame
    })
    : null;
  // "changed: false" keeps CC's own copy, so a draft with no provenance does
  // not gain an empty one.
  // An unrecognized client is pending like an unreachable service: the row
  // keeps the frame so a later rule or review can still credit the write.
  // It notes whether this write added the unnamed placeholder, which that
  // replay then fills in place.
  const unrecognized = result && !result.client?.system;
  const placeholderAdded = Boolean(unrecognized && result.changed !== false &&
    placeholderIndex(result.provenance, settings) >= 0 &&
    placeholderIndex(provenance, settings) < 0);
  if (result && result.changed !== false) provenance = result.provenance;

  const next = provenance ? { ...base, provenance } : base;
  const stampRecord = recordFor({
    client: result
      ? clientFromService(result.client)
      : {
        unidentified: true,
        clientName: frameClientName(frame) || observedMcpClientLabel({ ctx, server })
      },
    // Why the service was not asked or did not answer: "noService" when this
    // server has no stamping client (PROVENANCE_MCP_URL unset), "unreachable"
    // when the call failed. Both replay the same way.
    ...(!result
      ? { deferred: { creditWorthy, frame, reason: stampService ? "unreachable" : "noService" } }
      : {}),
    ...(unrecognized
      ? {
        deferred: {
          creditWorthy,
          frame,
          reason: "unidentified",
          ...(placeholderAdded ? { placeholderAdded: true } : {})
        }
      }
      : {}),
    role,
    date,
    provenance: next.provenance ?? null,
    scopes: assistanceStampScopes(next, { domain })
  });
  if (stampRecord) stampRecords.push(stampRecord);
  return { document: next, stampRecord, stampRecords };
}
