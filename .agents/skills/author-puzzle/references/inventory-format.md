# Concept inventory (Phase A)

Write the inventory before the fit pass. Prose in chat should match this
structure. **Do not** write simplified puzzle JSON or call
`create_puzzle_draft` until the human approves the inventory.

<!-- checkout-only -->
Save it as `inventories/<id>.json`.
<!-- /checkout-only -->

Renderer fields, node-cap arithmetic, and seeds/floatingTerms are **forbidden**
in this artifact.

**Do not read existing puzzle files** during inventory. The concept map must
come from the subject and cited sources, not from mirroring another board in
the corpus.

## Required shape

```json
{
  "id": "provisional-slug",
  "title": "Working title",
  "category": "registered-category-key",
  "thesis": "One sentence: what playing this board should teach.",
  "distinctions": [
    {
      "id": "d1",
      "name": "Working cluster name",
      "job": "What conceptual work this grouping does — not a syllabus label.",
      "candidateTerms": ["term a", "term b", "term c"],
      "anchor": {
        "title": "Source title",
        "url": "https://…",
        "author": "optional",
        "pages": "optional"
      },
      "nearDuplicates": ["terms that would do the same job if both included"]
    }
  ],
  "connections": [
    {
      "distinctions": ["d1", "d2"],
      "concept": "bridge concept label",
      "because": "why this link is genuine"
    }
  ],
  "noConnectionsBecause": "optional; required when connections is empty — why this map has no spanning concepts",
  "excluded": [
    {
      "item": "term or subtopic",
      "reason": "why it is out of scope or redundant"
    }
  ],
  "rivalOrganizations": [
    {
      "alternative": "how the subject could be split differently",
      "chosenBecause": "why this inventory's split is better for the thesis"
    }
  ],
  "scope": {
    "in": "what this puzzle covers",
    "out": "what is deferred or out of scope",
    "openQuestions": ["anything the human should decide before plan or fit"]
  },
  "resolvedQuestions": [
    {
      "question": "…",
      "resolution": "…"
    }
  ],
  "noneConsidered": false
}
```

<!-- checkout-only -->
When sizing or split is needed, follow [split-pass.md](split-pass.md) after
inventory approval. Record answered questions on the split plan, then run
`record-split-plan.mjs` so it moves them from `openQuestions` to
`resolvedQuestions` and sets `splitPlanPath`. Do not patch the inventory by
hand.
<!-- /checkout-only -->

## Rules

- At least **two** distinctions; each needs its own `id`, a `name`, a distinct
  `job`, ≥1 `candidateTerms`,
  and an `anchor` with `title` (prefer `url` when the source is on the web).
- Every `candidateTerms` entry must appear under **one** distinction only.
- `excluded` must be non-empty **or** set `"noneConsidered": true` with a
  sentence in `scope.out` explaining why nothing was set aside.
- `rivalOrganizations` is optional but recommended when the split is non-obvious.
- `candidateTerms` lengths may be uneven or equal. **Do not** equalize counts
  or manufacture variation here.
- `connections` are first-class, not fit decoration. Each `concept` is the
  candidate bridge term: a real spanning idea from the sources, not a glue
  label invented to join two groups. Each connection needs `concept`,
  `because`, and 2–3 `distinctions` ids that exist on the map.
- Empty `connections` is allowed only with `noConnectionsBecause` (same
  pattern as `noneConsidered` for `excluded`). Do not skip the field and
  invent purple terms later.
- Do not choose a number or range of distinctions, terms, or connections before
  making this map. Log counts only as an audit of the sourced material, never as
  a reason to reshape it:

  ```text
  distinctions: N
  terms per distinction: …
  ```

<!-- checkout-only -->
Validate with:

```sh
node .agents/skills/author-puzzle/scripts/check-completeness.mjs --level inventory inventories/<id>.json
```

Proceed to **plan** or **fit** when the human approves the map or gives a direct
create/fit instruction (see SKILL.md — no magic phrase required).
<!-- /checkout-only -->
