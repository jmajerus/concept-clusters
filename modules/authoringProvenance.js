// Stored-document provenance: collaboration mode + contributor rows (see
// docs/dev-briefs/authoring-provenance-shape.md), plus an author-owned
// document-level reviewedBy.
//
// provenance-mcp owns every rule that needs a lookup: which names are AI
// systems, their labels, model names, and the canonical stored form. Stamps
// and the provenance editor write rows through it, already in the form the
// credit line prints, each with its kind. This module needs no lookup:
//
//   - a row with kind "human" is a person; any other row is generative
//     (the service writes every human row with kind "human");
//   - the byline prints stored names verbatim, adding only each row's
//     reasoning/switch labels and showing Claude and Claude Code rows as one
//     entry (display rules the service applies the same way).
//
// The play app renders bylines in the browser, so this file must stay free of
// server settings and lookups. tools/check-provenance-byline-drift.mjs checks
// it against the service's own credit line.

export const AUTHORING_PROVENANCE_COLLABORATION = Object.freeze([
  "human",
  "humanPrimary",
  "aiPrimary",
  "ai"
]);

export const AUTHORING_PROVENANCE_KINDS = Object.freeze(["human", "generative"]);

/**
 * Byline name for a generative contributor whose client could not be
 * identified. Reaching an authoring tool through MCP is itself the evidence
 * of generative authorship, so an unrecognized client is still recorded as
 * AI, just unnamed. Lowercase and descriptive rather than a product name, so
 * the byline reads "Drafted with generative assistance".
 * See docs/dev-briefs/shadow-draft-incident-postmortem.md.
 */
export const UNIDENTIFIED_GENERATIVE_SYSTEM = "generative assistance";

/** Client reasoning/effort tier used during drafting (optional). */
export const AUTHORING_PROVENANCE_REASONING_LEVELS = Object.freeze([
  "default",
  "light",
  "medium",
  "high",
  "extra",
  "extraHigh",
  "ultra",
  "max",
  "noThinking"
]);

/** Client UI toggle used during drafting (optional). Unset = default/off. */
export const AUTHORING_PROVENANCE_SWITCHES = Object.freeze(["fast", "thinking"]);

export const AUTHORING_PROVENANCE_REASONING_LABELS = Object.freeze({
  default: "Default",
  light: "Light",
  medium: "Medium",
  high: "High",
  extraHigh: "Extra High",
  extra: "Extra",
  ultra: "Ultra",
  max: "Max",
  noThinking: "No Thinking"
});

export const AUTHORING_PROVENANCE_SWITCH_LABELS = Object.freeze({
  fast: "Fast",
  thinking: "Thinking"
});

/** Author-owned reviewer name on the lesson byline. Not a contributor. */
export const AUTHORING_PROVENANCE_REVIEWED_BY_MAX = 80;

/**
 * Credit-line wording, the same as provenance-mcp's (GET /api/credit-templates).
 * Kept here because the play app renders in the browser; the drift check
 * fails when the service's wording changes.
 */
export const CREDIT_TEMPLATES = Object.freeze({
  directed: "By {hosts}, with editorial direction by {author}",
  compact: "{hosts}; editor: {author}",
  draftedOnly: "Drafted with {hosts}",
  humanOnly: "By {author}",
  aiPrimary: "Drafted with {hosts}; edited by {author}"
});
export const CREDIT_PREFERRED_TEMPLATE = "directed";
export const CREDIT_MAX_LENGTH = 160;
/** Concept Clusters' mode for mixed human + AI rows with no stored mode. */
export const CREDIT_MIXED_DEFAULT = "aiPrimary";

/** Claude and Claude Code: one family, shown as one byline entry. */
const CLAUDE_FAMILY = Object.freeze({ root: "Claude", members: Object.freeze(["Claude", "Claude Code"]) });

const COLLABORATION_SET = new Set(AUTHORING_PROVENANCE_COLLABORATION);
const KIND_SET = new Set(AUTHORING_PROVENANCE_KINDS);
const REASONING_SET = new Set(AUTHORING_PROVENANCE_REASONING_LEVELS);
const SWITCH_SET = new Set(AUTHORING_PROVENANCE_SWITCHES);

function nonEmptyString(value) {
  return typeof value === "string" && !!value.trim();
}

/** Comparison key for names, as the service's N(): trimmed, single-spaced, lowercase. */
function nameKey(name) {
  return String(name ?? "").trim().replace(/\s+/g, " ").toLowerCase();
}

export function normalizeReasoningLevel(value) {
  if (!nonEmptyString(value)) return undefined;
  const trimmed = value.trim();
  if (REASONING_SET.has(trimmed)) return trimmed;
  const match = Object.entries(AUTHORING_PROVENANCE_REASONING_LABELS)
    .find(([, label]) => label.toLowerCase() === trimmed.toLowerCase());
  return match ? match[0] : undefined;
}

export function normalizeClientSwitch(value) {
  if (!nonEmptyString(value)) return undefined;
  const trimmed = value.trim();
  if (SWITCH_SET.has(trimmed)) return trimmed;
  const match = Object.entries(AUTHORING_PROVENANCE_SWITCH_LABELS)
    .find(([, label]) => label.toLowerCase() === trimmed.toLowerCase());
  return match ? match[0] : undefined;
}

/**
 * Optional reviewer display name. Blank/invalid values omit the field.
 * Not a contributor: it does not change the collaboration mode.
 */
export function normalizeReviewedBy(value) {
  if (typeof value !== "string") return "";
  const name = value.trim().replace(/\s+/g, " ");
  if (!name || name.length > AUTHORING_PROVENANCE_REVIEWED_BY_MAX) return "";
  return name;
}

/** A stored row read as { kind, name, model?, reasoning?, switch? }, or null. */
function readContributor(entry) {
  if (typeof entry === "string") {
    return entry.trim() ? { kind: "generative", name: entry.trim() } : null;
  }
  if (!entry || typeof entry !== "object" || Array.isArray(entry)) return null;
  if (!nonEmptyString(entry.name)) return null;
  const row = { kind: entry.kind === "human" ? "human" : "generative", name: entry.name.trim() };
  if (nonEmptyString(entry.model)) row.model = entry.model.trim();
  if (nonEmptyString(entry.reasoning)) row.reasoning = entry.reasoning.trim();
  if (nonEmptyString(entry.switch)) row.switch = entry.switch.trim();
  return row;
}

function readContributors(list) {
  return (Array.isArray(list) ? list : []).map(readContributor).filter(Boolean);
}

/**
 * The lean stored shape of one row: a string stays a string; an object keeps
 * name, a valid kind, model, and recognised reasoning/switch.
 */
function storedContributor(entry) {
  if (typeof entry === "string") return entry.trim() || null;
  if (!entry || typeof entry !== "object" || Array.isArray(entry)) return null;
  if (!nonEmptyString(entry.name)) return null;
  const row = { name: entry.name.trim() };
  if (KIND_SET.has(entry.kind)) row.kind = entry.kind;
  if (nonEmptyString(entry.model)) row.model = entry.model.trim();
  const reasoning = normalizeReasoningLevel(entry.reasoning);
  if (reasoning) row.reasoning = reasoning;
  const clientSwitch = normalizeClientSwitch(entry.switch);
  if (clientSwitch) row.switch = clientSwitch;
  return row;
}

function storedName(entry) {
  return typeof entry === "string" ? entry : entry.name;
}

/** The mode the kinds imply: human, ai, or the mixed default. Null with no rows. */
export function inferCollaboration(contributors, mixedDefault = CREDIT_MIXED_DEFAULT) {
  const rows = readContributors(contributors);
  const humans = rows.some(row => row.kind === "human");
  const generative = rows.some(row => row.kind === "generative");
  if (humans && !generative) return "human";
  if (generative && !humans) return "ai";
  if (humans && generative) return mixedDefault;
  return null;
}

/**
 * Keep the mode consistent with the rows' kinds: a sole-kind mode that no
 * longer fits becomes the inferred one; humanPrimary/aiPrimary is kept while
 * both kinds remain.
 */
function reconciledCollaboration(collaboration, contributors) {
  const inferred = inferCollaboration(contributors);
  if (!inferred) return COLLABORATION_SET.has(collaboration) ? collaboration : undefined;
  if (!COLLABORATION_SET.has(collaboration)) return inferred;
  const mixed = mode => mode === "humanPrimary" || mode === "aiPrimary";
  if (mixed(collaboration)) return mixed(inferred) ? collaboration : inferred;
  return collaboration === inferred ? collaboration : inferred;
}

/**
 * Normalize provenance into the lean stored shape, without any lookup:
 * trims names, drops empty rows, merges rows with the same name, and makes
 * the mode agree with the rows' kinds. Names are kept as written (the service
 * writes them in canonical form). Returns undefined for empty/invalid input.
 */
export function normalizeAuthoringProvenance(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return undefined;
  const contributors = [];
  const indexByKey = new Map();
  for (const entry of Array.isArray(raw.contributors) ? raw.contributors : []) {
    const row = storedContributor(entry);
    if (!row) continue;
    const key = nameKey(storedName(row));
    if (indexByKey.has(key)) {
      const index = indexByKey.get(key);
      const earlier = contributors[index];
      contributors[index] = typeof row === "string"
        ? earlier
        : { ...(typeof earlier === "string" ? { name: earlier } : earlier), ...row };
      continue;
    }
    indexByKey.set(key, contributors.length);
    contributors.push(row);
  }
  if (!contributors.length) return undefined;
  const collaboration = reconciledCollaboration(raw.collaboration, contributors);
  if (!collaboration) return undefined;
  const reviewedBy = normalizeReviewedBy(raw.reviewedBy);
  return { collaboration, contributors, ...(reviewedBy ? { reviewedBy } : {}) };
}

export function validateAuthoringProvenance(raw, label = "provenance") {
  if (raw === undefined) return [];
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return [`${label} must be an object when present`];
  }
  if (!Array.isArray(raw.contributors) || raw.contributors.length === 0) {
    return [`${label}.contributors must be a non-empty array when provenance is present`];
  }
  const errors = [];
  if (raw.collaboration !== undefined && !COLLABORATION_SET.has(raw.collaboration)) {
    errors.push(`${label}.collaboration must be one of ${AUTHORING_PROVENANCE_COLLABORATION.join(", ")}`);
  }
  const seen = new Set();
  let humans = 0;
  let generative = 0;
  raw.contributors.forEach((entry, index) => {
    const entryLabel = `${label}.contributors[${index}]`;
    const row = readContributor(entry);
    if (!row) {
      errors.push(`${entryLabel}.name must be a non-empty string`);
      return;
    }
    if (entry && typeof entry === "object" && entry.kind !== undefined && !KIND_SET.has(entry.kind)) {
      errors.push(`${entryLabel}.kind must be one of ${AUTHORING_PROVENANCE_KINDS.join(", ")}`);
    }
    const key = nameKey(row.name);
    if (seen.has(key)) errors.push(`${entryLabel} duplicates name "${row.name}"; upsert in place`);
    seen.add(key);
    if (row.kind === "human") humans += 1;
    else generative += 1;
    if (row.reasoning && !normalizeReasoningLevel(row.reasoning)) {
      errors.push(`${entryLabel}.reasoning must be one of ${AUTHORING_PROVENANCE_REASONING_LEVELS.join(", ")}`);
    }
    if (row.switch && !normalizeClientSwitch(row.switch)) {
      errors.push(`${entryLabel}.switch must be one of ${AUTHORING_PROVENANCE_SWITCHES.join(", ")}`);
    }
  });
  const mode = raw.collaboration;
  if (mode === "human" && generative > 0) {
    errors.push(`${label}: collaboration "human" cannot include generative contributors`);
  }
  if (mode === "ai" && humans > 0) {
    errors.push(`${label}: collaboration "ai" cannot include human contributors`);
  }
  if ((mode === "humanPrimary" || mode === "aiPrimary") && (humans < 1 || generative < 1)) {
    errors.push(`${label}: collaboration "${mode}" requires at least one human and one generative contributor`);
  }
  if (raw.reviewedBy !== undefined && raw.reviewedBy !== null && raw.reviewedBy !== "") {
    if (typeof raw.reviewedBy !== "string") {
      errors.push(`${label}.reviewedBy must be a string`);
    } else {
      const name = raw.reviewedBy.trim().replace(/\s+/g, " ");
      if (!name) {
        errors.push(`${label}.reviewedBy must be a non-empty string when present`);
      } else if (name.length > AUTHORING_PROVENANCE_REVIEWED_BY_MAX) {
        errors.push(`${label}.reviewedBy must be at most ${AUTHORING_PROVENANCE_REVIEWED_BY_MAX} characters`);
      }
    }
  }
  return errors;
}

/** True when this row is the unnamed generative placeholder. */
export function isUnidentifiedGenerativeContributor(entry) {
  const row = readContributor(entry);
  return Boolean(row && row.kind === "generative" &&
    nameKey(row.name) === UNIDENTIFIED_GENERATIVE_SYSTEM);
}

/** "Label (tail)" → { label, tail }; a name without a trailing parenthetical has no tail. */
function splitTail(name) {
  const match = name.match(/^(.+?)\s+\(([^)]+)\)\s*$/);
  return match ? { label: match[1].trim(), tail: match[2].trim() } : { label: name, tail: "" };
}

/** Reasoning then switch, as labels: "High Fast". */
function tierSuffix({ reasoning, switch: clientSwitch } = {}) {
  return [
    AUTHORING_PROVENANCE_REASONING_LABELS[normalizeReasoningLevel(reasoning)] || "",
    AUTHORING_PROVENANCE_SWITCH_LABELS[normalizeClientSwitch(clientSwitch)] || ""
  ].filter(Boolean).join(" ");
}

function withInner(label, parts) {
  const inner = parts.filter(Boolean).join(" ");
  return inner ? `${label} (${inner})` : label;
}

/** A generative row's byline name: its stored name, with its reasoning/switch inside the parentheses. */
function generativeBylineName(row) {
  if (nameKey(row.name) === UNIDENTIFIED_GENERATIVE_SYSTEM) return UNIDENTIFIED_GENERATIVE_SYSTEM;
  const { label, tail } = splitTail(row.name);
  return withInner(label, [tail, tierSuffix(row)]);
}

function claudeFamilyLabel(row) {
  const { label } = splitTail(row.name);
  return CLAUDE_FAMILY.members.find(member => nameKey(member) === nameKey(label)) || null;
}

/**
 * Generative byline names in order. Two or more Claude-family rows become one
 * entry where the first stood: "Claude Code" when every row is Claude Code,
 * else "Claude"; distinct models in order; reasoning and switch only when
 * every row agrees. Display only: stored rows stay as recorded.
 */
function generativeBylineNames(rows) {
  const family = rows.filter(claudeFamilyLabel);
  if (family.length < 2) return rows.map(generativeBylineName);
  const labels = new Set(family.map(claudeFamilyLabel));
  const label = labels.size === 1 ? [...labels][0] : CLAUDE_FAMILY.root;
  const models = [];
  for (const row of family) {
    const { tail } = splitTail(row.name);
    if (tail && !models.some(model => nameKey(model) === nameKey(tail))) models.push(tail);
  }
  const agreed = field => {
    const values = new Set(family.map(row => row[field] || ""));
    return values.size === 1 ? [...values][0] : "";
  };
  const collapsed = withInner(label, [
    models.join(", "),
    tierSuffix({ reasoning: agreed("reasoning"), switch: agreed("switch") })
  ]);
  return rows.flatMap(row => {
    if (row === family[0]) return [collapsed];
    return family.includes(row) ? [] : [generativeBylineName(row)];
  });
}

/** "A", "A and B", "A, B, and C". */
export function joinNames(names) {
  const list = (names || []).map(name => String(name).trim()).filter(Boolean);
  if (list.length <= 1) return list[0] ?? "";
  if (list.length === 2) return `${list[0]} and ${list[1]}`;
  return `${list.slice(0, -1).join(", ")}, and ${list.at(-1)}`;
}

/**
 * Player byline (L1), the same line provenance-mcp's /api/credit prints for
 * stored rows with Concept Clusters' options. Null when nothing fits.
 * Options mirror the service's credit params; the defaults are Concept
 * Clusters'.
 */
export function renderProvenanceL1(provenance, {
  mixedDefault = CREDIT_MIXED_DEFAULT,
  preferred = CREDIT_PREFERRED_TEMPLATE,
  maxLength = CREDIT_MAX_LENGTH,
  templates = CREDIT_TEMPLATES
} = {}) {
  if (!provenance || typeof provenance !== "object" || Array.isArray(provenance)) return null;
  const rows = readContributors(provenance.contributors);
  const mode = provenance.collaboration ?? inferCollaboration(rows, mixedDefault);
  if (!COLLABORATION_SET.has(mode)) return null;
  const author = joinNames(rows.filter(row => row.kind === "human").map(row => row.name));
  let generative = rows.filter(row => row.kind === "generative");
  // The unnamed placeholder adds nothing once a named client is credited.
  const named = generative.filter(row => nameKey(row.name) !== UNIDENTIFIED_GENERATIVE_SYSTEM);
  if (named.length) generative = named;
  const hosts = joinNames(generativeBylineNames(generative));
  const all = { ...CREDIT_TEMPLATES, ...templates };
  const fill = id => (all[id] ?? "").replace("{hosts}", () => hosts).replace("{author}", () => author);
  let line = null;
  if (mode === "human") line = author ? fill("humanOnly") : null;
  else if (mode === "ai") line = hosts ? fill("draftedOnly") : null;
  else if (hosts && author) line = fill(mode === "humanPrimary" ? preferred : "aiPrimary");
  else if (hosts) line = fill("draftedOnly");
  else if (author) line = fill("humanOnly");
  if (line === null) return null;
  const reviewer = normalizeReviewedBy(provenance.reviewedBy);
  const full = reviewer ? `${line}; reviewed by ${reviewer}` : line;
  if (full.length <= maxLength) return full;
  return line.length <= maxLength ? line : null;
}

/** Admin summary (L2): mode, then each stored row with its kind. */
export function renderProvenanceL2(provenance) {
  if (!provenance || !COLLABORATION_SET.has(provenance.collaboration)) return null;
  const rows = readContributors(provenance.contributors);
  if (!rows.length) return null;
  const line = `${provenance.collaboration}: ${rows.map(row => `${row.name} (${row.kind})`).join("; ")}`;
  const reviewer = normalizeReviewedBy(provenance.reviewedBy);
  return reviewer ? `${line}; reviewed by ${reviewer}` : line;
}

/** A copy of the document with its provenance in the lean stored shape; invalid provenance is left for validation to report. */
export function canonicalizeDocumentProvenance(document) {
  if (!document || typeof document !== "object" || Array.isArray(document)) return document;
  const next = structuredClone(document);
  const provenance = next.provenance ? normalizeAuthoringProvenance(next.provenance) : undefined;
  if (provenance) next.provenance = provenance;
  if (!next.provenance) delete next.provenance;
  return next;
}

/**
 * Lesson byline: a hand-written learningIntroduction.credit wins; otherwise
 * the provenance byline.
 */
export function resolveLessonByline({ introduction = null, provenance = null } = {}) {
  const authored = typeof introduction?.credit === "string" ? introduction.credit.trim() : "";
  if (authored) return authored;
  return renderProvenanceL1(provenance) || null;
}
