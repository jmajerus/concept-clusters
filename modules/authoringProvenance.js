// Compact two-axis authoring provenance (see docs/dev-briefs/authoring-provenance-shape.md).
// Model of record: collaboration mode + contributor names, plus each
// generative contributor's own optional model/reasoning/switch and an
// author-owned document-level reviewedBy. Kind is derived on read when
// a name matches authoringHosts.js; provider data is never retained. This is
// an internal stored-document model, not the MCP agent contract: MCP reads
// omit it, and writes reject it while the server stamps a recognized client.
// Player bylines are L1 projections. Dates/roles/scopes stay L3 / unused.
import {
  AUTHORING_SETTINGS,
  fillAuthoringTemplate,
  isKnownGenerativeSystemName,
  knownHostLabelForName,
  preferredCreditTemplateId
} from "./authoringSettings.js";
import { canonicalModelLabel } from "./authoringModelSuggestions.js";
import {
  formatSystemsList,
  parseLessonCredit
} from "./generativeAssistance.js";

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
 * of generative authorship -- a human does not call create_puzzle_draft by
 * hand -- so an unrecognized client is still recorded as AI, just unnamed.
 * Deliberately lowercase and descriptive rather than a product name, so the
 * byline reads "Drafted with generative assistance". It is intentionally not
 * registered in authoringHosts.js: it is the absence of a known host, not a
 * host, and must not appear in the admin host pickers as something
 * selectable. See docs/dev-briefs/shadow-draft-incident-postmortem.md.
 */
export const UNIDENTIFIED_GENERATIVE_SYSTEM = "generative assistance";

/** Client reasoning/effort tier used during drafting (L3; optional). */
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

/** Client UI toggle used during drafting (L3; optional). Unset = default/off. */
export const AUTHORING_PROVENANCE_SWITCHES = Object.freeze([
  "fast",
  "thinking"
]);

export const AUTHORING_PROVENANCE_SWITCH_LABELS = Object.freeze({
  fast: "Fast",
  thinking: "Thinking"
});

/** Author-owned reviewer name on the lesson byline. Not a contributor. */
export const AUTHORING_PROVENANCE_REVIEWED_BY_MAX = 80;

/** @deprecated Renamed to {@link AUTHORING_PROVENANCE_SWITCHES}. */
export const AUTHORING_PROVENANCE_SPEED_LEVELS = AUTHORING_PROVENANCE_SWITCHES;

/** @deprecated Renamed to {@link AUTHORING_PROVENANCE_SWITCH_LABELS}. */
export const AUTHORING_PROVENANCE_SPEED_LABELS = AUTHORING_PROVENANCE_SWITCH_LABELS;

const LEGACY_SPEED_LEVELS = Object.freeze(["normal", "max", "ultracode"]);
const LEGACY_SPEED_LABELS = Object.freeze({
  normal: "Normal",
  max: "Max",
  ultracode: "Ultracode"
});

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

const COLLABORATION_SET = new Set(AUTHORING_PROVENANCE_COLLABORATION);
const KIND_SET = new Set(AUTHORING_PROVENANCE_KINDS);
const REASONING_SET = new Set(AUTHORING_PROVENANCE_REASONING_LEVELS);
const SWITCH_SET = new Set(AUTHORING_PROVENANCE_SWITCHES);
const LEGACY_SPEED_SET = new Set(LEGACY_SPEED_LEVELS);

const CLIENT_TIER_LABELS = Object.freeze(
  [
    ...Object.values(AUTHORING_PROVENANCE_REASONING_LABELS),
    ...Object.values(AUTHORING_PROVENANCE_SWITCH_LABELS),
    ...Object.values(LEGACY_SPEED_LABELS)
  ].sort((a, b) => b.length - a.length)
);

function nonEmptyString(value) {
  return typeof value === "string" && !!value.trim();
}

/** Peel trailing reasoning/switch labels off a model string (longest match first). */
export function stripClientTierLabelsFromModel(model) {
  let rest = typeof model === "string" ? model.trim() : "";
  let changed = true;
  while (changed && rest) {
    changed = false;
    for (const label of CLIENT_TIER_LABELS) {
      if (rest === label) return "";
      const suffix = ` ${label}`;
      if (rest.endsWith(suffix)) {
        rest = rest.slice(0, -suffix.length).trim();
        changed = true;
        break;
      }
    }
  }
  return rest;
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

function migrateLegacySpeedField(value) {
  if (!nonEmptyString(value)) return undefined;
  const trimmed = value.trim();
  if (trimmed === "fast" || trimmed.toLowerCase() === "fast") return "fast";
  if (LEGACY_SPEED_SET.has(trimmed)) return undefined;
  const legacy = Object.entries(LEGACY_SPEED_LABELS)
    .find(([, label]) => label.toLowerCase() === trimmed.toLowerCase());
  if (legacy) return undefined;
  return undefined;
}

/** @deprecated Use {@link normalizeClientSwitch}. */
export function normalizeSpeedLevel(value) {
  return normalizeClientSwitch(value) || migrateLegacySpeedField(value);
}

function pickProvenanceReviewerSettings(raw) {
  const out = {};
  const reviewedBy = normalizeReviewedBy(raw?.reviewedBy);
  if (reviewedBy) out.reviewedBy = reviewedBy;
  return out;
}

/**
 * Fold legacy document-wide provenance.reasoning/.switch (pre-per-client)
 * onto the sole generative contributor, when there is exactly one -- the
 * only case where "whose reasoning was this" is unambiguous. Zero or
 * multiple generative contributors drop the legacy value rather than guess.
 */
function foldLegacyClientSettings(provenance, raw, settings = AUTHORING_SETTINGS) {
  if (!provenance) return provenance;
  const legacyReasoning = normalizeReasoningLevel(raw?.reasoning);
  const legacySwitch = normalizeClientSwitch(raw?.switch) || migrateLegacySpeedField(raw?.speed);
  if (!legacyReasoning && !legacySwitch) return provenance;

  const generative = expandContributors(provenance.contributors, settings)
    .filter(entry => entry.kind === "generative");
  if (generative.length !== 1) return provenance;
  const target = generative[0];
  const targetKey = generativeHostKey(target.name, settings);
  if (
    (legacyReasoning && nonEmptyString(target.reasoning)) &&
    (legacySwitch && nonEmptyString(target.switch))
  ) {
    return provenance;
  }

  const contributors = provenance.contributors.map(existing => {
    const expanded = expandProvenanceContributor(existing, settings);
    if (!expanded || expanded.kind !== "generative" || generativeHostKey(expanded.name, settings) !== targetKey) {
      return existing;
    }
    return compactProvenanceContributor({
      ...expanded,
      ...(legacyReasoning && !nonEmptyString(expanded.reasoning) ? { reasoning: legacyReasoning } : {}),
      ...(legacySwitch && !nonEmptyString(expanded.switch) ? { switch: legacySwitch } : {})
    }, settings);
  });
  return { ...provenance, contributors };
}

/**
 * Optional reviewer display name. Blank/invalid values omit the field.
 * Not a contributor — it does not change collaboration inference.
 */
export function normalizeReviewedBy(value) {
  if (typeof value !== "string") return "";
  const name = value.trim().replace(/\s+/g, " ");
  if (!name || name.length > AUTHORING_PROVENANCE_REVIEWED_BY_MAX) return "";
  return name;
}

function appendReviewedBy(line, provenance) {
  if (!line) return null;
  const name = normalizeReviewedBy(provenance?.reviewedBy);
  if (!name) return line;
  return `${line}; reviewed by ${name}`;
}

function contributorNameKey(name) {
  return String(name).trim().toLowerCase();
}

/**
 * Split a generative contributor label into stable host + optional model.
 * Known hosts use the settings table; unknown names fall back to a trailing
 * parenthetical when present.
 */
export function splitGenerativeContributorLabel(name, settings = AUTHORING_SETTINGS) {
  if (!nonEmptyString(name)) return { host: "", model: "" };
  const trimmed = name.trim();
  const known = knownHostLabelForName(trimmed, settings);
  if (known) {
    const system = known.system;
    if (trimmed === system) return { host: system, model: "" };
    const prefix = `${system} (`;
    if (trimmed.startsWith(prefix) && trimmed.endsWith(")")) {
      return { host: system, model: trimmed.slice(prefix.length, -1).trim() };
    }
    return { host: system, model: "" };
  }
  const match = trimmed.match(/^(.+?)\s+\(([^)]+)\)\s*$/);
  if (match) {
    return { host: match[1].trim(), model: match[2].trim() };
  }
  return { host: trimmed, model: "" };
}

/** Drop a model string's leading host token when it repeats the host label. */
export function stripRedundantHostModelPrefix(host, model) {
  const hostTrim = typeof host === "string" ? host.trim() : "";
  const modelTrim = typeof model === "string" ? model.trim() : "";
  if (!hostTrim || !modelTrim) return modelTrim;
  if (modelTrim.toLowerCase() === hostTrim.toLowerCase()) return "";
  const prefix = `${hostTrim} `;
  if (modelTrim.toLowerCase().startsWith(prefix.toLowerCase())) {
    const rest = modelTrim.slice(prefix.length).trim();
    return rest || modelTrim;
  }
  return modelTrim;
}

function normalizeModelForContributor(host, model, settings = AUTHORING_SETTINGS) {
  return canonicalModelLabel(
    stripRedundantHostModelPrefix(host, model),
    settings.modelSuggestions
  );
}

/** Compose a generative contributor display/storage name from host + model. */
export function formatGenerativeContributorLabel(host, model, settings = AUTHORING_SETTINGS) {
  const hostLabel = typeof host === "string" ? host.trim() : "";
  if (!hostLabel) return "";
  const modelLabel = normalizeModelForContributor(hostLabel, model, settings);
  if (!modelLabel) return hostLabel;
  if (settings.hosts?.includeModelInLabel === false) return hostLabel;
  return `${hostLabel} (${modelLabel})`;
}

/** Display labels for stored client reasoning/switch, in byline order. */
export function formatProvenanceClientTierSuffix(provenance) {
  const parts = [];
  const reasoning = normalizeReasoningLevel(provenance?.reasoning);
  const switchId = normalizeClientSwitch(provenance?.switch) ||
    migrateLegacySpeedField(provenance?.speed);
  if (reasoning) parts.push(AUTHORING_PROVENANCE_REASONING_LABELS[reasoning]);
  if (switchId) parts.push(AUTHORING_PROVENANCE_SWITCH_LABELS[switchId]);
  return parts.join(" ");
}

/**
 * L1 generative name: host (model) plus that contributor's own reasoning/
 * switch labels. Both concatenate when present: "Cursor (Grok 4.6 High Fast)".
 * Accepts an expanded contributor ({ name, reasoning?, switch? }) or a bare
 * name string (no suffix).
 */
export function formatGenerativeBylineName(contributor, settings = AUTHORING_SETTINGS) {
  const name = typeof contributor === "string" ? contributor : contributor?.name;
  const display = normalizeGenerativeContributorDisplayName(name, settings);
  if (!nonEmptyString(display)) return display;
  const suffix = formatProvenanceClientTierSuffix(contributor);
  const match = display.match(/^(.*)\s+\(([^)]+)\)\s*$/);
  if (match) {
    const host = match[1];
    const modelCore = stripClientTierLabelsFromModel(match[2].trim());
    const inner = [modelCore, suffix].filter(Boolean).join(" ");
    return inner ? `${host} (${inner})` : host;
  }
  return suffix ? `${display} (${suffix})` : display;
}

/**
 * Normalize a stored generative contributor name for display (bylines, admin).
 * Collapses repeats like "Cursor (Cursor Grok 4.6)" → "Cursor (Grok 4.6)".
 */
export function normalizeGenerativeContributorDisplayName(name, settings = AUTHORING_SETTINGS) {
  if (!nonEmptyString(name)) return name;
  const trimmed = name.trim();
  const { host, model } = splitGenerativeContributorLabel(trimmed, settings);
  if (!model) return trimmed;
  return formatGenerativeContributorLabel(host, model, settings) || trimmed;
}

/** Stable upsert key for generative contributors (host label, not full name). */
export function generativeHostKey(name, settings = AUTHORING_SETTINGS) {
  if (!nonEmptyString(name)) return "";
  const known = knownHostLabelForName(name.trim(), settings);
  if (known) return known.system.trim().toLowerCase();
  return contributorNameKey(splitGenerativeContributorLabel(name.trim(), settings).host);
}

/** Infer kind from the known-host allowlist; unknown names default to human. */
export function inferContributorKind(name, settings = AUTHORING_SETTINGS) {
  return isKnownGenerativeSystemName(name, settings) ? "generative" : "human";
}

/**
 * Expand a stored or loose contributor for mode inference / L1 / L2.
 * Always yields `{ kind, name, model? }` with kind filled in.
 */
export function expandProvenanceContributor(entry, settings = AUTHORING_SETTINGS) {
  if (typeof entry === "string" && entry.trim()) {
    const name = entry.trim();
    return { kind: inferContributorKind(name, settings), name };
  }
  if (!entry || typeof entry !== "object" || Array.isArray(entry)) return null;
  if (!nonEmptyString(entry.name)) return null;
  const name = entry.name.trim();
  const inferred = inferContributorKind(name, settings);
  const kind = KIND_SET.has(entry.kind) ? entry.kind : inferred;
  const next = { kind, name };
  if (nonEmptyString(entry.model)) next.model = entry.model.trim();
  else {
    const parsedModel = splitGenerativeContributorLabel(name, settings).model;
    if (parsedModel) next.model = parsedModel;
  }
  if (nonEmptyString(entry.reasoning)) next.reasoning = entry.reasoning.trim();
  if (nonEmptyString(entry.switch)) next.switch = entry.switch.trim();
  return next;
}

/**
 * Persist only non-derivable fields. Kind is omitted when it matches host
 * inference; provider is never persisted.
 * Explicit kind overrides (e.g. treating a host name as human) are kept.
 */
export function compactProvenanceContributor(entry, settings = AUTHORING_SETTINGS) {
  const expanded = expandProvenanceContributor(entry, settings);
  if (!expanded) return null;
  const inferred = inferContributorKind(expanded.name, settings);
  const next = { name: expanded.name };
  if (KIND_SET.has(expanded.kind) && expanded.kind !== inferred) {
    next.kind = expanded.kind;
  }
  if (nonEmptyString(expanded.model)) {
    const embedded = expanded.name.toLowerCase().includes(
      `(${expanded.model.trim().toLowerCase()})`
    );
    if (!embedded) next.model = expanded.model;
  }
  if (nonEmptyString(expanded.reasoning)) next.reasoning = expanded.reasoning;
  if (nonEmptyString(expanded.switch)) next.switch = expanded.switch;
  return next;
}

/**
 * Coerce a loose agent-friendly contributor into the expanded runtime shape.
 * Prefer compactProvenanceContributor when writing storage.
 */
export function coerceProvenanceContributor(entry, settings = AUTHORING_SETTINGS) {
  return expandProvenanceContributor(entry, settings);
}

function normalizeContributor(entry, settings = AUTHORING_SETTINGS) {
  const expanded = expandProvenanceContributor(entry, settings);
  if (!expanded) return null;
  const explicitKind = entry && typeof entry === "object" && !Array.isArray(entry) &&
    KIND_SET.has(entry.kind) ? entry.kind : null;
  // A caller may deliberately classify a known host name as human (or an
  // unknown name as generative). Keep that non-derivable override intact.
  if (explicitKind && explicitKind !== inferContributorKind(expanded.name, settings)) {
    return compactProvenanceContributor(entry, settings);
  }

  const split = splitGenerativeContributorLabel(expanded.name, settings);
  if (split.model) {
    const knownHost = knownHostLabelForName(split.host, settings);
    if (knownHost || expanded.kind === "generative") {
      const model = expanded.model || split.model;
      const name = formatGenerativeContributorLabel(
        knownHost?.system || split.host,
        model,
        settings
      );
      return compactProvenanceContributor({
        kind: "generative",
        name,
        ...(expanded.model ? { model: canonicalModelLabel(expanded.model, settings.modelSuggestions) } : {}),
        ...(expanded.reasoning ? { reasoning: expanded.reasoning } : {}),
        ...(expanded.switch ? { switch: expanded.switch } : {})
      }, settings);
    }
  }

  if (isKnownGenerativeSystemName(expanded.name, settings)) {
    const known = knownHostLabelForName(expanded.name, settings);
    return compactProvenanceContributor({
      kind: "generative",
      name: known?.system || expanded.name,
      ...(expanded.model ? { model: canonicalModelLabel(expanded.model, settings.modelSuggestions) } : {}),
      ...(expanded.reasoning ? { reasoning: expanded.reasoning } : {}),
      ...(expanded.switch ? { switch: expanded.switch } : {})
    }, settings);
  }
  return compactProvenanceContributor(entry, settings);
}

function expandContributors(list, settings = AUTHORING_SETTINGS) {
  return (list || [])
    .map(entry => expandProvenanceContributor(entry, settings))
    .filter(Boolean);
}

/**
 * Normalize loose provenance (optional collaboration; string contributors)
 * into the lean stored shape. Returns undefined when empty/invalid input.
 * Mixed human+AI defaults to aiPrimary (honest for agent-authored drafts);
 * set collaboration to humanPrimary when a human has taken editorial lead.
 */
export function normalizeAuthoringProvenance(raw, settings = AUTHORING_SETTINGS) {
  if (raw === undefined) return undefined;
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return undefined;

  const contributors = [];
  const seen = new Set();
  for (const entry of raw.contributors || []) {
    const next = normalizeContributor(entry, settings);
    if (!next) continue;
    const key = contributorNameKey(next.name);
    if (seen.has(key)) {
      const index = contributors.findIndex(c => contributorNameKey(c.name) === key);
      if (index >= 0) {
        contributors[index] = compactProvenanceContributor({
          ...expandProvenanceContributor(contributors[index], settings),
          ...expandProvenanceContributor(entry, settings),
          name: next.name
        }, settings);
      }
      continue;
    }
    seen.add(key);
    contributors.push(next);
  }
  if (!contributors.length) return undefined;

  const expanded = expandContributors(contributors, settings);
  let collaboration = COLLABORATION_SET.has(raw.collaboration)
    ? raw.collaboration
    : inferCollaboration(expanded);
  if (!collaboration) return undefined;

  const reconciled = reconcileCollaboration({
    collaboration,
    contributors,
    ...pickProvenanceReviewerSettings(raw)
  }, settings);
  return foldLegacyClientSettings(reconciled, raw, settings);
}

export function validateAuthoringProvenance(raw, label = "provenance") {
  if (raw === undefined) return [];
  const normalized = normalizeAuthoringProvenance(raw);
  if (!normalized) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      return [`${label} must be an object when present`];
    }
    if (!Array.isArray(raw.contributors) || raw.contributors.length === 0) {
      return [`${label}.contributors must be a non-empty array when provenance is present`];
    }
    return [`${label} could not be normalized to a valid collaboration + contributors shape`];
  }

  const errors = [];
  if (!COLLABORATION_SET.has(normalized.collaboration)) {
    errors.push(
      `${label}.collaboration must be one of ${AUTHORING_PROVENANCE_COLLABORATION.join(", ")}`
    );
  }
  const expanded = expandContributors(normalized.contributors);
  const seen = new Set();
  let humans = 0;
  let generative = 0;
  expanded.forEach((entry, index) => {
    const entryLabel = `${label}.contributors[${index}]`;
    if (!KIND_SET.has(entry.kind)) {
      errors.push(
        `${entryLabel}.kind must be one of ${AUTHORING_PROVENANCE_KINDS.join(", ")}`
      );
    }
    if (!nonEmptyString(entry.name)) {
      errors.push(`${entryLabel}.name must be a non-empty string`);
    }
    const key = contributorNameKey(entry.name);
    if (seen.has(key)) {
      errors.push(
        `${entryLabel} duplicates name "${entry.name}"; upsert in place`
      );
    }
    seen.add(key);
    if (entry.kind === "human") humans += 1;
    if (entry.kind === "generative") generative += 1;
    if (entry.reasoning !== undefined && entry.reasoning !== null && entry.reasoning !== "") {
      if (!normalizeReasoningLevel(entry.reasoning)) {
        errors.push(
          `${entryLabel}.reasoning must be one of ${AUTHORING_PROVENANCE_REASONING_LEVELS.join(", ")}`
        );
      }
    }
    if (entry.switch !== undefined && entry.switch !== null && entry.switch !== "") {
      if (!normalizeClientSwitch(entry.switch)) {
        errors.push(
          `${entryLabel}.switch must be one of ${AUTHORING_PROVENANCE_SWITCHES.join(", ")}`
        );
      }
    }
  });

  const mode = normalized.collaboration;
  if (mode === "human" && generative > 0) {
    errors.push(`${label}: collaboration "human" cannot include generative contributors`);
  }
  if (mode === "ai" && humans > 0) {
    errors.push(`${label}: collaboration "ai" cannot include human contributors`);
  }
  if ((mode === "humanPrimary" || mode === "aiPrimary") && (humans < 1 || generative < 1)) {
    errors.push(
      `${label}: collaboration "${mode}" requires at least one human and one generative contributor`
    );
  }

  // Explicit mode that fights inferred kinds (e.g. agent forced "ai" with a person).
  if (
    COLLABORATION_SET.has(raw.collaboration) &&
    raw.collaboration !== normalized.collaboration &&
    (raw.collaboration === "human" || raw.collaboration === "ai")
  ) {
    errors.push(
      `${label}: collaboration "${raw.collaboration}" is inconsistent with contributor kinds`
    );
  }
  if (raw.reviewedBy !== undefined && raw.reviewedBy !== null && raw.reviewedBy !== "") {
    if (typeof raw.reviewedBy !== "string") {
      errors.push(`${label}.reviewedBy must be a string`);
    } else {
      const name = raw.reviewedBy.trim().replace(/\s+/g, " ");
      if (!name) {
        errors.push(`${label}.reviewedBy must be a non-empty string when present`);
      } else if (name.length > AUTHORING_PROVENANCE_REVIEWED_BY_MAX) {
        errors.push(
          `${label}.reviewedBy must be at most ${AUTHORING_PROVENANCE_REVIEWED_BY_MAX} characters`
        );
      }
    }
  }
  return errors;
}

/** Replace-or-append by name. Does not invent or change collaboration. */
export function upsertProvenanceContributor(provenance, contributor) {
  const nextContributor = normalizeContributor(contributor);
  if (!nextContributor) return provenance;

  const base = provenance && typeof provenance === "object" && !Array.isArray(provenance)
    ? provenance
    : null;
  const contributors = Array.isArray(base?.contributors) ? [...base.contributors] : [];
  const key = contributorNameKey(nextContributor.name);
  const index = contributors.findIndex(existing =>
    existing &&
    nonEmptyString(existing.name) &&
    contributorNameKey(existing.name) === key
  );
  if (index < 0) contributors.push(nextContributor);
  else {
    contributors[index] = compactProvenanceContributor({
      ...expandProvenanceContributor(contributors[index]),
      ...expandProvenanceContributor(nextContributor),
      name: nextContributor.name
    });
  }

  return {
    ...(base || {}),
    ...(base?.collaboration ? { collaboration: base.collaboration } : {}),
    contributors
  };
}

/**
 * Infer a consistent collaboration mode from contributor kinds when seeding.
 * Accepts lean or expanded contributor entries.
 */
export function inferCollaboration(contributors, settings = AUTHORING_SETTINGS) {
  const list = expandContributors(contributors, settings);
  let humans = 0;
  let generative = 0;
  for (const entry of list) {
    if (entry.kind === "human") humans += 1;
    if (entry.kind === "generative") generative += 1;
  }
  if (humans && !generative) return "human";
  if (generative && !humans) return "ai";
  if (humans && generative) return "aiPrimary";
  return null;
}

/**
 * Keep collaboration consistent after adding a contributor. Never invent people.
 * Sole-kind modes upgrade to aiPrimary when the other kind appears; explicit
 * humanPrimary / aiPrimary is preserved while both kinds remain.
 */
export function reconcileCollaboration(provenance, settings = AUTHORING_SETTINGS) {
  if (!provenance || typeof provenance !== "object") return provenance;
  const contributors = Array.isArray(provenance.contributors)
    ? provenance.contributors.map(entry =>
      compactProvenanceContributor(entry, settings)
    ).filter(Boolean)
    : [];
  const inferred = inferCollaboration(contributors, settings);
  const clientSettings = pickProvenanceReviewerSettings(provenance);
  if (!inferred) {
    const collaboration = COLLABORATION_SET.has(provenance.collaboration)
      ? provenance.collaboration
      : undefined;
    if (collaboration) return { collaboration, contributors, ...clientSettings };
    if (contributors.length) return { contributors, ...clientSettings };
    return provenance;
  }

  let collaboration = provenance.collaboration;
  if (!COLLABORATION_SET.has(collaboration)) {
    collaboration = inferred;
  } else if (collaboration === "human" && inferred !== "human") {
    collaboration = inferred;
  } else if (collaboration === "ai" && inferred !== "ai") {
    collaboration = inferred;
  } else if (
    (collaboration === "humanPrimary" || collaboration === "aiPrimary") &&
    inferred !== "humanPrimary" &&
    inferred !== "aiPrimary"
  ) {
    collaboration = inferred;
  }

  const next = { collaboration, contributors, ...pickProvenanceReviewerSettings(provenance) };
  return next;
}

/**
 * Upsert a generative system into provenance and reconcile mode.
 * model/reasoning/switch each follow "provided wins, else preserve what's
 * already stored for this host" -- a host-only stamp (typical Cursor MCP)
 * must not wipe a stored model or reasoning/switch just by omitting them.
 * Pass "" explicitly to clear a field.
 */
export function upsertGenerativeProvenance(
  provenance,
  { system, model, reasoning, switch: switchValue } = {},
  settings = AUTHORING_SETTINGS
) {
  if (!nonEmptyString(system)) return provenance;

  const trimmedSystem = system.trim();
  const { host, model: parsedModel } = splitGenerativeContributorLabel(trimmedSystem, settings);
  const hostLabel = knownHostLabelForName(trimmedSystem, settings)?.system || host;
  const modelProvided = model !== undefined;
  let resolvedModel = modelProvided
    ? (typeof model === "string" ? model.trim() : "")
    : (parsedModel || "");
  const reasoningProvided = reasoning !== undefined;
  const resolvedReasoning = reasoningProvided && typeof reasoning === "string" ? reasoning.trim() : "";
  const switchProvided = switchValue !== undefined;
  const resolvedSwitch = switchProvided && typeof switchValue === "string" ? switchValue.trim() : "";

  const base = provenance && typeof provenance === "object" && !Array.isArray(provenance)
    ? provenance
    : null;
  const contributors = Array.isArray(base?.contributors) ? [...base.contributors] : [];
  const targetKey = generativeHostKey(hostLabel, settings);
  const index = contributors.findIndex(existing => {
    if (!existing || !nonEmptyString(existing.name)) return false;
    const expanded = expandProvenanceContributor(existing, settings);
    if (expanded?.kind !== "generative") return false;
    return generativeHostKey(expanded.name, settings) === targetKey;
  });
  const existingExpanded = index >= 0 ? expandProvenanceContributor(contributors[index], settings) : null;

  // Explicit model: "" still clears.
  if (index >= 0 && !modelProvided && !parsedModel) {
    const existingSplit = splitGenerativeContributorLabel(existingExpanded.name, settings);
    resolvedModel = existingExpanded.model || existingSplit.model || "";
  }
  resolvedModel = canonicalModelLabel(resolvedModel, settings.modelSuggestions);
  const finalReasoning = reasoningProvided ? resolvedReasoning : (existingExpanded?.reasoning || "");
  const finalSwitch = switchProvided ? resolvedSwitch : (existingExpanded?.switch || "");

  const name = formatGenerativeContributorLabel(hostLabel, resolvedModel, settings);

  const nextContributor = compactProvenanceContributor({
    kind: "generative",
    name,
    ...(resolvedModel ? { model: resolvedModel } : {}),
    ...(finalReasoning ? { reasoning: finalReasoning } : {}),
    ...(finalSwitch ? { switch: finalSwitch } : {})
  }, settings);
  if (!nextContributor) return provenance;

  if (index < 0) contributors.push(nextContributor);
  else contributors[index] = nextContributor;

  const next = {
    ...(base || {}),
    ...(base?.collaboration ? { collaboration: base.collaboration } : {}),
    contributors
  };
  return reconcileCollaboration(next, settings);
}

/** Upsert a human into provenance and reconcile mode. */
export function upsertHumanProvenance(provenance, { name } = {}) {
  if (!nonEmptyString(name)) return provenance;
  const next = upsertProvenanceContributor(provenance, {
    kind: "human",
    name: name.trim()
  });
  return reconcileCollaboration(next);
}

export function contributorsByKind(provenance, kind, settings = AUTHORING_SETTINGS) {
  return expandContributors(provenance?.contributors, settings)
    .filter(entry => entry.kind === kind)
    .map(entry => entry.name);
}

/** L2 agent/admin summary — mode + names; no dates/roles/scopes. */
export function renderProvenanceL2(provenance, settings = AUTHORING_SETTINGS) {
  if (!provenance || !COLLABORATION_SET.has(provenance.collaboration)) return null;
  const contributors = collapseClaudeFamilyEntries(
    expandContributors(provenance.contributors, settings), settings);
  if (!contributors.length) return null;
  const parts = contributors.map(entry => {
    const name = entry.collapsed
      ? entry.name
      : entry.kind === "generative"
      ? normalizeGenerativeContributorDisplayName(entry.name, settings)
      : entry.name;
    return `${name} (${entry.kind})`;
  });
  return appendReviewedBy(`${provenance.collaboration}: ${parts.join("; ")}`, provenance);
}

/**
 * L1 player byline from mode + names. Product-side; not the agent contract.
 * Uses AUTHORING_SETTINGS.credit templates where they fit.
 */
export function renderProvenanceL1(provenance, settings = AUTHORING_SETTINGS) {
  if (!provenance || !COLLABORATION_SET.has(provenance.collaboration)) return null;
  const humans = contributorsByKind(provenance, "human", settings);
  const generativeEntries = collapseClaudeFamilyEntries(
    expandContributors(provenance.contributors, settings), settings)
    .filter(entry => entry.kind === "generative");
  const namedGenerative = generativeEntries.filter(entry =>
    !isUnidentifiedGenerativeContributor(entry, settings)
  );
  // The unnamed placeholder records an original draft whose client was never
  // identified. Once a named client is also credited, "generative assistance"
  // adds nothing a reader can use, so the player byline leaves it out. The
  // stored contributor and the admin summary still keep it.
  const generative = (namedGenerative.length ? namedGenerative : generativeEntries)
    .map(entry => entry.bylineName || formatGenerativeBylineName(entry, settings));
  const templates = settings.credit?.templates || {};
  const humanList = formatSystemsList(humans);
  const genList = formatSystemsList(generative);

  let line = null;
  switch (provenance.collaboration) {
    case "human":
      line = humanList
        ? fillAuthoringTemplate(templates.humanOnly || "By {author}", { author: humanList })
        : null;
      break;
    case "ai":
      line = genList
        ? fillAuthoringTemplate(templates.draftedOnly || "Drafted with {hosts}", { hosts: genList })
        : null;
      break;
    case "humanPrimary": {
      if (!genList && !humanList) break;
      if (!genList) {
        line = fillAuthoringTemplate(templates.humanOnly || "By {author}", { author: humanList });
        break;
      }
      if (!humanList) {
        line = fillAuthoringTemplate(templates.draftedOnly || "Drafted with {hosts}", { hosts: genList });
        break;
      }
      const preferredId = preferredCreditTemplateId(settings);
      const template = templates[preferredId] || templates.directed;
      line = fillAuthoringTemplate(template, { hosts: genList, author: humanList });
      break;
    }
    case "aiPrimary": {
      if (!genList && !humanList) break;
      if (!humanList) {
        line = fillAuthoringTemplate(templates.draftedOnly || "Drafted with {hosts}", { hosts: genList });
        break;
      }
      if (!genList) {
        line = fillAuthoringTemplate(templates.humanOnly || "By {author}", { author: humanList });
        break;
      }
      line = `Drafted with ${genList}; edited by ${humanList}`;
      break;
    }
    default:
      break;
  }
  return appendReviewedBy(line, provenance);
}

function applyCreditMax(line, settings = AUTHORING_SETTINGS) {
  if (!line) return null;
  const max = settings.credit?.maxLength || 160;
  if (line.length <= max) return line;
  const withoutReviewer = line.replace(/; reviewed by [^;]+$/, "");
  if (withoutReviewer !== line && withoutReviewer.length <= max) return withoutReviewer;
  return null;
}

/**
 * Normalize current provenance and parseable lesson credits. When L1 can
 * render, drop the duplicated stored credit so the byline stays derived.
 * Opaque freeform credits remain author-owned text.
 */
export function canonicalizeDocumentProvenance(document, {
  settings = AUTHORING_SETTINGS
} = {}) {
  if (!document || typeof document !== "object" || Array.isArray(document)) {
    return document;
  }
  const next = structuredClone(document);
  let provenance = next.provenance && typeof next.provenance === "object"
    ? next.provenance
    : undefined;

  const intro = next.learningIntroduction;
  if (intro && typeof intro === "object" && !Array.isArray(intro)) {
    const credit = typeof intro.credit === "string" ? intro.credit.trim() : "";
    const parsed = credit ? parseLessonCredit(credit, settings) : null;

    if (parsed?.author) {
      if (isKnownGenerativeSystemName(parsed.author, settings)) {
        const known = knownHostLabelForName(parsed.author, settings);
        provenance = upsertGenerativeProvenance(provenance, {
          system: known?.system || parsed.author
        }, settings);
      } else {
        provenance = upsertHumanProvenance(provenance, { name: parsed.author });
      }
    }
    for (const host of parsed?.hosts || []) {
      provenance = upsertGenerativeProvenance(provenance, { system: host });
    }
    // Bylines that name editorial direction imply humanPrimary, not the
    // automatic mixed-contributor default (aiPrimary).
    const editorialByline = parsed &&
      ["directed", "compact", "legacyAssist"].includes(parsed.acceptId);
    if (editorialByline && provenance) {
      provenance = reconcileCollaboration({
        ...provenance,
        collaboration: "humanPrimary"
      }, settings);
    }

    if (provenance) {
      provenance = normalizeAuthoringProvenance(provenance, settings) || provenance;
      next.provenance = provenance;
      const l1 = applyCreditMax(renderProvenanceL1(provenance, settings), settings);
      // Drop stored credit when absent or parseable — byline becomes derived.
      // Keep opaque freeform credits as a legacy escape hatch.
      if (l1 && (!credit || parsed)) delete intro.credit;
    }
  } else if (provenance) {
    next.provenance = normalizeAuthoringProvenance(provenance, settings) || provenance;
  }

  if (!next.provenance) delete next.provenance;
  return next;
}

/**
 * Generative hosts on a draft for the model editor, read from provenance.
 */
export function listGenerativeContributorsForEdit(document, settings = AUTHORING_SETTINGS) {
  const seen = new Map();

  for (const entry of expandContributors(document?.provenance?.contributors, settings)) {
    if (entry.kind !== "generative") continue;
    // Claude rows may repeat with different models, so each is its own row,
    // addressed by its full name (rowKey) rather than the shared host.
    const rowKey = isClaudeFamilyContributor(entry.name, settings)
      ? claudeRowKey(entry, settings)
      : "";
    const key = rowKey ? `claude-row:${contributorNameKey(rowKey)}` : generativeHostKey(entry.name, settings);
    if (!key || seen.has(key)) continue;
    const known = knownHostLabelForName(entry.name, settings);
    const split = splitGenerativeContributorLabel(entry.name, settings);
    seen.set(key, {
      host: known?.system || split.host,
      ...(rowKey ? { rowKey } : {}),
      model: canonicalModelLabel(
        stripClientTierLabelsFromModel(entry.model || split.model || ""),
        settings.modelSuggestions
      ),
      reasoning: normalizeReasoningLevel(entry.reasoning) || "",
      switch: normalizeClientSwitch(entry.switch) || ""
    });
  }

  return [...seen.values()];
}

/** True when this contributor is the unnamed generative placeholder. */
export function isUnidentifiedGenerativeContributor(entry, settings = AUTHORING_SETTINGS) {
  const expanded = expandProvenanceContributor(entry, settings);
  if (!expanded || expanded.kind !== "generative") return false;
  return generativeHostKey(expanded.name, settings) ===
    generativeHostKey(UNIDENTIFIED_GENERATIVE_SYSTEM, settings);
}

/** The unnamed placeholder, however many other contributors are credited. */
export function unidentifiedGenerativeContributor(provenance, settings = AUTHORING_SETTINGS) {
  for (const entry of provenance?.contributors || []) {
    if (isUnidentifiedGenerativeContributor(entry, settings)) {
      return expandProvenanceContributor(entry, settings);
    }
  }
  return null;
}

/** The unnamed placeholder, when it is the document's only generative entry. */
export function soleUnidentifiedGenerativeContributor(provenance, settings = AUTHORING_SETTINGS) {
  const generative = (provenance?.contributors || [])
    .map(entry => expandProvenanceContributor(entry, settings))
    .filter(entry => entry?.kind === "generative");
  if (generative.length !== 1) return null;
  return isUnidentifiedGenerativeContributor(generative[0], settings) ? generative[0] : null;
}

/**
 * Name the agent behind the unnamed generative placeholder (drafts page).
 *
 * "generative assistance" is not a contributor -- it is an unfilled blank
 * about a contributor that certainly existed, since reaching an authoring tool
 * over MCP is itself the evidence. Naming it therefore completes one record
 * rather than swapping one party for another, so it replaces in place: same
 * position, same collaboration mode, no second generative entry to suppress at
 * render time and no removal step required.
 *
 * Only the placeholder can be renamed this way. A host that a client actually
 * presented is an observation, and a human must not overwrite one by typing
 * over it -- that correction is remove-then-add, which records it as the claim
 * it is. (When per-contributor `attested` lands, this restriction can relax to
 * "anything not attested".)
 */
export function identifyUnnamedGenerativeContributor(document, {
  host,
  model = "",
  settings = AUTHORING_SETTINGS
} = {}) {
  if (!document || typeof document !== "object" || Array.isArray(document)) {
    throw new Error("document must be an object");
  }
  if (!nonEmptyString(host)) throw new Error("host is required");

  const hostLabel = host.trim();
  if (generativeHostKey(hostLabel, settings) ===
    generativeHostKey(UNIDENTIFIED_GENERATIVE_SYSTEM, settings)) {
    throw new Error(
      "the unnamed placeholder cannot be named as itself; choose a drafting client"
    );
  }
  if (!isKnownGenerativeSystemName(hostLabel, settings)) {
    // An unknown system must never reach a player-facing byline; the same rule
    // the MCP boundary applies to a client it does not recognize.
    throw new Error(`"${hostLabel}" is not a known drafting client`);
  }

  const contributors = [...(document.provenance?.contributors || [])];
  const index = contributors.findIndex(entry =>
    isUnidentifiedGenerativeContributor(entry, settings));
  if (index < 0) {
    throw new Error("this document has no unnamed generative contributor to name");
  }

  const existing = expandProvenanceContributor(contributors[index], settings);
  const known = knownHostLabelForName(hostLabel, settings);
  const canonicalHost = known?.system || hostLabel;
  const modelValue = canonicalModelLabel(
    stripClientTierLabelsFromModel(typeof model === "string" ? model.trim() : ""),
    settings.modelSuggestions
  );
  const composedName = formatGenerativeContributorLabel(canonicalHost, modelValue, settings);
  // Two separate collisions, both fatal, and neither may be normalized away.
  //
  // Same host: a second entry for one client is a duplicate, not a collaborator.
  //
  // Same name across kinds: normalization deduplicates contributors by name
  // regardless of kind, so naming the blank "Claude" on a document with a
  // *human* contributor named "Claude" merges the two and keeps only the
  // human -- collaboration drops to "human" and the byline becomes
  // "By Claude", asserting sole human authorship of an AI-drafted puzzle.
  // That is the precise failure the unnamed placeholder exists to prevent, so
  // it is refused here rather than discovered in a byline later.
  const targetHostKey = generativeHostKey(canonicalHost, settings);
  const targetNameKey = contributorNameKey(composedName);
  for (const [position, entry] of contributors.entries()) {
    if (position === index) continue;
    const other = expandProvenanceContributor(entry, settings);
    if (!other) continue;
    if (other.kind === "generative" &&
      generativeHostKey(other.name, settings) === targetHostKey) {
      throw new Error(`${canonicalHost} is already a contributor on this document`);
    }
    if (contributorNameKey(other.name) === targetNameKey) {
      throw new Error(
        `this document already has a ${other.kind} contributor named "${other.name}"; ` +
        "naming the agent the same would merge the two and drop one"
      );
    }
  }

  contributors[index] = compactProvenanceContributor({
    kind: "generative",
    name: composedName,
    ...(modelValue ? { model: modelValue } : {}),
    // Whatever was tuned on the placeholder row describes the same run.
    ...(existing?.reasoning ? { reasoning: existing.reasoning } : {}),
    ...(existing?.switch ? { switch: existing.switch } : {})
  }, settings);

  const provenance = normalizeAuthoringProvenance(
    reconcileCollaboration({ ...document.provenance, contributors }, settings),
    settings
  );
  if (!provenance) throw new Error("naming the contributor left invalid provenance");

  const next = structuredClone(document);
  next.provenance = provenance;
  return next;
}

/**
 * Set or clear the model suffix for one generative host (drafts page).
 * Parentheses are composed server-side; values like "auto" are stored as-is.
 */
export function applyGenerativeContributorModel(document, {
  host,
  model = "",
  settings = AUTHORING_SETTINGS
} = {}) {
  if (!document || typeof document !== "object" || Array.isArray(document)) {
    throw new Error("document must be an object");
  }
  if (!nonEmptyString(host)) throw new Error("host is required");

  const hostLabel = host.trim();
  const modelValue = canonicalModelLabel(
    stripClientTierLabelsFromModel(typeof model === "string" ? model.trim() : ""),
    settings.modelSuggestions
  );
  const known = knownHostLabelForName(hostLabel, settings);
  const canonicalHost = known?.system || hostLabel;
  const composedName = formatGenerativeContributorLabel(canonicalHost, modelValue, settings);

  let provenance = document.provenance && typeof document.provenance === "object"
    ? {
      ...document.provenance,
      contributors: [...(document.provenance.contributors || [])]
    }
    : { contributors: [] };

  provenance = upsertGenerativeProvenance(provenance, {
    system: composedName,
    ...(modelValue ? { model: modelValue } : {})
  }, settings);
  provenance = normalizeAuthoringProvenance(provenance, settings);
  if (!provenance) {
    throw new Error("provenance needs at least one generative contributor before setting model");
  }

  const next = structuredClone(document);
  next.provenance = provenance;

  if (next.learningIntroduction && typeof next.learningIntroduction === "object") {
    const credit = typeof next.learningIntroduction.credit === "string"
      ? next.learningIntroduction.credit.trim()
      : "";
    const parsed = credit ? parseLessonCredit(credit, settings) : null;
    const l1 = applyCreditMax(renderProvenanceL1(provenance, settings), settings);
    if (l1 && (!credit || parsed)) delete next.learningIntroduction.credit;
  }

  return next;
}

/**
 * Human override of collaboration mode (drafts page). Upserts an optional
 * human name for mixed/human modes, persists the mode, and refreshes the
 * lesson byline from L1 when a learning introduction exists.
 */
export function applyProvenanceCollaboration(document, {
  collaboration,
  authorName = null,
  settings = AUTHORING_SETTINGS
} = {}) {
  if (!document || typeof document !== "object" || Array.isArray(document)) {
    throw new Error("document must be an object");
  }
  if (!COLLABORATION_SET.has(collaboration)) {
    throw new Error(
      `collaboration must be one of ${AUTHORING_PROVENANCE_COLLABORATION.join(", ")}`
    );
  }

  let provenance = document.provenance && typeof document.provenance === "object"
    ? {
      ...document.provenance,
      contributors: [...(document.provenance.contributors || [])]
    }
    : { contributors: [] };

  const needsHuman = collaboration === "human" ||
    collaboration === "humanPrimary" ||
    collaboration === "aiPrimary";
  if (needsHuman && nonEmptyString(authorName)) {
    provenance = upsertHumanProvenance(provenance, { name: authorName });
  }

  provenance = normalizeAuthoringProvenance({
    ...provenance,
    collaboration
  }, settings);

  if (!provenance) {
    throw new Error("provenance needs at least one contributor before setting collaboration");
  }

  const expanded = expandContributors(provenance.contributors, settings);
  const hasHuman = expanded.some(c => c.kind === "human");
  const hasGenerative = expanded.some(c => c.kind === "generative");
  // Honor explicit humanPrimary / aiPrimary when both kinds are present.
  if (
    (collaboration === "humanPrimary" || collaboration === "aiPrimary") &&
    hasHuman &&
    hasGenerative
  ) {
    provenance = { ...provenance, collaboration };
  }

  if (collaboration === "human" || collaboration === "ai") {
    provenance = reconcileCollaboration({ ...provenance, collaboration }, settings);
  }

  // An explicit human choice is never quietly replaced by one that happens to
  // fit the contributor list. All four modes report the same way: previously
  // "human" and "ai" raised this, while "humanPrimary" and "aiPrimary" fell
  // through and were silently rewritten by inference.
  if (provenance.collaboration !== collaboration && collaboration === "human" && hasGenerative) {
    throw new Error(
      'collaboration "human" means no agent contributed, but this document ' +
      "credits one. Choose another part, or remove the agent first."
    );
  }
  if (provenance.collaboration !== collaboration) {
    const missing = hasGenerative ? "a human contributor" : "a generative contributor";
    throw new Error(
      `collaboration "${collaboration}" needs ${missing}, which this document ` +
      "does not have. Add that contributor first -- the mode is never changed " +
      "for you to one that fits."
    );
  }

  const next = structuredClone(document);
  next.provenance = provenance;
  if (next.learningIntroduction && typeof next.learningIntroduction === "object") {
    const credit = typeof next.learningIntroduction.credit === "string"
      ? next.learningIntroduction.credit.trim()
      : "";
    const parsed = credit ? parseLessonCredit(credit, settings) : null;
    const l1 = applyCreditMax(renderProvenanceL1(provenance, settings), settings);
    if (l1 && (!credit || parsed)) delete next.learningIntroduction.credit;
  }
  return next;
}

/**
 * Set or clear optional reasoning / switch for one drafting host (drafts
 * page). Upserts that host as a generative contributor if it isn't one yet.
 */
export function applyProvenanceClientSetting(document, {
  host,
  field,
  value = "",
  settings = AUTHORING_SETTINGS
} = {}) {
  if (!document || typeof document !== "object" || Array.isArray(document)) {
    throw new Error("document must be an object");
  }
  if (!nonEmptyString(host)) throw new Error("host is required");
  if (field !== "reasoning" && field !== "switch") {
    throw new Error('field must be "reasoning" or "switch"');
  }

  let provenance = document.provenance && typeof document.provenance === "object"
    ? {
      ...document.provenance,
      contributors: [...(document.provenance.contributors || [])]
    }
    : { contributors: [] };

  const trimmed = typeof value === "string" ? value.trim() : "";
  let normalized = "";
  if (trimmed) {
    normalized = field === "reasoning"
      ? normalizeReasoningLevel(trimmed)
      : normalizeClientSwitch(trimmed);
    if (!normalized) {
      throw new Error(`invalid ${field} value`);
    }
  }

  provenance = upsertGenerativeProvenance(provenance, {
    system: host,
    [field]: normalized
  }, settings);
  provenance = normalizeAuthoringProvenance(provenance, settings);
  if (!provenance) {
    throw new Error("provenance needs at least one contributor before setting client options");
  }

  const next = structuredClone(document);
  next.provenance = provenance;
  return next;
}

function claudeFamilySystems(settings = AUTHORING_SETTINGS) {
  const labels = settings?.hosts?.labels || {};
  return {
    claude: labels.claude?.system || "Claude",
    claudeCode: labels["claude-code"]?.system || "Claude Code"
  };
}

/**
 * True for a Claude or Claude Code contributor. The MCP call frame cannot
 * tell those two surfaces apart (claude.ai web reports itself as claude-code),
 * so the server always credits "Claude" and the editor alone may say
 * "Claude Code".
 */
export function isClaudeFamilyContributor(name, settings = AUTHORING_SETTINGS) {
  const { claude, claudeCode } = claudeFamilySystems(settings);
  const key = generativeHostKey(name, settings);
  return key === generativeHostKey(claude, settings) ||
    key === generativeHostKey(claudeCode, settings);
}

/**
 * The Claude-family name an MCP stamp should update: the editor's "Claude
 * Code" when that is the only Claude-family row, otherwise "Claude". Keeps a
 * later stamp from adding "Claude" beside a row the editor already marked.
 */
export function claudeFamilyStampSystem(provenance, settings = AUTHORING_SETTINGS) {
  const { claude, claudeCode } = claudeFamilySystems(settings);
  const hosts = new Set(contributorsByKind(provenance, "generative", settings)
    .map(name => generativeHostKey(name, settings)));
  return hosts.has(generativeHostKey(claudeCode, settings)) &&
    !hosts.has(generativeHostKey(claude, settings))
    ? claudeCode
    : claude;
}

/**
 * The editor's handle on one Claude-family row: its display name, model
 * included ("Claude (Opus 5.5)"). Claude rows may repeat with different
 * models, so the host alone cannot address one.
 */
export function claudeRowKey(entry, settings = AUTHORING_SETTINGS) {
  const name = typeof entry === "string" ? entry : entry?.name;
  return nonEmptyString(name)
    ? normalizeGenerativeContributorDisplayName(name.trim(), settings)
    : "";
}

function sameRowKey(a, b) {
  return contributorNameKey(a) === contributorNameKey(b);
}

/** True when the provenance has a Claude-family row with this key. */
export function hasClaudeRow(provenance, rowKey, settings = AUTHORING_SETTINGS) {
  return expandContributors(provenance?.contributors, settings).some(entry =>
    entry.kind === "generative" && isClaudeFamilyContributor(entry.name, settings) &&
    sameRowKey(claudeRowKey(entry, settings), rowKey));
}

function optionalSetting(value, normalize, field) {
  if (value === undefined) return undefined;
  const trimmed = typeof value === "string" ? value.trim() : "";
  if (!trimmed) return "";
  const normalized = normalize(trimmed);
  if (!normalized) throw new Error(`invalid ${field} value`);
  return normalized;
}

/**
 * Edit Claude-family rows by key (drafts page), all at once so a rename never
 * shifts another row's key mid-edit. Each edit may set model, reasoning,
 * switch, and claudeCode (the Claude Code checkbox); a field left undefined
 * keeps its value. `added` ({ model, claudeCode }) is the blank "another
 * Claude model" row: a model makes it a real contributor, blank adds nothing.
 * Rows that end up with the same name merge into the first.
 */
export function applyClaudeRowEdits(document, {
  rows = [],
  added = null,
  settings = AUTHORING_SETTINGS
} = {}) {
  if (!document || typeof document !== "object" || Array.isArray(document)) {
    throw new Error("document must be an object");
  }
  const systems = claudeFamilySystems(settings);
  const edits = rows.filter(row => nonEmptyString(row?.rowKey));
  const addedModel = canonicalModelLabel(
    stripClientTierLabelsFromModel(typeof added?.model === "string" ? added.model.trim() : ""),
    settings.modelSuggestions
  );
  if (!edits.length && !addedModel) return document;

  const composeRow = ({ host, model, reasoning, switch: switchValue }) =>
    compactProvenanceContributor({
      kind: "generative",
      name: formatGenerativeContributorLabel(host, model, settings),
      ...(model ? { model } : {}),
      ...(reasoning ? { reasoning } : {}),
      ...(switchValue ? { switch: switchValue } : {})
    }, settings);

  const contributors = (document.provenance?.contributors || []).map(entry => {
    const expanded = expandProvenanceContributor(entry, settings);
    if (expanded?.kind !== "generative" || !isClaudeFamilyContributor(expanded.name, settings)) {
      return entry;
    }
    const edit = edits.find(row => sameRowKey(row.rowKey, claudeRowKey(expanded, settings)));
    if (!edit) return entry;
    const currentHost = generativeHostKey(expanded.name, settings) ===
      generativeHostKey(systems.claudeCode, settings) ? systems.claudeCode : systems.claude;
    const host = edit.claudeCode === undefined
      ? currentHost
      : (edit.claudeCode ? systems.claudeCode : systems.claude);
    const model = canonicalModelLabel(
      edit.model === undefined
        ? (expanded.model || splitGenerativeContributorLabel(expanded.name, settings).model || "")
        : stripClientTierLabelsFromModel(typeof edit.model === "string" ? edit.model.trim() : ""),
      settings.modelSuggestions
    );
    const reasoning = optionalSetting(edit.reasoning, normalizeReasoningLevel, "reasoning");
    const switchValue = optionalSetting(edit.switch, normalizeClientSwitch, "switch");
    return composeRow({
      host,
      model,
      reasoning: reasoning === undefined ? expanded.reasoning || "" : reasoning,
      switch: switchValue === undefined ? expanded.switch || "" : switchValue
    });
  });
  if (addedModel) {
    contributors.push(composeRow({
      host: added.claudeCode ? systems.claudeCode : systems.claude,
      model: addedModel
    }));
  }

  // Same name, same row: the first keeps its place and settings.
  const seen = new Set();
  const merged = contributors.filter(entry => {
    const expanded = expandProvenanceContributor(entry, settings);
    if (expanded?.kind !== "generative" || !isClaudeFamilyContributor(expanded.name, settings)) {
      return true;
    }
    const key = contributorNameKey(claudeRowKey(expanded, settings));
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  const provenance = normalizeAuthoringProvenance(
    reconcileCollaboration({ ...document.provenance, contributors: merged }, settings),
    settings
  );
  if (!provenance) throw new Error("editing the Claude rows left invalid provenance");

  const next = structuredClone(document);
  next.provenance = provenance;
  return next;
}

/**
 * Bylines show every Claude-family row as one entry. Stored rows stay as
 * recorded; this is display policy only, so it can change without touching
 * data. One row renders as before. Several: "Claude Code" only when every row
 * is Claude Code, otherwise "Claude"; distinct models in recorded order
 * ("Claude (Sonnet 5, Sonnet 5.5)"); reasoning and switch only when every
 * row agrees.
 */
function collapseClaudeFamilyEntries(entries, settings = AUTHORING_SETTINGS) {
  const isFamily = entry => entry.kind === "generative" &&
    isClaudeFamilyContributor(entry.name, settings);
  const family = entries.filter(isFamily);
  if (family.length < 2) return entries;

  const systems = claudeFamilySystems(settings);
  const claudeCodeKey = generativeHostKey(systems.claudeCode, settings);
  const host = family.every(entry => generativeHostKey(entry.name, settings) === claudeCodeKey)
    ? systems.claudeCode
    : systems.claude;
  const models = [];
  for (const entry of family) {
    const raw = entry.model || splitGenerativeContributorLabel(entry.name, settings).model || "";
    const model = normalizeModelForContributor(
      host,
      stripClientTierLabelsFromModel(raw),
      settings
    );
    if (model && !models.some(existing => contributorNameKey(existing) === contributorNameKey(model))) {
      models.push(model);
    }
  }
  const agreed = field => {
    const values = new Set(family.map(entry => entry[field] || ""));
    return values.size === 1 ? [...values][0] : "";
  };
  const settingsAgreed = {
    ...(agreed("reasoning") ? { reasoning: agreed("reasoning") } : {}),
    ...(agreed("switch") ? { switch: agreed("switch") } : {})
  };
  // Composed here, not by the single-model name normalizer, which would read
  // the model list as one model.
  const inner = [models.join(", "), formatProvenanceClientTierSuffix(settingsAgreed)]
    .filter(Boolean).join(" ");
  const collapsed = {
    kind: "generative",
    name: models.length ? `${host} (${models.join(", ")})` : host,
    ...settingsAgreed,
    collapsed: true,
    bylineName: inner ? `${host} (${inner})` : host
  };
  const first = entries.indexOf(family[0]);
  return entries.flatMap((entry, index) => {
    if (index === first) return [collapsed];
    return isFamily(entry) ? [] : [entry];
  });
}

/**
 * Set or clear the optional reviewer name (drafts page). Not a contributor.
 */
export function applyReviewedBy(document, {
  reviewedBy = "",
  settings = AUTHORING_SETTINGS
} = {}) {
  if (!document || typeof document !== "object" || Array.isArray(document)) {
    throw new Error("document must be an object");
  }

  let provenance = document.provenance && typeof document.provenance === "object"
    ? {
      ...document.provenance,
      contributors: [...(document.provenance.contributors || [])]
    }
    : { contributors: [] };

  const name = typeof reviewedBy === "string" ? reviewedBy.trim().replace(/\s+/g, " ") : "";
  if (!name) {
    delete provenance.reviewedBy;
  } else if (name.length > AUTHORING_PROVENANCE_REVIEWED_BY_MAX) {
    throw new Error(
      `reviewedBy must be at most ${AUTHORING_PROVENANCE_REVIEWED_BY_MAX} characters`
    );
  } else {
    provenance.reviewedBy = name;
  }

  provenance = normalizeAuthoringProvenance(provenance, settings);
  if (!provenance) {
    throw new Error("provenance needs at least one contributor before naming a reviewer");
  }

  const next = structuredClone(document);
  next.provenance = provenance;
  return next;
}

/**
 * Player/admin byline: opaque credit wins; otherwise prefer the derived L1
 * provenance line.
 */
export function resolveLessonByline({
  introduction = null,
  provenance = null,
  settings = AUTHORING_SETTINGS
} = {}) {
  const authored = typeof introduction?.credit === "string"
    ? introduction.credit.trim()
    : "";
  const parsed = authored ? parseLessonCredit(authored, settings) : null;
  if (authored && !parsed) return authored;

  const fromProvenance = applyCreditMax(renderProvenanceL1(provenance, settings), settings);
  if (fromProvenance) return fromProvenance;
  if (authored) return authored;
  return null;
}
