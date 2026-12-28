---
name: review-puzzle
description: Parameterized design-judgment review of Concept Clusters puzzles (published or D1 drafts). When invoked without ids, selects the oldest D1-recorded agent review first. Use for /review-puzzle, named ids, corpus picks, load-only smoke, continue, or a bounded author/critic loop (--mode loop). Run plan-review.mjs once and obey its JSON. Echo named ids/titles verbatim and prove them with a first-class id before any board edit or save; never invent or substitute a puzzle from chat memory.
disable-model-invocation: true
---

# Review a Concept Clusters puzzle

Skill rev `cdb9e1b6` · 2026-12-28

Run **one** planner. Treat its JSON as the contract. Do not improvise a search.

```sh
node .agents/skills/review-puzzle/scripts/plan-review.mjs [id ...] [flags]
```

## Map the prompt to flags

| User said | Command |
|---|---|
| `/review-puzzle` (no ids) | `plan-review.mjs` (mode `pick`; one oldest last-reviewed puzzle) |
| bulk review queue | `plan-review.mjs --count 3` (three oldest, in sequence) |
| `/review-puzzle market-for-lemons` | `plan-review.mjs market-for-lemons` (mode `load`, gate on) |
| load only / smoke / dry load | same as named ids (already `load`) |
| dry run / `--dry-run` | add `--dry-run` |
| due / what's stale | `--mode due` (`--category` if given) |
| category/subcategory | `--category biology` / `--subcategory genomics` |
| continue / review it | `plan-review.mjs <id> --continue` |
| record unchanged | `--mode record --record <id> --unchanged` |
| bounded author/critic pass | `plan-review.mjs <id> --mode loop [--rounds n]` |

Bare review is deliberately one puzzle at a time. `--count` retains the existing bounded bulk queue (maximum three; `--mode loop` is one id at a time — it is already a multi-round operation per id). Do not add flags the user did not imply. Do not run `resolve-target.mjs` or `suggest-review.mjs` first — the planner already calls them.

## Obey the JSON

After the planner prints:

1. Follow `steps` in order. Call only `allowedMcp`. Read only `allowedReads`.
2. Honor `mcpBudget` per id, `stopAfter`, and `proveBeforeReview`.
3. If a step says ABORT, print `abortMessage` and stop.
4. When `stopAfter` is `load-report` or `picks` or `plan` or `due-map`, **end the turn**.
5. Never replace `chunk` ids with other puzzles. Never invent an id from chat memory.

Load-gate report (`stopAfter: load-report`): `id`, `title`, `status`, `revision`, drafts URL from `node tools/authoring-workspace.mjs` (`draftReviewUrl/<id>`), optional PR URL only if already in the draft tools, then `Loaded. Waiting for continue.`

## The pass

[review-pass.md](references/review-pass.md) is the procedure: proving the
puzzle, `begin`, what to look at, even term counts, saving, `propose`, open
issues, and `complete`. Clients without this checkout get the same text from
`get_workflow_guidance` with `topic: "puzzle-review"`. Read it when the
plan's mode is `review` or `loop`. For `load` and `pick`, the plan's
`proveBeforeReview` and load steps are the whole proof.

## Fail closed

- Named / planned ids are locked.
- No `find`, glob, ripgrep, or reading `docs/` / `modules/` / unrelated files to hunt a puzzle.
- No blank blueprint. No `list_puzzles` browsing.
- Minutes of extra tool calls are a failure; abort instead.

## Board review (only if `mode` is `review` and the plan says so)

Load [design judgment](../author-puzzle/references/design-judgment.md) only
then, and follow the review pass. When validation reports `uniform-partition`,
resolve the authoring workspace once with `node tools/authoring-workspace.mjs`.

`node tools/save-working-draft.mjs <id> --expected-revision <draft.revision>`
submits the revision `working/<id>.json` was based on and writes nothing if the
draft has moved.

## Author/critic loop (only if `mode` is `loop`)

Two roles, one agent switching hats each round — not a truly independent critic. On the critic turn, judge the draft as it is written; do not defend or explain the reasoning behind a choice you made as author. That discipline is the entire value of the loop: a critic that re-litigates its own reasoning instead of the document in front of it isn't checking anything.

Each round: **critic turn** (load [design judgment](../author-puzzle/references/design-judgment.md), list concrete objections tied to specific clusters/terms/bridges/facts, no edits) → **author turn** (fix each objection, `save_puzzle_draft`, `validate_puzzle_draft`). Stop looping — and report why — on whichever comes first:

- **converged**: the critic turn finds nothing to object to;
- **stagnant**: this round's objections are substantially the same as last round's (a fix didn't land, or the critic is repeating itself);
- **capped**: `--rounds` is reached with objections still open.

Report the objections and fixes from every round, then the stop reason, before the same `suggest-review.mjs --record` step and human handoff the single-pass review ends with. Do not publish the puzzle.

## Record

Record only when the plan's review steps include it, with the review pass's
`propose`, open-issue, and `complete` rules. `suggest-review.mjs --record`
remains a local fallback for non-native workflows; do not commit its local log.

## Context

Canonical source is simplified JSON. Do not hand-edit generated `puzzles/**/*.js`. Prefer aborting over another tool round when the plan has already failed.
