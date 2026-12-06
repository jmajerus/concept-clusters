import assert from "node:assert/strict";
import {
  CREDIT_MAX_LENGTH,
  UNIDENTIFIED_GENERATIVE_SYSTEM,
  canonicalizeDocumentProvenance,
  inferCollaboration,
  isUnidentifiedGenerativeContributor,
  normalizeAuthoringProvenance,
  normalizeReasoningLevel,
  renderProvenanceL1,
  renderProvenanceL2,
  resolveLessonByline,
  validateAuthoringProvenance
} from "../modules/authoringProvenance.js";
import { canonicalizeAuthoredDocumentFields } from "../modules/authoredPuzzleDocument.js";
import { SimplifiedPuzzleInputSchema } from "../modules/simplifiedPuzzleSchema.js";

export const name = "Authoring provenance (lookup-free byline)";

const jane = { name: "Jane Doe", kind: "human" };
const board = provenance => ({
  id: "demo-puzzle",
  title: "Demo",
  category: "computer-science",
  clusters: [
    { name: "A", fact: "Fact A", seeds: ["one", "two"], floatingTerms: ["three"] },
    { name: "B", fact: "Fact B", seeds: ["four", "five"], floatingTerms: ["six"] }
  ],
  provenance
});

export async function run() {
  assert.equal(normalizeReasoningLevel("Default"), "default");
  assert.equal(normalizeReasoningLevel("Extra High"), "extraHigh");
  assert.equal(normalizeReasoningLevel("nope"), undefined);

  // Kind: a row is human only when it says so. No name lookup: a product
  // name marked human is a person, an unmarked name is AI.
  assert.equal(inferCollaboration([jane]), "human");
  assert.equal(inferCollaboration(["Jane Doe"]), "ai");
  assert.equal(inferCollaboration([{ name: "Cursor", kind: "human" }]), "human");
  assert.equal(inferCollaboration([jane, "Cursor"]), "aiPrimary");
  assert.equal(inferCollaboration([jane, "Cursor"], "humanPrimary"), "humanPrimary");
  assert.equal(inferCollaboration([]), null);

  // Normalize: shape only. Names stay as written; strings stay strings;
  // provider and unknown values drop; same-name rows merge; the mode
  // follows the kinds.
  assert.deepEqual(
    normalizeAuthoringProvenance({
      contributors: [
        "  Claude  ",
        { name: "Codex (gpt-6-sol)", provider: "OpenAI", reasoning: "High", switch: "bogus" },
        { name: " Jane Doe ", kind: "human" },
        { name: "codex (GPT-6-SOL)", model: "gpt-6-sol" }
      ],
      reviewedBy: "  Jane   Expertsmith "
    }),
    {
      collaboration: "aiPrimary",
      contributors: [
        "Claude",
        { name: "codex (GPT-6-SOL)", reasoning: "high", model: "gpt-6-sol" },
        { name: "Jane Doe", kind: "human" }
      ],
      reviewedBy: "Jane Expertsmith"
    }
  );
  assert.equal(normalizeAuthoringProvenance({ collaboration: "humanPrimary", contributors: ["Cursor"] }).collaboration, "ai");
  assert.equal(normalizeAuthoringProvenance({ collaboration: "human", contributors: [jane, "Cursor"] }).collaboration, "aiPrimary");
  assert.equal(normalizeAuthoringProvenance({ collaboration: "humanPrimary", contributors: [jane, "Cursor"] }).collaboration, "humanPrimary");
  assert.equal(normalizeAuthoringProvenance({ contributors: [] }), undefined);
  assert.equal(normalizeAuthoringProvenance(["Claude"]), undefined);
  assert.deepEqual(
    normalizeAuthoringProvenance({ collaboration: "ai", contributors: ["Cursor"], reviewedBy: "" }),
    { collaboration: "ai", contributors: ["Cursor"] }
  );

  // Validate.
  assert.deepEqual(validateAuthoringProvenance({ collaboration: "ai", contributors: ["Cursor"] }), []);
  assert.deepEqual(validateAuthoringProvenance(undefined), []);
  assert.deepEqual(validateAuthoringProvenance("Claude"), ["provenance must be an object when present"]);
  assert.deepEqual(validateAuthoringProvenance({ contributors: [] }),
    ["provenance.contributors must be a non-empty array when provenance is present"]);
  assert.deepEqual(validateAuthoringProvenance({ collaboration: "human", contributors: ["Cursor"] }),
    ['provenance: collaboration "human" cannot include generative contributors']);
  assert.deepEqual(validateAuthoringProvenance({ collaboration: "ai", contributors: [jane] }),
    ['provenance: collaboration "ai" cannot include human contributors']);
  assert.deepEqual(validateAuthoringProvenance({ collaboration: "aiPrimary", contributors: ["Cursor"] }),
    ['provenance: collaboration "aiPrimary" requires at least one human and one generative contributor']);
  assert.deepEqual(validateAuthoringProvenance({ collaboration: "ai", contributors: ["Cursor", " cursor "] }),
    ['provenance.contributors[1] duplicates name "cursor"; upsert in place']);
  assert.deepEqual(validateAuthoringProvenance({ collaboration: "ai", contributors: [{ name: "Cursor", reasoning: "nope" }] }),
    ["provenance.contributors[0].reasoning must be one of default, light, medium, high, extra, extraHigh, ultra, max, noThinking"]);
  assert.deepEqual(validateAuthoringProvenance({ collaboration: "ai", contributors: [{ name: "Cursor", kind: "robot" }] }),
    ["provenance.contributors[0].kind must be one of human, generative"]);
  assert.deepEqual(validateAuthoringProvenance({ collaboration: "ai", contributors: ["Cursor"], reviewedBy: "x".repeat(81) }),
    ["provenance.reviewedBy must be at most 80 characters"]);

  // Byline wording: every mode and its fallbacks.
  const l1 = (collaboration, contributors, extra = {}) => renderProvenanceL1({ collaboration, contributors, ...extra });
  assert.equal(l1("human", [jane, { name: "John Roe", kind: "human" }]), "By Jane Doe and John Roe");
  assert.equal(l1("ai", ["Claude", "Codex", "Cursor"]), "Drafted with Claude, Codex, and Cursor");
  assert.equal(l1("humanPrimary", [jane, "Claude"]), "By Claude, with editorial direction by Jane Doe");
  assert.equal(l1("aiPrimary", ["Claude", jane]), "Drafted with Claude; edited by Jane Doe");
  assert.equal(l1("humanPrimary", ["Claude"]), "Drafted with Claude");
  assert.equal(l1("aiPrimary", [jane]), "By Jane Doe");
  assert.equal(l1("human", ["Claude"]), null);
  assert.equal(l1("mixed", [jane, "Claude"]), null);
  assert.equal(renderProvenanceL1({ contributors: [jane, "Claude"] }), "Drafted with Claude; edited by Jane Doe");
  assert.equal(renderProvenanceL1({ contributors: [jane, "Claude"] }, { mixedDefault: "humanPrimary" }),
    "By Claude, with editorial direction by Jane Doe");
  assert.equal(renderProvenanceL1({ collaboration: "humanPrimary", contributors: [jane, "Claude"] }, { preferred: "compact" }),
    "Claude; editor: Jane Doe");
  assert.equal(renderProvenanceL1(null), null);

  // Reviewer, and the length cap (the reviewer goes first).
  assert.equal(l1("aiPrimary", ["Claude", jane], { reviewedBy: "  Jane   Expertsmith " }),
    "Drafted with Claude; edited by Jane Doe; reviewed by Jane Expertsmith");
  assert.equal(renderProvenanceL1({ collaboration: "humanPrimary", contributors: [jane, "Claude"], reviewedBy: "Jane Editor" }, { maxLength: 47 }),
    "By Claude, with editorial direction by Jane Doe");
  assert.equal(renderProvenanceL1({ collaboration: "humanPrimary", contributors: [jane, "Claude"] }, { maxLength: 46 }), null);
  assert.equal(CREDIT_MAX_LENGTH, 160);

  // Names print as stored, with each row's reasoning/switch inside the parentheses.
  assert.equal(l1("ai", [{ name: "Codex (gpt-6-sol)" }]), "Drafted with Codex (gpt-6-sol)");
  assert.equal(l1("ai", [{ name: "Cursor (Grok 4.6)", reasoning: "high", switch: "fast" }]), "Drafted with Cursor (Grok 4.6 High Fast)");
  assert.equal(l1("ai", [{ name: "Cursor", reasoning: "extraHigh" }]), "Drafted with Cursor (Extra High)");
  assert.equal(l1("ai", [{ name: "Gemini 1.5 Pro", model: "Gemini 1.5 Pro" }]), "Drafted with Gemini 1.5 Pro");

  // The unnamed placeholder: shown alone, dropped beside a named client.
  const unnamed = { name: UNIDENTIFIED_GENERATIVE_SYSTEM, kind: "generative" };
  assert.equal(isUnidentifiedGenerativeContributor(unnamed), true);
  assert.equal(isUnidentifiedGenerativeContributor({ ...unnamed, kind: "human" }), false);
  assert.equal(isUnidentifiedGenerativeContributor("Claude"), false);
  assert.equal(l1("ai", [unnamed]), "Drafted with generative assistance");
  assert.equal(l1("ai", [unnamed, "Claude Code", { name: "Codex (GPT-5.6 Luna)", reasoning: "max" }]),
    "Drafted with Claude Code and Codex (GPT-5.6 Luna Max)");
  assert.equal(l1("aiPrimary", [{ ...unnamed, reasoning: "high" }, jane]), "Drafted with generative assistance; edited by Jane Doe");

  // Claude and Claude Code rows show as one entry where the first stood.
  assert.equal(l1("ai", ["Claude", "Claude Code"]), "Drafted with Claude");
  assert.equal(l1("ai", ["Claude Code (Opus 5.5)", "Claude Code (Sonnet 5.5)"]), "Drafted with Claude Code (Opus 5.5, Sonnet 5.5)");
  assert.equal(l1("ai", [
    { name: "Claude (Opus 5.5)", reasoning: "high" },
    { name: "Claude Code (Opus 5.5)", reasoning: "high" }
  ]), "Drafted with Claude (Opus 5.5 High)");
  assert.equal(l1("ai", [
    { name: "Claude (Sonnet 5)" },
    { name: "Claude Code (Sonnet 5.5)", reasoning: "high" }
  ]), "Drafted with Claude (Sonnet 5, Sonnet 5.5)");
  assert.equal(l1("ai", ["Claude Code (Opus 5.5)", "Cursor", "Claude Code (Sonnet 5.5)"]),
    "Drafted with Claude Code (Opus 5.5, Sonnet 5.5) and Cursor");
  assert.equal(l1("ai", [{ name: "Claude (Opus 5.5)", reasoning: "medium" }]), "Drafted with Claude (Opus 5.5 Medium)");

  // Admin summary: stored rows with their kinds, not collapsed.
  assert.equal(
    renderProvenanceL2({ collaboration: "aiPrimary", contributors: [unnamed, "Claude (Sonnet 5)", "Claude Code", jane], reviewedBy: "Jane Expertsmith" }),
    "aiPrimary: generative assistance (generative); Claude (Sonnet 5) (generative); Claude Code (generative); Jane Doe (human); reviewed by Jane Expertsmith"
  );
  assert.equal(renderProvenanceL2({ contributors: ["Claude"] }), null);

  // Schema parse normalizes provenance.
  const parsed = SimplifiedPuzzleInputSchema.safeParse(board({ contributors: ["Cursor", jane], reviewedBy: "Jane Expertsmith" }));
  assert.equal(parsed.success, true, parsed.error?.message);
  assert.deepEqual(parsed.data.provenance, {
    collaboration: "aiPrimary", contributors: ["Cursor", jane], reviewedBy: "Jane Expertsmith"
  });

  // Canonicalize returns a copy with lean provenance; a hand-written lesson
  // credit is left alone and wins the byline.
  const original = {
    id: "credit",
    provenance: { contributors: [" Cursor ", jane] },
    learningIntroduction: { requirement: "optional", content: { text: "Body." }, credit: "Custom freeform credit line" }
  };
  const canonical = canonicalizeDocumentProvenance(original);
  assert.notEqual(canonical, original);
  assert.deepEqual(canonical.provenance, { collaboration: "aiPrimary", contributors: ["Cursor", jane] });
  assert.equal(original.provenance.contributors[0], " Cursor ");
  assert.equal(canonical.learningIntroduction.credit, "Custom freeform credit line");
  assert.equal(resolveLessonByline({ introduction: canonical.learningIntroduction, provenance: canonical.provenance }),
    "Custom freeform credit line");
  assert.equal(resolveLessonByline({ introduction: { credit: "  " }, provenance: canonical.provenance }),
    "Drafted with Cursor; edited by Jane Doe");
  assert.equal(resolveLessonByline({}), null);
  assert.deepEqual(canonicalizeDocumentProvenance({ id: "none" }), { id: "none" });
  const invalid = canonicalizeDocumentProvenance({ id: "bad", provenance: { contributors: [] } });
  assert.deepEqual(invalid.provenance, { contributors: [] }, "invalid provenance is left for validation to report");
  for (const contributors of [{}, "Claude", 3]) {
    assert.equal(normalizeAuthoringProvenance({ contributors }), undefined);
    assert.deepEqual(canonicalizeDocumentProvenance({ id: "bad", provenance: { contributors } }).provenance, { contributors },
      "a non-array contributors value is left for validation to report");
    assert.deepEqual(validateAuthoringProvenance({ contributors }),
      ["provenance.contributors must be a non-empty array when provenance is present"]);
  }

  const composed = canonicalizeAuthoredDocumentFields({
    id: "compose",
    info: { text: "Note", link: "wiki:Note" },
    provenance: { collaboration: "ai", contributors: [{ name: "Cursor" }] }
  });
  assert.deepEqual(composed.info.links, [{ href: "wiki:Note" }]);
  assert.equal(composed.provenance.collaboration, "ai");

  const { puzzleForCanonicalPublication } = await import("../modules/puzzleSimplified.js");
  const published = puzzleForCanonicalPublication({
    id: "publish-strip",
    title: "Publish strip",
    category: "Science",
    provenance: { collaboration: "ai", contributors: [{ name: "Cursor" }] },
    clusters: [
      { name: "A", fact: "F", seeds: ["a", "b"], floatingTerms: ["c"], terms: ["a", "b", "c"] },
      { name: "B", fact: "G", seeds: ["d", "e"], floatingTerms: ["f"], terms: ["d", "e", "f"] }
    ],
    bridges: []
  });
  assert.equal(published.simplified.provenance?.collaboration, "ai");
}
