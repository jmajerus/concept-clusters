// What the provenance editor's fields (provenanceFields.js) show for one
// document: its credited agents as rows, the hosts that can name an unnamed
// agent or be added, the model suggestions, and the editor's own fields.
// Built on the server, where the settings and provenance-mcp's model offers
// are; the result is plain JSON, so the essay panel can send it to the
// browser (summary.json).
import {
  AUTHORING_PROVENANCE_REASONING_LABELS,
  AUTHORING_PROVENANCE_REASONING_LEVELS,
  AUTHORING_PROVENANCE_REVIEWED_BY_MAX,
  AUTHORING_PROVENANCE_SWITCH_LABELS,
  AUTHORING_PROVENANCE_SWITCHES,
  UNIDENTIFIED_GENERATIVE_SYSTEM,
  expandProvenanceContributor,
  generativeHostKey,
  isClaudeFamilyContributor,
  listGenerativeContributorsForEdit,
  renderProvenanceL1,
  renderProvenanceL2
} from "./authoringProvenance.js";
import { AUTHORING_SETTINGS, defaultAuthorName } from "./authoringSettings.js";

/**
 * The name the signed-in editor is credited by: sign-in's display name,
 * else AUTHORING_AUTHOR_NAME (defaultAuthorName), else none.
 */
export function creditedAuthorName(actor, settings = AUTHORING_SETTINGS) {
  if (typeof actor?.name === "string" && actor.name.trim()) return actor.name.trim();
  return defaultAuthorName(settings) || "";
}

/**
 * "Your part" choices, each named by the byline it gives (the credit
 * templates' wording). "reviewed" is mode ai with you as the reviewer.
 */
export const PROVENANCE_PARTS = Object.freeze([
  Object.freeze({ value: "human", label: "Wrote it: By you" }),
  Object.freeze({ value: "humanPrimary", label: "Directed it: …, with editorial direction by you" }),
  Object.freeze({ value: "aiPrimary", label: "Edited it: …; edited by you" }),
  Object.freeze({ value: "reviewed", label: "Reviewed it: …; reviewed by you" }),
  Object.freeze({ value: "ai", label: "None: Drafted with …" })
]);

function sameName(left, right) {
  const norm = value => (typeof value === "string" ? value.trim().replace(/\s+/g, " ").toLowerCase() : "");
  return Boolean(norm(left)) && norm(left) === norm(right);
}

const EDITOR_MODES = new Set(["human", "humanPrimary", "aiPrimary"]);

/**
 * The part a provenance gives its editor: its mode, or "reviewed" when you
 * are an ai mode's reviewer. A mode that names a human is your part only
 * when that human is you; otherwise "" (unset), so saving the form unchanged
 * keeps the saved credit rather than adding you beside someone else.
 */
export function provenancePart(provenance, authorName, settings = AUTHORING_SETTINGS) {
  const mode = provenance?.collaboration || "";
  if (mode === "ai") return sameName(provenance?.reviewedBy, authorName) ? "reviewed" : mode;
  if (!EDITOR_MODES.has(mode)) return mode;
  const you = (provenance?.contributors || []).some(entry => {
    const contributor = expandProvenanceContributor(entry, settings);
    return contributor?.kind === "human" && sameName(contributor.name, authorName);
  });
  return you ? mode : "";
}

/** Every drafting client the settings name, sorted. */
export function knownGenerativeHostSystems(settings = AUTHORING_SETTINGS) {
  const labels = settings.hosts?.labels || {};
  return [...new Set(Object.values(labels)
    .map(label => (typeof label?.system === "string" ? label.system.trim() : ""))
    .filter(Boolean))]
    .sort((left, right) => left.localeCompare(right));
}

/**
 * Which "use last" memory a row reads and writes (provenanceLastUsedElement.js).
 * Claude rows share one: the MCP frame credits every Claude surface as Claude.
 */
export function lastUsedHostKey(host, settings = AUTHORING_SETTINGS) {
  return isClaudeFamilyContributor(host, settings) ? "claude" : generativeHostKey(host, settings);
}

/**
 * @param {object} document  anything with `provenance` (a puzzle, an essay)
 * @param {{ settings?: object, modelOffers?: object|null }} options
 *   modelOffers: loadProvenanceModelOffers' answer; unavailable means no suggestions
 */
export function provenanceFieldsSummary(document, { settings = AUTHORING_SETTINGS, modelOffers = null, actor = null } = {}) {
  const provenance = document?.provenance || null;
  const hostOption = host => ({ host, hostKey: lastUsedHostKey(host, settings) });
  const unnamedKey = generativeHostKey(UNIDENTIFIED_GENERATIVE_SYSTEM, settings);
  const claudeCodeKey = generativeHostKey(settings.hosts?.labels?.["claude-code"]?.system || "Claude Code", settings);

  const rows = listGenerativeContributorsForEdit(document, settings).map(row => {
    const unnamed = generativeHostKey(row.host, settings) === unnamedKey;
    return {
      host: row.host,
      ...(row.rowKey ? { rowKey: row.rowKey, claudeCode: generativeHostKey(row.host, settings) === claudeCodeKey } : {}),
      model: row.model || "",
      reasoning: row.reasoning || "",
      switch: row.switch || "",
      unnamed,
      hostKey: unnamed ? "" : lastUsedHostKey(row.host, settings)
    };
  });
  const creditsClaude = rows.some(row => row.rowKey);
  const listed = new Set(rows.map(row => generativeHostKey(row.host, settings)));
  const known = knownGenerativeHostSystems(settings);
  const available = Boolean(modelOffers?.available);

  const authorName = creditedAuthorName(actor, settings);
  const part = provenancePart(provenance, authorName, settings);
  return {
    // As saved, for the live preview to apply the form's fields to.
    provenance,
    authorName,
    part,
    partOptions: PROVENANCE_PARTS.map(option => ({ ...option })),
    // Read-only: the provenance as recorded, and the byline derived from it.
    current: renderProvenanceL2(provenance, settings) || "",
    byline: renderProvenanceL1(provenance, settings) || "",
    rows,
    creditsClaude,
    hasUnnamed: rows.some(row => row.unnamed),
    unnamedLabel: UNIDENTIFIED_GENERATIVE_SYSTEM,
    identifyHosts: known.map(hostOption),
    // A host already credited is tuned on its row, not added again; once
    // Claude is credited, another Claude model has its own add row.
    addableHosts: known
      .filter(host => !listed.has(generativeHostKey(host, settings)))
      .filter(host => !(creditsClaude && isClaudeFamilyContributor(host, settings)))
      .map(hostOption),
    models: {
      labels: available ? [...(modelOffers.labels || [])] : [],
      byHost: available ? { ...(modelOffers.offersByName || {}) } : {}
    },
    reasoning: { levels: [...AUTHORING_PROVENANCE_REASONING_LEVELS], labels: { ...AUTHORING_PROVENANCE_REASONING_LABELS } },
    switches: { levels: [...AUTHORING_PROVENANCE_SWITCHES], labels: { ...AUTHORING_PROVENANCE_SWITCH_LABELS } },
    // Someone other than you; when you are the reviewer, the box is empty.
    reviewedBy: part === "reviewed" ? "" : provenance?.reviewedBy || "",
    reviewedByMax: AUTHORING_PROVENANCE_REVIEWED_BY_MAX
  };
}
