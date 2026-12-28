# Authoring a puzzle

Concept Clusters puzzles should teach a coherent conceptual structure, not
merely satisfy a schema. This document contains the design judgment and normal
workflow that should remain in view throughout authoring. The exhaustive field
contract, special cases, and extended examples live in the
[authoring reference](AUTHORING-REFERENCE.md).

## AI-agent retrieval path

Agents should not load the complete authoring reference by default. The normal
agent context is deliberately progressive:

1. When available, follow the repository's `author-puzzle` or `review-puzzle`
   skill and its compact design-judgment rubric.
2. Call `get_authoring_guidance` with `phase: "core"`; retrieve the matching
   `get_authoring_schema` projection when field structure is needed.
3. Work on one accumulating draft. Before every later pass, retrieve its
   latest revision and preserve every field that pass is not improving.
4. Request `review`, `pedagogy`, `lesson`, `classification`, or `publication` guidance
   only when entering that concern. Lesson writes the learning introduction and
   merges lesson citations; classification sets the shelf. Use `complete` only
   when the focused views do not resolve a problem.
5. Start a new topic puzzle from a concept inventory. Without the skill, call
   `get_workflow_guidance` with `topic: "puzzle-inventory"`, then
   `check_puzzle_inventory`, before creating a draft. Review an existing puzzle
   with `topic: "puzzle-review"`. Call the same tool with
   `topic: "catalogue"` when entering the catalogue/category tools. On the LAN
   authoring server, humans use Publish/Cue on `/admin/drafts`,
   `/admin/categories`, and `/admin/catalogues`.
6. Consult a specific section of the [authoring
   reference](AUTHORING-REFERENCE.md) only for an unusual field, edge case, or
   validation problem that the focused MCP material does not answer.

The MCP tools do not dynamically paste this document into the conversation.
`modules/authoringDesignGuidance.js` supplies curated design and workflow
guidance; `modules/authoringSchemaResource.js` supplies phase projections from
the complete simplified-puzzle schema. See [MCP.md](MCP.md#how-guidance-reaches-an-agent)
for the complete funnel and tool list.

This separation is intentional: an agent always receives the interacting
quality principles, while mechanical detail occupies context only when it is
actually relevant.

| Need | Agent channel |
|---|---|
| Published taxonomy and examples | `list_categories`, `get_category`, `list_puzzles`, `get_puzzle`, `list_catalogues`, `get_catalogue` |
| Design judgment for the active pass | `get_authoring_guidance` |
| Machine-readable fields for the active pass | `get_authoring_schema` or the complete schema resource |
| Steps for a topic puzzle (inventory, split, fit) or for catalogue/category work | `get_workflow_guidance`, `check_puzzle_inventory` |
| Accumulating work | `create_puzzle_draft`, `get_puzzle_draft`, `save_puzzle_draft`, `validate_puzzle_draft` |
| Subject copy and catalogue working copies | `update_subject_copy`, `create_catalogue`, `update_catalogue` |

Publication, review-loop, catalogue-write, and local checkout tools are listed
once in [MCP.md](MCP.md#tools) rather than duplicated here. Local stdio and
hosted MCP share that contract; checkout installation is the only substantive
local extension.

## Normal workflow

### AI-assisted authoring

Settle the domain logic in prose before constructing the document. Write a
short blueprint containing:

- the puzzle's focused subject and existing category;
- each cluster's distinct purpose, two recognizable seeds (one, only for a
  minimum-size two-term cluster), and remaining terms;
- each genuine bridge and the conceptual reason it belongs, or an explicit
  decision to use none;
- lenses only when they add a worthwhile second way to think.

Canvas size follows the honest node count, the routed edges, and the total
length of the terms. Do not choose a board size or drop a term to stay small.

Locking this blueprint keeps content decisions from competing with schema and
validation corrections. Draft it through MCP in the
[simplified format](SIMPLIFIED-PUZZLE-FORMAT.md), save with
`save_puzzle_draft`, and validate the complete accumulated draft. Treat
non-blocking authoring flags as prompts for judgment, not automatic failures.

Once validation passes, pause at `/admin/drafts/<id>` for human design-copy
review. Play is a clean player preview of the working copy
(`/?draft=<id>&view=play`); Open board (`/?draft=<id>`) is Construct.
Neither writes git. Review, beside Play on the puzzle list, opens that board with puzzle meta, collection stats, and Edit layout. In `?author=layout`,
`Save Layout` stores the confirmed layout override for the selected Graph,
Star, or Circle mode on the working copy; it does not publish the puzzle.
**Publish** writes the shared D1 document the public player reads, and leaves
the editor open. It is enabled only when the working copy is not already that
snapshot. When the player-facing text differs from the live puzzle and this
month is later than first publication, an unchecked box beside Publish offers
to show **Revised {month}** on the lesson. A republish in the first-publication
month does not offer it, because that mark would leave the line as **First
published**. Leave it clear for a typo or any edit that should not be announced. **Revert
to published** appears only when the working copy differs from the D1 row.
**Cue for freeze** marks the published snapshot for the next freeze into
git and returns to `/admin/drafts`. **Publish & Cue** does both
operations and returns to the puzzle list. **Clear freeze cue** removes the
explicit cue and leaves the editor open. The D1 snapshot stays published for
public play; Freeze can still include it as a dependency of another cued
document.
**Freeze** on `/admin`
writes cued snapshots and any missing published forward dependencies into this
git checkout; the Freeze plan labels automatic inclusions. **Unpublish**
withdraws the D1 snapshot from public play after the cache refreshes;
**Delete working copy** removes only the draft. **Rename puzzle**, under **Puzzle id**, fixes a slug an agent chose
badly or a title typo it inherited; it is offered only while the puzzle has
never been published, because a live id is an identity other puzzles and
catalogues may point at. The working copy moves to the new id and its
saved-copy history is discarded along with the old row. A rename refuses if
the draft was edited while it was in flight — for instance by an open
construct board auto-saving — and moves nothing. Editing the title never changes the id, and
there is no MCP tool for the rename: it is a human admin fix.
**New puzzle** refuses an id that is already published, because a blank draft
under a live id shadows that board instead of editing it; open the published
puzzle from the list to start a working copy from it.
The public player reads published D1. Freeze writes the git snapshot that
player uses when the fingerprints still match. Pre-acceptance review of a
puzzle and its board stays on the working copy: Play (`/?draft=<id>&view=play`)
and Open board. `save_puzzle_draft` does not publish a puzzle. Agents may
still publish a category, a catalogue, or a shelf reassignment;
`reassign_puzzle_classifications` writes the shelf onto the live puzzle and
leaves the rest of that published document in place.
`/admin/drafts` shows whether each id is in the GitHub static snapshot’s
`puzzles/index.js` registry joined with the last freeze (assuming that freeze
merges). **Refresh from GitHub** on `/admin` (and on the puzzles list)
fetches origin into that local snapshot without freezing. It prefers the
GitHub API when configured, so it does not need to write `.git`. If it
falls back to `git fetch` and `.git/FETCH_HEAD` is not writable, it uses
the last origin ref this checkout already has. Freeze still
fetches origin first; a failed fetch does not fail the freeze.
Status on `/admin/drafts` describes D1 publication and the static snapshot
separately. **Published** means public play can read the D1 snapshot after
the 30-second cache window, on a fresh visit or the next navigation in an
open tab. Working copy edits stay private until published. **Not cued for
freeze**, **cued for freeze**, and **add on next freeze** describe the
static snapshot workflow. The GitHub column reports id membership, including
the last freeze projection; it does not compare document versions or determine
public availability.

Show **Working copies** selects saved copies with no active D1 publication,
including withdrawn puzzles. **Published only** requires an active publication
and no working copy; withdrawn puzzles without a copy remain accessible under
**All**. **Not in GitHub** selects
ids absent from the GitHub snapshot, including puzzles already published in D1.
**Modified** selects working copies of unpublished puzzles and published
snapshots changed since the last Freeze. **Unpublished changes** selects saved
working copies that differ from their published D1 snapshot in content, board
settings, provenance, or layout. The **Unpublished Changes** column shows compact
amber **Content**, **Classification**, **Pedagogy**, **Admin**, **Provenance**, and
**Layout** badges for the domains that differ from the live snapshot;
opening an unchanged working copy or updating its timestamps does not add it.
**Cued** selects explicit freeze cues. **Published only** selects published puzzles with no private working copy.

Git-era puzzles (authored before D1 drafts) already seed into published D1
for public play. `/admin/drafts` lists that authoring corpus — published
D1 plus your working copies — by category or by recent working-copy update,
the same way catalogues list published ∪ drafts. Opening a published-only
row starts a working copy
from the published snapshot (seeded from git if D1 has none) and does not
overwrite a draft you already have. MCP reads are stricter: its
`create_puzzle_draft` with `seed_from_published: true` requires the published
D1 row and never performs the Git seed itself. `list_puzzle_drafts` stays
your working copies; search covers the D1 corpus. Do not bulk-insert working
copies for the whole library.

### Direct repository editing

Older puzzles may still be authored directly as one module under
`puzzles/<category>/`, registered in `puzzles/index.js`. Puzzles that have
passed through the publication pipeline also have a canonical simplified
document under `content/puzzles/`; edit through the draft/publication path when
possible so the two representations are regenerated together.

After a direct edit, run `node validate.mjs`. The complete registration,
interchange, and packaged-resource mechanics are in the
[direct repository reference](AUTHORING-REFERENCE.md#direct-repository-mechanics).

## Governing design judgment

These principles interact. A schema-valid puzzle may still be a poor puzzle if
one decision weakens another—for example, adding a bridge only to connect the
graph can introduce a trap term, or padding a lens can make an otherwise clear
question ambiguous.

### No trap words

Every term must have a deliberate, defensible home in its declared cluster or
clusters. Difficulty should come from recognizing concepts, not guessing which
plausible interpretation the author intended. Specialized profiles such as
`vocabulary-context` may intentionally use close semantic neighbors, but their
lenses must still produce one best contextual fit rather than an unresolved
tie. This is especially important in fiction, memoir, poetry, and other domains
whose source vocabulary has fluid boundaries: prefer a precise analytical
mechanism over an evocative phrase that could fit several groups.

Cold-read every board from the player's available evidence. In Star mode, a
cluster term initially has its wording, its hub name, and any `termInfo`—not the
completion-gated fact. If neither the term nor its help makes the intended home
clear, the term is under-supported or genuinely ambiguous. Bridge terms may
remain less obvious, but must not actively point toward the wrong hub.

### Seeds orient the player

The two seeds are the cluster's opening clue. Choose its two most instantly
recognizable terms, leaving less obvious but still unambiguous terms as the
player's discoveries. Do not use the seeds merely to balance visual length or
preserve an earlier ordering. A cluster reduced to just two terms total
keeps only one seed, so the remaining term stays a genuine discovery instead
of the cluster arriving pre-solved.

### Let the material determine the shape

Counts are constraints, not composition targets. Do not begin with an implicit
template such as three clusters, four terms each, three bridges, and three
lenses.

Before mapping the subject, do not choose even a provisional number or narrow
range for clusters, terms, or bridges. Enumerate sourced distinctions, their
terms, and genuine connections first; report counts afterward as an audit of
what the material requires.

- Create one cluster for each coherent grouping the lesson needs.
- Give each cluster the distinct terms needed to establish its idea.
- Add only genuine bridges; zero bridges and disconnected components are valid.
- Add only lenses with a distinct, defensible learning purpose.

Equal term counts are the symmetry prompt. A subject's clusters are usually
uneven. Validation emits one non-blocking `uniform-partition` prompt when
three or more clusters all have the same term count. When the cluster count
equals that term count, the prompt says so; that match is a further reason
to look, not a separate flag. Bridges are not part of the prompt. Attachment
— each cluster joined to another by a real relationship — is what careful
concept-gathering tends to produce, and it is not flagged.

Look within each cluster for two terms doing the same conceptual job, and
look in its fact for a distinct concept the term list omitted; fix those on
the board. That is not a licence to add or drop terms just to break an even
count. If the prompt fires on a reviewed puzzle that has no concept-gathering
inventory, write that inventory in this review. The map is the repair. It is
not a board edit and not an open issue. Stop when it is saved, and fit it
onto the board only after the human approves it.
Early boards were often sparse as well as even, because each cluster was
closed at a small finished number; gathering the omitted concepts usually
changes the counts. Keep even counts when the sourced map supports them. Do not
add or remove terms on the current board merely to make it look less even, and
do not add or remove bridges because of this prompt.

The complete board may contain at most 32 total nodes (all cluster terms plus
bridges). That ceiling is where validation refuses a board; it is not a size
to fill. Layout is derived automatically from the node count, the routed
edges, the total length of the terms, and the play mode. The Large badge
uses that same node count and is not a field on the puzzle. Do not drop a
distinct term to satisfy a rendering threshold, do not keep terms to fill
toward 32, and do not split in order to change the canvas. Split the subject
into focused related puzzles when it has a natural seam that teaches better
as two lessons, and whenever it needs more than 32 nodes.

See the extended [shape rationale](AUTHORING-REFERENCE.md#extended-design-rationale)
and [node limit](AUTHORING-REFERENCE.md#puzzle-node-limit).

### Bridges must teach a real relationship

A bridge is optional and must explain why its connected clusters share a
meaningful relationship. Do not manufacture one to make the graph connected,
and do not retain a citation or provenance fact merely because it happens to
touch both subjects. Ask whether the bridge deepens the puzzle's thesis; if it
only reports who wrote about both ideas, it probably belongs in a citation or
nowhere on the board.

The optional bridge fields refine the relationship and should not be filled by
routine. `relationKind` classifies the relationship described by the bridge
fact, not the bridge term in isolation. Leave it unset when none of the six
broad kinds clearly fits.
- `direction` is for a binary relationship whose meaning changes when reversed.
  Read each bridge fact for the arrangement it describes: one-way flow,
  reciprocal exchange (`bidirectional`, which omission does not say), a
  common source, or a convergence. Omit it when the fact describes none.
- `idealTerms` identifies the canonical endpoint in each connected cluster:
  the one term the bridge fact would naturally name. A player may tap any
  completed member to select the correct cluster, but the line resolves to
  this authored endpoint. Use `null` for a genuinely whole-cluster side, and
  omit the field rather than manufacture false precision.
- A ternary bridge is for one genuinely collective three-cluster relationship,
  not shorthand for three pairwise links.

Detailed decision tests are in [relation
kinds](AUTHORING-REFERENCE.md#bridge-relation-kinds),
[direction](AUTHORING-REFERENCE.md#bridge-direction), [ideal
terms](AUTHORING-REFERENCE.md#ideal-bridge-terms), and [ternary
bridges](AUTHORING-REFERENCE.md#ternary-bridges-experimental).

### Put help at the right grain

Help should match the concept it explains. Cluster-sized context belongs on
the cluster; term-sized help belongs on the term; bridge info should explain
the relationship itself. A confidently wrong direct link is worse than
leaving a term unlinked, so verify every retained target. Omitting a link
means no chip; the player does not receive an inferred Wikipedia search.

Use structured citations for a specific book, edition, passage, page range, or
claim that a general link cannot carry. Keep always-visible explanation and
completion-gated facts on separate surfaces; never silently replace text the
player has already read.

See [term information](AUTHORING-REFERENCE.md#term-info--links), [cluster
information](AUTHORING-REFERENCE.md#cluster-info--links), [puzzle
information](AUTHORING-REFERENCE.md#puzzle-info--links), and [link-only
overrides](AUTHORING-REFERENCE.md#link-only-overrides).

### Lenses are purposeful second readings

A Concept Lens should create a worthwhile post-solve way to think, not serve as
routine polish. Choose sequential, quiz, or assignment mode from the learning
task rather than habit. Use `preSolve` only when cluster sorting is a foregone
conclusion and the lens is the real lesson.

Fit each lens to one clear objective. A focused question with one, two, or
three honest answers is complete; do not pad toward six or add a second clause
just to cross cluster boundaries. Include every concept that genuinely answers
the wording, and revise the wording when an excluded term would also be
defensible. Reasons should explain why each target qualifies, not restate the
term or prompt.

When several lenses exist, order them as a progression. Begin with recognition
or classification, then move toward mechanism, comparison, or synthesis. A
high-target lens deserves extra scrutiny when it merely selects an entire
cluster plus every bridge already touching it—the board may already display
that answer without requiring judgment.

See the complete [Concept Lens reference](AUTHORING-REFERENCE.md#concept-lenses).

For the `vocabulary-context` authoring profile, treat clusters as tight
synonym or near-synonym neighborhoods rather than ordinary topic groups.
Broad semantic overlap is intentional; the author should identify the usage
axis that separates the terms and make it visible in the cluster fact, term
information, or lens explanation. A lens should be a natural contextual
best-fit decision with one answer, not a definition-matching exercise. Close
near-misses are useful, while two equally natural completions are unresolved
ambiguity. The profile spans the existing content and pedagogy authoring
domains and does not create a third document domain. Set the authored type to
`puzzleKind: "vocabulary-context"`; category remains a separate taxonomy
choice.

A one-cluster Vocabulary puzzle is authored as a single `terms` list, not a
`seeds`/`floatingTerms` split. The only group has no sorting decision, so the
player enters its contextual lenses with the cluster already solved; omit
`preSolve` and do not add a foil group. Multi-cluster Vocabulary puzzles keep
the ordinary seed/floating-term structure and may still choose `preSolve`
when sorting is not part of the intended play.

For the `trivia-quiz` authoring profile, design the clusters and quiz lenses
together. The groups should give factual questions useful scope or comparison
frames, rather than act as an arbitrary prelude to unrelated recall. Use
`lensMode: "quiz"` as the normal form, but choose `preSolve` per puzzle: skip
the sort only when it contributes little; preserve it when the categories
reward discovery. The `Trivia` category is the current browse convention for
cross-disciplinary material, not the profile selector. Persist the authored
type as `puzzleKind: "trivia-quiz"`; use a disciplinary category whenever it
is the better browse home.

### Learning introductions

A learning introduction is one optional Markdown document. Write the lesson
the subject needs, in the order the subject needs: the learning objective,
the domain (vocabulary, stakes, why this subject matters), and how the ideas
relate, including the groupings and why they hold. Write one in almost
every case: the author cannot know what the player already knows.

Write it about the **subject**. Teach the vocabulary the subject turns on,
and say what those ideas are, at the depth the subject needs. Keep the
subject's order. Where that lesson reaches a board term whose meaning is
not plain from the words themselves, use the term and say what it is. A
long board is not a list to work through. It should not mention
clusters, bridges, lenses, boards, or sorting. Those words name the
machinery. Do not author a preview, a teaser, or a split. Play shows the
whole lesson before the board. Mark it `required` only when the puzzle
truly depends on it; otherwise prefer `recommended` or `optional`.
`required` holds the board until the learner chooses Start puzzle in the
lesson. Closing the dialog returns to the invitation.

Links and citations point onward. The lesson still teaches what the subject
needs. Preserve exact citations discovered during
research instead of planning to reconstruct them later. MCP agents do not
receive or write puzzle-level `provenance`; the server stamps an identifiable
MCP client where possible, and human editors correct attribution when needed.
See [authoring provenance shape](dev-briefs/authoring-provenance-shape.md).

See [learning introductions](AUTHORING-REFERENCE.md#learning-introductions)
and [provenance](AUTHORING-REFERENCE.md#provenance).

## Discovery and stewardship

### Categories and subcategories

Reuse the published taxonomy. A puzzle has one primary `category`; optional
secondary categories are for genuinely multidisciplinary membership.
Subcategories are category-relative subject classifications, not difficulty
levels or curated sequences, and most categories do not need them. Add one
only when the category browse page benefits from a stable internal split.
Rewording a category title is a single edit on the category document; the
stable category id remains the puzzle join, and the old title is kept only as
read-compatibility history for legacy documents
([Rewording a category name](AUTHORING-REFERENCE.md#rewording-a-category-name)).

See the [taxonomy reference](AUTHORING-REFERENCE.md#categories-and-subcategories).

### Related puzzles, tags, and level

`relatedPuzzles` is an informal, one-directional “try this next” list, not a
formal prerequisite graph. Give each entry a specific reason to click and
prefer connections that browsing the same catalogue would not already expose.

Tags and `level` are shelf fields, saved with classification alongside
category and subcategory. Tags are informal Library-search terms, not a
controlled vocabulary. Add one only when the word is absent from the title,
category, citations, subcategory titles, and board terms, which search
already matches. `level` stays unset unless introductory, intermediate, or
advanced is a comparison with the hardest puzzles already in that category.
Never infer it from cluster count, board size, or how specialized the
draft's own terms feel.

See [related puzzles](AUTHORING-REFERENCE.md#related-puzzles),
[tags](AUTHORING-REFERENCE.md#tags), and [learning
level](AUTHORING-REFERENCE.md#learning-level).

## Final review

Before validation and human review, check the complete puzzle as one lesson:

- Every term has one defensible home, and its seed(s) orient the cluster --
  normally two, or one for a minimum-size two-term cluster.
- Cluster facts and term lists agree; no distinct concept is missing merely to
  preserve a count.
- Every bridge earns its place and its optional classifications are justified.
- Links resolve to the intended resource at the appropriate grain.
- Lens wording includes every honest answer and explicitly rules out plausible
  exclusions where necessary.
- The complete board stays at or below 32 total nodes. Layout is derived; do not split or drop terms to change the canvas. Split when the subject has a natural seam, and whenever it needs more than 32 nodes.
- The learning introduction is about the subject, not the board.
- Optional metadata is useful rather than filler.
- Do not include provenance or human-managed byline/rights metadata in an MCP
  document. Human editors can review attribution separately; direct repository
  work should preserve known provenance rather than invent it.

Then run `validate_puzzle_draft` for MCP drafts or `node validate.mjs` for a
direct repository edit. Structural validation is necessary, but the judgments
above determine whether the puzzle is actually ready.

## Complete field reference

Use the [authoring reference](AUTHORING-REFERENCE.md) for:

- the complete schema example;
- term, cluster, puzzle, and bridge information shapes;
- links, citations, and overrides;
- bridge kinds, direction, ideal terms, and ternary bridges;
- learning-introduction packaging;
- all lens modes and diagnostics;
- category and subcategory registration;
- size limits, authored mode-specific layouts, and cluster colors.
