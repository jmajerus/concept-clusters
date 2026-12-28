// Field-ownership map for write-domain scoping.
//
// Canonical schema (simplifiedPuzzleSchema) answers "what is valid?"
// This map answers "who owns it, may another domain see it, and is it
// authored / protected / derived?" Domain projections and phase schemas
// both consume it so a focused schema cannot advertise a field its
// matching domain save would reject or that must never be agent-written.

export const AUTHORING_DOMAINS = Object.freeze([
  "content",
  "classification",
  "pedagogy",
  "lesson",
  "administration",
  "provenance",
  "system"
]);

export const AUTHORING_READ_DOMAINS = Object.freeze([
  "complete",
  "content",
  "classification",
  "pedagogy",
  "lesson"
]);

// How the puzzle was built: the concept inventory kept beside the document.
// The server writes it, get_puzzle_draft reads it, and no save accepts it.
export const CONSTRUCTION_DOMAIN = "construction";

export const AUTHORING_WRITE_DOMAINS = Object.freeze([
  "content",
  "classification",
  "pedagogy",
  "lesson"
]);

export const AUTHORING_PHASES = Object.freeze([
  "complete",
  "core",
  "review",
  "pedagogy",
  "lesson",
  "classification",
  "publication"
]);

/** @typedef {"authored" | "protected" | "derived" | "retired"} FieldKind */

/**
 * @typedef {object} FieldOwnership
 * @property {"content" | "classification" | "pedagogy" | "lesson" | "administration" | "provenance" | "system"} domain
 * @property {FieldKind} kind
 * @property {boolean} [identity] stable cross-domain identity for this field
 * @property {boolean} [writeOnce] authored when the draft is created and
 *   immutable afterwards. Distinct from `protected` (which an agent may never
 *   write at all) and from `identity` (which marks the key used to match a
 *   node across versions, and which ordinary authoring does rename -- a
 *   cluster id or bridge term changes freely during a pass). A write-once
 *   field is the document's own identity in storage: an agent picks it when
 *   the puzzle is born and nothing may move it afterwards except a
 *   deliberate human rename, which does not go through an authored write.
 * @property {ReadonlyArray<"content" | "classification" | "pedagogy" | "lesson">} [contextFor]
 *   domains that may receive this field as read-only sibling context
 */

/** @type {Readonly<Record<string, FieldOwnership>>} */
export const ROOT_FIELD_OWNERSHIP = Object.freeze({
  id: {
    domain: "content",
    kind: "authored",
    identity: true,
    writeOnce: true,
    contextFor: ["pedagogy", "classification"]
  },
  title: { domain: "content", kind: "authored", contextFor: ["pedagogy", "classification"] },
  category: { domain: "classification", kind: "authored", contextFor: ["content", "pedagogy"] },
  puzzleKind: { domain: "content", kind: "authored", contextFor: ["pedagogy"] },
  info: { domain: "content", kind: "authored", contextFor: ["pedagogy"] },
  clusters: { domain: "content", kind: "authored", contextFor: ["pedagogy"] },
  // Root `bridges` is split: content owns the core shape; pedagogy owns
  // annotation fields layered onto the same array (see BRIDGE_FIELD_OWNERSHIP).
  bridges: { domain: "content", kind: "authored", contextFor: ["pedagogy"] },

  categories: { domain: "classification", kind: "authored", contextFor: ["content", "pedagogy"] },
  subcategories: { domain: "classification", kind: "authored", contextFor: ["content", "pedagogy"] },
  tags: { domain: "classification", kind: "authored", contextFor: ["content", "pedagogy"] },
  level: { domain: "classification", kind: "authored", contextFor: ["content", "pedagogy"] },
  lenses: { domain: "pedagogy", kind: "authored" },
  lensMode: { domain: "pedagogy", kind: "authored" },
  preSolve: { domain: "pedagogy", kind: "authored" },
  relatedPuzzles: { domain: "pedagogy", kind: "authored" },
  learningIntroduction: { domain: "lesson", kind: "authored" },
  creator: { domain: "pedagogy", kind: "protected" },
  license: { domain: "pedagogy", kind: "protected" },
  derivedFrom: { domain: "pedagogy", kind: "protected" },
  language: { domain: "pedagogy", kind: "authored" },

  // Experimental play flags. A person sets them while a feature is still
  // administrative. Agents never see or replace this object. Promoting a
  // field later moves its ownership into content or pedagogy.
  board: { domain: "administration", kind: "protected" },
  boardLimitWaivers: { domain: "administration", kind: "protected" },

  provenance: { domain: "provenance", kind: "protected" },

  large: { domain: "system", kind: "derived" },

  schemaVersion: { domain: "system", kind: "protected" },
  publicationState: { domain: "system", kind: "protected" },
  validatedAt: { domain: "system", kind: "protected" },
  createdAt: { domain: "system", kind: "protected" },
  updatedAt: { domain: "system", kind: "protected" },
  owner: { domain: "system", kind: "protected" },
  ownerSubject: { domain: "system", kind: "protected" },
  owner_subject: { domain: "system", kind: "protected" },
  revision: { domain: "system", kind: "protected" },
  contentHash: { domain: "system", kind: "protected" },
  content_hash: { domain: "system", kind: "protected" },
  system: { domain: "system", kind: "protected" },
  context: { domain: "system", kind: "protected" },
  domains: { domain: "system", kind: "protected" },
  domain: { domain: "system", kind: "protected" },
  draftId: { domain: "system", kind: "protected" },
  draft_id: { domain: "system", kind: "protected" },
  status: { domain: "system", kind: "protected" },
  validation: { domain: "system", kind: "protected" },
  workingCopyHistoryCount: { domain: "system", kind: "protected" },
  installedContentHash: { domain: "system", kind: "protected" },
  baseCommitSha: { domain: "system", kind: "protected" },
  publishedAt: { domain: "system", kind: "protected" },
  publishedBy: { domain: "system", kind: "protected" },
  withdrawnAt: { domain: "system", kind: "protected" },
  cuedForFreezeAt: { domain: "system", kind: "protected" },
  cuedForFreezeBy: { domain: "system", kind: "protected" },
  lastAgentReviewedAt: { domain: "system", kind: "protected" },
  lastHumanReviewedAt: { domain: "system", kind: "protected" },
  dateCreated: { domain: "system", kind: "protected" },
  dateModified: { domain: "system", kind: "protected" },
  version: { domain: "system", kind: "protected" },

  generativeAssistance: { domain: "provenance", kind: "retired" }
});

/** @type {Readonly<Record<string, FieldOwnership>>} */
export const CLUSTER_FIELD_OWNERSHIP = Object.freeze({
  id: { domain: "content", kind: "authored", identity: true, contextFor: ["pedagogy"] },
  name: { domain: "content", kind: "authored", contextFor: ["pedagogy"] },
  // Presentational. Stored for play and editable in the studio. MCP reads
  // omit it, and an agent save cannot choose or replace it.
  color: { domain: "content", kind: "derived" },
  fact: { domain: "content", kind: "authored", contextFor: ["pedagogy"] },
  seeds: { domain: "content", kind: "authored", contextFor: ["pedagogy"] },
  floatingTerms: { domain: "content", kind: "authored", contextFor: ["pedagogy"] },
  terms: { domain: "content", kind: "authored", contextFor: ["pedagogy"] },
  termInfo: { domain: "content", kind: "authored", contextFor: ["pedagogy"] },
  info: { domain: "content", kind: "authored", contextFor: ["pedagogy"] }
});

/** @type {Readonly<Record<string, FieldOwnership>>} */
export const BRIDGE_FIELD_OWNERSHIP = Object.freeze({
  id: { domain: "content", kind: "authored", identity: true, contextFor: ["pedagogy"] },
  term: { domain: "content", kind: "authored", identity: true, contextFor: ["pedagogy"] },
  clusters: { domain: "content", kind: "authored", contextFor: ["pedagogy"] },
  fact: { domain: "content", kind: "authored", contextFor: ["pedagogy"] },
  info: { domain: "content", kind: "authored", contextFor: ["pedagogy"] },
  conceptId: { domain: "pedagogy", kind: "authored" },
  relationKind: { domain: "pedagogy", kind: "authored" },
  direction: { domain: "pedagogy", kind: "authored" },
  idealTerms: { domain: "pedagogy", kind: "authored" }
});

/**
 * Pass definitions: which owned fields appear in each progressive phase.
 * A phase is a task view over one accumulating draft, not a standalone
 * document. When `writeDomain` is set, every listed field must belong to
 * that domain (bridge identity fields may appear on a pedagogy pass).
 * `review` is intentionally cross-domain for inspection; it has no
 * writeDomain and must not be saved as a domain replacement.
 *
 * @type {Readonly<Record<string, {
 *   writeDomain: "content" | "classification" | "pedagogy" | "lesson" | null,
 *   root: ReadonlyArray<string>,
 *   clusters?: ReadonlyArray<string>,
 *   bridges?: ReadonlyArray<string>
 * }>>}
 */
export const AUTHORING_PHASE_PASSES = Object.freeze({
  core: Object.freeze({
    writeDomain: "content",
    root: Object.freeze([
      "id", "title", "puzzleKind", "info", "clusters", "bridges"
    ]),
    clusters: Object.freeze([
      "id", "name", "fact", "seeds", "floatingTerms", "terms", "termInfo", "info"
    ]),
    bridges: Object.freeze(["id", "term", "clusters", "fact", "info"])
  }),
  review: Object.freeze({
    writeDomain: null,
    root: Object.freeze(["puzzleKind", "clusters", "bridges"]),
    clusters: Object.freeze([
      "id", "name", "fact", "seeds", "floatingTerms", "terms", "termInfo", "info"
    ]),
    // Content core for inspection plus pedagogy annotations for the
    // relationship check. Annotation writes go through domain=pedagogy;
    // do not save this phase shape as a content, classification, or pedagogy replacement.
    bridges: Object.freeze([
      "id", "term", "clusters", "fact", "info",
      "conceptId", "relationKind", "direction", "idealTerms"
    ])
  }),
  pedagogy: Object.freeze({
    writeDomain: "pedagogy",
    root: Object.freeze([
      "bridges", "lenses", "lensMode", "preSolve"
    ]),
    // Annotations are pedagogy-owned; id and term name the bridge to patch.
    bridges: Object.freeze([
      "id", "term", "conceptId", "relationKind", "direction", "idealTerms"
    ])
  }),
  lesson: Object.freeze({
    writeDomain: "lesson",
    root: Object.freeze(["learningIntroduction"])
  }),
  classification: Object.freeze({
    writeDomain: "classification",
    root: Object.freeze([
      "category", "categories", "subcategories", "tags", "level"
    ])
  }),
  publication: Object.freeze({
    writeDomain: "pedagogy",
    // Protected creator/license/derivedFrom values stay in storage but are
    // not exposed through MCP authoring passes. Shelf placement, including
    // tags and level, is the classification pass, not this one.
    root: Object.freeze([
      "relatedPuzzles", "language"
    ])
  })
});

function fieldsMatching(ownership, predicate) {
  return new Set(
    Object.entries(ownership)
      .filter(([, meta]) => predicate(meta))
      .map(([name]) => name)
  );
}

export const SYSTEM_ROOT_FIELDS = fieldsMatching(
  ROOT_FIELD_OWNERSHIP,
  meta => meta.domain === "system" && meta.kind === "protected"
);

export const LESSON_ROOT_FIELDS = fieldsMatching(
  ROOT_FIELD_OWNERSHIP,
  meta => meta.domain === "lesson" && meta.kind === "authored"
);

export const PEDAGOGY_ROOT_FIELDS = fieldsMatching(
  ROOT_FIELD_OWNERSHIP,
  meta => meta.domain === "pedagogy" && meta.kind === "authored"
);

export const CLASSIFICATION_ROOT_FIELDS = fieldsMatching(
  ROOT_FIELD_OWNERSHIP,
  meta => meta.domain === "classification" && meta.kind === "authored"
);

export const CLASSIFICATION_STORED_ROOT_FIELDS = fieldsMatching(
  ROOT_FIELD_OWNERSHIP,
  meta => meta.domain === "classification" && meta.kind !== "retired"
);

// Includes human-/infrastructure-managed metadata kept in the pedagogy
// storage projection. Agent-facing projections and writes use the narrower
// PEDAGOGY_ROOT_FIELDS set above.
export const PEDAGOGY_STORED_ROOT_FIELDS = fieldsMatching(
  ROOT_FIELD_OWNERSHIP,
  meta => meta.domain === "pedagogy" && meta.kind !== "retired"
);

// Document fields whose values are maintained outside the MCP agent contract.
// Infrastructure-owned system values are separately carried by the draft
// envelope and do not belong in this set.
// Root fields stored together in the administration envelope.
export const ADMINISTRATION_ROOT_FIELDS = fieldsMatching(
  ROOT_FIELD_OWNERSHIP,
  meta => meta.domain === "administration"
);

export const MCP_EXCLUDED_ROOT_FIELDS = fieldsMatching(
  ROOT_FIELD_OWNERSHIP,
  meta => meta.kind === "protected" && meta.domain !== "system"
);

export const PEDAGOGY_BRIDGE_FIELDS = fieldsMatching(
  BRIDGE_FIELD_OWNERSHIP,
  meta => meta.domain === "pedagogy" && meta.kind === "authored"
);

export const CONTENT_BRIDGE_FIELDS = fieldsMatching(
  BRIDGE_FIELD_OWNERSHIP,
  meta => meta.domain === "content" && meta.kind === "authored"
);

export const BRIDGE_IDENTITY_FIELDS = fieldsMatching(
  BRIDGE_FIELD_OWNERSHIP,
  meta => meta.identity === true
);

// Set once when the draft is created, immutable on every write afterwards.
export const WRITE_ONCE_ROOT_FIELDS = fieldsMatching(
  ROOT_FIELD_OWNERSHIP,
  meta => meta.writeOnce === true
);

export const PROTECTED_ROOT_FIELDS = fieldsMatching(
  ROOT_FIELD_OWNERSHIP,
  meta => meta.kind === "protected"
);

export const DERIVED_ROOT_FIELDS = fieldsMatching(
  ROOT_FIELD_OWNERSHIP,
  meta => meta.kind === "derived"
);

export const RETIRED_ROOT_FIELDS = fieldsMatching(
  ROOT_FIELD_OWNERSHIP,
  meta => meta.kind === "retired"
);

function assertOwnedField(ownership, path, name, { writeDomain = null } = {}) {
  const meta = ownership[name];
  if (!meta) {
    throw new Error(`Unknown owned field ${path}.${name}`);
  }
  if (meta.kind === "retired") {
    throw new Error(`Retired field ${path}.${name} cannot appear in a phase pass`);
  }
  if (meta.kind === "protected" || meta.kind === "derived") {
    throw new Error(
      `${meta.kind} field ${path}.${name} cannot appear in an agent-facing phase pass`
    );
  }
  if (writeDomain && meta.domain !== writeDomain && !meta.identity) {
    throw new Error(
      `Phase field ${path}.${name} belongs to ${meta.domain}, not writeDomain ${writeDomain}`
    );
  }
  return meta;
}

/**
 * Validate that every phase pass only lists fields consistent with the
 * ownership map and its writeDomain binding. Called when building schemas
 * so drift fails closed.
 */
export function assertPhasePassesConsistent(
  passes = AUTHORING_PHASE_PASSES
) {
  for (const [phase, pass] of Object.entries(passes)) {
    const writeDomain = pass.writeDomain;
    if (writeDomain != null && !AUTHORING_WRITE_DOMAINS.includes(writeDomain)) {
      throw new Error(`Phase ${phase} writeDomain must be an agent write domain`);
    }
    for (const name of pass.root) {
      const meta = assertOwnedField(ROOT_FIELD_OWNERSHIP, phase, name, {
        // Root `bridges` is content-owned but pedagogy passes may reference
        // the array when they only write annotation fields on items.
        writeDomain: name === "bridges" && writeDomain === "pedagogy"
          ? null
          : writeDomain
      });
      if (writeDomain === "pedagogy" && name === "bridges") {
        if (meta.domain !== "content") {
          throw new Error(`Phase ${phase} bridges root must stay content-owned`);
        }
      }
    }
    for (const name of pass.clusters || []) {
      assertOwnedField(CLUSTER_FIELD_OWNERSHIP, `${phase}.clusters`, name, {
        writeDomain
      });
    }
    for (const name of pass.bridges || []) {
      const meta = assertOwnedField(
        BRIDGE_FIELD_OWNERSHIP,
        `${phase}.bridges`,
        name,
        {
          // Review lists both domains; other passes must match writeDomain
          // except pedagogy may include content identity fields.
          writeDomain: writeDomain === null
            ? null
            : (BRIDGE_FIELD_OWNERSHIP[name]?.identity ? null : writeDomain)
        }
      );
      if (writeDomain === "content" && meta.domain === "pedagogy") {
        throw new Error(
          `Phase ${phase} content pass cannot include pedagogy bridge field ${name}`
        );
      }
    }
  }
  return true;
}

assertPhasePassesConsistent();

export default {
  AUTHORING_DOMAINS,
  AUTHORING_READ_DOMAINS,
  AUTHORING_WRITE_DOMAINS,
  AUTHORING_PHASES,
  ROOT_FIELD_OWNERSHIP,
  CLUSTER_FIELD_OWNERSHIP,
  BRIDGE_FIELD_OWNERSHIP,
  AUTHORING_PHASE_PASSES,
  SYSTEM_ROOT_FIELDS,
  PEDAGOGY_ROOT_FIELDS,
  PEDAGOGY_STORED_ROOT_FIELDS,
  LESSON_ROOT_FIELDS,
  CLASSIFICATION_ROOT_FIELDS,
  CLASSIFICATION_STORED_ROOT_FIELDS,
  MCP_EXCLUDED_ROOT_FIELDS,
  PEDAGOGY_BRIDGE_FIELDS,
  CONTENT_BRIDGE_FIELDS,
  BRIDGE_IDENTITY_FIELDS,
  PROTECTED_ROOT_FIELDS,
  DERIVED_ROOT_FIELDS,
  RETIRED_ROOT_FIELDS,
  assertPhasePassesConsistent
};
