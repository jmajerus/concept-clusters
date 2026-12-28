# Fit pass (Phase A)

Run **only after** the human approves the inventory and any **split plan** (when
the subject spans multiple boards). Re-read the inventory, and the split plan
when there is one; do **not** re-survey the subject.

## Goal

Translate the approved inventory into simplified puzzle JSON. Pruning,
merging, seed/floating assignment, and carrying inventory connections
happen **here**, with a visible loss ledger. Layout is derived from the
resulting node count; do not set renderer fields.

## Mapping the inventory onto a board

- Map distinctions → clusters (merge or split only with ledger entries).
- Pick two seeds (one, only for a minimum-size two-term cluster) + floating
  terms per cluster from `candidateTerms`.
- Add bridges where `connections` marked them. Do not invent extras to
  connect the graph; disconnected is fine. Every inventory connection is
  a board bridge (`bridge-kept`, matching `concept` to the displayed term)
  or `bridge-dropped` with a reason. A board bridge with no matching
  inventory connection needs `bridge-added` plus a reason.
- If the inventory is above 32 nodes, a split plan must already exist.
  Do **not** drop a distinct term, and do **not** split, to change the
  canvas. Canvas size is derived on save.
- For splits: copy only `relatedPuzzles.info` and `relatedPuzzles.entries`
  from the split plan onto the first board; `boardOrder` is external plan
  metadata and must not appear in the puzzle document. Use `destinationPuzzleId`
  on ledger `deferred` entries.
- Write the loss ledger **before** the draft write.
- The create document is clusters, bridges, `category`, and `subcategories`
  when one applies. Omit `categories` for a single home. No term notes,
  puzzle `info`, or lenses yet.

<!-- checkout-only -->
## Steps in this checkout

1. Load [design judgment](design-judgment.md) and the approved inventory.
2. **Comparable (optional):** only if this puzzle's category already has peers in
   `content/puzzles/`, read **one same-category** `.ccpuzzle.json` for field
   conventions. Skip entirely for new categories. Never use a cross-domain puzzle
   as a structural template.
3. Map the inventory as above.
4. Write `ledgers/<id>-fit.json` (loss ledger) **before** the draft write.
5. MCP (sequential on stdio): `get_authoring_guidance` phase `core`, then
   `get_authoring_schema` phase `core`, then `review`.
6. No `draft.revision` for this id in this session means `create_puzzle_draft`.
   A revision already in hand means `save_puzzle_draft` with that integer as
   `expected_revision`. The working file is the document only. To save
   `working/<id>.json`, run
   `node tools/save-working-draft.mjs <id> --expected-revision <draft.revision>`
   with the revision this file was based on. If the draft already exists,
   merge these clusters and bridges into the fetched document and preserve
   notes, lenses, and every other field. The helper does not create a missing
   draft and does not adopt the current revision.
<!-- /checkout-only -->

## Loss ledger shape

<!-- checkout-only -->
Save as `ledgers/<id>-fit.json`:
<!-- /checkout-only -->

```json
{
  "inventoryId": "same as inventory id",
  "inventoryTermCounts": ["one count per distinction"],
  "boardTermCounts": ["one count per cluster"],
  "decisions": [
    {
      "type": "kept",
      "distinction": "d1",
      "cluster": "cluster-id",
      "note": "seeds X and Y"
    },
    {
      "type": "dropped",
      "term": "…",
      "reason": "redundant with … in d2"
    },
    {
      "type": "deferred",
      "term": "…",
      "destinationPuzzleId": "sibling-board-id",
      "reason": "…"
    },
    {
      "type": "merged",
      "from": ["d3", "d4"],
      "into": "cluster-id",
      "reason": "…"
    },
    {
      "type": "bridge-kept",
      "concept": "wavelength",
      "term": "wavelength"
    },
    {
      "type": "bridge-dropped",
      "concept": "…",
      "reason": "…"
    },
    {
      "type": "bridge-added",
      "term": "…",
      "reason": "…"
    }
  ]
}
```

`decisions` must account for every inventory `candidateTerms` entry: kept on
the board, dropped with reason, or deferred (with reason).

<!-- checkout-only -->
Validate:

```sh
node .agents/skills/author-puzzle/scripts/check-completeness.mjs --level fit \
  working/<id>.json --ledger ledgers/<id>-fit.json
```

Then `validate_puzzle_draft`, then stop-gate for **board**
review on `/admin/drafts/<id>`.
<!-- /checkout-only -->
