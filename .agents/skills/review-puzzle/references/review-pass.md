# Review pass

Review a working copy, never a canonical file in place. Edits reach the puzzle
as a proposal that a person accepts or rejects on the drafts page. A review
never publishes.

## Prove the puzzle first

Named puzzles are not trusted until proven. Chat memory, an earlier
brainstorm, and a plausible title do not count.

1. Repeat each named id or title exactly as given before any write.
2. Call `get_puzzle_draft`. The proof is a result with that exact `draftId`,
   its `revision`, and its `status`.
3. If there is no draft and the puzzle is published, call
   `create_puzzle_draft` with `draft_id` and `puzzle_id` both set to that id
   and `seed_from_published: true`. Never send a replacement document for this
   import. An existing draft is the current working copy; keep it.
4. If it is still unproven, stop. Say that the name is unproven, ask for its
   drafts page address, and do not pick a similar puzzle instead.

## Snapshot before editing

Call `record_agent_puzzle_review` with `action="begin"` before the first edit.
It saves the document the review started from and does not record a review.

When the result lists open proposals, another review is waiting for a
decision. If `begin` finds the working copy equal to an open proposal, it
restores the baseline first. Pass `stack_on: true` only when this review
should build on the preceding proposal; the server chooses it.

## What to look at

Judge the document as it is written. Merge a targeted edit into the latest
document and keep every unrelated field.

- Trap words, two terms doing one job, facts that name a missing term, seeds
  that are not recognizable, and bridges that are not needed.
- Do not add a bridge to connect the board, and do not make term counts equal
  or unequal for their own sake.
- 32 nodes is a refusal point, not a size to fill. Split when the subject has a
  seam that teaches better as two lessons, or when the map needs more than 32.
  Canvas size is derived; it is never a reason to split or to drop a term.
- Help at the right grain: cluster context on clusters, term notes on terms,
  bridge context on bridges.
- Change lenses only when the teaching needs it, and do not pad toward 6. A
  learning introduction helps in almost every case.
- Leave `relationKind`, `direction`, `idealTerms`, and `relatedPuzzles` unset
  unless the board clearly warrants them.
- Change `tags` or `level` only for a real discovery fix. Leave `level` unset
  unless a comparison with that category's existing ceiling supports it. Add a
  tag only for a search word the title, category, citations, and board terms
  do not already cover.

## Even term counts

`uniform-partition` means three or more clusters share one term count. When
the cluster count equals that term count, the message says so; that is a
further reason to look, not a separate flag. Bridges are not part of it, so do
not change bridges because of it.

Call `get_puzzle_draft` with `domain="construction"`. It returns the concept
inventory the puzzle was made from, when one was kept, and `boardChanges`: the
terms the board dropped, added, or moved since. Each entry is a place to look,
not a fault. A renamed term shows as one dropped and one added, and
`distinctionsNotOnBoard` usually belong to another board of the same map. Ask
whether a dropped term left a gap and whether an added one has a source.

<!-- checkout-only -->
When there is no construction record, use the local files.
Resolve the authoring workspace once, then read only the exact source paths
for this draft: `ledgers/<draft-id>-fit.json`; its `inventoryId` selects
`inventories/<inventory-id>.json`, otherwise try `inventories/<draft-id>.json`.
Do not search the workspace.
<!-- /checkout-only -->

Compare the board with its concept inventory, and with its loss ledger when
there is one. Re-read each cluster for two terms doing one job, and for a fact
that already names a missing concept; fix those on the board. Do not add or
drop terms just to break an even count.

When there is no inventory, writing one is the repair, in the shape a new
topic puzzle uses. It is not a board edit and not an open issue. Stop when it
is written, and fit it onto the board only after a person approves it. If the
counts are still even after that, keep them.

A request that runs unattended has nobody to approve the map. Save it in the
folder the request names, or give it in the report when it names none. Leave
the terms on the board as they are, finish the rest of the review, and
complete with `outcome="open-questions"` and a comment saying where the map
is. The puzzle then leaves the front of the review queue.

## Save

Every focused domain save is a merge patch: send only what changed, and `null`
to remove a field. Leaving a key out does not remove it. Clusters, bridges, and
lenses merge by id; remove one with `"$patch": "delete"`. Check `cleared` and
`kept` in the response. Pass the latest `draft.revision` as
`expected_revision`.

Call `validate_puzzle_draft` after saving. If it needs a correction, refresh
the draft, save again, and validate that revision.

## File the changes

When the document changed and validates, call `record_agent_puzzle_review`
with `action="propose"`. Comments say why these fields should change. The
server stores the edit as a field patch against the baseline and restores the
working copy, so do not leave the edited draft as the only copy. Skip this
when nothing changed.

A patch that changes a field an open proposal also changes is refused. Pass
`stack_on: true` to build on that proposal. Changes to other fields need no
`stack_on`.

`check_puzzle_links` with that `draft_id` then checks the filed proposal.

## Open issues

Call `action="open"` with comments only for a judgment call, a structural
question, or a future decision that remains after validation and a careful
editing pass. Fix mechanical failures and ordinary copy defects now.

- One issue describes one unresolved pattern or decision. Do not open one per
  node for a concern about the whole board.
- Resolved work belongs in the completion comment, and an unresolved concern
  never belongs only there.
- `list_puzzle_review_issues` lists the open ones. Pass an issue's `number` as
  `issue_id` before `note`, `resolve`, or `reopen`. A completed review does not
  resolve an issue.

## Complete

Call `record_agent_puzzle_review` with `action="complete"` once, after
`propose` when there were changes, while the draft is valid. `outcome` is
`changed`, `unchanged`, or `open-questions`, and comments cover only finished
work. The server refuses while edits made since `begin` are in no proposal. A
puzzle that was never published has no review record to complete.

Then report the puzzle, the proposal, and any open issues, and stop. On the
drafts page, **Accept** applies a proposal's fields, **Reject** leaves the
working copy as it is, and **Defer** decides later. Accepting, publishing, and
Cue are a person's actions.
