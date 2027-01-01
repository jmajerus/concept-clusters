// This file retains its historical name, but createAuthoringMcpServer is the
// runtime-neutral canonical tool/resource registry used by both hosted HTTP
// and local stdio MCP. Keep Node-only checkout behavior in mcpAuthoringServer.
import {
  CLIENT_CAPABILITIES_META_KEY,
  CLIENT_INFO_META_KEY,
  McpServer,
  ResourceTemplate,
  inputRequired,
  inputResponse
} from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import { settleAgentPresentationColors } from "./colorPalette.js";
import { checkDocumentLinks } from "./wikiLinkCheck.js";
import { DOMAINS } from "../puzzles/domains.js";
import { refreshDomainsRegistry, validateDomainDocument } from "./domainRegistry.js";
import { DraftNotFoundError } from "./draftRepository.js";
import { applyCopy, copyOf, missingCopy } from "./subjectCopy.js";
import { categoryIdFor, subcategoryIdForPuzzle } from "../puzzles/categories.js";
import {
  AUTHORING_WORKFLOW_TOPICS,
  authoringGuidanceResult,
  authoringWorkflowGuidanceResult,
  mcpPublicationBoundaryGuidance
} from "./authoringDesignGuidance.js";
import {
  AUTHORING_PHASES,
  AUTHORING_MCP_SERVER_VERSION,
  AUTHORING_PROFILES,
  SIMPLIFIED_PUZZLE_SCHEMA_MIME_TYPE,
  SIMPLIFIED_PUZZLE_SCHEMA_RESOURCE_URI,
  SIMPLIFIED_PUZZLE_SCHEMA_TEXT,
  SIMPLIFIED_PUZZLE_SCHEMA_VERSION,
  simplifiedPuzzleSchemaResult
} from "./authoringSchemaResource.js";
import {
  documentForDraftStore,
  draftForMcpDomain,
  documentForMcp,
  documentForEditor,
  documentForStorage,
  draftForMcp,
  withStorageCanonicalizeFlags
} from "./authoredPuzzleDocument.js";
import {
  applyAuthoredDomain,
  applyAuthoredDomainPatch,
  AUTHORING_READ_DOMAINS,
  CONSTRUCTION_DOMAIN,
  assertNoAgentProtectedFields,
  assertNoWriteOnceDrift,
  projectAuthoredDocument
} from "./authoringDomains.js";
import { repairEscapedQuotes, validateInfo } from "./contentValidation.js";
import {
  canonicalClassificationProjection,
  classificationAssignmentErrors
} from "./categoryValidation.js";
import {
  buildStdioProbeRecord,
  forwardStdioProbe
} from "./mcpClientProbe.js";
import {
  identifyMcpClientViaService,
  observedMcpClientLabel,
  pendingDeferredStamps,
  stampDocumentAssistanceFromMcp
} from "./mcpClientIdentity.js";
import {
  documentKeepingProvenance,
  samePlayablePuzzle,
  unpublishedChangeDomains
} from "./draftReviewDiff.js";
import {
  documentForProposal,
  fieldChanges,
  fileReviewProposal,
  isReviewPatch
} from "./reviewPatch.js";
import { MCP_EXCLUDED_ROOT_FIELDS } from "./authoringFieldOwnership.js";
import {
  BOARD_LIMIT_WAIVER_TYPES,
  boardLimitWaiverPolicy,
  boardLimitWaiverMatches,
  boardLimitWaiverTargets,
  boardLimitWaiverTypeSummaries
} from "./boardLimitWaivers.js";
import { creditableChangeScore, isSubstantialChange } from "./authoringChangeScore.js";
import { createMcpStampContext, persistAuthoringAssistanceStamp } from "./authoringAssistanceLog.js";
import { AUTHORING_GUIDANCE_VERSION } from "./authoringGuidanceVersion.js";
import { compareInventoryWithBoard, puzzleInventoryReport } from "./puzzleInventory.js";
import {
  MCP_TOOL_CATALOG_TOOL,
  toolCatalogDescription,
  toolCatalogIdFromRegistry,
  toolCatalogReport
} from "./mcpToolCatalog.js";
import {
  ontologyCounts,
  ownedDataset,
  readSyncState,
  relatedPuzzles,
  runReadQuery,
  sharedTerms
} from "./ontologyAuthoringQueries.js";
import { CC, ONTOLOGY_PUZZLE_GRAPH_PREFIX, ONTOLOGY_TAXONOMY_GRAPH } from "./ontologyGraph.js";
import { OntologyStoreError } from "./ontologyStore.js";
import { ESSAY_SOURCE_MAX_LENGTH, EssaysUnavailableError, essayIdFor } from "./essays.js";
import { publisherEssayTools } from "./publisherEssays.js";
import { stampsOfKind } from "./provenancePending.js";
import { mcpClientInfo } from "./provenanceStampService.js";
import { openPuzzleWorkingCopy, upsertCatalogueDraft, upsertCategoryDraft } from "./contentDocumentSeed.js";
import { matchReviewIssue, nextReviewIssueId, publishedRowOrNull } from "./contentDocumentRepository.js";
import {
  SEEDED_ROUTE_MCP,
  puzzleIdIsLive,
  shadowCreateRefusal
} from "./draftIdRename.js";
import { CATEGORY_REGISTRATION_MODES } from "./categoryDiscovery.js";
import {
  corpusStatusSummary,
  filterAuthoringPuzzles,
  mergeAuthoringSearchPuzzles,
  searchAuthoringPuzzles,
  reviewQueue,
  sortByRecent
} from "./authoringPuzzleSearch.js";
import { matchedWords, queryWords } from "./referenceQueryWords.js";
import { LearningArticleSchema } from "./simplifiedPuzzleSchema.js";
import { PUZZLE_KINDS } from "./authoringProfiles.js";
import { AGENT_CORPUS_STATUSES, RECENCY_WINDOWS } from "./puzzleCorpusStatus.js";
import {
  cataloguesForValidation,
  catalogueInputDocument,
  categoryInputDocument,
  getMergedCategory,
  knownPuzzleIds,
  listCategorySummaries,
  listMergedCatalogues,
  listMergedCategoryRecords,
  listMergedCategoryRegistry,
  loadCatalogueDocument,
  loadTaxonomyRows,
  previewCatalogueWrite,
  resolveCategoryName,
  catalogueSummaryOf
} from "./authoringMcpTaxonomy.js";

const documentSchema = z.record(z.string(), z.unknown());
const authoringDomainSchema = z.enum(AUTHORING_READ_DOMAINS).default("complete");
const draftReadDomainSchema = z.enum([...AUTHORING_READ_DOMAINS, CONSTRUCTION_DOMAIN]).default("complete");
const authoringPhaseSchema = z.object({
  phase: z.enum(AUTHORING_PHASES).default("complete"),
  profile: z.enum(AUTHORING_PROFILES).optional()
});
const authoringWorkflowTopicSchema = z.object({
  topic: z.enum(AUTHORING_WORKFLOW_TOPICS)
});
const draftIdSchema = z.string().regex(
  /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
  "Use a lowercase URL-safe draft id"
);
const EXPECTED_REVISION_CONTRACT =
  "Required positive integer. Copy draft.revision from the latest create_puzzle_draft, " +
  "get_puzzle_draft, or save_puzzle_draft result for this draft_id. A draft that has " +
  "never been created uses create_puzzle_draft.";

const WAIVER_DECISION_KEY = "waiver-decision";

// A lost response can leave the row ahead of the revision the agent holds.
// The repository returns that revision on success, or names it on a conflict.
// A validation or ownership rejection did not commit. get_puzzle_draft is how
// to merge a draft this session has not seen.
const RECOVER_AFTER_WRITE_ERROR =
  "A validation or ownership rejection did not commit, so retry the same expected_revision. When the error names a current revision, use that integer and the document you already have. Call get_puzzle_draft before another save when merging a draft this session has not seen.";

const WRITE_RECEIPT =
  "The response names draftId and revision and does not include the document. Call get_puzzle_draft to read the stored draft.";

// How this client can ask its own user to decide a waiver in the chat, if
// at all. 2026-07-28 clients declare capabilities on each request and answer
// through an input-required round trip; 2025-era clients declared them at
// initialize and take a pushed elicitation (stateless HTTP cannot push, so
// that attempt falls back to the review page).
function chatApprovalMode(ctx, lowLevelServer) {
  const declared = ctx?.mcpReq?.envelope?.[CLIENT_CAPABILITIES_META_KEY];
  if (declared) return declared.elicitation ? "input-required" : null;
  return lowLevelServer?.getClientCapabilities?.()?.elicitation &&
    typeof ctx?.mcpReq?.elicitInput === "function"
    ? "elicit" : null;
}

function clientTitle(ctx, lowLevelServer) {
  const info = ctx?.mcpReq?.envelope?.[CLIENT_INFO_META_KEY] ??
    lowLevelServer?.getClientVersion?.();
  return info?.title || info?.name || "MCP client";
}

function waiverApprovalForm(document, request) {
  const policy = boardLimitWaiverPolicy(request.waiverType);
  const target = boardLimitWaiverTargets(document, request.waiverType)
    .find(entry => entry.targetId === request.targetId);
  return {
    message:
      `Allow "${target?.targetLabel || request.targetId}" to reach ${request.count} ` +
      `(${policy.label.toLowerCase()}; ordinary limit ${policy.normalLimit}) in "${document?.title || document?.id}"?\n\n` +
      `The agent's reason: ${request.reason}\n\n` +
      "Accept grants the waiver for this draft. Decline refuses it. Cancel leaves it pending for the review page.",
    requestedSchema: {
      type: "object",
      properties: {
        note: { type: "string", title: "Note (optional)", description: "Recorded with your decision." }
      }
    }
  };
}

function boardLimitWaiverSummary(document, requests = []) {
  const grants = Array.isArray(document?.boardLimitWaivers)
    ? document.boardLimitWaivers : [];
  const grantFields = grant => grant ? {
    approvedCount: grant.approvedCount ?? null,
    reason: grant.reason || "",
    grantedBy: grant.grantedBy || "",
    grantedAt: grant.grantedAt || "",
    grantPuzzleId: grant.puzzleId
  } : {};
  const requestFields = request => request ? {
    requestStatus: request.status || null,
    requestReason: request.reason || "",
    requestedAt: request.requestedAt || ""
  } : {};
  const scopes = [];
  const seenTargets = new Set();
  for (const type of BOARD_LIMIT_WAIVER_TYPES) {
    const policy = boardLimitWaiverPolicy(type);
    for (const entry of boardLimitWaiverTargets(document, type)) {
      seenTargets.add(`${type}\u0000${entry.targetId}`);
      const related = item => item?.waiverType === type && item?.targetId === entry.targetId;
      const relatedGrant = grants.find(related) || null;
      const matchingGrant = grants.find(item => boardLimitWaiverMatches(document, entry.target, item));
      const relatedRequests = requests.filter(related);
      const pending = relatedRequests.find(request => request.status === "pending" &&
        request.count === entry.value) || null;
      const status = entry.value > policy.approvedLimit ? "hard-limit"
        : matchingGrant ? "granted"
          : pending ? "pending-review"
            : relatedGrant ? (entry.value <= policy.normalLimit ? "unused-grant" : "grant-mismatch")
              : relatedRequests.length ? "stale-review-request"
                : entry.value > policy.normalLimit ? "approval-required"
                  : "within-limit";
      if (status === "within-limit") continue;
      scopes.push({
        waiverType: type,
        label: policy.label,
        targetId: entry.targetId,
        targetLabel: entry.targetLabel,
        currentValue: entry.value,
        normalLimit: policy.normalLimit,
        approvedLimit: policy.approvedLimit,
        requestable: entry.requestable,
        status,
        ...grantFields(relatedGrant),
        ...requestFields(pending || relatedRequests[0])
      });
    }
  }
  // Grants and requests whose target is gone (or whose type is no longer
  // registered) stay visible rather than silently disappearing.
  const orphan = item => !seenTargets.has(`${item?.waiverType}\u0000${item?.targetId}`);
  for (const [records, status, fields] of [
    [grants, "target-missing", grantFields],
    [requests, "request-target-missing", requestFields]
  ]) {
    for (const item of records.filter(orphan)) {
      scopes.push({
        waiverType: item?.waiverType || null,
        label: boardLimitWaiverPolicy(item?.waiverType)?.label || "Unsupported board limit waiver",
        targetId: item?.targetId || null,
        status,
        count: item?.count ?? item?.approvedCount ?? null,
        ...fields(item)
      });
    }
  }
  return { types: boardLimitWaiverTypeSummaries(), scopes };
}
const OPEN_ISSUE_LANGUAGE = /\b(?:unresolved|needs?|need to|follow[- ]?up|future work|worth (?:developing|investigating|reviewing)|candidate|open question|could)\b/i;
const infoSchema = z.object({
  text: z.string().min(1),
  link: z.string().min(1).optional(),
  extraLink: z.string().min(1).optional()
}).strict();
// A catalogue is a curated, themed selection communicated through which
// puzzles it selects and why (see docs/CATALOGUES.md's "Editorial
// guidance") -- not a draft, and not owned by any one author the way a
// puzzle draft is, so it has no revision/expected_revision lifecycle.
// Shared by create_catalogue (id must be new) and update_catalogue (id
// must already exist) -- both submit the same complete document; only
// the registry-level rule on `id` differs between them
// (validateCatalogueCreation vs validateCatalogueUpdate). Editing an
// existing catalogue means resending its whole entries list with
// whatever's added, removed, or reordered already reflected in it --
// the same way replacing a puzzle document replaces the whole canonical
// file rather than patching one field, not a smaller privileged
// operation of its own.
const catalogueEntrySchema = z.object({
  id: z.string().min(1),
  reason: z.string().min(1).max(1000).optional()
});

// A companion essay that frames the whole catalogue, shown as an essay card
// on the catalogue overview. It sits beside info (the short blurb), never in
// place of it. Omit to keep the current essay; null removes it.
const catalogueArticleSchema = LearningArticleSchema.nullable().optional().describe(
  "Optional companion essay for the whole catalogue: { url, title?, summary?, estimatedMinutes? }, " +
  "usually a longer essay on the project's Ghost site. It is shown as an essay card on the catalogue overview, " +
  "in addition to info.text, which stays the short blurb. Omit to keep the current essay; null removes it."
);

const catalogueDocumentSchema = z.object({
  id: draftIdSchema,
  title: z.string().min(1).max(200),
  info: infoSchema.optional(),
  article: catalogueArticleSchema,
  entries: z.array(catalogueEntrySchema.extend({
    id: z.string().min(1).describe("A puzzle id that already exists in the authoring corpus."),
    reason: z.string().min(1).max(1000).optional()
      .describe("Why this puzzle belongs in this catalogue specifically -- an editorial choice, not a restatement of what the puzzle is about.")
  })).min(1)
}).strict();

const metaCatalogueDocumentSchema = z.object({
  id: draftIdSchema,
  title: z.string().min(1).max(200),
  kind: z.literal("meta"),
  info: infoSchema.optional(),
  article: catalogueArticleSchema,
  showInLibrary: z.boolean().optional(),
  ordered: z.boolean().optional(),
  entries: z.array(catalogueEntrySchema.extend({
    id: z.string().min(1).describe("An existing non-meta catalogue id."),
    reason: z.string().min(1).max(1000).optional()
      .describe("Why this child catalogue belongs in this meta catalogue's primary sequence.")
  })).min(1),
  relatedCatalogues: z.object({
    info: infoSchema.optional(),
    entries: z.array(catalogueEntrySchema.extend({
      id: z.string().min(1).describe("An existing catalogue id to show as a related collection."),
      reason: z.string().min(1).max(1000).optional()
    })).min(1)
  }).strict().nullable().optional()
}).strict();

const publishToAuthoringInput = Object.freeze({
  publish_to_authoring: z.boolean().default(false).describe(
    "Also publish this valid D1 working copy onto the player in this call. " +
    "Cue and Freeze still only snapshot git."
  )
});

const PUZZLE_PUBLISH_REFUSAL =
  "save_puzzle_draft cannot publish a puzzle. A person publishes the working copy, and that publish is what players see.";

function puzzleDraftSaveSchema(shape) {
  return z.preprocess((value) => {
    if (!value || typeof value !== "object" || Array.isArray(value)) return value;
    if (value.publish_to_authoring === true) throw new Error(PUZZLE_PUBLISH_REFUSAL);
    if (!Object.prototype.hasOwnProperty.call(value, "publish_to_authoring")) return value;
    const rest = { ...value };
    delete rest.publish_to_authoring;
    return rest;
  }, z.object(shape).strict());
}

const catalogueWriteDocumentSchema = catalogueDocumentSchema.extend(publishToAuthoringInput);
const metaCatalogueWriteDocumentSchema = metaCatalogueDocumentSchema.extend(publishToAuthoringInput);
// The description keeps zod from publishing this as `"type": ["string", "null"]`,
// a form some MCP clients do not accept in a tool schema.
const nullableText = z.union([z.string(), z.null().describe("Removes the field.")]);

// One info field patch: a string sets it, null or "" removes it.
const infoPatchSchema = z.object({
  text: nullableText.optional(),
  link: nullableText.optional(),
  extraLink: nullableText.optional()
}).strict();

// RFC 7396 for one info object; undefined keeps the current value and null
// removes it. Returns the merged object, or undefined when nothing is left.
function mergeInfoPatch(current, patch) {
  if (patch === undefined) return current;
  if (patch === null) return undefined;
  const next = typeof current === "string" ? { text: current } : { ...(current || {}) };
  for (const key of ["text", "link", "extraLink"]) {
    if (!(key in patch)) continue;
    const value = typeof patch[key] === "string" ? patch[key].trim() : "";
    if (value) next[key] = value;
    else delete next[key];
  }
  return Object.keys(next).length ? next : undefined;
}

const READ_ONLY = Object.freeze({
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false
});

const CREATE = Object.freeze({
  readOnlyHint: false,
  destructiveHint: false,
  idempotentHint: false,
  openWorldHint: false
});

// Writes the server's own record of the call; repeating it changes nothing.
const KEEP = Object.freeze({
  readOnlyHint: false,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false
});

const WRITE = Object.freeze({
  readOnlyHint: false,
  destructiveHint: false,
  idempotentHint: false,
  openWorldHint: false
});

const DESTRUCTIVE = Object.freeze({
  readOnlyHint: false,
  destructiveHint: true,
  idempotentHint: false,
  openWorldHint: false
});

function countStatuses(results = []) {
  const counts = { ok: 0, redirect: 0, missing: 0, disambiguation: 0, inconclusive: 0 };
  for (const result of results) {
    if (Object.prototype.hasOwnProperty.call(counts, result.status)) counts[result.status] += 1;
  }
  return counts;
}

function statusClause(counts, keys) {
  return keys.map(key => `${counts[key]} ${key}`).join(", ");
}

function linkCheckSummary(report, where) {
  const wikiCounts = countStatuses(report.wiki.results);
  const wiki = report.wiki.unavailable
    ? `Wikipedia links on ${where} not checked: ${report.wiki.unavailable}.`
    : `${report.wiki.checked} wiki: link${report.wiki.checked === 1 ? "" : "s"} checked on ${where}: ` +
      `${statusClause(wikiCounts, ["ok", "redirect", "missing", "disambiguation"])}.`;
  if (!report.web.checked) return wiki;
  const webCounts = countStatuses(report.web.results);
  const web = `${report.web.checked} other link${report.web.checked === 1 ? "" : "s"}: ` +
    `${statusClause(webCounts, ["ok", "redirect", "missing", "inconclusive"])}.`;
  const caveat = webCounts.inconclusive
    ? " Inconclusive means the check could not tell, not that the link is wrong."
    : "";
  return `${wiki} ${web}${caveat}`;
}

function draftWriteReceipt(draft) {
  return {
    draftId: draft.draftId,
    revision: draft.revision,
    ...(draft.status ? { status: draft.status } : {})
  };
}

function success(summary, output) {
  return {
    content: [
      { type: "text", text: summary },
      { type: "text", text: JSON.stringify(output, null, 2) }
    ],
    structuredContent: output
  };
}

// documentForDraftStore still stores a draft when normalization rejects the
// materialized document. The structured payload already carries
// normalization.errors; the human-readable line has to name them too, or a
// caller treats "Saved draft" as a clean write.
function storedInconsistencyNote(normalization) {
  const errors = normalization && !normalization.document ? normalization.errors : null;
  if (!Array.isArray(errors) || errors.length === 0) return "";
  return ` Stored with inconsistency: ${errors.join("; ")}.`;
}

function reportedRevision(error) {
  if (Number.isInteger(error?.revision) && error.revision > 0) return error.revision;
  const match = String(error?.message || "").match(/(?:current revision is|at revision) (\d+)/);
  return match ? Number(match[1]) : null;
}

function failure(error) {
  const revision = reportedRevision(error);
  const output = {
    error: error.message,
    ...(revision ? { revision } : {}),
    ...(Array.isArray(error?.errors)
      ? { validationErrors: error.errors }
      : {})
  };
  return {
    content: [{ type: "text", text: JSON.stringify(output, null, 2) }],
    structuredContent: output,
    isError: true
  };
}

function clipClientLabel(value) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, 200) : null;
}

// Who filed an agent review, as provenance-mcp identifies the frame. Only the
// raw client name when no service is configured or it did not answer, with
// clientUnchecked saying which, so the review page does not call the agent
// unrecognized when nobody asked.
async function reviewClientStamp(ctx, mcpServer, {
  actor = null,
  stampService = null,
  tool = "record_agent_puzzle_review"
} = {}) {
  const client = await identifyMcpClientViaService({
    ctx,
    server: mcpServer,
    actor,
    tool,
    stampService
  });
  const system = client?.system
    ? client.label || client.system
    : null;
  return {
    clientSystem: clipClientLabel(system),
    clientModel: clipClientLabel(client?.model || null),
    clientName: clipClientLabel(client?.clientName || observedMcpClientLabel({ ctx, server: mcpServer })),
    clientUnchecked: client ? null : stampService ? "unreachable" : "noService"
  };
}

function safe(handler) {
  // Forward the SDK ServerContext (second arg). Dropping it used to make
  // probe_mcp_client see null mcpReq/http even on hosted HTTP.
  return async (args, ctx) => {
    try {
      return await handler(args, ctx);
    } catch (error) {
      return failure(error instanceof Error ? error : new Error(String(error)));
    }
  };
}

// Complete MCP reads omit human-/infrastructure-managed document metadata.
// Preserve it when an agent saves the remaining authored fields so legacy
// values are neither exposed nor accidentally erased by a round trip.
function retainMcpExcludedMetadata(document, previousDocument) {
  if (!document || typeof document !== "object" || Array.isArray(document) ||
      !previousDocument || typeof previousDocument !== "object" ||
      Array.isArray(previousDocument)) {
    return document;
  }
  let next = document;
  for (const key of MCP_EXCLUDED_ROOT_FIELDS) {
    if (Object.hasOwn(document, key) || !Object.hasOwn(previousDocument, key)) continue;
    if (next === document) next = { ...document };
    next[key] = previousDocument[key];
  }
  const introduction = document.learningIntroduction;
  const previousIntroduction = previousDocument.learningIntroduction;
  if (introduction && typeof introduction === "object" && !Array.isArray(introduction) &&
      previousIntroduction && typeof previousIntroduction === "object" &&
      !Array.isArray(previousIntroduction) &&
      !Object.hasOwn(introduction, "credit") &&
      Object.hasOwn(previousIntroduction, "credit")) {
    if (next === document) next = { ...document };
    next.learningIntroduction = {
      ...introduction,
      credit: previousIntroduction.credit
    };
  }
  return next;
}

// One data point per tool call: tool in blob2, optional authoring phase in
// blob3, target kind in blob4, and the stable target id in index1. Omitted
// phase means complete for schema/guidance retrieval. This measures retrieval,
// not whether the returned guidance was followed. Deliberately no per-author
// breakdown, outcome, or latency. At this project's actual
// scale (one owner alternating AI/human edits) those would measure a funnel
// and audience that don't exist; see docs/MCP-REMOTE.md. Uniform and cheap
// to add per-tool since it wraps the already-`safe()`-wrapped handler from
// the outside rather than threading through each handler body. Telemetry
// must never break an authoring call, so a missing binding or a write failure
// is a silent no-op, matching the fire-and-forget convention in
// analyticsClient.js and src/worker.js.
const PHASED_AUTHORING_TOOLS = new Set([
  "get_authoring_guidance",
  "get_authoring_schema"
]);
const CATALOGUE_DOCUMENT_TOOLS = new Set([
  "preview_catalogue_creation",
  "create_catalogue",
  "preview_update_catalogue",
  "update_catalogue"
]);

async function repositorySupports(repository, method) {
  if (!repository) return false;
  if (typeof repository.supports === "function") {
    return Boolean(await repository.supports(method));
  }
  return typeof repository[method] === "function";
}

// What the server keeps about a checked inventory. The client part is only
// what the client says of itself.
function constructionRecord(inventory, info) {
  const client = Object.fromEntries(["name", "version", "model"]
    .filter(key => typeof info?.[key] === "string" && info[key].trim())
    .map(key => [key, info[key].trim()]));
  return {
    inventory,
    checkedAt: new Date().toISOString(),
    ...(Object.keys(client).length ? { client } : {}),
    guidance: AUTHORING_GUIDANCE_VERSION
  };
}

function analyticsTarget(toolName, args) {
  const puzzleId = args?.draft_id || args?.puzzle_id ||
    (toolName === "create_puzzle_draft" ? args?.document?.id : null);
  if (puzzleId) return { type: "puzzle", id: puzzleId };

  if (CATALOGUE_DOCUMENT_TOOLS.has(toolName) && args?.id) {
    return { type: "catalogue", id: args.id };
  }
  if (args?.catalogue_id) return { type: "catalogue", id: args.catalogue_id };
  if (toolName === "update_subject_copy" && (args?.category || args?.domain)) {
    return args.category ? { type: "category", id: args.category } : { type: "domain", id: args.domain };
  }

  if (toolName === "get_category" && args?.name) {
    return { type: "category", id: args.name };
  }
  if (toolName === "list_puzzles" && args?.category) {
    return { type: "category", id: args.category };
  }
  if (toolName === "search_puzzles" && args?.category) {
    return { type: "category", id: args.category };
  }
  return { type: "global", id: "global" };
}

// Filters list_puzzles and search_puzzles share. Freeze-pipeline states
// (cued, modified since Freeze, not in GitHub) are deliberately absent.
const PUZZLE_FILTER_SHAPE = Object.freeze({
  category: z.string().min(1).optional(),
  catalogue_id: z.string().min(1).optional(),
  subcategory: z.string().min(1).optional(),
  tag: z.string().min(1).optional(),
  puzzle_kind: z.enum([...PUZZLE_KINDS]).optional(),
  has_lenses: z.boolean().optional(),
  has_learning_introduction: z.boolean().optional(),
  status: z.enum(Object.keys(AGENT_CORPUS_STATUSES)).optional(),
  updated_within: z.enum([...RECENCY_WINDOWS]).optional()
});

function puzzleFilterOptions(args = {}) {
  return {
    category: args.category || null,
    catalogueId: args.catalogue_id || null,
    subcategory: args.subcategory || null,
    tag: args.tag || null,
    puzzleKind: args.puzzle_kind || null,
    hasLenses: args.has_lenses ?? null,
    hasLearningIntroduction: args.has_learning_introduction ?? null,
    status: args.status || null,
    updatedWithin: args.updated_within || null
  };
}

function track(analytics, toolName, handler) {
  return async (args, ctx) => {
    const result = await handler(args, ctx);
    try {
      const phase = PHASED_AUTHORING_TOOLS.has(toolName)
        ? args?.phase || "complete"
        : "";
      const target = analyticsTarget(toolName, args);
      analytics?.writeDataPoint({
        blobs: ["mcp_tool_call", toolName, phase, target.type],
        doubles: [1],
        indexes: [target.id]
      });
    } catch {
      // Ignore — see comment above.
    }
    return result;
  };
}

// Without action=begin there is no baseline to compare with, so completion can
// only point out that a live puzzle's working copy differs from what is published.
function reviewWithoutBaselineReminder({ stored, puzzleId, outcome, taxonomy }) {
  if (stored.hasReviewBaseline === true || outcome === "authored") return null;
  const row = (taxonomy.publishedPuzzles || []).find(item => item.id === puzzleId);
  if (!row?.document || row.withdrawnAt) return null;
  const { categoryRegistry } = taxonomy;
  const domains = unpublishedChangeDomains(
    documentForEditor(row.document, { categoryRegistry }),
    documentForEditor(stored.document, { categoryRegistry })
  ).filter(domain => domain !== "provenance" && domain !== "layout");
  if (!domains.length) return null;
  return `This review had no action=begin, and the working copy differs from the published puzzle (${domains.join(", ")}). ` +
    "The server cannot tell whether this review made those edits. " +
    "Tell the person they are there, and call action=begin before editing next time.";
}

function serverInstructions() {
  return "If get_tool_catalog is in your tool list, call it before authoring with the catalogId quoted in that tool's description. If interfaceCurrent is false, stop and tell the user this chat's tool list is stale. " +
    "A new topic puzzle (no puzzleKind) starts from a concept inventory, whatever its size: call " +
    "get_workflow_guidance with topic=puzzle-inventory, then check_puzzle_inventory, before create_puzzle_draft. " +
    "A request that already authorizes editorial decisions is approval to continue past the inventory. " +
    "To review an existing puzzle, call get_workflow_guidance with topic=puzzle-review first. " +
    "An installed author-puzzle or review-puzzle skill has the same steps; follow it instead. " +
    "Use one accumulating simplified-puzzle draft. Once a topic puzzle's inventory is approved, or for a " +
    "specialized puzzleKind, you may build a complete simplified document and " +
    "create it in one create_puzzle_draft call; phased guidance and schemas are optional aids, not approval gates. Make individual MCP calls one at a time, not in parallel (some stdio hosts, including " +
    "Codex, close the transport on concurrent tool calls). Use review, pedagogy, and publication guidance only " +
    "when it helps the current work. " +
    "Retrieve the latest draft before every later pass, preserve earlier fields, and capture exact " +
    "links and citation details during the research that found them rather than rediscovering them. " +
    "For a focused authoring pass, call get_puzzle_draft with domain=content, " +
    "domain=classification, domain=pedagogy, or domain=lesson and " +
    "save_puzzle_draft with the same domain; every focused domain save is a JSON Merge Patch " +
    "(RFC 7396), so send only the fields the pass changes and null to remove one. Lists of clusters, " +
    "bridges, lenses, lens options, and relatedPuzzles entries merge item by item by id, and info.citations " +
    "merges by url or author+title+year; other lists replace whole. The server preserves " +
    "protected provenance and system state " +
    "and materializes the complete document for validation and publication. Pedagogy responses include " +
    "content and classification as read-only context. Classification owns category, categories, " +
    "subcategories, tags, and level. Leave level unset unless it matches that category's existing " +
    "ceiling, and add a tag only for a search word the title, category, citations, subcategories, " +
    "and board terms do not already cover. Move many puzzles with reassign_puzzle_classifications instead of editing each " +
    "lesson. The complete domain remains available for compatibility. " +
    "For compact, bounded vocabulary-context requests, co-design the near-synonym cluster and its lenses " +
    "in one integrated cycle, then substitute every playable term into each drafted lens before saving. " +
    "Before create_puzzle_draft for a gap-fill or densify subject, call search_puzzles with 2-3 " +
    "planned anchor terms scoped to that category; if a hit already covers the distinction, extend " +
    "or relate instead of opening a parallel puzzle. search_puzzles covers the authoring corpus " +
    "and your drafts (a draft overlays the same id). Set full_text=true to search facts, lessons, " +
    "and other prose without a text: prefix. " +
    "To edit an existing published puzzle, call create_puzzle_draft with " +
    "seed_from_published=true and that puzzle_id; do not open a " +
    "blank skeleton for a live id. " +
    "A phase is a focused projection, not a replacement format; omit phase (or use complete) whenever " +
    "the whole contract or guidance is needed. Phases are reusable concern areas, not one-way gates; " +
    "revisit pedagogy later to add a learning introduction without replacing existing lenses. " +
    "Select profile=vocabulary-context for near-synonym usage puzzles or profile=trivia-quiz for quiz-led " +
    "puzzles whose clusters and questions are co-designed; set the corresponding puzzleKind for either " +
    "specialized type. Omit puzzleKind for the default topic-based type. puzzleKind is independent of " +
    "category and lensMode, belongs to content, and creates no new " +
    "profile-specific write domain. Classification is the shelf for every puzzle. " +
    "Unprofiled guidance stays profile-neutral. " +
    "Draft write inputs stay deliberately permissive so incomplete or invalid intermediate drafts remain writable. " +
    "Drafts are private to the authenticated owner and hold one current document. " +
    "Pass expected_revision on every save_puzzle_draft: copy draft.revision from the latest " +
    "create_puzzle_draft, get_puzzle_draft, or save_puzzle_draft result for that draft_id. " +
    "A draft that has never been created uses create_puzzle_draft. " +
    mcpPublicationBoundaryGuidance() + " " +
    "Before making any taxonomy claim or choosing a parent category, call list_categories or get_category; those are the live D1 reads. create_puzzle_draft takes category, categories, and subcategories on the complete document. Leave tags and level unset there. A later shelf edit saves them with domain=classification. Associate catalogues via get_catalogue then update_catalogue. A category is registered when its document is published to D1, and it should exist before any puzzle references it. Never infer that a category is absent from puzzles/categories.js or another Git checkout, and never move a puzzle to a parent category because a static Git view omits a category that is published in D1. Domains, categories, and subcategories come from terminology-mcp's cc-subjects scheme. To add a missing one, find it in a reference vocabulary with terminology-mcp's search_terms (excludeScheme: cc-subjects), then call its propose_term with that hit as source (closeMatch, or broadMatch when the reference class is wider); the subjects subscriber publishes it here, normally within a minute, so check list_categories before relying on it. If no reference entry fits even broadly, leave the addition to a person. update_subject_copy writes their blurbs and links; with publish_to_authoring=true that publish is live on the player. Cue and Freeze only snapshot git. Call get_workflow_guidance with topic=catalogue before creating or replacing a catalogue. Live content and taxonomy reads are D1-only; Git is an explicit bootstrap/import source, never an MCP fallback.";
}

export function createAuthoringMcpServer({
  draftRepository,
  contentService,
  actor,
  contentDocuments = null,
  analytics,
  serverName = "concept-clusters-hosted-authoring",
  // "stdio" also registers probe_mcp_client, which relays to provenance-mcp.
  // HTTP clients probe provenance-mcp directly.
  clientProbeTransport = "hosted",
  contentDocumentsConfigured = true,
  fetch: fetchImpl = globalThis.fetch,
  // Durable Wikipedia resolutions (wikiLinkCheckStore.js). Null means every
  // check_puzzle_links call asks Wikipedia afresh.
  wikiLinkStore = null,
  // Optional LAN-only pilot. The public Worker has no Postgres or Zotero bridge.
  referencePilot = null,
  // The LAN review page (…/admin/drafts) that pending waiver requests point
  // to when the client cannot ask its user in the chat. Null omits the link.
  draftReviewBaseUrl = null,
  // LAN-only Oxigraph store ({ store, pending() }, ontologySync.js). The
  // ontology tools register either way and explain themselves when null.
  ontology = null,
  // provenance-mcp's stamping client (provenanceStampService.js). Null defers
  // every stamp: provenance is left as it was and the call is logged for
  // replay.
  stampService = null,
  // LAN-only essay service (essays.js). The essay tools register either way
  // and explain themselves when null.
  essays = null
}) {
  if (!draftRepository) throw new Error("draftRepository is required");
  if (!contentService) throw new Error("contentService is required");
  if (!actor?.subject) throw new Error("authenticated actor is required");

  function requireD1ContentDocuments(operation = "read") {
    if (contentDocumentsConfigured === false ||
        typeof contentDocuments?.listPublished !== "function") {
      throw new Error(
        `MCP ${operation} requires the D1 content-document repository. ` +
        "Git is not a runtime fallback; run the explicit D1 bootstrap/import first."
      );
    }
    return contentDocuments;
  }

  async function persistContentDocument(kind, document, publishToAuthoring = false) {
    if (typeof contentDocuments?.createDraft !== "function") {
      throw new Error("Category and catalogue working copies require D1 content documents.");
    }
    const record = kind === "category"
      ? await upsertCategoryDraft(contentDocuments, { document, actor })
      : await upsertCatalogueDraft(contentDocuments, { document, actor });
    if (!record?.revision) {
      throw new Error("Category and catalogue working copies require D1 content documents.");
    }
    if (!publishToAuthoring) return { record, published: null };
    if (typeof contentDocuments?.publish !== "function") {
      throw new Error("Publishing category and catalogue working copies requires D1 content documents.");
    }
    const published = await contentDocuments.publish({
      kind,
      id: record.id,
      document: record.document,
      actor
    });
    return { record, published };
  }

  async function persistCatalogueDocument(document, publishToAuthoring = false) {
    return persistContentDocument("catalogue", document, publishToAuthoring);
  }

  async function taxonomyContext() {
    requireD1ContentDocuments("content reads");
    const [rows] = await Promise.all([
      loadTaxonomyRows(contentDocuments, actor),
      // Category validation and the domain field read DOMAINS.
      refreshDomainsRegistry(contentDocuments)
    ]);
    return {
      ...rows,
      puzzleIds: knownPuzzleIds({
        publishedPuzzles: rows.publishedPuzzles
      }),
      catalogues: cataloguesForValidation(listMergedCatalogues({
        contentService: null,
        publishedCatalogues: rows.publishedCatalogues,
        catalogueDrafts: rows.catalogueDrafts,
        includeGit: false
      })),
      categoryRegistry: listMergedCategoryRegistry({
        contentService: null,
        publishedCategories: rows.publishedCategories,
        categoryDrafts: rows.categoryDrafts,
        includeGit: false,
        publishedPuzzles: rows.publishedPuzzles
          .map(row => row.document)
          .filter(Boolean)
      }),
      existingCategories: listMergedCategoryRecords({
        contentService: null,
        publishedCategories: rows.publishedCategories,
        categoryDrafts: rows.categoryDrafts,
        includeGit: false,
        publishedPuzzles: rows.publishedPuzzles
          .map(row => row.document)
          .filter(Boolean)
      })
    };
  }

  // Category-only fetch for draft reads: folding retired category titles
  // forward needs the merged registry but none of taxonomyContext's
  // puzzle/catalogue rows.
  async function categoryRegistry() {
    requireD1ContentDocuments("category reads");
    return (await taxonomyContext()).categoryRegistry;
  }

  async function publishClassificationOnLivePuzzle(puzzleId, projection, taxonomy) {
    if (typeof contentDocuments?.publish !== "function") {
      throw new Error("Publishing a classification requires D1 content documents.");
    }
    const publishedBefore = await publishedRowOrNull(contentDocuments, "puzzle", puzzleId);
    if (!publishedBefore || publishedBefore.withdrawnAt) {
      return {
        published: null,
        publicationErrors: [
          "Classification publish updates the shelf on a live puzzle. Publish the puzzle from the draft page first."
        ]
      };
    }
    const resolvedTaxonomy = taxonomy || await taxonomyContext();
    const merged = applyAuthoredDomain(publishedBefore.document, "classification", projection);
    const stored = documentForStorage(merged, {
      categoryRegistry: resolvedTaxonomy.categoryRegistry
    });
    const validation = await contentService.validatePuzzleDraft(stored, {
      categoryRegistry: resolvedTaxonomy.categoryRegistry,
      knownPuzzleIds: resolvedTaxonomy.puzzleIds
    });
    if (!validation.valid) {
      return { published: null, publicationErrors: validation.errors };
    }
    const published = await contentDocuments.publish({
      kind: "puzzle",
      id: puzzleId,
      document: stored,
      actor,
      layout: publishedBefore.layout,
      expectedRevision: publishedBefore.revision,
      markRevised: false
    });
    return { published, publicationErrors: null };
  }

  // The checked inventory a new draft is made from: the one the caller
  // names, otherwise one kept under the draft's own id.
  async function keptInventoryFor(inventoryId, draftId) {
    const supported = await repositorySupports(draftRepository, "getKeptPuzzleInventory");
    const kept = supported
      ? await draftRepository.getKeptPuzzleInventory({ inventoryId: inventoryId || draftId, actor })
      : null;
    if (inventoryId && !kept) {
      throw new Error(
        `No checked inventory is kept as "${inventoryId}". ` + (supported
          ? "Pass the id of an inventory that passed check_puzzle_inventory, or omit inventory_id."
          : "This server does not keep inventories; omit inventory_id.")
      );
    }
    return kept;
  }

  async function authoringPuzzles({ categoryRegistry = null } = {}) {
    return mergeAuthoringSearchPuzzles({
      publishedRows: await publishedPuzzleRows(),
      drafts: await ownerDrafts(),
      categoryRegistry
    });
  }

  async function publishedPuzzleDocument(puzzleId, categoryRegistry = null) {
    const published = (await publishedPuzzleRows())
      .find(row => row.id === puzzleId && row.document);
    if (!published) {
      throw new Error(
        `No published D1 puzzle document exists for "${puzzleId}". ` +
        "MCP does not fall back to Git; run the explicit D1 bootstrap/import first."
      );
    }
    return documentForMcp(published.document, { categoryRegistry });
  }

  // The MCP contract has always said "do not open a blank skeleton for a live
  // id" -- this enforces it. A draft written from scratch under a published id
  // shadows that board: it sits beside the live document rather than on top of
  // it, looks like an ordinary working copy in the drafts list, and is one
  // Publish away from replacing a finished puzzle with an unrelated one. See
  // docs/dev-briefs/shadow-draft-incident-postmortem.md. Editing a live puzzle
  // goes through seed_from_published, which starts from the snapshot; a
  // wholesale replacement is that same working copy, saved over.
  async function assertPuzzleIdIsUnpublished(puzzleId) {
    if (!await puzzleIdIsLive({ contentDocuments, contentService, puzzleId })) return;
    throw new Error(shadowCreateRefusal(puzzleId, { seeded: SEEDED_ROUTE_MCP }));
  }

  function puzzleListSummary(puzzle) {
    return {
      id: puzzle.id,
      title: puzzle.title,
      category: puzzle.category,
      ...(puzzle.categories ? { categories: [...puzzle.categories] } : {}),
      ...(puzzle.subcategories ? { subcategories: { ...puzzle.subcategories } } : {}),
      ...(puzzle.puzzleKind ? { puzzleKind: puzzle.puzzleKind } : {}),
      hasLenses: Boolean(puzzle.lenses?.length),
      hasLearningIntroduction: Boolean(puzzle.learningIntroduction)
    };
  }

  const recordStamp = typeof draftRepository.recordAssistanceStamp === "function"
    ? record => draftRepository.recordAssistanceStamp({ record, actor })
    : null;
  // This draft's (or essay's) deferred stamps, for replay on its next write.
  // A draft with none (or a repository with no stamp log) replays nothing.
  async function pendingStampsFor(draftId, { essay = false } = {}) {
    if (!stampService || !draftId ||
        typeof draftRepository.listAssistanceStamps !== "function") return [];
    try {
      return pendingDeferredStamps(stampsOfKind(
        await draftRepository.listAssistanceStamps({ draftId, actor }), { essay }
      ));
    } catch {
      return [];
    }
  }

  async function persistStampRecords(stampRecords, draftId) {
    for (const record of stampRecords) {
      await persistAuthoringAssistanceStamp({ ...record, draftId }, { analytics, recordStamp });
    }
  }

  const stampLog = createMcpStampContext({
    analytics,
    transport: clientProbeTransport,
    actor
  });

  const tracked = (toolName, handler) => track(analytics, toolName, handler);

  async function publishedPuzzleRows() {
    const d1 = requireD1ContentDocuments("puzzle reads");
    const rows = await d1.listPublished({ kind: "puzzle" });
    return Array.isArray(rows) ? rows : [];
  }

  async function ownerDrafts() {
    if (typeof draftRepository.list !== "function") return [];
    const rows = await draftRepository.list({ actor, includeDocument: true });
    return Array.isArray(rows) ? rows : [];
  }

  const server = new McpServer(
    {
      name: serverName,
      version: AUTHORING_MCP_SERVER_VERSION
    },
    {
      instructions: serverInstructions()
    }
  );

  server.registerResource(
    "authoring-guidance",
    "concept-clusters://authoring/guidance",
    {
      title: "Concept Clusters authoring guidance",
      description: "Concise structural and workflow guidance for puzzle authors.",
      mimeType: "text/markdown"
    },
    async uri => ({
      contents: [{ uri: uri.href, mimeType: "text/markdown", text: contentService.guidance }]
    })
  );

  server.registerResource(
    "simplified-puzzle-schema-v1",
    SIMPLIFIED_PUZZLE_SCHEMA_RESOURCE_URI,
    {
      title: "Simplified puzzle authoring schema v1",
      description:
        "Complete JSON Schema for simplified Concept Clusters puzzle documents, including bridge relationship fields.",
      mimeType: SIMPLIFIED_PUZZLE_SCHEMA_MIME_TYPE
    },
    async uri => ({
      contents: [{
        uri: uri.href,
        mimeType: SIMPLIFIED_PUZZLE_SCHEMA_MIME_TYPE,
        text: SIMPLIFIED_PUZZLE_SCHEMA_TEXT
      }]
    })
  );

  server.registerResource(
    "published-puzzle",
    new ResourceTemplate("concept-clusters://puzzles/{puzzle_id}", {
      list: async () => ({
        resources: (await publishedPuzzleRows()).map(row => ({
          uri: `concept-clusters://puzzles/${row.id}`,
          name: `puzzle-${row.id}`,
          title: row.document?.title || row.id,
          description: `Published D1 puzzle document for ${row.document?.title || row.id}, in the simplified authoring format.`,
          mimeType: "application/json"
        }))
      })
    }),
    {
      title: "Published D1 puzzle",
      description: "A published puzzle document read from D1. Git is not a fallback.",
      mimeType: "application/json"
    },
    async (uri, variables) => ({
      contents: [{
        uri: uri.href,
        mimeType: "application/json",
        text: JSON.stringify(
          await publishedPuzzleDocument(variables.puzzle_id, await categoryRegistry()),
          null,
          2
        )
      }]
    })
  );

  if (clientProbeTransport === "stdio") {
    server.registerTool("probe_mcp_client", {
      title: "Probe MCP client identity",
      description:
        "Record how this MCP client identifies itself (clientInfo, request metadata keys) in provenance-mcp's probe store, for calibrating authorship attribution. Call once per client; label is any short client name you choose (for example cursor, codex, claude-code, gemini-cli, kilo-code, or zcode); attribution reads the call frame, not the label. Nothing about you or your session is sent.",
      inputSchema: z.object({
        label: z.string().min(1).max(100).optional()
      }),
      annotations: { readOnlyHint: true, idempotentHint: false, openWorldHint: true }
    }, tracked("probe_mcp_client", async (args, ctx) => {
      const probe = buildStdioProbeRecord({ ctx, server, label: args?.label?.trim() || null });
      const forwarded = await forwardStdioProbe(probe, stampService);
      return success(
        forwarded.ok
          ? "Captured MCP client call frame and recorded it in provenance-mcp."
          : `Captured MCP client call frame; provenance-mcp did not record it (${forwarded.reason}).`,
        { probe, forwarded }
      );
    }));
  }

  server.registerTool("list_puzzles", {
    title: "List puzzles",
    description:
      "List the authoring corpus by composable filters (all optional, combined with AND); " +
      "returns total plus one page. With no filter it returns only the total -- narrow by " +
      "category (list_categories has per-category counts) or another filter, or pass limit " +
      "to page through everything. status and updated_within match the admin puzzle list's " +
      "Show filters and Today / Past week / Past month groups; either one sorts newest first. " +
      "include_drafts overlays your working copies; status=working or unpublished_changes " +
      "implies it. sort=oldest_review is the review queue: published puzzles, longest since an " +
      "agent review first, each with lastAgentReviewedAt. It leaves out puzzles with an open " +
      "review proposal or unpublished edits and reports how many in skipped. Use limit=1 for the next one.",
    inputSchema: z.object({
      ...PUZZLE_FILTER_SHAPE,
      sort: z.enum(["oldest_review"]).optional(),
      include_drafts: z.boolean().optional(),
      limit: z.number().int().min(1).max(200).optional(),
      offset: z.number().int().min(0).optional()
    }),
    annotations: READ_ONLY
  }, tracked("list_puzzles", safe(async ({
    include_drafts = false,
    sort,
    limit,
    offset = 0,
    ...args
  }) => {
    const filters = puzzleFilterOptions(args);
    const filtered = Object.values(filters).some(value => value != null);
    const taxonomy = await taxonomyContext();
    const byReview = sort === "oldest_review";
    const withDrafts = include_drafts
      || byReview
      || filters.status === "working"
      || filters.status === "unpublished_changes";
    const corpus = mergeAuthoringSearchPuzzles({
      publishedRows: taxonomy.publishedPuzzles,
      drafts: withDrafts ? await ownerDrafts() : [],
      categoryRegistry: taxonomy.categoryRegistry
    });
    if (!filtered && !byReview && limit === undefined) {
      return success(
        `The authoring corpus has ${corpus.length} puzzles. Narrow by category ` +
        "(list_categories has per-category counts) or another filter, or pass limit to page through it.",
        { total: corpus.length, puzzles: [] }
      );
    }
    let members = filterAuthoringPuzzles(corpus, {
      ...filters,
      catalogues: taxonomy.catalogues,
      categoryRegistry: taxonomy.categoryRegistry
    });
    let skipped = null;
    if (byReview) {
      const openProposalIds =
        typeof contentDocuments.listPuzzleIdsWithOpenReviewProposals === "function"
          ? await contentDocuments.listPuzzleIdsWithOpenReviewProposals() || []
          : [];
      ({ due: members, skipped } = reviewQueue(members, { openProposalIds }));
    } else if (filters.status || filters.updatedWithin) {
      members = sortByRecent(members);
    }
    const pageSize = limit ?? 50;
    const includeChangeDomains = filters.status === "unpublished_changes";
    const puzzles = members.slice(offset, offset + pageSize).map(puzzle => ({
      ...puzzleListSummary(puzzle),
      ...corpusStatusSummary(puzzle, { includeChangeDomains }),
      ...(byReview ? { lastAgentReviewedAt: puzzle._corpus?.lastAgentReviewedAt || null } : {})
    }));
    const nextOffset = offset + puzzles.length;
    const range = puzzles.length ? `${offset + 1}-${nextOffset} of ` : "0 of ";
    return success(`Showing ${range}${members.length} authoring puzzles.`, {
      total: members.length,
      offset,
      puzzles,
      ...(skipped ? { skipped } : {}),
      ...(nextOffset < members.length ? { next_offset: nextOffset } : {})
    });
  })));

  server.registerTool("search_puzzles", {
    title: "Search puzzles and drafts",
    description:
      "Find puzzles whose title, board terms, tags, or (with full_text) prose match a query. " +
      "Searches the authoring corpus and your working copies; a draft overlays the same id. " +
      "Prefer category (or catalogue_id) when checking gap-fill overlap so results stay neighbor-sized. " +
      "Call this with 2-3 planned anchor terms before create_puzzle_draft when filling a category gap. " +
      "Set full_text=true to search facts, lessons, and other copy without a text: prefix. " +
      "Accepts the same filters as list_puzzles.",
    inputSchema: z.object({
      query: z.string().min(1),
      ...PUZZLE_FILTER_SHAPE,
      full_text: z.boolean().optional(),
      limit: z.number().int().min(1).max(25).optional()
    }),
    annotations: READ_ONLY
  }, tracked("search_puzzles", safe(async ({
    query,
    full_text = false,
    limit = 10,
    ...args
  }) => {
    const { category, catalogueId, ...filters } = puzzleFilterOptions(args);
    const taxonomy = await taxonomyContext();
    const puzzles = mergeAuthoringSearchPuzzles({
      publishedRows: taxonomy.publishedPuzzles,
      drafts: await ownerDrafts(),
      categoryRegistry: taxonomy.categoryRegistry
    });
    const result = searchAuthoringPuzzles(
      puzzles,
      taxonomy.categoryRegistry,
      {
        ...filters,
        query,
        category,
        catalogueId,
        catalogues: taxonomy.catalogues,
        fullText: full_text,
        limit
      }
    );
    const scope = category
      ? ` in ${category}`
      : catalogueId
        ? ` in catalogue ${catalogueId}`
        : "";
    const authoringResult = {
      ...result,
      matches: result.matches.map(({ source, ...match }) => match)
    };
    return success(
      `Found ${result.matches.length} puzzle match${result.matches.length === 1 ? "" : "es"}${scope}.`,
      authoringResult
    );
  })));

  if (referencePilot) {
    server.registerTool("plan_puzzle_references", {
      title: "Plan puzzle references",
      description:
        "Optional read-only lookup of what Concept Clusters already knows about a topic or source: where published " +
        "puzzles and your drafts cite it, which filed sources match, and nearby puzzles. Search by topic words, title, " +
        "author, DOI, URL, or citekey; each word matches separately and results rank by how many words they contain. " +
        "Category and subcategory narrow coverage and can be used alone. This does not discover new sources: find " +
        "books and papers with the portal's holdings find_work and corpus search_corpus, then file one with " +
        "file_zotero_reference. Citation links are inferred from text and need review. This tool never files a " +
        "Zotero item or changes a puzzle; it rebuilds its own citation index when publishing has outdated it.",
      inputSchema: z.object({
        query: z.string().optional(),
        category: z.string().min(1).optional(),
        subcategory: z.string().min(1).optional(),
        limit: z.number().int().min(1).max(25).optional()
      }),
      annotations: READ_ONLY
    }, tracked("plan_puzzle_references", safe(async ({
      query = "", category = null, subcategory = null, limit = 10
    }) => {
      if (!query.trim() && !category && !subcategory) {
        throw new Error("Provide a query, category, or subcategory");
      }
      const taxonomy = await taxonomyContext();
      const categoryId = category
        ? categoryIdFor(category, taxonomy.categoryRegistry) : null;
      const drafts = await ownerDrafts();
      const puzzles = mergeAuthoringSearchPuzzles({
        publishedRows: taxonomy.publishedPuzzles,
        drafts,
        categoryRegistry: taxonomy.categoryRegistry
      });
      const words = queryWords(query);
      // Nearby puzzles: the shared puzzle search runs once per word over the
      // full match set, and a puzzle ranks by how many distinct words it
      // matched; the limit applies only after that ranking.
      const nearbyById = new Map();
      for (const word of words) {
        const result = searchAuthoringPuzzles(puzzles, taxonomy.categoryRegistry, {
          query: word, category: categoryId, subcategory, limit: Infinity
        });
        for (const { source, ...match } of result.matches) {
          const entry = nearbyById.get(match.id);
          if (entry) entry.matchedWords.push(word);
          else nearbyById.set(match.id, { ...match, matchedWords: [word] });
        }
      }
      const nearbyPuzzles = [...nearbyById.values()]
        .sort((left, right) => right.matchedWords.length - left.matchedWords.length)
        .slice(0, limit);
      // Rebuild a stale usage index before reading it.
      const usageIndex = await referencePilot.freshUsageStatus();
      const [sources, usage] = await Promise.all([
        words.length ? referencePilot.searchSources({ query, limit }) : [],
        referencePilot.searchUsage({ query, category: categoryId, subcategory, limit })
      ]);
      const draftCitationUsage = [];
      for (const draft of drafts) {
        const document = draft.document;
        if (!document) continue;
        const authoredCategories = Array.isArray(document.categories) && document.categories.length
          ? document.categories : [document.category];
        const topics = [...new Set(authoredCategories
          .map(value => categoryIdFor(value, taxonomy.categoryRegistry))
          .filter(Boolean))].map((categoryId, index) => ({
          categoryId,
          subcategoryId: subcategoryIdForPuzzle(
            document, categoryId, taxonomy.categoryRegistry
          ),
          isPrimary: index === 0
        }));
        if (categoryId && !topics.some(topic => topic.categoryId === categoryId
            && (!subcategory || topic.subcategoryId === subcategory))) continue;
        if (!categoryId && subcategory && !topics.some(topic => topic.subcategoryId === subcategory)) continue;
        const citations = [
          ...(Array.isArray(document.info?.citations) ? document.info.citations : []),
          ...(Array.isArray(document.learningIntroduction?.citations)
            ? document.learningIntroduction.citations : [])
        ];
        for (const [citationIndex, citation] of citations.entries()) {
          if (!citation || typeof citation !== "object" || Array.isArray(citation)) continue;
          const hits = words.length
            ? matchedWords([citation.title, citation.author, citation.url, citation.doi], words)
            : [];
          if (words.length && !hits.length) continue;
          draftCitationUsage.push({
            draftId: draft.draftId,
            puzzleId: draft.puzzleId,
            puzzleTitle: draft.title || document.title,
            citationIndex,
            citation,
            topics,
            matchStatus: "draft_unlinked",
            ...(words.length ? { matchedWords: hits } : {})
          });
        }
      }
      draftCitationUsage.sort((left, right) =>
        (right.matchedWords?.length || 0) - (left.matchedWords?.length || 0));
      const output = {
        query,
        ...(words.length ? { queryWords: words } : {}),
        filters: { category: categoryId, subcategory },
        mirroredSources: sources.map(({
          id, currentRevision, contentHash, createdAt, updatedAt, capturedAt, ...candidate
        }) => candidate),
        citationUsage: usage.map(({ sourceId, ...observation }) => observation),
        draftCitationUsage: draftCitationUsage.slice(0, limit),
        usageIndex,
        nearbyPuzzles,
        interpretation: "Everything here is already in Concept Clusters: mirroredSources are sources filed in its " +
          "Zotero collection, citationUsage and draftCitationUsage are where puzzles cite them, and nearbyPuzzles " +
          "overlap the topic. Results match any query word and rank by matchedWords; a single-word hit is weak " +
          "evidence. Published citation links are inferred from inline metadata; ambiguous and unmatched entries " +
          "are not exact source reuse. Nearby puzzles require content review before judging coverage. To find new " +
          "sources, including owned books not yet in Zotero, use holdings find_work and corpus search_corpus."
      };
      return success("Reference planning results.", output);
    })));

    server.registerTool("file_zotero_reference", {
      title: "File selected Zotero reference",
      description:
        "Explicitly file one selected Zotero item, DOI, URL, ISBN, or BibTeX @book entry in the Concept Clusters " +
        "collection and mirror its assigned citekey and metadata in Postgres. Provide exactly one identifier. " +
        "An ISBN resolves through Open Library and Google Books, so check the returned citation against the book. " +
        "A BibTeX entry is filed from its own metadata with no lookup: a book already in the collection " +
        "(same ISBN, else same title, first author, and year) is reused, and a new item gets the entry's key " +
        "or the first free key after it. Returns the assigned citekey. " +
        "This does not change a puzzle or publish a citation.",
      inputSchema: z.object({
        zotero_item_key: z.string().regex(/^[A-Z0-9]{8}$/).optional(),
        doi: z.string().min(1).optional(),
        url: z.string().url().optional(),
        isbn: z.string().min(1).optional(),
        bibtex: z.string().min(1).optional()
      }),
      annotations: WRITE
    }, tracked("file_zotero_reference", safe(async ({ zotero_item_key, doi, url, isbn, bibtex }) => {
      if ([zotero_item_key, doi, url, isbn, bibtex].filter(Boolean).length !== 1) {
        throw new Error("Provide exactly one Zotero item key, DOI, URL, ISBN, or BibTeX entry");
      }
      const filed = zotero_item_key ? await referencePilot.fileItem(zotero_item_key)
        : bibtex ? await referencePilot.fileBibtex(bibtex)
          : await referencePilot.fileSource({ doi, url, isbn });
      return success("Filed the selected Zotero reference in the Concept Clusters collection.", filed);
    })));
  }

  server.registerTool("list_categories", {
    title: "List categories",
    description: "List the subject taxonomy from D1 category-editor working copies and published rows. Without domain: " +
      "a compact index of every category (name, slug, domain, registration, puzzle counts, subcategory ids) plus the " +
      "domains, enough to choose a category. needsCopy and subcategoriesNeedingCopy mark subjects with no blurb yet. " +
      "With domain: that domain's categories in full (blurbs, links, and per-subcategory titles and counts). " +
      "get_category returns one category and its document. A published D1 category document is registered even when " +
      "no puzzle references it yet. Git, including puzzles/categories.js, is not a runtime fallback.",
    inputSchema: z.object({
      domain: z.string().min(1).optional()
        .describe("Domain id or title; returns that domain's categories in full.")
    }),
    annotations: READ_ONLY
  }, tracked("list_categories", safe(async ({ domain = null } = {}) => {
    const taxonomy = await taxonomyContext();
    const categories = listCategorySummaries({
      contentService: null,
      puzzles: await authoringPuzzles({ categoryRegistry: taxonomy.categoryRegistry }),
      publishedCategories: taxonomy.publishedCategories,
      categoryDrafts: taxonomy.categoryDrafts,
      includeGit: false,
      registeredPuzzles: taxonomy.publishedPuzzles
        .map(row => row.document)
        .filter(Boolean),
      registrationMode: CATEGORY_REGISTRATION_MODES.PUBLISHED_DOCUMENT
    });
    const domains = Object.entries(DOMAINS)
      .map(([id, entry]) => ({ id, title: entry.title }))
      .sort((left, right) => left.title.localeCompare(right.title));
    if (domain) {
      const wanted = domain.trim().toLowerCase();
      const match = domains.find(entry =>
        entry.id === wanted || entry.title.toLowerCase() === wanted);
      if (!match) {
        throw new Error(`Unknown domain: ${domain}. Domains: ${domains.map(entry => entry.id).join(", ")}.`);
      }
      const inDomain = categories.filter(category => category.domain === match.id);
      return success(
        `Found ${inDomain.length} categories in ${match.title}.`,
        { domain: match, categories: inDomain }
      );
    }
    const hasText = info => typeof info === "string"
      ? !!info.trim() : !!(typeof info?.text === "string" && info.text.trim());
    const compact = categories.map(({ info, subcategories = [], ...category }) => {
      const missing = subcategories.filter(sub => !hasText(sub.info)).map(sub => sub.id);
      return {
        ...category,
        subcategories: subcategories.map(sub => sub.id),
        ...(hasText(info) ? {} : { needsCopy: true }),
        ...(missing.length ? { subcategoriesNeedingCopy: missing } : {})
      };
    });
    return success(
      `Found ${categories.length} categories in ${domains.length} domains. Pass domain for full detail.`,
      { categories: compact, domains }
    );
  })));

  server.registerTool("get_category", {
    title: "Get category",
    description: "Return one D1 category's navigation metadata, subcategories, and puzzle counts, plus the published or working-copy document. Its title, domain, and subcategories come from terminology-mcp; update_subject_copy writes its player copy. A category-editor publication is authoritative even when Git has no matching entry. Name may be the display title or stable category id.",
    inputSchema: z.object({ name: z.string().min(1) }),
    annotations: READ_ONLY
  }, tracked("get_category", safe(async ({ name }) => {
    const taxonomy = await taxonomyContext();
    const category = getMergedCategory({
      contentService: null,
      puzzles: await authoringPuzzles({ categoryRegistry: taxonomy.categoryRegistry }),
      name,
      publishedCategories: taxonomy.publishedCategories,
      categoryDrafts: taxonomy.categoryDrafts,
      includeGit: false,
      registeredPuzzles: taxonomy.publishedPuzzles
        .map(row => row.document)
        .filter(Boolean),
      registrationMode: CATEGORY_REGISTRATION_MODES.PUBLISHED_DOCUMENT
    });
    const document = categoryInputDocument({
      name,
      contentService: null,
      publishedCategories: taxonomy.publishedCategories,
      categoryDrafts: taxonomy.categoryDrafts,
      includeGit: false,
      registeredPuzzles: taxonomy.publishedPuzzles
        .map(row => row.document)
        .filter(Boolean)
    });
    return success(`Loaded category ${name}.`, {
      category,
      ...(document ? { document } : {})
    });
  })));

  server.registerTool("get_puzzle", {
    title: "Get puzzle",
    description: "Return one puzzle's current published authoring document.",
    inputSchema: z.object({ puzzle_id: z.string().min(1) }),
    annotations: READ_ONLY
  }, tracked("get_puzzle", safe(async ({ puzzle_id }) => success(`Loaded ${puzzle_id}.`, {
    puzzleId: puzzle_id,
    document: await publishedPuzzleDocument(puzzle_id, await categoryRegistry())
  }))));

  server.registerTool("get_catalogue", {
    title: "Get catalogue",
    description: "Return one catalogue document. Prefers your D1 working copy, then the D1 published row. Git is not a runtime fallback. Ordinary catalogues return update_catalogue's input shape; meta catalogues return update_meta_catalogue's input shape.",
    inputSchema: z.object({ catalogue_id: z.string().min(1) }),
    annotations: READ_ONLY
  }, tracked("get_catalogue", safe(async ({ catalogue_id }) => {
    requireD1ContentDocuments("catalogue reads");
    const loaded = await loadCatalogueDocument({
      contentDocuments,
      contentService: null,
      actor,
      catalogueId: catalogue_id,
      allowGitFallback: false
    });
    return success(`Loaded catalogue ${catalogue_id}.`, {
      catalogueId: catalogue_id,
      source: loaded.source,
      ...(loaded.revision != null ? { revision: loaded.revision } : {}),
      document: catalogueInputDocument(loaded.document)
    });
  })));

  server.registerTool("list_catalogues", {
    title: "List catalogues",
    description: "List curated catalogues with titles and entry counts, including D1 working copies and published rows. Call this before create_catalogue to check whether a suitable catalogue already exists, and before get_catalogue if the exact id isn't already known.",
    inputSchema: z.object({}),
    annotations: READ_ONLY
  }, tracked("list_catalogues", safe(async () => {
    const taxonomy = await taxonomyContext();
    const catalogues = listMergedCatalogues({
      contentService: null,
      publishedCatalogues: taxonomy.publishedCatalogues,
      catalogueDrafts: taxonomy.catalogueDrafts,
      includeGit: false
    }).map(catalogueSummaryOf);
    return success(`Found ${catalogues.length} catalogues.`, { catalogues });
  })));

  server.registerTool("get_authoring_guidance", {
    title: "Get authoring guidance",
    description: "Return profile-neutral complete guidance when phase is omitted, or focused guidance for the core, review, pedagogy, lesson, classification, or publication pass over one accumulating draft. Set profile=vocabulary-context or profile=trivia-quiz to select only that profile's compact overview or focused brief; omit puzzleKind for the default topic-based type and set it only for a specialized authored type. Profiles are independent of category and do not append rules to generic guidance or change the write domain. Taxonomy claims must come from list_categories/get_category, which read D1; do not use Git category files as a live source.",
    inputSchema: authoringPhaseSchema,
    annotations: READ_ONLY
  }, tracked("get_authoring_guidance", safe(async ({ phase, profile }) => success(
    `Loaded ${phase} authoring guidance.`,
    authoringGuidanceResult(phase, contentService.guidance, profile)
  ))));

  server.registerTool("get_authoring_schema", {
    title: "Get authoring schema",
    description:
      "Return the complete versioned JSON Schema when phase is omitted, or a focused field projection for the core, review, pedagogy, lesson, classification, or publication pass. Set profile=vocabulary-context or profile=trivia-quiz to select focused guidance; the canonical document schema includes the authored puzzleKind field, and category does not select the profile. Phase projections preserve omitted fields and are not standalone replacement schemas.",
    inputSchema: authoringPhaseSchema,
    annotations: READ_ONLY
  }, tracked("get_authoring_schema", safe(async ({ phase, profile }) => success(
    `Loaded ${phase} simplified puzzle authoring schema v${SIMPLIFIED_PUZZLE_SCHEMA_VERSION}.`,
    simplifiedPuzzleSchemaResult(phase, profile)
  ))));

  server.registerTool("get_workflow_guidance", {
    title: "Get workflow guidance",
    description:
      "Return the steps for one workflow. A new topic puzzle starts with topic=puzzle-inventory, before any draft; that " +
      "response says when to call puzzle-split and puzzle-fit. topic=puzzle-review covers reviewing an existing puzzle, " +
      "from choosing it to recording the review. topic=catalogue covers catalogue and category authoring. " +
      "Request a topic only when entering that workflow. Design judgment and vocabulary-context or trivia-quiz puzzles " +
      "are in get_authoring_guidance.",
    inputSchema: authoringWorkflowTopicSchema,
    annotations: READ_ONLY
  }, tracked("get_workflow_guidance", safe(async ({ topic }) => success(
    `Loaded ${topic} workflow guidance.`,
    authoringWorkflowGuidanceResult(topic)
  ))));

  server.registerTool("check_puzzle_inventory", {
    title: "Check puzzle inventory",
    description:
      "Check a topic puzzle's concept inventory before any draft exists. Pass the whole inventory in the shape " +
      "get_workflow_guidance describes under topic=puzzle-inventory. blocking lists what must be fixed: a distinction " +
      "with no job, terms, or source; a term filed twice; missing exclusions; a connection with no reason. sizing says " +
      "whether the map fits one board, and nextStep names the next call. Equal and unequal term counts both pass. " +
      "An inventory that passes is kept under its id, replacing an earlier check of the same id, and " +
      "create_puzzle_draft attaches it to the puzzle. It changes no puzzle.",
    inputSchema: z.object({ inventory: documentSchema }),
    annotations: KEEP
  }, tracked("check_puzzle_inventory", safe(async ({ inventory }, ctx) => {
    const report = puzzleInventoryReport(inventory);
    if (!report.ok) {
      return success(`The inventory has ${report.blocking.length} blocking gaps.`, { ...report, kept: false });
    }
    // Keeping the record is for later review, so a failure never fails the check.
    let kept = false;
    try {
      if (await repositorySupports(draftRepository, "keepPuzzleInventory")) {
        await draftRepository.keepPuzzleInventory({
          inventoryId: inventory.id.trim(),
          construction: constructionRecord(inventory, mcpClientInfo(ctx, server)),
          actor
        });
        kept = true;
      }
    } catch (error) {
      console.warn(`Could not keep inventory ${inventory.id}: ${error?.message || error}`);
    }
    return success(
      kept
        ? `The inventory is complete and kept as ${inventory.id.trim()}.`
        : "The inventory is complete. It could not be kept with the puzzle, so keep it in the conversation.",
      { ...report, kept }
    );
  })));

  server.registerTool("create_puzzle_draft", {
    title: "Create puzzle draft",
    description:
      "Create a private durable draft from a supplied complete document or a minimal skeleton. The server canonicalizes the supplied document before assigning revision 1; no follow-up normalization save is needed. Before creating a new topic puzzle (no puzzleKind), write its concept inventory (get_workflow_guidance with topic=puzzle-inventory) and run check_puzzle_inventory. The checked inventory with the same id as the draft is attached to it; pass inventory_id when the inventory has another id, as when one inventory became several boards. A complete simplified puzzle may then be saved in this one call; get_authoring_schema and phased guidance are optional. This input is deliberately permissive because drafts may also be incomplete. Set seed_from_published=true with puzzle_id to copy a published D1 snapshot into a working copy without overwriting an existing draft. Git is not a runtime fallback. " + WRITE_RECEIPT + " " + RECOVER_AFTER_WRITE_ERROR,
    inputSchema: z.object({
      draft_id: draftIdSchema.optional(),
      document: documentSchema.optional(),
      puzzle_id: draftIdSchema.optional(),
      title: z.string().min(1).optional(),
      category: z.string().min(1).optional(),
      seed_from_published: z.boolean().optional(),
      inventory_id: z.string().trim().min(1).optional(),
      base_commit_sha: z.string().min(7).optional()
    }).superRefine((value, ctx) => {
      if (value.seed_from_published) {
        if (value.document) {
          ctx.addIssue({
            code: "custom",
            path: ["document"],
            message: "omit document when seed_from_published is true"
          });
        }
        if (!value.draft_id && !value.puzzle_id) {
          ctx.addIssue({
            code: "custom",
            path: ["puzzle_id"],
            message: "puzzle_id or draft_id is required when seed_from_published is true"
          });
        }
        if (value.inventory_id) {
          ctx.addIssue({
            code: "custom",
            path: ["inventory_id"],
            message: "omit inventory_id when seed_from_published is true; a published puzzle keeps its own inventory"
          });
        }
        return;
      }
      if (value.document) return;
      for (const key of ["puzzle_id", "title", "category"]) {
        if (!value[key]) ctx.addIssue({
          code: "custom",
          path: [key],
          message: `${key} is required when document is omitted`
        });
      }
    }),
    annotations: CREATE
  }, tracked("create_puzzle_draft", safe(async (args, ctx) => {
    if (args.seed_from_published) {
      const puzzleId = args.draft_id || args.puzzle_id;
      const { draft, created } = await openPuzzleWorkingCopy({
        getDraft: id => draftRepository.get({ draftId: id, actor }),
        createDraft: ({ draftId, document, seededFromPublished, basePublishedRevision }) =>
          draftRepository.create({
            draftId,
            document,
            actor,
            seededFromPublished,
            basePublishedRevision,
            baseCommitSha: args.base_commit_sha || null
          }),
        contentDocuments,
        contentService,
        allowGitFallback: false,
        categoryRegistry: await categoryRegistry(),
        puzzleId
      });
      const draftId = draft.draftId || puzzleId;
      return success(
        created
          ? `Opened working copy ${draftId} from the published snapshot.`
          : `Working copy ${draftId} already exists.`,
        {
          draft: draftWriteReceipt(draft),
          created
        }
      );
    }
    assertNoAgentProtectedFields(args.document, "MCP puzzle document");
    // A freshly-built skeleton (no args.document) is always the simplified
    // shape and always temporarily invalid (empty clusters/bridges) -- no
    // point normalizing it, it stores unchanged either way.
    const liveCategoryRegistry = await categoryRegistry();
    const { document, normalization } = documentForDraftStore(
      args.document,
      () => contentService.createPuzzleSkeleton({
        id: args.puzzle_id,
        title: args.title,
        category: args.category
      }),
      { categoryRegistry: liveCategoryRegistry }
    );
    if (!document) {
      throw new Error(
        "JSON-LD is not accepted for drafts. Use the simplified format. JSON-LD is interchange-only."
      );
    }
    // Both identities matter: the draft row id is what the drafts list and the
    // admin URL key on, and document.id is what a later Publish writes to.
    for (const candidate of new Set([args.draft_id, document.id].filter(Boolean))) {
      await assertPuzzleIdIsUnpublished(candidate);
    }
    const construction = await keptInventoryFor(args.inventory_id, args.draft_id || document.id);
    const settled = settleAgentPresentationColors(document, null);
    const { document: stamped, stampRecords } = await stampDocumentAssistanceFromMcp(settled, {
      ctx,
      server,
      actor,
      role: "drafted",
      stampService,
      log: stampLog("create_puzzle_draft", args.draft_id || settled?.id, settled)
    });
    const draftId = args.draft_id || stamped.id;
    const draft = await draftRepository.create({
      draftId,
      document: stamped,
      actor,
      baseCommitSha: args.base_commit_sha || null,
      ...(construction ? { construction } : {})
    });
    await persistStampRecords(stampRecords, draftId);
    return success(`Created draft ${draftId}.` + storedInconsistencyNote(normalization), {
      draft: draftWriteReceipt(draft),
      inventoryId: construction?.inventory?.id ?? null,
      ...(normalization && !normalization.document
        ? { normalization: { applied: false, errors: normalization.errors } }
        : {})
    });
  })));

  server.registerTool("get_puzzle_draft", {
    title: "Get puzzle draft",
    description:
      "Return a private draft's current state. The complete domain includes layout and is large; " +
      "a focused pass passes domain=content, domain=pedagogy, domain=lesson, or domain=classification. " +
      "The default complete domain " +
      "includes all agent-authored puzzle content, classification, pedagogy, and the lesson; request content, " +
      "classification, pedagogy, or lesson to receive only that write domain. " +
      "domain=construction is read-only and for reviews: the concept inventory the puzzle was made from, and the " +
      "terms the board dropped, added, or moved since. Pedagogy includes content " +
      "and classification as read-only context. The lesson includes the subject as read-only context and " +
      "writes the learning introduction plus info.citations. Content and classification include the other as " +
      "read-only context where a pass needs it. " +
      "Protected attribution/editorial and system metadata are omitted from all " +
      "agent-facing document projections.",
    inputSchema: z.object({
      draft_id: draftIdSchema,
      domain: draftReadDomainSchema
    }),
    annotations: READ_ONLY
  }, tracked("get_puzzle_draft", safe(async ({ draft_id, domain = "complete" }) => {
    const stored = await draftRepository.get({ draftId: draft_id, actor });
    if (domain === CONSTRUCTION_DOMAIN) {
      const construction = stored.construction ?? null;
      return success(
        construction
          ? `Loaded the construction record of draft ${draft_id}.`
          : `Draft ${draft_id} has no construction record.`,
        {
          draft: { draftId: stored.draftId, revision: stored.revision, domain, construction },
          boardChanges: construction
            ? compareInventoryWithBoard(construction.inventory, stored.document)
            : null
        }
      );
    }
    const registry = await categoryRegistry();
    const draft = domain === "complete"
      ? draftForMcp(stored, { categoryRegistry: registry })
      : draftForMcpDomain(stored, domain, { categoryRegistry: registry });
    // Same non-blocking flag validate_puzzle_draft surfaces, so a caller
    // that only ever reads a draft (never explicitly validates it) still
    // sees a stale-storage-shape draft worth saving to lock in.
    const { flags } = withStorageCanonicalizeFlags(stored.document, {}, {
      categoryRegistry: registry,
      domainCitations: stored.domainCitations ?? null
    });
    const waiverRequests = await repositorySupports(draftRepository, "listBoardLimitWaiverRequests")
      ? await draftRepository.listBoardLimitWaiverRequests({ draftId: draft_id, actor })
      : [];
    return success(`Loaded draft ${draft_id} revision ${draft.revision}.`, {
      draft,
      flags,
      boardLimitWaivers: boardLimitWaiverSummary(stored.document, waiverRequests)
    });
  })));

  server.registerTool("request_board_limit_waiver", {
    title: "Request a board limit waiver",
    description:
      "Request human review for a supported numerical board-limit exception. Choose a waiver_type from the registered types reported by get_puzzle_draft and identify its target_id. Explain why the exception is needed. The server records the target's current size; callers cannot choose a limit. A grant allows that target up to the approved size; which terms fill it does not matter. When the client supports it, the person is asked to approve or decline in the chat and the result says which; otherwise the request stays pending for the draft review page. Never treat a chat message as approval: only this tool's result reports a decision. This does not publish the puzzle.",
    inputSchema: z.object({
      draft_id: draftIdSchema,
      expected_revision: z.number({ error: EXPECTED_REVISION_CONTRACT }).int().positive(),
      waiver_type: z.enum([...BOARD_LIMIT_WAIVER_TYPES]),
      target_id: z.string().min(1),
      reason: z.string().trim().min(1).max(2000)
    }),
    annotations: WRITE
  }, tracked("request_board_limit_waiver", safe(async ({
    draft_id, expected_revision, waiver_type, target_id, reason
  }, ctx) => {
    if (!await repositorySupports(draftRepository, "requestBoardLimitWaiver")) {
      throw new Error("This draft repository does not support board limit waiver requests.");
    }
    // Idempotent: a retry carrying the user's answer finds the same request.
    const request = await draftRepository.requestBoardLimitWaiver({
      draftId: draft_id,
      expectedRevision: expected_revision,
      waiverType: waiver_type,
      targetId: target_id,
      reason,
      actor
    });
    const reviewLink = draftReviewBaseUrl
      ? ` A person can decide it on the draft review page: ${draftReviewBaseUrl}/${encodeURIComponent(draft_id)}`
      : " A person can decide it on the draft review page.";
    const pending = note => success(
      `Requested human review for ${waiver_type} at ${target_id}.${note} The request does not grant the waiver; continue drafting while it is reviewed.${reviewLink}`,
      { request }
    );

    const mode = chatApprovalMode(ctx, server.server);
    if (!mode || !await repositorySupports(draftRepository, "decideBoardLimitWaiver")) {
      return pending("");
    }
    const draft = await draftRepository.get({ draftId: draft_id, actor });
    const form = waiverApprovalForm(draft.document, request);
    let answer;
    if (mode === "input-required") {
      answer = inputResponse(ctx.mcpReq.inputResponses, WAIVER_DECISION_KEY);
      if (answer.kind === "missing") {
        return inputRequired({ inputRequests: { [WAIVER_DECISION_KEY]: inputRequired.elicit(form) } });
      }
    } else {
      try {
        answer = { kind: "elicit", ...await ctx.mcpReq.elicitInput({ mode: "form", ...form }) };
      } catch {
        return pending("");
      }
    }
    if (answer.kind !== "elicit" || answer.action === "cancel") {
      return pending(" The person dismissed the in-chat prompt, so it is still pending.");
    }

    // The answer came from the client's own prompt to its user, never from
    // tool arguments, so the agent cannot supply it. The session owner is the
    // person who signed in (Cloudflare Access or the local terminal).
    const decision = answer.action === "accept" ? "granted" : "declined";
    const typed = typeof answer.content?.note === "string" ? answer.content.note.trim() : "";
    const decided = await draftRepository.decideBoardLimitWaiver({
      draftId: draft_id,
      requestId: request.id,
      decision,
      expectedRevision: expected_revision,
      actor,
      note: [typed, `Decided in chat (${clientTitle(ctx, server.server)}).`].filter(Boolean).join(" ")
    });
    return success(
      decision === "granted"
        ? `The person approved the ${waiver_type} waiver for ${target_id} in chat. Draft is now revision ${decided.revision}; use that as expected_revision for the next save.`
        : `The person declined the ${waiver_type} waiver for ${target_id} in chat.${typed ? ` Their note: ${typed}` : ""} Restructure the board to stay within the ordinary limit.`,
      { decision, revision: decided.revision }
    );
  })));

  server.registerTool("save_puzzle_draft", {
    title: "Save puzzle draft",
    description:
      "Every save requires expected_revision, copied from draft.revision on the latest create_puzzle_draft, get_puzzle_draft, or save_puzzle_draft result for this draft_id. A draft that has never been created uses create_puzzle_draft. " +
      "Replace the complete agent-authored document, or write only the requested agent domain, using optimistic revision matching. Phased guidance is optional and no server approval is required for a draft save. Every focused domain save (domain=content, domain=pedagogy, domain=lesson, domain=classification) is a JSON Merge Patch (RFC 7396) over that domain: send only the fields you change; omitted fields are kept, null removes a field, and objects merge. Lists of identified items merge item by item, as in a Kubernetes strategic merge patch: clusters match by id (or name), bridges by id (or term), lenses, lens options, and relatedPuzzles entries by id, and info.citations by url or by author, title, and year (stored per domain on content_json and lesson_json and unioned at read time). A list entry patches the item it names, an unknown one is appended, and items left out are kept. Remove an item with {\"id\": \"...\", \"$patch\": \"delete\"} (or url / author+title+year on info.citations); put {\"$patch\": \"replace\"} in a list to replace that domain's list whole, for example to reorder. Every other list (terms, tags, categories, links, lens targets) replaces whole. When a patch moves a term off a cluster, that term's termInfo note goes too unless the patch sets it. Every domain save response lists what it removed in `cleared` (fields, list items such as clusters[beta] or clusters[alpha].seeds[two], and fields inside kept items) and, in `kept`, keyed items left in place although the patch named most of their list. With domain=content, domain=classification, domain=pedagogy, or domain=lesson, the server updates that domain column only and defers rewriting the materialized document cache (document_stale); other domains and protected attribution/editorial metadata are preserved and cannot be supplied by an agent. The first save of a draft that predates classification rewrites the content, pedagogy, and classification columns together so category fields are not stored twice. A lesson still stored on the pedagogy column moves to lesson_json on the next save. Pedagogy receives content and classification as read-only context. The lesson receives the subject (plus any board citations) as read-only context. The complete-document path remains available for clients that edit all authored content at once, but protected metadata is hidden and preserved. This input remains permissive so invalid intermediate documents can be saved. This tool does not publish a puzzle. A person publishes the working copy, and that publish is what players see. Set repair=true on complete or content saves to mechanically fix termInfo keys and seeds that only differ from a real term by stray/escaped quote characters (a common JSON-drafting mistake, flagged by validate_puzzle_draft as [escaped-quote]) before saving; repair is not accepted for classification, pedagogy, or lesson saves because it is content-domain-only. The response always echoes every change made under `repair`, never silently. Content owns a bridge's term, clusters, fact, and info; pedagogy owns relationKind, direction, idealTerms, and conceptId; idealTerms is a map, a merge patch keeps keys the patch does not mention, and after retargeting a bridge a pedagogy save must set each stale cluster id to null. " + WRITE_RECEIPT + " " + RECOVER_AFTER_WRITE_ERROR,
    inputSchema: puzzleDraftSaveSchema({
      draft_id: draftIdSchema,
      expected_revision: z.number({ error: EXPECTED_REVISION_CONTRACT }).int().positive().describe(
        EXPECTED_REVISION_CONTRACT
      ),
      document: documentSchema,
      domain: authoringDomainSchema,
      repair: z.boolean().optional()
    }),
    annotations: WRITE
  }, tracked("save_puzzle_draft", safe(async ({
    draft_id,
    expected_revision,
    document,
    domain = "complete",
    repair
  }, ctx) => {
    assertNoAgentProtectedFields(document, "MCP puzzle document");
    if (domain !== "complete" && domain !== "content" && repair) {
      throw new Error(
        "repair=true is only supported for complete or content domain saves"
      );
    }
    let previousDocument = null;
    let nextDomainCitations = null;
    let cleared = [];
    let kept = [];
    const repairedInput = repair
      ? repairEscapedQuotes(document)
      : { document, changes: [] };
    if (domain !== "complete") {
      const previous = await draftRepository.get({ draftId: draft_id, actor });
      previousDocument = documentForEditor(previous.document);
      ({ document, domainCitations: nextDomainCitations, cleared, kept } = applyAuthoredDomainPatch(
        previousDocument,
        domain,
        repairedInput.document,
        { domainCitations: previous.domainCitations ?? null }
      ));
    } else {
      previousDocument = (await draftRepository.get({ draftId: draft_id, actor })).document;
    }
    const repaired = {
      document: domain === "complete" ? repairedInput.document : document,
      changes: repairedInput.changes
    };
    const liveCategoryRegistry = await categoryRegistry();
    const { document: stored, normalization } = documentForDraftStore(
      repaired.document,
      null,
      { categoryRegistry: liveCategoryRegistry }
    );
    if (!stored) {
      throw new Error(
        "JSON-LD is not accepted for drafts. Use the simplified format. JSON-LD is interchange-only."
      );
    }
    // Diff against what's actually on the row today so a trivial save (a
    // one-field fix, a metadata tweak) doesn't auto-credit the caller, while
    // a real drafting/pedagogy pass does -- see stampDocumentAssistanceFromMcp
    // for why this can't just be "every MCP save credits" or "no MCP save
    // ever credits". Best-effort: any failure here (e.g. draft not found)
    // is left for draftRepository.save below to raise as the real error.
    let substantial = false;

    try {
      const previous = previousDocument
        ? { document: previousDocument }
        : await draftRepository.get({ draftId: draft_id, actor });
      previousDocument = previous.document;
      substantial = isSubstantialChange(creditableChangeScore(previous.document, stored));
    } catch {
      // Ignore -- save() re-validates the draft and revision authoritatively.
    }
    // Identity is write-once, declared in the field-ownership map rather than
    // checked by hand here. A domain save is already covered inside
    // applyAuthoredDomain; this catches the complete-document save, which
    // does not go through it.
    assertNoWriteOnceDrift(previousDocument, stored, "MCP puzzle document");
    const retained = settleAgentPresentationColors(
      retainMcpExcludedMetadata(stored, previousDocument),
      previousDocument
    );
    const { document: stamped, stampRecords } = await stampDocumentAssistanceFromMcp(retained, {
      ctx,
      server,
      actor,
      role: "edited",
      substantial,
      domain,
      stampService,
      pendingStamps: await pendingStampsFor(draft_id),
      log: stampLog("save_puzzle_draft", draft_id, stored)
    });
    let draft;
    if (domain !== "complete" && await repositorySupports(draftRepository, "saveDomain")) {
      const projection = projectAuthoredDocument(stamped, domain, {
        domainCitations: nextDomainCitations
      }).document;
      draft = await draftRepository.saveDomain({
        draftId: draft_id,
        domain,
        projection,
        provenance: stamped.provenance,
        expectedRevision: expected_revision,
        actor
      });
    } else {
      draft = await draftRepository.save({
        draftId: draft_id,
        expectedRevision: expected_revision,
        document: stamped,
        actor
      });
    }
    await persistStampRecords(stampRecords, draft_id);
    const repairNote = repair && repaired.changes.length > 0
      ? ` Repaired ${repaired.changes.length} escaped-quote mistake${repaired.changes.length === 1 ? "" : "s"} (see \`repair.changes\`).`
      : "";
    const clearedNote = cleared.length
      ? ` This save removed ${cleared.join(", ")} (see \`cleared\`).`
      : "";
    const keptNote = kept.length
      ? ` Kept ${kept.join(", ")}: leaving an item out of a keyed list keeps it. ` +
        "Send that item with \"$patch\": \"delete\" to remove it (see `kept`)."
      : "";
    return success(
      `Saved draft ${draft_id}; current revision is ${draft.revision}.` +
        storedInconsistencyNote(normalization) + repairNote + clearedNote + keptNote,
      {
        ...(domain !== "complete" ? { cleared, kept } : {}),
        draft: draftWriteReceipt(draft),
        ...(!normalization.document
          ? { normalization: { applied: false, errors: normalization.errors } }
          : {}),
        ...(repair ? { repair: { applied: repaired.changes.length > 0, changes: repaired.changes } } : {})
      }
    );
  })));

  server.registerTool("reassign_puzzle_classifications", {
    title: "Reassign puzzle classifications",
    description:
      "Write the classification projection for many puzzles in one call. Each assignment sets category, and optionally categories and subcategories, for one puzzle id. Existing tags and level are kept. The server opens a working copy from the published row when this owner has none, then saves domain=classification. Lenses and the board are left unchanged. One bad assignment does not hide the others: the result lists each puzzle id with ok or errors. ok means that classification save succeeded. Set publish_to_authoring=true to publish the shelf onto the live puzzle; the rest of that published document stays as it is. A publication failure leaves ok true and reports published false with publicationErrors. It does not Cue or Freeze. Call this tool one invocation at a time.",
    inputSchema: z.object({
      assignments: z.array(z.object({
        puzzle_id: draftIdSchema,
        category: z.string().min(1),
        categories: z.array(z.string().min(1)).optional(),
        subcategories: z.record(z.string().min(1), z.string().min(1)).optional()
      }).strict()).min(1).max(100),
      ...publishToAuthoringInput
    }),
    annotations: WRITE
  }, tracked("reassign_puzzle_classifications", safe(async ({
    assignments,
    publish_to_authoring
  }, ctx) => {
    const taxonomy = await taxonomyContext();
    const registry = taxonomy.categoryRegistry;
    const results = [];
    for (const assignment of assignments) {
      const puzzleId = assignment.puzzle_id;
      const errors = classificationAssignmentErrors(assignment, registry);
      if (errors.length) {
        results.push({ puzzle_id: puzzleId, ok: false, errors });
        continue;
      }
      try {
        const projection = canonicalClassificationProjection(assignment, registry);
        const { draft: opened } = await openPuzzleWorkingCopy({
          getDraft: id => draftRepository.get({ draftId: id, actor }),
          createDraft: ({ draftId, document, seededFromPublished, basePublishedRevision }) =>
            draftRepository.create({
              draftId,
              document,
              actor,
              seededFromPublished,
              basePublishedRevision
            }),
          contentDocuments,
          contentService,
          allowGitFallback: false,
          categoryRegistry: registry,
          puzzleId
        });
        const draftId = opened.draftId || opened.id || puzzleId;
        const previousDocument = documentForEditor(opened.document);
        const existingShelf = projectAuthoredDocument(previousDocument, "classification").document;
        if (existingShelf.tags !== undefined) projection.tags = existingShelf.tags;
        if (existingShelf.level !== undefined) projection.level = existingShelf.level;
        const nextDocument = applyAuthoredDomain(previousDocument, "classification", projection);
        // A reshelving is never authorship (CREDITED_WRITE_DOMAINS).
        const substantial = isSubstantialChange(creditableChangeScore(previousDocument, nextDocument));
        const { document: stamped, stampRecords } = await stampDocumentAssistanceFromMcp(
          nextDocument,
          {
            ctx,
            server,
            actor,
            role: "edited",
            substantial,
            domain: "classification",
            stampService,
            pendingStamps: await pendingStampsFor(draftId),
            log: stampLog("reassign_puzzle_classifications", draftId, nextDocument)
          }
        );
        let draft = await draftRepository.saveDomain({
          draftId,
          domain: "classification",
          projection: projectAuthoredDocument(stamped, "classification").document,
          provenance: stamped.provenance,
          expectedRevision: opened.revision,
          actor
        });
        await persistStampRecords(stampRecords, draftId);
        let published = null;
        let publicationErrors = null;
        if (publish_to_authoring) {
          try {
            const publication = await publishClassificationOnLivePuzzle(
              puzzleId,
              projectAuthoredDocument(draft.document, "classification").document,
              taxonomy
            );
            published = publication.published;
            publicationErrors = publication.publicationErrors;
          } catch (error) {
            publicationErrors = [error?.message || String(error)];
          }
        }
        results.push({
          puzzle_id: puzzleId,
          ok: true,
          draft_id: draft.draftId || draftId,
          revision: draft.revision,
          category: draft.document?.category,
          ...(draft.document?.categories ? { categories: draft.document.categories } : {}),
          ...(draft.document?.subcategories ? { subcategories: draft.document.subcategories } : {}),
          ...(publish_to_authoring
            ? {
              published: Boolean(published),
              ...(publicationErrors ? { publicationErrors } : {})
            }
            : {})
        });
      } catch (error) {
        results.push({
          puzzle_id: puzzleId,
          ok: false,
          errors: [error?.message || String(error)]
        });
      }
    }
    const failed = results.filter(result => !result.ok).length;
    const unpublished = results.filter(result => result.publicationErrors?.length).length;
    const summary = failed
      ? `Reassigned ${results.length - failed} of ${results.length} classifications; ${failed} failed.`
      : `Reassigned ${results.length} classifications.`;
    return success(
      unpublished ? `${summary} ${unpublished} saved but not published.` : summary,
      { results }
    );
  })));

  server.registerTool("list_puzzle_drafts", {
    title: "List puzzle drafts",
    description: "List private working-copy metadata for the authenticated owner. Optional status is leftover PR-ledger state (draft/submitted/…), not current publication state.",
    inputSchema: z.object({
      status: z.enum(["draft", "review", "submitted", "published", "archived"]).optional(),
      limit: z.number().int().min(1).max(200).default(100)
    }),
    annotations: READ_ONLY
  }, tracked("list_puzzle_drafts", safe(async ({ status, limit }) => {
    const drafts = await draftRepository.list({ actor, status: status || null, limit });
    return success(`Found ${drafts.length} drafts.`, { drafts });
  })));

  server.registerTool("delete_puzzle_draft", {
    title: "Delete puzzle draft",
    description: "Delete this owner's working copy. Does not withdraw the D1 authoring-play row.",
    inputSchema: z.object({
      draft_id: draftIdSchema
    }),
    annotations: DESTRUCTIVE
  }, tracked("delete_puzzle_draft", safe(async ({ draft_id }) => {
    await draftRepository.delete({ draftId: draft_id, actor });
    return success(`Deleted draft ${draft_id}.`, { draftId: draft_id, deleted: true });
  })));

  server.registerTool("validate_puzzle_draft", {
    title: "Validate puzzle draft",
    description: "Validate a draft's current document against the puzzle-content rules. Non-blocking flags may include a machine-readable nextStep that must be considered before treating the draft as ready.",
    inputSchema: z.object({
      draft_id: draftIdSchema
    }),
    annotations: WRITE
  }, tracked("validate_puzzle_draft", safe(async ({ draft_id }) => {
    const stored = await draftRepository.get({ draftId: draft_id, actor });
    const taxonomy = await taxonomyContext();
    const validation = withStorageCanonicalizeFlags(
      stored.document,
      await contentService.validatePuzzleDraft(stored.document, {
        categoryRegistry: taxonomy.categoryRegistry,
        knownPuzzleIds: taxonomy.puzzleIds
      }),
      {
        categoryRegistry: taxonomy.categoryRegistry,
        domainCitations: stored.domainCitations ?? null
      }
    );
    await draftRepository.recordValidation({
      draftId: draft_id,
      validation,
      actor
    });
    return success(
      validation.valid
        ? `Draft ${draft_id} is valid.`
        : `Draft ${draft_id} has ${validation.errors.length} errors.`,
      { draftId: draft_id, ...validation }
    );
  })));

  server.registerTool("check_puzzle_links", {
    title: "Check puzzle links",
    description:
      "Check every link on a puzzle. wiki: titles and English Wikipedia article URLs are asked of Wikipedia: " +
      "ok, redirect (with the title actually reached), missing, or disambiguation. Every other http(s) URL, " +
      "including citation URLs, is checked for reachability: ok, redirect (with the URL reached), missing, or " +
      "inconclusive. Inconclusive means a timeout, a non-public address, or a refusal; it does not mean the " +
      "link is wrong, and a live response is not a reading of the page. HTTP 403 is inconclusive, not missing; for a Supreme Court opinion, a Cornell LII volume/page URL can 404 while /supremecourt/text/{docket} returns 200, so prefer the URL the link checker marks ok. draft_id checks the working copy. " +
      "When that copy is only the restored review baseline, the same call checks the latest open review " +
      "proposal instead, including one stacked on a preceding proposal. puzzle_id checks the published " +
      "puzzle. The result names which document was checked. Network-dependent and separate from " +
      "validate_puzzle_draft on purpose. Redirects still work in play but the canonical target is usually " +
      "the better link.",
    inputSchema: z.object({
      draft_id: draftIdSchema.optional(),
      puzzle_id: draftIdSchema.optional()
    }).refine(value => Boolean(value.draft_id) !== Boolean(value.puzzle_id), {
      message: "provide exactly one of draft_id or puzzle_id"
    }),
    annotations: READ_ONLY
  }, tracked("check_puzzle_links", safe(async ({ draft_id, puzzle_id }) => {
    let document;
    let checkedDocument;
    let eventId = null;
    if (puzzle_id) {
      document = await publishedPuzzleDocument(puzzle_id);
      checkedDocument = "published";
    } else {
      const chosen = await documentForLinkCheck(draft_id);
      document = chosen.document;
      checkedDocument = chosen.checkedDocument;
      eventId = chosen.eventId;
    }
    const report = await checkDocumentLinks(document, { fetch: fetchImpl, store: wikiLinkStore });
    const counts = countStatuses(report.results);
    const problems = report.results.filter(result => result.status !== "ok");
    const where = checkedDocument === "proposal"
      ? `the filed review proposal (event ${eventId})`
      : checkedDocument === "published"
        ? "the published puzzle"
        : "the working copy";
    return success(linkCheckSummary(report, where), {
      ...(draft_id ? { draftId: draft_id } : { puzzleId: puzzle_id }),
      checkedDocument,
      ...(eventId == null ? {} : { eventId }),
      checked: report.checked,
      counts,
      unavailable: report.unavailable,
      wiki: { checked: report.wiki.checked, counts: countStatuses(report.wiki.results), unavailable: report.wiki.unavailable },
      web: { checked: report.web.checked, counts: countStatuses(report.web.results), unavailable: report.web.unavailable },
      problems,
      results: report.results
    });
  })));

  const agentReviewInput = z.object({
    draft_id: draftIdSchema,
    action: z.enum(["complete", "begin", "propose", "open", "note", "resolve", "reopen"]).default("complete"),
    issue_id: z.string().min(1).max(100).optional(),
    outcome: z.enum(["unchanged", "changed", "authored", "open-questions"]).optional(),
    comments: z.string().max(10_000).optional(),
    stack_on: z.boolean().optional()
  }).superRefine((input, context) => {
    const hasComments = Boolean(input.comments?.trim());
    if (input.action === "open" && input.issue_id) {
      context.addIssue({ code: "custom", path: ["issue_id"], message: "open creates the issue id; omit issue_id" });
    }
    if (["note", "resolve", "reopen"].includes(input.action) && !input.issue_id) {
      context.addIssue({ code: "custom", path: ["issue_id"], message: `${input.action} requires the issue number` });
    }
    if (!["complete", "begin", "propose"].includes(input.action) && !hasComments) {
      context.addIssue({ code: "custom", path: ["comments"], message: `${input.action} requires non-empty comments` });
    }
  });

  function presentReviewIssue(issue) {
    const presented = { ...issue, events: (issue.events || []).map(event => {
      const presentedEvent = { ...event };
      delete presentedEvent.issueId;
      return presentedEvent;
    }) };
    delete presented.issueId;
    return presented;
  }

  async function reviewIssueFromHandle(puzzleId, handle) {
    const issues = await contentDocuments.listPuzzleReviewIssues({
      id: puzzleId,
      includeResolved: true,
      uncapped: true
    });
    return matchReviewIssue(issues, handle);
  }

  server.registerTool("list_puzzle_review_issues", {
    title: "List puzzle review issues",
    description: "List actionable unresolved agent handoff threads for a puzzle draft. Issues are a persistent track independent of completed review comments; create one with record_agent_puzzle_review action=open. The tracking id is a small integer per puzzle, starting at 1. Pass that number as issue_id when adding a note, resolving, or reopening. Set include_resolved only when auditing history or choosing a resolved issue to reopen.",
    inputSchema: z.object({
      draft_id: draftIdSchema,
      include_resolved: z.boolean().default(false)
    }),
    annotations: READ_ONLY
  }, tracked("list_puzzle_review_issues", safe(async ({ draft_id, include_resolved }) => {
    if (typeof contentDocuments?.listPuzzleReviewIssues !== "function") {
      throw new Error("Listing puzzle review issues requires D1 content documents.");
    }
    const stored = await draftRepository.get({ draftId: draft_id, actor });
    const puzzleId = typeof stored.document?.id === "string" ? stored.document.id : stored.puzzleId;
    if (!puzzleId) throw new Error(`Draft ${draft_id} has no puzzle id.`);
    const issues = await contentDocuments.listPuzzleReviewIssues({ id: puzzleId, includeResolved: include_resolved });
    return success(`Found ${issues.filter(issue => issue.status === "open").length} open review issue(s) for ${puzzleId}.`, {
      puzzleId,
      draftId: draft_id,
      includeResolved: include_resolved,
      issues: issues.map(presentReviewIssue)
    });
  })));

  async function openReviewProposals(puzzleId, basePublishedRevision) {
    if (!Number.isInteger(basePublishedRevision)) return [];
    if (typeof contentDocuments?.listOpenReviewProposals !== "function") return [];
    const open = await contentDocuments.listOpenReviewProposals({ id: puzzleId });
    return open.filter(event =>
      event.basePublishedRevision === basePublishedRevision && event.proposal
    );
  }

  function precedingReview(openProposals) {
    return openProposals.length ? openProposals[openProposals.length - 1] : null;
  }

  // propose restores the working copy to the baseline and files the review
  // separately. A draft_id check then follows the filed proposal, including
  // the latest stacked one. An edited working copy is still the document.
  async function documentForLinkCheck(draftId) {
    const stored = await draftRepository.get({ draftId, actor });
    const proposal = await filedProposalReplacingBaseline(draftId, stored);
    if (proposal) {
      return { document: proposal.proposal, checkedDocument: "proposal", eventId: proposal.id };
    }
    return { document: stored.document, checkedDocument: "working-copy", eventId: null };
  }

  async function filedProposalReplacingBaseline(draftId, stored) {
    if (stored?.hasReviewBaseline !== true) return null;
    if (typeof draftRepository.readReviewBaseline !== "function") return null;
    const baseline = await draftRepository.readReviewBaseline({ draftId, actor });
    if (!baseline || !samePlayablePuzzle(baseline, stored.document)) return null;
    const puzzleId = typeof stored.document?.id === "string" ? stored.document.id : stored.puzzleId;
    if (!puzzleId) return null;
    const open = Number.isInteger(stored.reviewBasePublishedRevision)
      ? await openReviewProposals(puzzleId, stored.reviewBasePublishedRevision)
      : (await everyOpenReviewProposal(puzzleId)).filter(event => event.proposal);
    const event = precedingReview(open);
    if (!event) return null;
    if (!isReviewPatch(event.proposal)) return event;
    return { ...event, proposal: documentForProposal(baseline, event.proposal, open) };
  }

  async function everyOpenReviewProposal(puzzleId) {
    if (typeof contentDocuments?.listOpenReviewProposals !== "function") return [];
    return contentDocuments.listOpenReviewProposals({ id: puzzleId });
  }

  async function proposalWorkingCopy(draftId, stored, proposal, openProposals) {
    const baseline = typeof draftRepository.readReviewBaseline === "function"
      ? await draftRepository.readReviewBaseline({ draftId, actor })
      : null;
    const document = isReviewPatch(proposal)
      ? documentForProposal(baseline || stored.document, proposal, openProposals)
      : proposal;
    return documentKeepingProvenance(document, stored.document);
  }

  async function workingCopyIsProposal(draftId, stored, event, openProposals) {
    if (!event?.proposal) return false;
    if (isReviewPatch(event.proposal)) {
      const baseline = await draftRepository.readReviewBaseline({ draftId, actor });
      if (!baseline) return false;
      return samePlayablePuzzle(
        documentForProposal(baseline, event.proposal, openProposals),
        stored.document
      );
    }
    return samePlayablePuzzle(event.proposal, stored.document);
  }

  // Fields edited since action=begin that no open proposal holds. Only the
  // working copy has them, and propose has not restored the baseline.
  async function unfiledReviewChanges(draftId, puzzleId, stored) {
    if (stored.hasReviewBaseline !== true
        || typeof draftRepository.readReviewBaseline !== "function") return [];
    const baseline = await draftRepository.readReviewBaseline({ draftId, actor });
    if (!baseline) return [];
    const changes = fieldChanges(baseline, stored.document);
    if (!changes.length) return [];
    const open = await everyOpenReviewProposal(puzzleId);
    for (const event of open) {
      if (await workingCopyIsProposal(draftId, stored, event, open)) return [];
    }
    return changes.map(change => change.path);
  }

  async function markReviewStackLoaded(draftId, stackLoaded) {
    const supported = typeof draftRepository.supports === "function"
      ? await draftRepository.supports("setReviewStackLoaded")
      : typeof draftRepository.setReviewStackLoaded === "function";
    if (!supported) return;
    await draftRepository.setReviewStackLoaded({ draftId, actor, stackLoaded });
  }

  server.registerTool("record_agent_puzzle_review", {
    title: "Record agent review or handoff issue",
    description:
      "Before a review, call get_workflow_guidance with topic=puzzle-review for the order of these actions. Default action complete records a completed agent review of a valid current draft and advances only the agent-review timestamp. It refuses while edits made since begin are not filed with propose. action=begin snapshots the current document as the review baseline before edits and does not record a review. If that baseline already exists and the working copy is an open proposal, begin restores the baseline so the next review is independent. action=propose stores the edit as a field patch against that baseline, then restores the working copy. A patch that changes a field an open proposal also changes is refused until stack_on true, which builds on the preceding proposal. Disjoint patches are separate proposals. After that restore, check_puzzle_links on this draft checks the latest filed proposal. The server chooses the preceding proposal, so there is no proposal id to pass. Do not leave unresolved concerns only in that completion comment: create one independent persistent issue per concern with action=open and comments. Open handoffs do not require validity or advance a review timestamp. Use list_puzzle_review_issues and pass that issue's number as issue_id before note, resolve, or reopen. The tracking id is that small integer. The server derives timestamps, draft revision, and guidance version; it never records a human review. Accept, reject, and defer are human actions on the drafts page.",
    inputSchema: agentReviewInput,
    annotations: WRITE
  }, tracked("record_agent_puzzle_review", safe(async ({ draft_id, action, issue_id, outcome, comments, stack_on }, ctx) => {
    if (typeof contentDocuments?.recordPuzzleAgentReview !== "function") {
      throw new Error("Recording agent puzzle reviews requires D1 content documents.");
    }
    const stored = await draftRepository.get({ draftId: draft_id, actor });
    const puzzleId = typeof stored.document?.id === "string" ? stored.document.id : stored.puzzleId;
    if (!puzzleId) throw new Error(`Draft ${draft_id} has no puzzle id.`);
    const reviewComments = comments?.trim() || null;
    if (action === "begin") {
      if (typeof draftRepository.rememberReviewBaseline !== "function") {
        throw new Error("Recording a review baseline requires draft baseline storage.");
      }
      if (stored.hasReviewBaseline) {
        const openProposals = await everyOpenReviewProposal(puzzleId);
        if (stack_on === true) {
          const chosen = precedingReview(openProposals);
          if (!chosen) throw new Error("There is no preceding review to stack on.");
          const loaded = await draftRepository.save({
            draftId: draft_id,
            document: await proposalWorkingCopy(draft_id, stored, chosen.proposal, openProposals),
            expectedRevision: stored.revision,
            actor
          });
          await markReviewStackLoaded(draft_id, true);
          return success(
            "Loaded the preceding review into the working copy. Edits from here stack on it; pass stack_on true again when filing.",
            {
              puzzleId,
              draftId: draft_id,
              draftRevision: loaded.revision,
              action,
              stackOn: true,
              alreadyRecorded: true
            }
          );
        }
        const baseline = await draftRepository.readReviewBaseline({ draftId: draft_id, actor });
        let loadedProposal = null;
        if (baseline) {
          for (const event of openProposals) {
            if (await workingCopyIsProposal(draft_id, stored, event, openProposals)) {
              loadedProposal = event;
              break;
            }
          }
        }
        if (loadedProposal) {
          const restored = await draftRepository.save({
            draftId: draft_id,
            document: documentKeepingProvenance(baseline, stored.document),
            expectedRevision: stored.revision,
            actor
          });
          await markReviewStackLoaded(draft_id, false);
          return success(
            "Restored the working copy to the review baseline. Open proposals stay filed separately. Pass stack_on true to build on the preceding review.",
            {
              puzzleId,
              draftId: draft_id,
              draftRevision: restored.revision,
              action,
              alreadyRecorded: true,
              restoredBaseline: true,
              openProposals: openProposals.map(event => ({
                clientSystem: event.clientSystem || null,
                clientName: event.clientName || null
              }))
            }
          );
        }
        return success(`Review baseline already recorded for ${puzzleId}.`, {
          puzzleId,
          draftId: draft_id,
          draftRevision: stored.revision,
          action,
          alreadyRecorded: true,
          openProposals: openProposals.map(event => ({
            clientSystem: event.clientSystem || null,
            clientName: event.clientName || null
          }))
        });
      }
      let stackTarget = null;
      let openAtBegin = [];
      if (stack_on === true) {
        openAtBegin = await everyOpenReviewProposal(puzzleId);
        stackTarget = precedingReview(openAtBegin);
      }
      let basePublishedRevision = Number.isInteger(stored.reviewBasePublishedRevision)
        ? stored.reviewBasePublishedRevision
        : null;
      if (basePublishedRevision == null) {
        const published = await publishedRowOrNull(contentDocuments, "puzzle", puzzleId);
        if (published && !published.withdrawnAt && Number.isInteger(published.revision)) {
          basePublishedRevision = published.revision;
        }
      }
      const draft = await draftRepository.rememberReviewBaseline({
        draftId: draft_id,
        actor,
        document: stored.document,
        expectedRevision: stored.revision,
        basePublishedRevision
      });
      if (!stackTarget) {
        return success(
          stack_on === true
            ? `Recorded the review baseline for ${puzzleId} at draft revision ${stored.revision}. There is no preceding review to stack on.`
            : `Recorded the review baseline for ${puzzleId} at draft revision ${stored.revision}.`,
          {
            puzzleId,
            draftId: draft_id,
            draftRevision: draft.revision,
            basePublishedRevision: draft.reviewBasePublishedRevision,
            action,
            stackOn: stack_on === true ? false : null
          }
        );
      }
      const loaded = await draftRepository.save({
        draftId: draft_id,
        document: await proposalWorkingCopy(draft_id, stored, stackTarget.proposal, openAtBegin),
        expectedRevision: draft.revision,
        actor
      });
      await markReviewStackLoaded(draft_id, true);
      return success(
        "Recorded the review baseline and loaded the preceding review into the working copy. Edits from here stack on it; pass stack_on true again when filing.",
        {
          puzzleId,
          draftId: draft_id,
          draftRevision: loaded.revision,
          basePublishedRevision: draft.reviewBasePublishedRevision,
          action,
          stackOn: true
        }
      );
    }
    if (action === "propose") {
      if (typeof draftRepository.readReviewBaseline !== "function") {
        throw new Error("Filing a review proposal requires a stored review baseline.");
      }
      if (!stored.hasReviewBaseline) {
        throw new Error("Call action=begin before filing a review proposal.");
      }
      const baseline = await draftRepository.readReviewBaseline({ draftId: draft_id, actor });
      if (!baseline) throw new Error("This review has no saved baseline to restore.");
      const openProposals = await everyOpenReviewProposal(puzzleId);
      const filedProposal = fileReviewProposal({
        baseline,
        edited: stored.document,
        openProposals,
        stackOn: stack_on === true,
        stackLoaded: stored.reviewStackLoaded === true,
        baseDraftRevision: stored.revision
      });
      const proposalDocument = documentKeepingProvenance(filedProposal.document, stored.document);
      const taxonomy = await taxonomyContext();
      const validation = await contentService.validatePuzzleDraft(proposalDocument, {
        categoryRegistry: taxonomy.categoryRegistry,
        knownPuzzleIds: taxonomy.puzzleIds
      });
      if (!validation.valid) {
        throw new Error(`Draft ${draft_id} is not valid; fix and validate it before filing a proposal.`);
      }
      let basePublishedRevision = Number.isInteger(stored.reviewBasePublishedRevision)
        ? stored.reviewBasePublishedRevision
        : null;
      if (basePublishedRevision == null) {
        const published = await publishedRowOrNull(contentDocuments, "puzzle", puzzleId);
        if (published && !published.withdrawnAt && Number.isInteger(published.revision)) {
          basePublishedRevision = published.revision;
        }
      }
      const stamp = await reviewClientStamp(ctx, server, { actor, stampService });
      const filed = await contentDocuments.recordPuzzleAgentReview({
        id: puzzleId,
        eventType: "proposed",
        comments: reviewComments,
        proposal: filedProposal.patch,
        basePublishedRevision,
        draftRevision: stored.revision,
        ...stamp
      });
      const restored = await draftRepository.save({
        draftId: draft_id,
        document: documentKeepingProvenance(baseline, stored.document),
        expectedRevision: stored.revision,
        actor
      });
      await markReviewStackLoaded(draft_id, false);
      return success(
        (filedProposal.patch.stacksOn
          ? `Filed a review proposal for ${puzzleId} on top of the preceding review, and restored the working copy to the baseline.`
          : `Filed a review proposal for ${puzzleId} and restored the working copy to the baseline.`) +
          " check_puzzle_links on this draft checks the filed proposal.",
        {
          puzzleId,
          draftId: draft_id,
          draftRevision: restored.revision,
          eventId: filed?.id || null,
          basePublishedRevision,
          baseDraftRevision: stored.revision,
          changes: filedProposal.patch.changes.map(change => change.path),
          stackOn: filedProposal.patch.stacksOn ? true : null,
          clientSystem: stamp.clientSystem,
          action
        }
      );
    }
    if (action === "complete") {
      const taxonomy = await taxonomyContext();
      const validation = await contentService.validatePuzzleDraft(stored.document, {
        categoryRegistry: taxonomy.categoryRegistry,
        knownPuzzleIds: taxonomy.puzzleIds
      });
      if (!validation.valid) {
        throw new Error(`Draft ${draft_id} is not valid; fix and validate it before recording a review.`);
      }
      const unfiled = await unfiledReviewChanges(draft_id, puzzleId, stored);
      if (unfiled.length && outcome !== "unchanged") {
        throw new Error(
          `This review is not recorded. The working copy of ${draft_id} has edits since action=begin that no ` +
          `proposal holds: ${unfiled.join(", ")}. If this review made them, call action=propose, then ` +
          "action=complete. If they were there before this review and it changed nothing, pass outcome=unchanged."
        );
      }
      const unproposedReminder = unfiled.length
        ? `Recorded as unchanged. The working copy still has edits that no proposal holds: ${unfiled.join(", ")}. Tell the person they are there.`
        : reviewWithoutBaselineReminder({ stored, puzzleId, outcome, taxonomy });
      const published = await contentDocuments.recordPuzzleAgentReview({
        id: puzzleId,
        outcome: outcome || "changed",
        comments: reviewComments,
        draftRevision: stored.revision,
        guidance: AUTHORING_GUIDANCE_VERSION,
        ...await reviewClientStamp(ctx, server, { actor, stampService })
      });
      const issueReminder = reviewComments && OPEN_ISSUE_LANGUAGE.test(reviewComments)
        ? "This completion comment may describe unresolved work. Open a separate action=open issue for each concern that remains."
        : null;
      const reminders = [issueReminder, unproposedReminder].filter(Boolean).map(text => ` ${text}`).join("");
      return success(`Recorded completed agent review for ${puzzleId}.${reminders}`, {
        puzzleId,
        draftId: draft_id,
        draftRevision: stored.revision,
        action,
        outcome: outcome || "changed",
        comments: reviewComments,
        guidance: AUTHORING_GUIDANCE_VERSION,
        lastAgentReviewedAt: published.lastAgentReviewedAt,
        issueReminder,
        ...(unproposedReminder ? { unproposedReminder } : {})
      });
    }

    let issueId = issue_id || null;
    let issue = null;
    if (action === "open") {
      const threads = await contentDocuments.listPuzzleReviewIssues({
        id: puzzleId,
        includeResolved: true,
        uncapped: true
      });
      issueId = nextReviewIssueId(threads);
    } else {
      if (typeof contentDocuments?.listPuzzleReviewIssues !== "function") {
        throw new Error("Updating a review issue requires D1 issue-thread support.");
      }
      issue = await reviewIssueFromHandle(puzzleId, issueId);
      if (!issue) throw new Error(`Unknown review issue ${issueId} for ${puzzleId}.`);
      issueId = issue.issueId;
      if (action === "resolve" && issue.status !== "open") {
        throw new Error(`Review issue ${issue.number} is already resolved; reopen it before resolving again.`);
      }
      if (action === "reopen" && issue.status !== "resolved") {
        throw new Error(`Review issue ${issue.number} is already open; add a note instead.`);
      }
      if (action === "note" && issue.status !== "open") {
        throw new Error(`Review issue ${issue.number} is resolved; reopen it before adding a note.`);
      }
    }
    const eventType = { open: "open", note: "note", resolve: "resolved", reopen: "reopened" }[action];
    await contentDocuments.recordPuzzleAgentReview({
      id: puzzleId,
      comments: reviewComments,
      draftRevision: stored.revision,
      guidance: AUTHORING_GUIDANCE_VERSION,
      issueId,
      eventType,
      ...await reviewClientStamp(ctx, server, { actor, stampService })
    });
    issue = await reviewIssueFromHandle(puzzleId, issueId);
    const verb = action === "open" ? "Opened" : action === "resolve" ? "Resolved" : action === "reopen" ? "Reopened" : "Added a note to";
    return success(`${verb} review issue ${issue.number} for ${puzzleId}.`, {
      puzzleId,
      draftId: draft_id,
      draftRevision: stored.revision,
      action,
      comments: reviewComments,
      guidance: AUTHORING_GUIDANCE_VERSION,
      issue: presentReviewIssue(issue)
    });
  })));

  server.registerTool("preview_catalogue_creation", {
    title: "Preview catalogue creation",
    description: "Optional: validate a new catalogue document against D1 published puzzle ids without writing. create_catalogue runs the same checks, so this isn't a required precondition.",
    inputSchema: catalogueDocumentSchema,
    annotations: READ_ONLY
  }, tracked("preview_catalogue_creation", safe(async args => {
    const taxonomy = await taxonomyContext();
    const result = previewCatalogueWrite(args, {
      mode: "create",
      puzzleIds: taxonomy.puzzleIds,
      catalogues: taxonomy.catalogues
    });
    return success(
      result.valid
        ? `Previewed catalogue ${result.preview.catalogueId}; nothing was created.`
        : `Cannot preview catalogue creation because it has ${result.errors.length} errors.`,
      result
    );
  })));

  server.registerTool("create_catalogue", {
    title: "Create catalogue",
    description: "Save a new catalogue working copy to D1. Set publish_to_authoring=true to publish that valid copy to authoring play in the same call; that publish is live on the player. It does not Cue or Freeze. Does not open a GitHub pull request. Entry puzzle ids must already exist in published D1. Call list_catalogues first.",
    inputSchema: catalogueWriteDocumentSchema,
    annotations: CREATE
  }, tracked("create_catalogue", safe(async ({ publish_to_authoring, ...document }) => {
    const taxonomy = await taxonomyContext();
    const result = previewCatalogueWrite(document, {
      mode: "create",
      puzzleIds: taxonomy.puzzleIds,
      catalogues: taxonomy.catalogues
    });
    if (!result.valid) {
      return success(
        `Cannot create catalogue because it has ${result.errors.length} errors.`,
        { valid: false, errors: result.errors, catalogue: null }
      );
    }
    const { record, published } = await persistCatalogueDocument(
      result.preview.document,
      publish_to_authoring
    );
    return success(
      published
        ? `Saved and published catalogue ${record.id} onto the player. Cue and Freeze only snapshot git.`
        : `Saved catalogue working copy ${record.id}.`,
      { valid: true, errors: [], catalogue: record, published }
    );
  })));

  server.registerTool("preview_update_catalogue", {
    title: "Preview catalogue update",
    description: "Optional: validate a complete replacement document for an EXISTING catalogue without writing. Send the whole entries list, not just what changed. Entry puzzle ids must exist in published D1. Meta catalogues aren't supported yet.",
    inputSchema: catalogueDocumentSchema,
    annotations: READ_ONLY
  }, tracked("preview_update_catalogue", safe(async args => {
    const taxonomy = await taxonomyContext();
    const result = previewCatalogueWrite(args, {
      mode: "update",
      puzzleIds: taxonomy.puzzleIds,
      catalogues: taxonomy.catalogues
    });
    return success(
      result.valid
        ? `Previewed catalogue ${result.preview.catalogueId}; nothing was changed.`
        : `Cannot preview catalogue update because it has ${result.errors.length} errors.`,
      result
    );
  })));

  server.registerTool("update_catalogue", {
    title: "Update catalogue",
    description: "Save the complete catalogue document to the D1 working copy. Set publish_to_authoring=true to publish that valid copy to authoring play in the same call; that publish is live on the player. It does not Cue or Freeze. Does not open a GitHub pull request. Call get_catalogue first, then send it back with membership, title, or info changes.",
    inputSchema: catalogueWriteDocumentSchema,
    annotations: WRITE
  }, tracked("update_catalogue", safe(async ({ publish_to_authoring, ...document }) => {
    const taxonomy = await taxonomyContext();
    const result = previewCatalogueWrite(document, {
      mode: "update",
      puzzleIds: taxonomy.puzzleIds,
      catalogues: taxonomy.catalogues
    });
    if (!result.valid) {
      return success(
        `Cannot update catalogue because it has ${result.errors.length} errors.`,
        { valid: false, errors: result.errors, catalogue: null }
      );
    }
    const { record, published } = await persistCatalogueDocument(
      result.preview.document,
      publish_to_authoring
    );
    return success(
      published
        ? `Saved and published catalogue ${record.id} onto the player. Cue and Freeze only snapshot git.`
        : `Saved catalogue working copy ${record.id}.`,
      { valid: true, errors: [], catalogue: record, published }
    );
  })));

  const essayTargetSchema = z.object({
    kind: z.enum(["catalogue", "puzzle"]).describe("'catalogue' for a catalogue's companion essay, 'puzzle' for a puzzle's extended lesson"),
    id: z.string().min(1).describe("The catalogue or puzzle id")
  }).describe("What the essay is for");

  // Essays that the publishing app keeps have tools of their own, under the same names.
  const inPublisher = essays?.inPublisher
    ? publisherEssayTools({ essays, essayTargetSchema, success, server, actor, annotations: { read: READ_ONLY, write: WRITE } })
    : null;

  server.registerTool("save_essay", inPublisher?.save.config || {
    title: "Save an essay (catalogue essay or extended lesson)",
    description:
      "Save the IASP Markdown source of a catalogue's companion essay or a puzzle's extended lesson. Concept Clusters keeps the source as " +
      "the master copy and renders it, through iasp-mcp, into a Ghost draft for a person to review (the result has preview_url). " +
      "Publishing it in Ghost is the review step: it links the essay as the catalogue's article or the puzzle's " +
      "learningIntroduction.article, and publishes the source here. Don't set that article field yourself, and use this instead of " +
      "iasp-mcp's publish_to_ghost for essays that belong to a catalogue or puzzle. To revise, call again with the same 'for': the same " +
      "Ghost post is revised. A published essay must first be unpublished in Ghost by a person; then call again, and they publish it again. " +
      "A puzzle needs a learningIntroduction before it can have an extended lesson. Validate the Markdown with iasp-mcp's validate_markdown first. " +
      "Credit is Concept Clusters' job: this call credits you from your MCP client, the editor adds people, and the byline is printed after " +
      "the title. Leave provenance and ai-disclosure out of the front matter.",
    inputSchema: z.object({
      for: essayTargetSchema,
      markdown: z.string().min(1).max(ESSAY_SOURCE_MAX_LENGTH).describe("The essay's complete IASP Markdown source, front matter included"),
      title: z.string().min(1).max(300).optional().describe("Post title (default: front-matter title, then the leading H1)"),
      excerpt: z.string().max(300).optional().describe("Custom excerpt (default: front-matter summary or description)"),
      tags: z.array(z.string()).optional().describe("Ghost tag names (default: front-matter tags); the #cc-… tag is added anyway"),
      stage: z.enum(["final", "draft"]).optional().describe("IASP build stage (default 'final')"),
      csl: z.string().optional().describe("A .csl citation style, if not the default"),
      bibtex_content: z.string().optional().describe("Inline BibTeX for a source the library doesn't hold")
    }),
    annotations: WRITE
  }, tracked("save_essay", safe(inPublisher?.save.handler || (async ({ for: target, markdown, title, excerpt, tags, stage, csl, bibtex_content }, ctx) => {
    if (!essays) throw new EssaysUnavailableError();
    const essayId = essayIdFor(target);
    // The agent is credited here, from the MCP frame, as on a puzzle save:
    // never from the source or an argument, so it can't be skipped or forged.
    // The audit rows land only once the save does.
    let stampRecords = [];
    const stamp = async (provenance, { drafted }) => {
      const stamped = await stampDocumentAssistanceFromMcp({ id: essayId, ...(provenance ? { provenance } : {}) }, {
        ctx,
        server,
        actor,
        role: drafted ? "drafted" : "edited",
        substantial: true,
        domain: "content",
        stampService,
        log: stampLog("save_essay", essayId, { id: essayId }),
        pendingStamps: await pendingStampsFor(essayId, { essay: true })
      });
      stampRecords = stamped.stampRecords;
      return stamped.document.provenance || null;
    };
    const { essay, ghost } = await essays.save({
      stamp,
      for: target,
      markdown,
      title,
      excerpt,
      tags,
      renderOptions: {
        ...(stage ? { stage } : {}),
        ...(csl ? { csl } : {}),
        ...(bibtex_content ? { bibtexContent: bibtex_content } : {})
      },
      actor
    });
    await persistStampRecords(stampRecords, essayId);
    return success(
      `Saved essay ${essay.id} (revision ${essay.revision}) and its Ghost draft. A person reviews it at ${ghost.preview_url} and publishes it in Ghost.`,
      {
        essay,
        ghost: {
          post_id: ghost.id,
          status: ghost.status,
          preview_url: ghost.preview_url,
          editor_url: ghost.editor_url,
          url_when_published: ghost.url_when_published,
          ...(ghost.warnings?.length ? { warnings: ghost.warnings } : {}),
          ...(ghost.provenance ? { provenance: ghost.provenance } : {})
        },
        next: "Publishing the post in Ghost links it and publishes this source. Don't set the article field yourself."
      }
    );
  }))));

  server.registerTool("get_essay", inPublisher?.get.config || {
    title: "Get an essay's source",
    description:
      "Read the IASP Markdown source Concept Clusters keeps for a catalogue's companion essay or a puzzle's extended lesson: the working copy " +
      "(the latest save) and the published copy (what readers see), each with its Ghost rendering. Use it before revising an essay with save_essay.",
    inputSchema: z.object({ for: essayTargetSchema }),
    annotations: READ_ONLY
  }, tracked("get_essay", safe(inPublisher?.get.handler || (async ({ for: target }) => {
    if (!essays) throw new EssaysUnavailableError();
    const { id, workingCopy, published } = await essays.get({ for: target, actor });
    const view = row => row ? { revision: row.revision, document: row.document } : null;
    return success(
      workingCopy || published ? `Essay ${id}.` : `No essay source is kept for ${target.kind} '${target.id}'.`,
      { id, workingCopy: view(workingCopy), published: view(published) }
    );
  }))));

  server.registerTool("update_meta_catalogue", {
    title: "Update meta catalogue",
    description: "Save a complete EXISTING meta-catalogue document to the D1 working copy. Set publish_to_authoring=true to publish that valid copy to authoring play in the same call; that publish is live on the player. It does not Cue or Freeze. Its entries are existing non-meta catalogue ids, not puzzle ids. Call get_catalogue first and send the returned document back with changes; set relatedCatalogues to null to clear it. This tool cannot create or delete meta catalogues, and does not open a GitHub pull request.",
    inputSchema: metaCatalogueWriteDocumentSchema,
    annotations: WRITE
  }, tracked("update_meta_catalogue", safe(async ({ publish_to_authoring, ...document }) => {
    const taxonomy = await taxonomyContext();
    const result = previewCatalogueWrite(document, {
      mode: "meta-update",
      puzzleIds: taxonomy.puzzleIds,
      catalogues: taxonomy.catalogues
    });
    if (!result.valid) {
      return success(
        `Cannot update meta catalogue because it has ${result.errors.length} errors.`,
        { valid: false, errors: result.errors, catalogue: null }
      );
    }
    const { record, published } = await persistCatalogueDocument(
      result.preview.document,
      publish_to_authoring
    );
    return success(
      published
        ? `Saved and published meta catalogue ${record.id} onto the player. Cue and Freeze only snapshot git.`
        : `Saved meta catalogue working copy ${record.id}.`,
      { valid: true, errors: [], catalogue: record, published }
    );
  })));

  // Player copy for a category (and its subcategories) or a domain.
  // Structure belongs to terminology-mcp's cc-subjects scheme
  // (docs/dev-briefs/subjects-from-terminology-mcp.md), so this tool never
  // writes titles, domains, or which subcategories exist. A category's copy
  // goes to the working copy and is published onto the current row, so an
  // old get_category document can never revert a synced change.
  server.registerTool("update_subject_copy", {
    title: "Update subject copy",
    description:
      "Write player copy -- the blurb (text), link, and extra link -- for one category and its subcategories, or for one domain. " +
      "Which domains, categories, and subcategories exist, and their titles and nesting, belong to terminology-mcp's cc-subjects scheme: " +
      "add a new subject there by copying it from a reference vocabulary (search_terms, then propose_term with source); the subjects subscriber publishes it here, normally within a minute. " +
      "The patch merges: omit a field to keep it, send null to remove it. Subcategory keys must be existing subcategory ids. " +
      "A category's copy is saved to the D1 working copy; set publish_to_authoring=true to also publish it onto the current published row, live on the player. " +
      "A domain has no working copy, so domain copy needs publish_to_authoring=true. " +
      "list_categories marks categories and subcategories with no blurb (needsCopy, subcategoriesNeedingCopy); get_category and list_categories with domain show the current copy.",
    inputSchema: z.object({
      category: z.string().min(1).optional().describe("Category id or title."),
      domain: z.string().min(1).optional().describe("Domain id, instead of category."),
      info: infoPatchSchema.nullable().optional(),
      subcategories: z.record(z.string().min(1), infoPatchSchema.nullable()).optional(),
      ...publishToAuthoringInput
    }).strict(),
    annotations: WRITE
  }, tracked("update_subject_copy", safe(async ({ category, domain, info, subcategories, publish_to_authoring }) => {
    if (Boolean(category) === Boolean(domain)) throw new Error("Name exactly one of category or domain.");
    requireD1ContentDocuments("subject copy");

    if (domain) {
      if (subcategories) throw new Error("A domain has no subcategories.");
      if (!publish_to_authoring) {
        throw new Error("A domain has no working copy: set publish_to_authoring=true to publish its copy.");
      }
      const row = await publishedRowOrNull(contentDocuments, "domain", domain);
      if (!row || row.withdrawnAt) throw new Error(`Unknown domain: ${domain}. list_categories returns the domains.`);
      const next = { ...row.document };
      const merged = mergeInfoPatch(row.document.info, info);
      if (merged) next.info = merged;
      else delete next.info;
      const validation = validateDomainDocument(next);
      if (!validation.valid) throw new Error(validation.errors.join("; "));
      const published = await contentDocuments.publish({
        kind: "domain", id: domain, document: validation.document, actor, expectedRevision: row.revision
      });
      await refreshDomainsRegistry(contentDocuments);
      return success(`Published copy for domain ${domain} onto the player.`, { domain: validation.document, published });
    }

    const taxonomy = await taxonomyContext();
    const title = resolveCategoryName(taxonomy.categoryRegistry, category);
    const id = title ? (taxonomy.categoryRegistry[title]?.slug || category) : category;
    const published = await publishedRowOrNull(contentDocuments, "category", id);
    let draft = null;
    try {
      draft = await contentDocuments.getDraft({ kind: "category", id, actor });
    } catch (error) {
      if (!(error instanceof DraftNotFoundError) && !String(error?.message || "").startsWith("Unknown draft:")) throw error;
    }
    const live = published && !published.withdrawnAt ? published : null;
    const structure = live?.document || draft?.document;
    if (!structure) throw new Error(`Unknown category: ${category}. list_categories returns the categories.`);
    // Keep copy this owner saved but has not published.
    const next = applyCopy(structure, copyOf(draft?.document || structure));
    if (info !== undefined) {
      const merged = mergeInfoPatch(next.info, info);
      if (merged) next.info = merged;
      else delete next.info;
    }
    for (const [sub, patch] of Object.entries(subcategories || {})) {
      const definition = next.subcategories?.[sub];
      if (!definition) {
        throw new Error(`Category ${id} has no subcategory ${sub}. Subcategories are added in terminology-mcp.`);
      }
      const merged = mergeInfoPatch(definition.info, patch);
      if (merged) definition.info = merged;
      else delete definition.info;
    }
    const errors = [
      ...validateInfo(next.info, "info", { requireObject: true }),
      ...Object.entries(next.subcategories || {})
        .flatMap(([sub, definition]) => validateInfo(definition.info, `subcategories.${sub}.info`, { requireObject: true }))
    ];
    if (errors.length) return success(`Cannot save copy for ${id}: ${errors.join("; ")}`, { valid: false, errors });
    if (publish_to_authoring && !live) {
      throw new Error(`Category ${id} is not published, so its copy cannot be published. Nothing was written; call again without publish_to_authoring to save it to the working copy.`);
    }
    const record = await upsertCategoryDraft(contentDocuments, { document: next, actor });
    let publication = null;
    if (publish_to_authoring) {
      try {
        publication = await contentDocuments.publish({
          kind: "category", id, document: applyCopy(live.document, copyOf(next)), actor, expectedRevision: live.revision
        });
      } catch (error) {
        throw new Error(`Saved the copy for ${id} to the working copy, but publishing failed: ${error?.message || error}. Call again with publish_to_authoring=true to publish onto the current row.`);
      }
    }
    return success(
      publication
        ? `Saved and published copy for ${id} onto the player. Cue and Freeze only snapshot git.`
        : `Saved copy for ${id} to the working copy. A person publishes it on /admin/categories, or call again with publish_to_authoring=true.`,
      { valid: true, errors: [], category: record, published: publication, missingCopy: missingCopy(next) }
    );
  })));

  // Read-only joins across published puzzles, from Concept Clusters' named
  // graphs on the shared LAN Oxigraph server (docs/ONTOLOGY.md). Every
  // response carries the sync time, so a stale graph is visible.
  function requireOntology() {
    if (!ontology?.store) {
      throw new Error(
        "The ontology tools need the LAN Oxigraph server, and this MCP server has none configured. " +
        "They run on the LAN authoring server; set ONTOLOGY_SPARQL_BASE there if it is not the default."
      );
    }
    return ontology.store;
  }

  async function ontologyStamp(store) {
    const state = await readSyncState(store);
    if (!state) {
      throw new Error("The ontology graph is empty. Run npm run ontology:load -- --full on the LAN authoring machine.");
    }
    return { state, sync: { syncedAt: state.syncedAt, puzzleGraphs: state.puzzleHashes.size } };
  }

  server.registerTool("ontology_shared_terms", {
    title: "Ontology: shared terms",
    description:
      "List board term labels that appear in at least min_puzzles published puzzles (default 2), matched ignoring case, accents, and spacing. " +
      "Narrow by category or domain id to count only puzzles there. Use it to find terms worth reusing or connecting across puzzles. " +
      "A shared label is evidence of a connection, not proof the puzzles mean the same thing. For whether a planned board already exists, use search_puzzles, which also sees drafts.",
    inputSchema: z.object({
      min_puzzles: z.number().int().min(2).max(50).optional(),
      category: z.string().min(1).optional(),
      domain: z.string().min(1).optional(),
      limit: z.number().int().min(1).max(200).optional()
    }),
    annotations: READ_ONLY
  }, tracked("ontology_shared_terms", safe(async ({ min_puzzles = 2, category = null, domain = null, limit = 50 }) => {
    const store = requireOntology();
    const { sync } = await ontologyStamp(store);
    const result = await sharedTerms(store, { minPuzzles: min_puzzles, category, domain, limit });
    const scope = category ? ` in ${category}` : domain ? ` in domain ${domain}` : "";
    return success(
      `Found ${result.terms.length} label${result.terms.length === 1 ? "" : "s"} shared by at least ${min_puzzles} puzzles${scope} (graph synced ${sync.syncedAt}).`,
      { sync, ...result }
    );
  })));

  server.registerTool("ontology_related_puzzles", {
    title: "Ontology: related puzzles",
    description:
      "For one published puzzle, return its authored relatedPuzzles with the board labels each shares with it, " +
      "plus unlinked puzzles ranked by shared labels as candidates for relatedPuzzles or a bridge. Candidates need a reason before they are authored.",
    inputSchema: z.object({
      puzzle_id: z.string().min(1),
      limit: z.number().int().min(1).max(50).optional()
    }),
    annotations: READ_ONLY
  }, tracked("ontology_related_puzzles", safe(async ({ puzzle_id, limit = 10 }) => {
    const store = requireOntology();
    const { sync } = await ontologyStamp(store);
    const result = await relatedPuzzles(store, { puzzleId: puzzle_id, limit });
    return success(
      `${puzzle_id}: ${result.authored.length} authored related puzzle${result.authored.length === 1 ? "" : "s"}, ${result.candidates.length} unlinked candidate${result.candidates.length === 1 ? "" : "s"} (graph synced ${sync.syncedAt}).`,
      { sync, ...result }
    );
  })));

  server.registerTool("ontology_query", {
    title: "Ontology: SPARQL query",
    description:
      `Run one read-only SPARQL SELECT or ASK over published content; results cap at 200 rows. SERVICE clauses are refused. ` +
      `The query sees only Concept Clusters graphs: the default graph is their union, GRAPH ?g ranges over them, and FROM clauses are overridden. ` +
      `Each puzzle is the graph ${ONTOLOGY_PUZZLE_GRAPH_PREFIX}<id>; categories, subcategories, domains, and catalogues are in ${ONTOLOGY_TAXONOMY_GRAPH}. ` +
      `Vocabulary (prefix cc: <${CC}>, skos:, schema: <https://schema.org/>): cc:Puzzle, cc:Cluster, cc:Term, cc:Bridge, cc:Lens, cc:Category, cc:Subcategory, cc:Domain, cc:Catalogue, cc:MetaCatalogue; ` +
      'cc:hasCluster, cc:term, cc:inCluster, cc:role ("seed" or "floating"), cc:hasBridge, cc:connectsCluster, cc:relationKind, cc:hasLens, cc:targetsTerm, ' +
      "cc:inPuzzle, cc:labelKey (normalized label, the cross-puzzle join key), skos:prefLabel, schema:name, cc:fact, cc:prompt, " +
      "cc:primaryCategory, cc:inCategory, cc:inSubcategory, cc:inDomain, cc:hasSubcategory, cc:relatedPuzzle, cc:hasEntry, cc:hasChildCatalogue, cc:puzzleKind, cc:level, cc:tag.",
    inputSchema: z.object({
      query: z.string().min(1).max(20000),
      limit: z.number().int().min(1).max(200).optional()
    }),
    annotations: READ_ONLY
  }, tracked("ontology_query", safe(async ({ query, limit = 200 }) => {
    const store = requireOntology();
    const { state, sync } = await ontologyStamp(store);
    const result = await runReadQuery(store, { query, limit, dataset: ownedDataset(state) });
    const summary = result.form === "ASK"
      ? `ASK returned ${result.boolean}`
      : `Query returned ${result.rows.length} row${result.rows.length === 1 ? "" : "s"}${result.truncated ? " (capped)" : ""}`;
    return success(`${summary} (graph synced ${sync.syncedAt}).`, { sync, ...result });
  })));

  server.registerTool("ontology_status", {
    title: "Ontology: status",
    description:
      "Report whether the LAN Oxigraph ontology graph is reachable, when it last synced from published content, its puzzle, term, and triple counts, " +
      "and how many graph updates (changed or withdrawn puzzles, taxonomy) the sync has not made yet. An unreachable store is reported, not raised.",
    inputSchema: z.object({}),
    annotations: READ_ONLY
  }, tracked("ontology_status", safe(async () => {
    if (!ontology?.store) {
      return success("Ontology store not configured on this MCP server.", { configured: false });
    }
    let state;
    let counts;
    let pending;
    try {
      state = await readSyncState(ontology.store);
      counts = await ontologyCounts(ontology.store);
      pending = typeof ontology.pending === "function" ? await ontology.pending() : null;
    } catch (error) {
      if (!(error instanceof OntologyStoreError)) throw error;
      return success(`Ontology store unreachable: ${error.message}`, {
        configured: true,
        reachable: false,
        baseUrl: ontology.store.baseUrl,
        error: error.message,
        syncedAt: null,
        puzzleGraphs: null,
        triples: null,
        terms: null,
        distinctLabels: null,
        pendingGraphUpdates: null
      });
    }
    const output = {
      configured: true,
      reachable: true,
      baseUrl: ontology.store.baseUrl,
      syncedAt: state?.syncedAt ?? null,
      puzzleGraphs: state?.puzzleHashes.size ?? 0,
      ...counts,
      pendingGraphUpdates: pending
    };
    const behind = pending == null ? "" : pending ? `, ${pending} graph update${pending === 1 ? "" : "s"} pending` : ", current";
    return success(
      state
        ? `Ontology synced ${state.syncedAt}: ${output.puzzleGraphs} puzzles, ${counts.triples} triples${behind}.`
        : "Ontology graph is empty; run npm run ontology:load -- --full on the LAN authoring machine.",
      output
    );
  })));

  const catalogId = toolCatalogIdFromRegistry(server._registeredTools);
  server.registerTool(MCP_TOOL_CATALOG_TOOL, {
    title: "Get tool catalog",
    description: toolCatalogDescription(catalogId),
    inputSchema: z.object({
      catalogId: z.string().min(1)
    }),
    annotations: READ_ONLY
  }, tracked(MCP_TOOL_CATALOG_TOOL, safe(async ({ catalogId: claimedId }) => {
    const report = toolCatalogReport(claimedId, catalogId);
    return success(report.summary, report.output);
  })));

  return server;
}

export function createHostedMcpAuthoringServer(options) {
  return createAuthoringMcpServer(options);
}

export {
  DESTRUCTIVE as MCP_DESTRUCTIVE,
  READ_ONLY as MCP_READ_ONLY,
  WRITE as MCP_WRITE,
  documentSchema as mcpDocumentSchema,
  reviewClientStamp as mcpReviewClientStamp,
  draftIdSchema as mcpDraftIdSchema,
  safe as mcpSafe,
  success as mcpSuccess
};

export default createHostedMcpAuthoringServer;
