// Shared between the local stdio and hosted authoring MCP servers. A draft
// that passes validate_puzzle_draft can still be a bad puzzle -- this is the
// design judgment that tells the two apart, distilled from README.md's
// "Design brief", docs/AUTHORING.md's governing design judgment, and the
// extended rationale in docs/AUTHORING-REFERENCE.md. Keep those canonical,
// fuller statements aligned with this condensed guidance.
//
// Corpus review versions this bar in authoringGuidanceVersion.js -- bump
// major when existing puzzles should be re-checked, minor for clarifications
// that do not change the bar, nothing for typos.
import {
  authoringProfileDescriptor,
  TRIVIA_QUIZ_PROFILE,
  VOCABULARY_CONTEXT_PROFILE
} from "./authoringProfiles.js";
import { boardLimit, describeBoardLimits } from "./boardLimitWaivers.js";
import { PUZZLE_WORKFLOW_TEXT } from "./puzzleWorkflowText.js";

const CLUSTER_TERMS = boardLimit("cluster-term-count");
const BOARD_LIMITS = describeBoardLimits();

export const AUTHORING_FORMAT_GUIDANCE = `# Concept Clusters authoring workflow

Build \`document\` as the simplified format, not hand-written JSON-LD: no
\`@context\`/\`@id\`/\`@type\`/\`schemaVersion\`, and no cluster/bridge \`@id\`
to keep in sync with \`id\` by hand -- that dual-field pattern is exactly what
kept drifting out of sync in hand-authored JSON-LD, so this format never asks
for it. A minimal example:

\`\`\`json
{
  "id": "cognitive-load-theory",
  "title": "Cognitive Load Theory",
  "category": "cognitive-science",
  "clusters": [
    {
      "id": "intrinsic-load",
      "name": "Intrinsic Load",
      "fact": "Intrinsic load stems from the inherent complexity of the material itself.",
      "seeds": ["element interactivity", "information complexity"],
      "floatingTerms": ["domain knowledge", "prior schemas"]
    },
    {
      "id": "extraneous-load",
      "name": "Extraneous Load",
      "fact": "Extraneous load is created by poor instructional design or unnecessary distractions.",
      "seeds": ["redundancy effect", "split-attention effect"],
      "floatingTerms": ["seductive details", "format distraction"]
    }
  ],
  "bridges": [
    {
      "term": "germane load",
      "clusters": ["intrinsic-load", "extraneous-load"],
      "fact": "Freeing working memory capacity lets mental effort shift toward schema construction."
    }
  ]
}
\`\`\`

A cluster's \`seeds\` (normally two; one only for a minimum-size two-term
cluster, paired with exactly one \`floatingTerm\`) plus \`floatingTerms\` (one
to ${CLUSTER_TERMS.normalLimit - 2}) become its full term list. The default topic-based kind uses two to
six clusters; use the active specialized profile and schema for its permitted
range. A bridge's \`clusters\`
names exactly two cluster \`id\`s (three for a ternary bridge) -- not
positions, not fragments. Cluster \`id\` and bridge \`id\` are optional and
assigned automatically when omitted (cluster \`id\` derives from \`name\` --
a bridge referencing an id-less cluster should predict that plain slug).
Omit cluster color and lens color. The server assigns a hue and keeps it
across saves; do not choose one. Keep the complete board to at most 32 total
nodes (all cluster terms plus bridges). That ceiling is where validation
refuses a board; it is not a size to fill. Canvas size is derived from the
board; do not split, drop, or reshape terms in order to change it. Size by
genuine distinct terms. Split into relatedPuzzles when the subject has a
natural seam that teaches better as two lessons, and whenever it needs more
than 32 nodes, rather than compressing the lesson onto one board. Bridge terms are ordinary authored concepts; there is
no separate pedagogical-role field.

Some numeric limits can be exceeded with a human-granted waiver. ${BOARD_LIMITS}
A waiver is a layout allowance for one target in this puzzle: it permits that
target up to the approved size, whichever terms fill it. If the larger size
serves the lesson better than restructuring, save the draft and call
\`request_board_limit_waiver\` with that rationale before restructuring only
to meet the ordinary limit. Where the client supports it, the person is asked
in the chat and the tool result reports their decision; a chat message is never
an approval by itself. Otherwise continue drafting while review is pending. A request is not an approval, and a waiver does not relax the
32-node ceiling or any other validation rule.

When a split plan is involved, the puzzle document receives only the
player-facing \`relatedPuzzles.info\` and \`relatedPuzzles.entries\`. The plan's
\`boardOrder\` is external metadata and must not be placed inside \`relatedPuzzles\`
or copied into the puzzle document.

Repository-owned timestamps, revision numbers, and cache-invalidation keys
are not authoring fields; the server derives them.

Omit puzzleKind for the default topic-based kind. For a specialized authored
type, follow the matching profile and record its type explicitly; the profile
selects focused guidance but is not a substitute for the field. Puzzle kind
remains independent of category and lensMode.

The MCP draft read/write contract uses the canonical stored shape: keep
category, categories, and subcategories on stable ids, and use the current
field names returned by the schema. Display titles are resolved metadata, not
replacements for those ids; do not rewrite an MCP document into a display
form before saving it back.

These are validity limits for a completed document, not composition targets.
Before mapping the material, do not choose or announce a cluster count,
terms-per-cluster range, or bridge count just to stay within them.

"Simplified" means no @context/@id/@type/schemaVersion and no cluster/bridge
@id to hand-sync with id -- not a cut-down feature set. Bridge \`direction\`/
\`idealTerms\`/\`conceptId\`/\`relationKind\`, ternary bridges, all three lens
modes, \`relatedPuzzles\`, and \`learningIntroduction\` are all directly
authorable here; call \`get_authoring_schema\` for the complete machine-readable
field contract.
Layout curation is authored separately from puzzle content, through
\`?author=layout&mode=graph|star|sets\` on the D1-backed authoring server.
\`Save Layout\` stores the selected renderer's validated, mode-neutral
override with the working copy; \`Publish\` transfers
that confirmed artifact to the shared puzzle row, and Freeze materializes it in
the generated player module. This is the sole layout publication path; deployed
player pages do not expose file export.`;

export const AUTHORING_DESIGN_GUIDANCE = `## Design judgment (not just schema validity)

- No trap words: every term must have a deliberate, defensible home in its
  declared cluster(s). If two clusters could both plausibly claim a term,
  that is noise rather than challenge; resolve the ownership or rewrite the
  distinction before publication.
- Seed pairs are the orienting clue: choose the two most instantly
  recognizable terms in each cluster as its seeds, leaving the least
  obvious term as the "aha" the player has to work out. A cluster pared
  down to just two terms total keeps only one seed, so that one remaining
  term stays the aha instead of the cluster arriving pre-solved.
- Size each cluster and lens count by genuine conceptual distinctness, not
  by converging toward a prior cluster's count or a familiar-looking
  template (e.g. defaulting to "4 terms, 3 lenses" because it reads as
  finished). A subject's clusters are usually uneven. validate_puzzle_draft
  emits one non-blocking prompt, uniform-partition, when three or more
  clusters all have the same term count. When the cluster count equals
  that term count, the prompt says so; that match is a further reason to
  look, not a separate flag. Bridges are not part of the prompt.
  Attachment — each cluster joined to another by a real relationship — is
  what careful concept-gathering tends to produce, and it is not flagged.
  Scan each cluster's own terms for a pair doing the same conceptual job
  (one naming a condition, the other just restating what it amounts to --
  "state of nature" / "war of every man against every man" is a real
  example caught this way), and separately check whether the cluster's
  own fact text names a genuinely distinct concept that never made it
  into terms. The same cross-reference applies to a lens's targets
  against its own cluster facts and bridge facts -- an excluded term the
  puzzle's own prose already names alongside included ones is the
  strongest signal of a real gap, much stronger than the raw count.
  If the prompt fires on a reviewed puzzle that has no concept-gathering
  inventory, write that map in this review and keep it in the conversation.
  A checkout session may store the same map at inventories/<id>.json.
  Writing the map is the repair: it is not a board edit, and it is not an
  open issue. Fit it onto the board only after the human approves it.
  Early boards were often sparse as well as even,
  because each cluster was closed at a small finished number; gathering
  the omitted concepts usually changes the counts. Order matters: before
  choosing any count or range, enumerate the sourced distinctions,
  candidate terms, and genuine connections. get_workflow_guidance with
  topic=puzzle-inventory gives the steps for a new topic puzzle. A statement such as "four
  clusters of three to four terms" is not a valid starting plan, even
  when called provisional or said to be within limits. Keep even counts
  when the sourced map supports them. Never alter the current board
  merely to make its counts look less regular, and do not add or remove
  bridges because of this prompt.
  The firm board ceiling is 32 total nodes, and it is a refusal point rather
  than a size to fill. Do not hunt for the weakest
  term to drop to fit a rendering threshold. Redundancy checks are a separate
  distinctness judgment; run them because a term is actually duplicate work,
  not because of how many nodes the board contains. Canvas size is derived;
  do not split or reshape the board to change it. Split into relatedPuzzles
  when the subject has a natural seam that teaches better as two lessons, and
  whenever the map needs more than 32 nodes, rather than dropping essential
  terms.
- Bridges must be genuine, and are optional: a bridge should encode a real
  conceptual connection, never a trick or a link manufactured just to make
  the cluster graph connected. A puzzle with no bridges, or with bridges
  that leave separate components, is fine -- every board mode renders that
  honestly rather than hiding it.
- Bridge terms are ordinary authored concepts. The bridge fact should explain
  the actual relationship between its clusters, rather than relying on term
  metadata to tell the player why the connection matters. Provide help at the
  appropriate level of granularity and prefer a verified direct resource that advances this lesson:
  concise bridge info for the connection itself, term info for one term, and
  sources on the puzzle lesson when they support a broader claim. Omission of
  a link is fine; automatic Wikipedia search is not inferred.
- A bridge's optional relationKind classifies the connection its fact
  describes, never the term in isolation: dynamic is one cluster
  affecting, regulating, moving into, transforming, exchanging with, or
  constraining the other; foundation is both clusters depending on, or
  being partly built from, the same underlying thing; cross-cutting is
  the same concept, pattern, practice, or device showing up meaningfully
  in both clusters -- independently, or serving a different function in
  each -- without implying dependency, causation, inheritance, or
  disagreement between them; contrast is the clusters disagreeing about,
  or interpreting differently, the bridge concept; continuity is a
  practice, institution, form, or idea inherited, transmitted, adapted,
  or echoed across time or traditions; evaluation is the bridge
  connecting evidence or claims with a practice used to test, validate,
  contextualize, or interpret them. Leave it unset unless a bridge
  clearly fits one of the six -- unset never implies a weaker bridge, and
  forcing a classification onto a genuinely ambiguous bridge is worse
  than leaving it unset. contrast and cross-cutting are the pair most
  often confused: do the clusters actively oppose each other about the
  concept (disagree, or offer competing explanations)? That's contrast.
  Does the concept simply recur, or function differently, across them
  without either side contradicting the other? That's cross-cutting.
  Still unclear -- leave it unset.
- A binary bridge's optional direction (ternary bridges stay undirected)
  asserts a directional topology on top of relationKind, independent of
  it: through is A -> X -> B (flow, influence, or development from A
  toward B, with explicit from/to cluster ids -- never infer them
  from clusters' array order, which already aligns idealTerms and
  shouldn't silently flip meaning on a reorder); bidirectional is
  A <-> X <-> B (reciprocal influence or exchange); outward is
  A <- X -> B (the bridge supplies, shapes, or produces both sides);
  inward is A -> X <- B (both sides converge to produce or explain the
  bridge). For each binary bridge, read its fact and ask whether it says
  something flows, shapes, produces, or converges; dynamic and continuity
  bridges are the first to check. When it does, record the kind the fact
  describes rather than defaulting to through. Reciprocal exchange is
  bidirectional, which unset does not say: unset asserts nothing, and is
  right for shared foundations, contrasts, and genuinely unspecified
  connections. Add direction only when reversing it would make the
  bridge's fact false or materially change its meaning, never for its
  own sake.
- idealTerms names the canonical endpoint within each connected cluster:
  the one term a bridge's fact would naturally mention. A player can tap any
  completed member to select the correct cluster, but the authored line
  resolves to this endpoint. A "veto" bridge's endpoint is tribunes, not
  Senate or consuls, because that's the term the fact would actually name.
  Most bridges are honest whole-cluster relationships with no standout
  term; leave it (or any one entry) null rather than manufacture false
  precision. A ternary bridge -- three
  cluster ids instead of two, for a relationship genuinely
  collective rather than pairwise -- takes idealTerms as three entries
  under the same rule, stays undirected (direction isn't supported for
  ternary), and takes at most one relationKind for the whole relation,
  not one per leg. Use ternary only when removing any single
  participating cluster would change what the fact describes; if it's
  really three separate pairwise explanations, author three binary
  bridges instead. Prefer at most one ternary bridge per puzzle.
- lenses default to sequential rounds (reclassify targets, check, read an
  explanation), but lensMode can be "quiz" (multiple-choice, one correct
  answer) or "assignment" (comparative classification across two or more
  lenses at once) when the pedagogy actually calls for it -- pick based on
  whether the round is open reclassification, a single best-answer
  question, or a compare-and-contrast task, not by default. preSolve: true
  skips straight to the lens phase when sorting the clusters is a foregone
  conclusion once the terms are named, making the lens the real point of
  the puzzle -- a narrow, deliberate exception, not something to reach for
  by default.
- Fit each lens to a learning objective worth a second look at the
  board. A focused question whose honest answers are one, two, or three
  terms is instructional -- that is a complete lens, not a stub to pad
  toward 6. A real instance: a four-term Disturbance cluster was split
  by asking which two techniques make space itself look geometrically
  wrong, not just unstable -- Dutch tilt and dolly zoom -- and naming
  why whip pan (speed) and slow zoom (advance) do not distort geometry.
  Two targets, bounded wording, explicit exclusions; that is a complete
  reinforcing lens, not a stub and not a failed cross-cut. 1-6 unique
  targets is the legal range, not a size to fill:
  include every term that answers the question, omit every term that
  does not. A lens a player could answer by selecting one cluster's
  color is a legitimate reinforcing lens when that is the honest
  question -- not a defect to paper over, and not a reason to
  concatenate a second clause ("and …") or recruit extra terms. Broad
  phrasing ("associated with," "known for," "connected to") usually
  admits more correct answers than the authored target set -- prefer
  bounded phrasing ("directly involved in," "primarily functions as") and
  check the most plausible excluded node before finalizing, including any
  bridge term: could a knowledgeable player defend it as also correct? If
  so, narrow the wording or include it. A bridge term already belongs to
  two ideas, so a lens question often reaches it honestly; include it when
  it answers and leave it out when it does not. Order multiple lenses as a
  progression -- concrete attribute, then function, then comparison or
  synthesis when those questions exist -- rather than as unrelated
  quizzes. Once the lenses are drafted, ask whether the subject has a
  question whose honest answers span clusters; the bridge facts are the
  first place to look. If one exists, it can close the set as a
  synthesis lens. It is not a higher grade of lens: if none does, the set
  is complete without it; do not invent one. Several single-target lenses in a row usually means each
  asks "which term is X?", one definition at a time. Check once whether
  two of them are really one bounded question with two honest answers, or
  whether quiz mode fits them better; if each stands on its own, keep
  them.
- learningIntroduction ("Before You Begin") is optional and may provide
  embedded Markdown (\`content.text\`), a linked full essay (\`article\`:
  \`{ url, title?, summary?, estimatedMinutes? }\`, such as a published Ghost
  article rendered through the full IASP pipeline), or both (a compact
  in-dialog orientation paired with the expanded essay).
  Write the lesson the subject needs, in the order the subject needs: the
  learning objective, the domain (vocabulary, stakes, why it matters), and
  how the ideas relate, including the groupings and why they hold. Teach
  the vocabulary the subject turns on, and say what those ideas are, at
  the depth the subject needs. Keep the subject's order. Where that lesson
  reaches a board term whose meaning is not plain from the words themselves,
  use the term and say what it is. A long board is not a list to work through.
  Write about the **subject**. Do not mention clusters,
  bridges, lenses, boards, sorting, or how play works. Those words name
  the machinery. Do not author a preview, a teaser, or a split.
  Play shows the whole embedded lesson before the board. Write one in almost every
  case: the author cannot know what the player already knows. requirement: optional and
  recommended both leave the board reachable without reading (recommended
  leads with the invitation first); required holds the board until the
  learner chooses Start puzzle in the lesson and requires embedded
  \`content.text\` (an external-only \`article\` lesson must be \`optional\` or
  \`recommended\`, and should still carry \`summary\` and \`info.citations\` on
  the puzzle). Closing the dialog returns
  to the invitation. Reserve required for when the puzzle
  genuinely depends on that source.
  content.text is Markdown with real line breaks in the string value (blank
  lines between paragraphs, \`##\` headings on their own lines). The lesson
  dialog already shows title; do not repeat it as the first line. Do not write
  the two-character sequence backslash-n; the tool serializer encodes newlines.
  A body stored as one line with \`\\n\` tokens renders as a single paragraph.
  content.text may use four IASP blocks, each opened by a ::: line and
  closed by a line of ::: alone: {.epigraph} (one short quotation, its last
  paragraph "— Author, *Work*"), {.note .definition}, {.note .insight}
  (the one idea worth carrying into play), and {.sidebar .example}. The
  shorthand note.insight works too. Use a block where that passage has that
  job; most of a lesson stays plain paragraphs. Any other ::: block fails
  validation. A quotation is the source's exact words, and its source is on
  info.citations.
  learningIntroduction.credit is a legacy human-managed byline; do not include
  it in MCP documents. The MCP server keeps protected attribution outside the
  agent-authored document and stamps an identifiable client when possible.
  Prefer links (same shape as info.links) for further-reading on the lesson
  that is not already a reference for the text.
  Bibliographic references are a single puzzle-level list on info.citations
  (same { author?, title, publisher?, year?, pages?, url? } shape) -- never
  a second list on the lesson. When a learningIntroduction exists, play
  shows that list under References in the Lesson dialog; otherwise it
  shows on the board. The lesson domain writes that list: a lesson save
  merges entries by url, or by author, title, and year, and leaves the
  rest. A content save still replaces the whole list when it sends one.
  The server does not copy links into it. The lesson save copies the
  cluster links that lesson text relies on into this list. That is the
  default set. Add a term link
  only when the lesson depends on a source that exists only on a term.
  Add a source for a claim that lives only in the lesson and has no node.
  The board needs no new search for this list. The lesson itself is written
  from the owner's library first when the portal tools are listed (see the
  lesson pass). The same URL may stay on its node. Do
  not also put it on learningIntroduction.links or puzzle info.links.
- Do not submit \`provenance\`, \`creator\`, \`license\`, or \`derivedFrom\` in
  MCP puzzle documents. They are protected metadata outside the agent authoring
  contract; the server preserves existing values and records an identifiable
  MCP client when possible. Human editorial workflows manage attribution and
  rights metadata. Do not invent people, write byline strings, or add
  roles/scopes/dates. Do not put AI credit in citations.
- relatedPuzzles is an optional, informal, one-directional "try this next"
  list shown once a puzzle (including its lenses, when present) is fully
  complete -- not a formal graph, and not required to be reciprocal. Each
  entry needs a puzzle id and a reason written as a reason to choose that
  specific puzzle, not a restatement of what it's about. The id may be a
  split sibling that is not registered yet (separate PR); validation treats
  ids listed in this puzzle's own entries as known. Prefer targets outside
  this puzzle's own catalogue(s) -- a catalogue already makes every one of
  its members easy to find, so a same-catalogue entry mostly restates that;
  relatedPuzzles earns its keep surfacing a connection browsing wouldn't.
  Also avoid it mechanically: entries[0] is what routes a returning visitor
  to their next puzzle, independent of (and easy to desync from) the
  catalogue's own order. Split pairs are an exception to the catalogue rule:
  cross-link forward (and reciprocally when useful) per the split plan even
  when both boards land in separate PRs. For unrelated batches drafted into
  the same catalogue, publish independently and rely on the catalogue for
  discovery instead of cross-linking. The field is exactly \`{ info?, entries }\`:
  do not add \`order\` or \`boardOrder\`; a split plan's top-level \`boardOrder\` is
  external metadata, while the entries array is the player-facing next-choice
  order.
- tags is an optional array of freeform strings -- deliberately informal,
  no vocabulary or registry. It is a shelf field, saved with
  domain=classification, not part of the lesson. The Library search box
  already matches title, category, citation authors/titles, subcategory
  titles, and board terms. Add a tag only when the word a reader would
  type is absent from all of those. A puzzle built directly from a named
  book can carry "book"; put the book's author on info.citations either
  way, because the search box already matches that name.
- level is an optional shelf field ("introductory", "intermediate", or
  "advanced"), saved with domain=classification. Setting it adds the
  puzzle to that level's auto-catalogue -- synthesized on the fly from
  whichever puzzles currently carry it, the same way All/New Puzzles
  already are, never authored or stored as its own catalogue. Leave it
  unset. Set it only when a comparison with the hardest puzzles already
  in that category makes the mark clear. "Advanced" means the prior
  knowledge matches that category's ceiling, not that this draft's terms
  feel specialized. Do not infer it from cluster count, board size, or
  how uncommon the words are. Most puzzles should stay unclassified.
- A category may optionally register subcategories once it has enough
  puzzles to benefit from a recognizable internal split (field, period,
  genre) -- subject classification only, never difficulty or a curated
  sequence, and only one subcategory per category membership. Most
  categories don't need this; add it only when the category-browse screen
  would genuinely benefit from the extra level, not as routine polish.
- Verify a wiki: link before writing it, don't infer it from the title
  alone. check_puzzle_links asks Wikipedia about every wiki: link and
  reports ok / redirect / missing / disambiguation. Other http(s) links,
  including citation URLs, are checked for reachability in the same call:
  ok, redirect (with the URL reached), missing, or inconclusive.
  Inconclusive -- a timeout, a non-public address, or a site that refused
  the request -- is not a broken link, and a live response is not a reading
  of the page. Pass draft_id. That checks the working copy, or the filed
  review when the working copy is
  only the restored baseline after action=propose, including a stacked
  one. Pass puzzle_id for the published puzzle. The result names the
  document it checked. Run it once that document is saved rather than
  trusting recall. A redirect still works in play, but link the title it
  lands on. As for inferring from the title: a short or common-word title often has an unrelated Wikipedia
  article at that exact name (a unit, a person, an ordinary noun --
  "consumers" resolving to the economics article instead of the
  food-chain one is a real example from this project). A confidently
  wrong link is worse than leaving the term unlinked (with the cluster
  carrying the topic page when that's the right zoom-out), because
  the wrong link fails silently and looks checked when it isn't. When the
  term belongs to a specific researcher's, institute's, or book's own
  coined vocabulary, check for that primary source before reaching for
  Wikipedia at all -- a biography of the term's originator is not the
  containing topic no matter how cleanly it resolves, since it explains
  who coined the term, not what the term means. When the term itself is
  too specific to have its own article, zoom out to the containing topic
  instead ("fixed shape" has none, but wiki:Solid explains exactly why
  solids have one). That is the same grain principle: if the containing
  topic is the cluster, the cluster already has the link. When even a
  broad topic doesn't exist, a dictionary entry (a plain non-Wikipedia
  URL) is next; only fall back to a plain string, unlinked, when none of
  those can be verified.
- When what's being cited is a specific book, page, or passage rather
  than a link-worthy page -- a particular edition, page range, or
  printing -- a plain link can't carry that. Use puzzle info.citations
  instead of or alongside links: an array of { author?, title, publisher?,
  year?, pages?, url? }, title required, everything else optional, always
  a structured object (no bare-string shorthand the way wiki:Title is
  shorthand for a link). Renders as a formal footnote-style line, not
  another "See also" chip. One bibliography for the whole puzzle -- attach
  it to puzzle info, not to a cluster, term, bridge, or the lesson object.
  Hover help is for the local idea. When a learningIntroduction exists,
  play shows info.citations under References in the Lesson dialog (not on
  the board); with no introduction, it shows on the board. That list is
  the sources the lesson text relies on. The lesson save writes them,
  merging by url or by author, title, and year, starting from the cluster
  links. The server does not insert them. A book, edition, or page range
  a link cannot carry belongs there too. A quote the lesson includes is
  filed in that same save.
  Cite a book's current edition. An existing puzzle moves to a newer
  edition when it is next revised for other reasons, not when one is
  published, unless the cited edition is wrong for what the puzzle claims,
  is two or more editions behind, or is a superseded edition of a free,
  maintained open textbook such as OpenStax.
  The same URL may stay on its cluster, term, or bridge. Do not also put
  it on info.links or learningIntroduction.links. Use those link lists
  only for destinations that are not already in citations.
- Keep information surfaces stable. Always-visible info.text and a
  completion-gated fact have different jobs; never make a hover or help
  surface silently replace text the player already read after an achievement.
  Put gated teaching payoff on its own permanent fact surface instead.`;

const PHASE_PREAMBLE = `# Progressive Concept Clusters authoring

This is one pass over one accumulating simplified-puzzle draft. Retrieve the
latest draft before editing, preserve every field from earlier passes, and
change only what this pass improves. A phase response is a focused working
view, not a smaller replacement format. Use phase=complete whenever the whole
contract or guidance is needed, and always validate the complete draft before
publication. Phases are reusable concern areas, not irreversible lifecycle
gates: revisit any phase whenever that part of the puzzle needs more work.

Every focused domain save (content, pedagogy, lesson, classification) is a JSON
Merge Patch (RFC 7396) over that domain: send only the fields this pass
changes. Omitted fields are kept, \`null\` removes a field, and objects merge.
Lists of identified items merge item by item, as in a Kubernetes strategic
merge patch: \`clusters\` by id (or name), \`bridges\` by id (or term),
\`lenses\`, lens \`options\`, and \`relatedPuzzles.entries\` by id, and
\`info.citations\` by url (or author, title, and year). Send only
the items you change; items you leave out are kept, and an unknown id is
added. Remove an item with \`{ "id": "...", "$patch": "delete" }\` (or url /
author, title, and year on \`info.citations\`). To
replace or reorder a domain's list, include \`{ "$patch": "replace" }\` as one of
its entries. Every other list (terms, tags, categories, links,
lens targets) replaces whole. A term moved off a cluster takes its termInfo
note with it unless the patch sets that note. The save response lists
everything it removed in \`cleared\`, and in \`kept\` any item it left in
place although your list named most of its siblings.`;

const CORE_PHASE_GUIDANCE = `## Core and research pass

- A new topic puzzle is fitted from a concept inventory. If this one has none
  yet, call get_workflow_guidance with topic=puzzle-inventory before choosing
  clusters.
- Omit puzzleKind for the default topic-based kind. For a specialized type,
  follow the selected profile and record its authored type explicitly. It is
  content metadata, separate from taxonomy category and lensMode.
- Before shaping a gap-fill draft, call search_puzzles with 2-3 planned
  anchor terms scoped to the target category. If an existing puzzle already
  covers the distinction, extend or relate instead of opening a parallel board.
  search_puzzles covers the authoring corpus and your drafts (a draft
  overlays the same id). Set full_text=true when looking for a fact, lesson,
  or other prose rather than a title or board term.
- Establish id, title, and two to six conceptually distinct
  clusters for the default topic-based kind (follow the active specialized
  profile and schema for its permitted range), with their facts and terms.
  Each cluster needs two immediately recognizable seeds and one to ${CLUSTER_TERMS.normalLimit - 2}
  floating terms -- or,
  for a minimum-size two-term cluster only, one seed and one floating
  term. No trap words: every term must have a deliberate, defensible home in
  its declared cluster. If two clusters could both plausibly claim a term,
  that is noise rather than challenge; resolve the ownership or rewrite the
  distinction before publication.
  Size by distinct concepts. Do not drop a genuine term to fit a rendering
  threshold, and do not split in order to change the canvas; canvas size is
  derived. If the map needs more than 32 nodes, or the subject has a natural
  seam that teaches better as two lessons, split it into relatedPuzzles.
  Do not fill toward 32.
- Include \`category\` on the complete document in \`create_puzzle_draft\`. Add
  \`subcategories\` when one applies, as { categoryId: subcategoryId }. Omit
  \`categories\` when the puzzle has one home. Leave \`tags\` and \`level\`
  unset. A later shelf edit is a domain=classification save. A domain=content
  save omits \`category\`, \`categories\`, \`subcategories\`, \`tags\`, and
  \`level\` and leaves the shelf as it is.
- Carry approved inventory connections onto the board as bridges. Do not
  invent extras to make the graph connected. A disconnected board or no
  bridges is acceptable. Write each bridge fact now and make its local
  relationship understandable from the fact and any concise bridge info.
- Research while shaping the concepts. When a source supports a fact or term,
  record it immediately as a link on that cluster, term, or bridge. Preserve
  the URL discovered now. A book, edition, or page range that a link cannot
  carry goes on puzzle info.citations when you find it. The lesson save
  later merges the cluster links that lesson text relies on into that same
  list. The server does not write that list. Do not plan to rediscover
  either later. Once the draft
  is saved, run check_puzzle_links with draft_id rather than trusting a
  wiki: title from recall.
- Provide help at the appropriate level of granularity; prefer a verified
  direct resource that advances this lesson. Omitting a link means no chip
  -- automatic Wikipedia search is not inferred.`;

const REVIEW_PHASE_GUIDANCE = `## Structural and editorial review pass

- Review the latest accumulated draft; do not regenerate it to silence a
  prompt. Check ambiguity, redundant terms doing the same conceptual job,
  missing concepts named by a cluster fact, seed recognizability, bridge
  necessity, and whether each bridge fact genuinely explains its connection.
- uniform-partition means three or more clusters share one term count. Re-read
  each cluster for two terms doing one job, and for a fact that already names
  a missing concept; fix those on the board. That is not a licence to add or
  drop terms just to break an even count, and it is not a reason to change
  bridges. If the board has no concept-gathering inventory, write that map
  in this review and keep it in the conversation. A checkout session may
  store the same map at inventories/<id>.json. That map is the repair. It
  is not a board edit and not an open issue. Fit it onto the board only
  after the human approves it. Gathering what the small clusters left
  out usually changes the counts. If they are still even, keep them.
- If validation flags more than 32 nodes, split into relatedPuzzles rather
  than dropping essential terms. Do not split or drop terms because of canvas
  size; that size is derived. A split below the ceiling is for a seam in the
  subject. Checking for redundant terms is a separate
  distinctness judgment; do not start it because of the node count alone.
- Verify every retained direct link and citation against the claim it supports.
  check_puzzle_links with draft_id reports each wiki: link's status and the
  reachability of other links; a live response is not a reading of the page.
  Keep exact citation data gathered during research; this pass confirms and
  corrects it rather than performing a second generic source hunt. When a
  learningIntroduction exists and info.citations is missing the cluster
  links that lesson text relies on, repair that with a lesson-domain save.
  Do not open a new source hunt, and do not copy every term link. Add a
  term-only or lesson-only source when the text depends on it. Check that
  each link matches the grain of the
  surface it sits on. Omitting a link means no chip -- automatic Wikipedia
  search is not inferred.
- Check that always-visible info and completion-gated facts remain distinct;
  no hover or help surface should silently replace text the player already read.
- Read each bridge fact against its annotations. Does relationKind name the
  relationship the fact describes? Does any direction match it, and is a
  one-way or reciprocal relationship the fact states left unset? Annotations
  are authored in the pedagogy pass and saved with domain=pedagogy.
- Read the lens set against the whole board. For each lens, check the most
  plausible excluded term, including any bridge term: could a knowledgeable
  player defend it as also correct? Check that several lenses form a
  progression, and look once at any run of single-target lenses. Lens
  changes are saved with domain=pedagogy.`;

const PEDAGOGY_PHASE_GUIDANCE = `## Pedagogy pass

- Start with the bridges, before drafting lenses: rereading each bridge fact
  is where cross-cluster questions come from.
  Bridge annotations (relationKind, direction, idealTerms, conceptId) are
  saved with domain=pedagogy. Send \`bridges\` entries naming each changed
  bridge by id or term with only the annotation fields you change; \`null\`
  removes one.
- Add relationKind only when the bridge clearly fits dynamic, foundation,
  cross-cutting, contrast, continuity, or evaluation. It classifies the
  relationship described by the bridge fact. Leave it unset when ambiguous.
- For each binary bridge, ask whether its fact says something flows, shapes,
  produces, or converges; dynamic and continuity bridges are the first to
  check. When it does, record the direction kind the fact describes: through
  (A -> X -> B, with from and to cluster ids), bidirectional (reciprocal
  exchange, which unset does not say), outward (X supplies or shapes both
  sides), or inward (both sides converge on X). Unset asserts nothing, and
  is right for shared foundations, contrasts, and genuinely unspecified
  connections. Add direction only when reversing it changes the fact's
  meaning.
- Use idealTerms only for the canonical term in a connected cluster the
  bridge fact would naturally name; every valid cluster tap resolves to that
  endpoint, so omit false precision. Use a ternary bridge only for a truly
  collective relation that changes if any one cluster is removed. Add
  conceptId only when the same underlying bridge concept is intentionally
  shared with a bridge in another puzzle.
- Add lenses only when they create a worthwhile second way to think. Choose
  sequential, quiz, or assignment mode from the learning task rather than by
  habit; use preSolve only when sorting is a foregone conclusion and the lens
  is the real lesson.
- Fit each lens to a learning objective. A focused question with one,
  two, or three honest answers is a complete lens, not something to pad
  toward 6 or abandon because it is not cross-cutting. Do not concatenate
  a second clause, recruit extra terms, or drop the lens to force a span.
  If the honest question is one cluster's color, keep a reinforcing lens.
  A real instance: a four-term Disturbance cluster was split by asking
  which two techniques make space itself look geometrically wrong, not
  just unstable -- Dutch tilt and dolly zoom -- and naming why whip pan
  (speed) and slow zoom (advance) do not distort geometry. Two targets,
  bounded wording, explicit exclusions; that is a complete reinforcing
  lens, not a stub and not a failed cross-cut.
  1-6 unique targets is the legal range, not a size to fill: include
  every term that answers the question. Bound the wording so plausible
  excluded terms, including any bridge term, are not also defensibly
  correct. A bridge term already belongs to two ideas, so a lens question
  often reaches it honestly; include it when it answers. Order multiple
  lenses as a progression instead of unrelated trivia.
- Once the lenses are drafted, ask whether the subject has a question whose
  honest answers span clusters; the bridge facts are the first place to
  look. If one exists, it can close the set as a synthesis lens. It is not
  a higher grade of lens: if none does, the set is complete without it; do
  not invent one.
- Several single-target lenses in a row usually means each asks "which term
  is X?", one definition at a time. Check once whether two of them are
  really one bounded question with two honest answers, or whether quiz mode
  fits them better. If each stands on its own, keep them.
- The learning introduction is the lesson domain. Retrieve and save it with
  domain=lesson. This pass does not write it. A pedagogy save leaves the
  lesson and its bibliography as they are.`;

const LESSON_PHASE_GUIDANCE = `## Lesson pass

- Prefer a learningIntroduction. A lesson helps in almost every case,
  because the author cannot know what the player already knows. Write one lesson
  about the subject: the learning objective, the domain, and how the ideas
  relate, including the groupings and why they hold. Teach the vocabulary
  the subject turns on, and say what those ideas are, at the depth the
  subject needs. Keep the subject's order. Where that lesson reaches a
  board term whose meaning is not plain from the words themselves, use the
  term and say what it is. A long board is not a list to work through. No
  clusters, bridges, lenses, boards, sorting instructions, or
  gameplay instructions. Those words name the machinery. Do not
  author a preview, a teaser, or a split. Play shows the whole lesson before
  the board. Reserve
  required for material the puzzle truly depends on; otherwise prefer
  optional or recommended. required holds the board until the learner
  chooses Start puzzle in the lesson. Closing the dialog returns to the
  invitation.
- Retrieve get_puzzle_draft with domain=lesson. The writable document is the
  learning introduction and \`info.citations\`. Context is the subject: id,
  title, puzzleKind, category, each cluster's name, fact, and terms, and
  each bridge's term, fact, and relationKind. Lenses are not in this read.
  Save domain=lesson as a merge patch: send only what changed.
- \`info.citations\` is the one bibliography for the puzzle. Both \`content\` and
  \`lesson\` saves store their own entries in the draft and merge them item by
  item: an entry matches by url when both have a url, otherwise by author,
  title, and year. A match is updated, a new entry is appended, and entries
  left out stay. Remove one from this domain with
  \`{ "url": "...", "$patch": "delete" }\` or the same author, title, and
  year; \`{ "$patch": "replace" }\` replaces this domain's list. Read-time
  union combines both domains onto the puzzle (existing board citations appear
  in \`context.info.citations\`) and flags field disagreements or near-match
  duplicates for review. Do not put a second list on the lesson.
- Survey the owner's library before writing the lesson, when the Authoring
  Portal tools are listed (names ending in find_work, search_corpus,
  search_quotes). Follow the suite's source-survey skill (suite get_skill)
  on the subject. Board terms and their short descriptions need no such
  search; any good source serves them. Write the lesson from what the
  survey finds and use the web for what the library lacks. How much of the
  library to use is a judgment about the lesson, not a quota: cite a book
  where it supports a claim (corpus cite_passage gives the printed page),
  and an occasional short quoted passage is welcome where the author's own
  words carry the idea better than a paraphrase, never required. Save a
  quote with quote add_quote before it appears and cite it with cite_quote.
  When you hand the lesson back, say what the survey found and what you
  used, including "nothing" when the library was thin.
- File the work behind a quote in this same save. Copy a cluster link the
  lesson text relies on into the same list. Add a term link only when the
  lesson depends on a source that exists only on a term. Add a source for a
  claim that lives only in the lesson and has no node. Do not copy every
  term link. The same URL may remain on its node. Do not also put it on
  learningIntroduction.links.
- A lesson may embed Markdown in \`content.text\`, link a full external essay
  via \`article\` (\`{ url, title?, summary?, estimatedMinutes? }\`, such as a
  Ghost article authored with the full IASP pipeline), or provide both (a
  concise embedded orientation plus the expanded essay). When \`content\` is
  omitted and \`article\` stands alone, \`requirement\` must be \`optional\` or
  \`recommended\`, and you should still include \`summary\` and merge the
  essay's primary works into \`info.citations\`. Write a new extended lesson
  with \`save_essay\` (\`for: { kind: "puzzle", id }\`): it keeps the essay's
  IASP source here and saves a Ghost draft, and publishing it in Ghost sets
  \`article\`.
- \`content.text\` is Markdown with real line breaks in the string value (blank
  lines between paragraphs, \`##\` headings on their own lines). The lesson
  dialog already shows title; do not repeat it as the first line. Do not write
  the two-character sequence backslash-n; the tool serializer encodes newlines.
  A body stored as one line with \`\\n\` tokens renders as a single paragraph.
  content.text may use four IASP blocks, each opened by a ::: line and
  closed by a line of ::: alone: {.epigraph} (one short quotation, its last
  paragraph "— Author, *Work*"), {.note .definition}, {.note .insight}
  (the one idea worth carrying into play), and {.sidebar .example}. The
  shorthand note.insight works too. Use a block where that passage has that
  job; most of an embedded lesson stays plain paragraphs (publish full IASP
  essays to Ghost and link them via \`learningIntroduction.article\`). Any
  other ::: block in \`content.text\` fails validation. A quotation is the
  source's exact words, and its source is on info.citations.
  Do not include the human-managed legacy field learningIntroduction.credit.
  Do not put byline text in content.text.
  Never add dateCreated, dateModified, version, or
  learningIntroduction.revision. Publication times stay on the published
  row; version and the lesson revision stay off the document.
  Do not send large. Lists and play compute it from the node count.`;

const CLASSIFICATION_PHASE_GUIDANCE = `## Classification pass

- This pass owns the puzzle's shelf: primary \`category\`, optional \`categories\`, optional \`subcategories\`, optional \`tags\`, and optional \`level\`.
- \`category\` is the disciplinary home. When \`categories\` is present it is the full membership and its first id matches \`category\`. \`subcategories\` maps a category id to one registered subcategory id.
- \`tags\` is an optional array of freeform search words, not a registry and not a catalogue. The Library search box already matches title, category, citation authors and titles, subcategory titles, and board terms. Add a tag only when the word a reader would type is absent from all of those.
- \`level\` is an optional string ("introductory", "intermediate", or "advanced") that adds the puzzle to that level's auto-catalogue. Leave it unset. Set it only when a comparison with the hardest puzzles already in this category makes the mark clear. "Advanced" means the prior knowledge matches that category's ceiling, not that this draft's terms feel specialized. Most puzzles stay unclassified.
- Retrieve get_puzzle_draft with domain=classification and save that same domain as a merge patch: send only the shelf fields you change. Send \`null\` to clear \`categories\`, \`subcategories\`, \`tags\`, or \`level\`; omitting one keeps it. \`subcategories\` merges by category id, so \`{ "biology": null }\` removes one entry. Validate and publish require a \`category\`.
- Register a category, and any subcategory id, on the category document before a puzzle references it.
- Do not send lenses, the learning introduction, related puzzles, language, or the board in this projection.`;

const PUBLICATION_PHASE_GUIDANCE = `## Publication pass

- Add only useful stewardship metadata: related puzzles and language.
  Most are optional; omission is better than filler. The server supplies
  timestamps, revision metadata, and MCP-client attribution; protected
  provenance and rights metadata are not authored in this pass. Shelf
  placement, including tags and level, is the classification pass, saved
  with domain=classification. Leave level unset unless a comparison with
  that category's existing ceiling supports it.
- Do not include learningIntroduction.credit, provenance, creator, license, or
  derivedFrom in an MCP document. Do not invent a reviewer name or treat roles
  or per-scope assistance entries as publication metadata.
- relatedPuzzles should offer a specific reason to continue beyond connections
  already obvious from the same catalogue. The field is exactly
  \`{ info?, entries }\`; each entry is a puzzle id and a reason to choose that
  puzzle. Do not add \`order\` or \`boardOrder\`.
- This pass binds to write domain pedagogy: save domain=pedagogy with only
  \`relatedPuzzles\` and \`language\`. The merge patch keeps lenses, the
  learning introduction, and bridge annotations as they are.
- Validate the complete accumulated document. \`save_puzzle_draft\` writes the
  working copy only. A person publishes that copy, and that publish is what
  players see. Cue and Freeze are outside MCP. Set
  \`category\` / \`categories\` / \`subcategories\` / \`tags\` / \`level\` with domain=classification.
  Domains, categories, and subcategories come from terminology-mcp's
  cc-subjects scheme. To add a missing one, find it in a reference vocabulary
  with terminology-mcp's search_terms (excludeScheme: cc-subjects), then call
  its propose_term with that hit as source (closeMatch, or broadMatch when the
  reference class is wider). The subjects subscriber publishes it here,
  normally within a minute, before a puzzle references it.
  update_subject_copy writes their blurbs and links. Add or remove catalogue
  membership with get_catalogue then update_catalogue (or update_meta_catalogue
  when editing a meta catalogue). Publication review
  evaluates the whole puzzle, not merely this metadata pass.`;

const VOCABULARY_CONTEXT_PROFILE_OVERVIEW = `## Vocabulary-in-context profile

This profile is for lexical-disambiguation puzzles: the board gathers tight
synonym or near-synonym neighborhoods, and the lenses teach why a particular
context prefers one neighboring term over another. It is not a simple matching
exercise with a sentence appended afterward. Close relatedness is intentional;
the author must still make each completed lens resolve to one best fit. The
vocabulary is pitched at collegiate level: the neighborhoods a collegiate
dictionary bothers to discriminate in a synonym paragraph, not everyday words
whose differences are audible from the words themselves.

For a compact, bounded request, use one integrated design cycle: shape the
near-synonym neighborhood and its lenses together, then review each drafted
lens against the complete playable term set. The distinction inventory remains
a reasoning aid, not a separate artifact or approval gate. Keep the staged
inventory/plan/fit workflow for open-ended subjects, likely splits, or work that
needs substantial discovery.

The profile is advisory. It does not create a new storage domain, impose a
target cluster count, or require the homonym-bridge pattern. The document format
permits one cluster for this puzzleKind; that form uses a complete term list
and is automatically pre-solved before its lenses. Do not add a foil cluster
merely to meet the default topic-based minimum. Record the authored type as
puzzleKind: "vocabulary-context"; category remains a separate taxonomy
choice. Content still belongs to the content domain and lenses still belong
to the pedagogy domain.`;

const VOCABULARY_CONTEXT_PROFILE_GUIDANCE = Object.freeze({
  core: `## Vocabulary-in-context core pass

- Set puzzleKind to "vocabulary-context" in the puzzle document. This is
  authored content metadata; choose category independently for discovery.
- Begin with a distinction inventory, not a target cluster or term count.
  Identify the shared semantic center of each synonym neighborhood and the usage axes that
  separate its members: frequency, duration, agency, intent, register,
  intensity, connotation, collocation, grammatical frame, or another real
  distinction.
- Pitch the vocabulary at collegiate level: words an educated adult knows but
  uses imprecisely (careful / meticulous / scrupulous / punctilious; silent /
  taciturn / reticent / reserved; plausible / credible / specious). Everyday
  words whose differences are audible from the words themselves (laughter /
  guffaw / chuckle) teach nothing; choose another neighborhood.
- When a dictionary synonym discussion exists for the neighborhood
  (Merriam-Webster's "Choose the Right Synonym", American Heritage's synonym
  notes), start the distinction inventory there and cite it in info.links. Its
  shape is the document's shape: the shared-sense sentence is the cluster
  fact; each word's discriminating clause is that term's termInfo; the clause
  that decides a lens is its explanation.
- For a compact, user-scoped puzzle, do this as one integrated cycle with the
  lens design; do not stop for separate inventory or board-fit approval. A
  single cluster is valid when the requested terms form one neighborhood and
  contextual use is the work. Keep the staged workflow for open-ended or
  multi-board work.
- Choose genuine near-neighbors. A term may overlap broadly with its cluster
  mates; that overlap is the material the learner is meant to refine. Do not
  manufacture unrelated terms merely to make the board easy to sort, or add a
  contrast cluster solely to meet the default topic-based minimum. Do not treat
  every broad synonym as interchangeable in every context.
- Use the cluster fact to state the shared meaning and the relevant boundary.
  Use term information when an individual term needs a sharper usage note.
- For exactly one cluster, author the complete term list in the "terms"
  field; omit "seeds", "floatingTerms", "bridges", and "preSolve". Two to
  ${CLUSTER_TERMS.normalLimit} terms is the ordinary limit, not a target; a
  board-limit waiver can approve up to ${CLUSTER_TERMS.approvedLimit}. A dictionary synonym
  paragraph's group size is a legitimate result, a number picked in advance
  is not. That board has no grouping decision and is automatically solved
  before its lenses.
- For multiple clusters, use "seeds" and "floatingTerms" when the initial
  sorting challenge contributes to play; choose "preSolve" only for that form.
- A bridge is optional and must represent a genuine connection. A homonym or
  homograph may be authored once as an ordinary bridge term shared by the
  relevant clusters, but that pattern is not required and must not become the
  profile's template.

The core pass remains a content-domain pass: save clusters, terms, facts, and
bridge cores with domain=content.`,
  review: `## Vocabulary-in-context review pass

- Run this review after the candidate lenses have been drafted, and repeat it
  after any lens revision. Do not treat a pre-draft review call as review of
  lenses that do not yet exist.
- Review each cluster as a semantic neighborhood, not merely as a topic. Can
  the author state what the terms share and what usage boundary makes each one
  worth retaining? Close meaning is expected; accidental duplicate work is
  not.
- If a reader who has never had to look up any of the terms could place them
  all, the neighborhood is pitched too low; choose another.
- For every planned lens, substitute every playable board term into the
  sentence, not only the nearest neighbor. The desired result is one most
  natural or precise fit plus
  meaningful near-misses—not arbitrary distractors and not two equally good
  answers.
- Check that the sentence supplies the deciding cue through natural context,
  collocation, syntax, register, or situation. A dictionary definition hidden
  in the prompt is a matching exercise, not a useful lens. Check part of speech
  and inflection too: grammar may be a deliberate usage cue, but must not
  accidentally eliminate alternatives before the intended distinction is
  considered.
- Make the explanation name the distinction that decided the answer. When a
  neighboring term is especially plausible, explain why the target is more
  precise rather than claiming that the neighbor is simply unrelated.
- A repeated target is acceptable when separate lenses teach separate usages,
  including separate senses of a bridge term. Repetition alone is not a
  reason to merge lenses or add a second blank.

This pass may inspect both domains, but any bridge annotations still save
through domain=pedagogy and the content core remains owned by domain=content.`,
  pedagogy: `## Vocabulary-in-context pedagogy pass

- Treat each lens as a contextual usage decision. Write a natural sentence
  with one blank whose surrounding situation makes one board term the best fit
  among its near-synonyms. The learner should have to notice the usage
  distinction, not merely recognize a definition.
- Keep the first form to one blank and one target term. The target may be any
  playable board term, and the same term may be targeted by multiple lenses
  when each context teaches something different. Do not repeat the target as
  a separate multiple-choice option list.
- In the explanation or target reason, name the cue and the boundary it
  activates: for example, intermittent occurrence rather than general
  unpredictability, personal whim rather than lack of order, or formal
  register rather than ordinary frequency. Avoid explanations that only say
  the target belongs to the topic.
- Do not force every lens to span clusters, use a bridge, or cover every term.
  Choose lenses for real usage distinctions and order several lenses as a
  progression when the material supports one.
- Use lensMode=sequential by default for this open contextual reclassification
  flow. A single-cluster board is automatically pre-solved; do not set
  preSolve. For multi-cluster Vocabulary boards, leave preSolve as a per-puzzle
  judgment: use it when the grouping is genuinely obvious and the contextual
  distinction is the lesson; leave the clustering challenge intact for
  advanced near-synonym boards.
- Multiple blanks and structured slot mapping remain deferred. Do not encode
  several unordered answers in one target list.

This pass remains a pedagogy-domain pass: retrieve the pedagogy projection and
save lenses, lensMode, and any multi-cluster preSolve choice with
domain=pedagogy. The learning introduction is domain=lesson.`,
  publication: `## Vocabulary-in-context publication pass

- Preserve the authored puzzleKind: "vocabulary-context"; the profile argument
  selects guidance, while the kind is content metadata. The taxonomy category
  is saved with domain=classification, not in this pass.
- Publish related puzzles and language when they help. Tags and level are
  classification, saved with domain=classification. Leave level unset unless
  this neighborhood matches the hardest boards already in the category. Do
  not flatten the puzzle into a generic quiz description: its purpose is to
  teach precise usage among close lexical neighbors.`,
  classification: `## Vocabulary-in-context classification pass

- Keep Vocabulary as the stable taxonomy category when the puzzle belongs in
  that cross-disciplinary collection. Save category, categories,
  subcategories, tags, and level with domain=classification.
- Do not mark the puzzle advanced because the adjectives are uncommon. Level
  compares prior knowledge with the hardest boards already in the category,
  and most puzzles stay unset. A tag is only for a search word that title,
  category, citations, subcategories, and board terms do not already cover.
- Do not change category merely to select this profile, and do not send the
  board or the lenses in this projection.`
});

const TRIVIA_QUIZ_PROFILE_OVERVIEW = `## Trivia-quiz profile

This profile identifies a quiz-led puzzle type. Clusters, board terms, and
quiz lenses are designed together: the grouping supplies the question's scope,
evidence, or comparison frame, rather than serving as an arbitrary prelude to
unrelated recall.

Use lensMode=quiz as the normal form. preSolve=true often fits when grouping is
obvious and the quiz is the real work, but keep the clustering challenge when
it contributes meaningful play. The profile imposes no cluster or lens count,
does not require cross-cluster questions, and is independent of taxonomy. The
domain-less Trivia category is the current browse convention for
cross-disciplinary material, not the profile selector; this profile may fit a
puzzle filed under a disciplinary category.

The MCP profile argument selects focused guidance; the puzzle document records
the authored type as puzzleKind: "trivia-quiz". That field belongs to content
and creates no new write domain. Clusters and facts remain in content; quiz
lenses remain in pedagogy.`;

const TRIVIA_QUIZ_PROFILE_GUIDANCE = Object.freeze({
  core: `## Trivia-quiz core pass

- Set puzzleKind to "trivia-quiz" in the puzzle document. This authored type is
  independent of the taxonomy category.
- Inventory question-worthy facts and relationships alongside candidate
  board terms. Shape the clusters and the intended quiz questions together so
  the groups provide useful scope, comparison sets, or denominators for the
  questions. Do not build an arbitrary sort and append unrelated recall.
- Give each cluster a meaningful inclusion rule and a fact that explains it.
  A group may organize items by genre, period, role, or another defensible
  dimension; choose the structure that makes the intended questions clearer,
  not a target cluster or term count or a symmetric-looking layout.
- Select a board inventory that supports interesting questions about its
  items or relationships within and across groups. Not every lens must span
  clusters, and no cluster needs its own question. Do not add terms merely as
  quiz fodder when they do not belong in the board's subject.
- Every cluster keeps the seeds/floatingTerms shape. When the puzzle will be
  pre-solved, the player never sees the seed/floating split, so choose seeds
  without deliberation.
- Treat trivia claims as factual claims: verify them and preserve exact
  citations when research finds supporting sources. A cross-cluster person,
  work, or pattern may be a genuine bridge, but bridges are optional and must
  not be invented to connect the whole board.

This is a content-domain pass: save the clusters, terms, facts, and genuine
bridge cores with domain=content. The category is chosen with
domain=classification; selecting this profile does not require category=trivia.`,
  review: `## Trivia-quiz review pass

- Check that each cluster is a coherent, defensible group and that its fact
  gives the grouping a meaningful role in the puzzle's question design. If a
  question is unchanged when the board and its groupings are removed, decide
  whether it is useful here or is detached recall that belongs elsewhere.
- Verify every factual premise in each prompt, answer option, and explanation.
  Check dates, roles, counts, and scope carefully; preserve citations for
  supported claims. A trivia-style puzzle is not an exemption from accuracy.
- Read every multiple-choice lens against the complete option set. There must
  be exactly one defensible correct answer; distractors may be plausible but
  must be clearly wrong under the wording and evidence given.
- Where options map to board terms, compare each target set against the full
  board: include all and only the terms the option describes. Ensure cluster
  membership or cluster facts do not accidentally reveal a different answer
  than the lens explanation claims.
- Review the lens sequence as a whole. Prefer distinct, complementary
  questions that build a picture of the board over repeated counts or a list
  of unrelated facts. If preSolve is enabled, confirm the grouping really is
  obvious and that several substantive quiz rounds carry the experience;
  three is a useful heuristic, not a fixed minimum.

This pass may inspect both domains; save content changes with domain=content
and quiz-lens changes with domain=pedagogy.`,
  pedagogy: `## Trivia-quiz pedagogy pass

- Use lensMode=quiz for the quiz-led profile. Each lens should ask a clear
  factual question about the curated board or a relevant relationship among
  its items; do not append questions that merely happen to share a broad
  subject.
- Make exactly one option correct. Use plausible distractors that test the
  intended distinction rather than obscure wording. Explain why the answer is
  correct and address the most tempting alternative when that helps teach.
- Map each option's targets to every and only board term supported by that
  answer. The question may concern a relationship not printed on the board,
  but the selected films, people, events, or other terms should make the
  question's connection to the board evident.
- Order lenses as a purposeful sequence—for example, identification followed
  by a within-group comparison and then a cross-group relationship when those
  questions genuinely fit. Do not force any one question pattern or pad the
  sequence to a template.
- Choose preSolve per puzzle. Use it when the sort is a foregone conclusion
  and the quiz sequence is the meaningful play; leave clustering open when
  its categories themselves reward discovery. If preSolve is on, several
  substantial lenses are important so the puzzle does not collapse to one
  isolated question.

This is a pedagogy-domain pass: retrieve the pedagogy projection and save
lenses, lensMode, and preSolve with domain=pedagogy. The learning
introduction is domain=lesson.`,
  publication: `## Trivia-quiz publication pass

- Preserve puzzleKind: "trivia-quiz" as the authored puzzle type; the MCP
  profile selects guidance but does not replace the document field. Publish
  related puzzles and language when they help. Tags and level are
  classification, saved with domain=classification. Leave level unset unless
  a comparison with that category's existing ceiling supports it.`,
  classification: `## Trivia-quiz classification pass

- Choose category for discovery and disciplinary home, independently of this
  profile. Trivia is the current domain-less category convention for
  cross-disciplinary fact collections; use a disciplinary category when that
  is the better browse home. Save category, tags, and level with
  domain=classification. Leave level unset unless a comparison with that
  category's existing ceiling supports it. Add a tag only for a search word
  the title, category, citations, subcategories, and board terms do not
  already cover.
- Do not infer or require profile=trivia-quiz from category=trivia, and do
  not change category just to select this profile.`
});

const PROFILE_PHASE_PREAMBLE = `# Progressive profile authoring

This is one pass over one accumulating simplified-puzzle draft. Retrieve the
latest draft before editing, preserve every field from earlier passes, and
change only what this pass improves. The selected profile chooses focused
guidance; for new documents, record the matching authored type in puzzleKind.
Use the canonical schema for field validity and save through the phase's
existing write domain. Schema limits are validity limits for a completed
document, not composition targets: do not choose or announce a cluster, term,
bridge, or lens count before mapping the material; the count is whatever the
sourced material yields. Always validate the complete draft before
publication.`;

const AUTHORING_PROFILE_GUIDANCE = Object.freeze({
  [VOCABULARY_CONTEXT_PROFILE]: Object.freeze({
    overview: VOCABULARY_CONTEXT_PROFILE_OVERVIEW,
    phases: VOCABULARY_CONTEXT_PROFILE_GUIDANCE,
    routing: `Request profile=vocabulary-context with phase=core, review, pedagogy,
classification, or publication for the focused brief. Core owns semantic neighborhoods and
bridge cores in content; review checks usage distinctions across the
accumulated draft; pedagogy authors contextual lenses and learning
introductions; classification sets the shelf, including tags and level; publication adds related puzzles and language.`
  }),
  [TRIVIA_QUIZ_PROFILE]: Object.freeze({
    overview: TRIVIA_QUIZ_PROFILE_OVERVIEW,
    phases: TRIVIA_QUIZ_PROFILE_GUIDANCE,
    routing: `Request profile=trivia-quiz with phase=core, review, pedagogy,
classification, or publication for the focused brief. Core co-designs the board and its question
space; review checks factual accuracy, group coherence, and answer mappings;
pedagogy authors the quiz sequence; classification sets the shelf, including tags and level;
publication adds related puzzles and language.`
  })
});

function profileGuidance(profile, phase) {
  const descriptor = authoringProfileDescriptor(profile);
  const profileDefinition = AUTHORING_PROFILE_GUIDANCE[descriptor.id];
  if (!profileDefinition) {
    throw new Error(`No guidance is registered for authoring profile ${profile}`);
  }
  if (phase === "complete") {
    return [
      profileDefinition.overview,
      `## Focused profile passes\n\n${profileDefinition.routing} This complete response is intentionally a routing overview; it does not repeat every phase brief.`
    ].join("\n\n");
  }
  const guidance = profileDefinition.phases[phase];
  if (!guidance) {
    throw new Error(`No guidance is registered for phase ${phase}`);
  }
  return `${PROFILE_PHASE_PREAMBLE}\n\n${guidance}`;
}

export const AUTHORING_PHASE_GUIDANCE = Object.freeze({
  core: `${PHASE_PREAMBLE}\n\n${CORE_PHASE_GUIDANCE}`,
  review: `${PHASE_PREAMBLE}\n\n${REVIEW_PHASE_GUIDANCE}`,
  pedagogy: `${PHASE_PREAMBLE}\n\n${PEDAGOGY_PHASE_GUIDANCE}`,
  lesson: `${PHASE_PREAMBLE}\n\n${LESSON_PHASE_GUIDANCE}`,
  classification: `${PHASE_PREAMBLE}\n\n${CLASSIFICATION_PHASE_GUIDANCE}`,
  publication: `${PHASE_PREAMBLE}\n\n${PUBLICATION_PHASE_GUIDANCE}`
});

// The author-puzzle and review-puzzle skills' procedures for a session that has
// no checkout: each topic opens with what the client does here, then the
// skill's own rules (puzzleWorkflowText.js, generated from its references).
const PUZZLE_INVENTORY_WORKFLOW = `# Topic puzzles start from a concept inventory

This is the first step for a new topic puzzle, whatever its size. If the
repository's author-puzzle skill is installed in this session, follow that
copy instead. A vocabulary-context or trivia-quiz puzzle skips these steps:
call get_authoring_guidance with its profile.

1. Research the subject and write the inventory described below. Map what the
   sources distinguish; do not start from section headings and fill them.
2. Call check_puzzle_inventory with the whole inventory and fix every
   blocking gap from the sources.
3. Show the inventory to the person and wait for approval. A request that
   already authorizes editorial decisions without confirmation is that
   approval: settle the open questions yourself, record each under
   resolvedQuestions, and continue.
4. Call get_workflow_guidance with topic=puzzle-split when the check says the
   map is larger than one board, otherwise with topic=puzzle-fit.

When one request asks for several puzzles, write and check every inventory
before creating the first draft. A finished board in the conversation becomes
the pattern for the next one.

The server keeps an inventory that passes, for later reviews of the puzzle.
Keep the inventory, split plan, and loss ledger in the conversation. When the
request names a batch manifest or a working folder, save them there too, so a
resumed run starts from the inventory and not from memory.`;

const PUZZLE_SPLIT_WORKFLOW = `# Splitting an inventory across boards

Write the split plan below from the inventory. Get it approved the same way as
the inventory, unless the request already authorizes editorial decisions. Then
call get_workflow_guidance with topic=puzzle-fit and fit every board before
adding notes or lenses to any of them.`;

const PUZZLE_FIT_WORKFLOW = `# Fitting an approved inventory onto a board

1. Call get_authoring_guidance, then get_authoring_schema, with phase=core.
2. Map the inventory onto the board and write the loss ledger, as below. The
   cluster and bridge counts are whatever the inventory yields.
3. Save the board with create_puzzle_draft and call validate_puzzle_draft.
   When the draft's id differs from the inventory's, as on the boards of a
   split, pass inventory_id.
4. Show the board and its ledger to the person, unless the request already
   authorizes editorial decisions.
5. Add notes, lenses, and the lesson in later passes, with
   get_authoring_guidance for review, pedagogy, and lesson.`;

const PUZZLE_REVIEW_WORKFLOW = `# Reviewing an existing puzzle

If the repository's review-puzzle skill is installed in this session, follow
that copy instead. A puzzle that does not exist yet starts with
topic=puzzle-inventory.

1. Choose the puzzle. Use the id the person named. For a title without an id,
   call search_puzzles once and accept only that exact title. When they named
   none, call list_puzzles with sort=oldest_review and limit=1, adding the
   category or subcategory they gave.
2. Review one puzzle, then stop. When the request asks for several, finish and
   record each one before loading the next.
3. Call get_authoring_guidance with phase=review, adding the profile of a
   vocabulary-context or trivia-quiz puzzle. Add phase=pedagogy only when the
   lesson or lenses need work.
4. Follow the pass below.`;

export const AUTHORING_WORKFLOW_GUIDANCE = Object.freeze({
  "puzzle-inventory": `${PUZZLE_INVENTORY_WORKFLOW}\n\n${PUZZLE_WORKFLOW_TEXT.inventory}`,
  "puzzle-split": `${PUZZLE_SPLIT_WORKFLOW}\n\n${PUZZLE_WORKFLOW_TEXT.split}`,
  "puzzle-fit": `${PUZZLE_FIT_WORKFLOW}\n\n${PUZZLE_WORKFLOW_TEXT.fit}`,
  "puzzle-review": `${PUZZLE_REVIEW_WORKFLOW}\n\n${PUZZLE_WORKFLOW_TEXT.review}`,
  catalogue: `# Catalogue and category workflow

A puzzle's category association is on the puzzle document: stable category id in \`category\`,
optional \`categories\`, and optional \`subcategories\`. Save that projection with
domain=classification. To move many puzzles at once, call
reassign_puzzle_classifications; it sets category membership, keeps tags
and level, and does not edit lenses. Save after the category is published to D1. A
published category document is the registration event. Which domains,
categories, and subcategories exist, and their titles, come from
terminology-mcp's cc-subjects scheme. A missing one is copied from a
reference vocabulary: search_terms (excludeScheme: cc-subjects), then
propose_term with that hit as source; it is published here, normally within
a minute. If no reference entry fits even broadly, leave it to a person. Write a
subject's blurb and links with update_subject_copy. Call list_categories /
get_category first; those read the live D1 taxonomy. Git is not an MCP fallback.

A catalogue is a curated selection with a real audience, theme, or learning
purpose, not another name for a category. Call list_catalogues before creating
one, and get_catalogue before updating one. Those reads use your D1 working
copy or the D1 published row. Git is not an MCP fallback.

create_catalogue and update_catalogue receive the complete ordinary-catalogue document
and write D1 working copies. They do not open a GitHub pull request. Updating
replaces the whole entries list, so preserve every entry that should remain.
Entry puzzle ids must already exist in published D1. Preview tools
validate that document and never write. Set publish_to_authoring=true only
when a valid catalogue or category write is explicitly confirmed; that publish
is live on the player. Cue and Freeze only snapshot git. To edit an existing meta catalogue, call
get_catalogue and send its complete \`kind: "meta"\` document
to update_meta_catalogue. Meta entries are existing non-meta catalogue ids;
relatedCatalogues may point at any existing catalogue (send \`null\` to clear
it). MCP does not create or delete meta catalogues.

A catalogue may carry \`article\` ({ url, title?, summary?, estimatedMinutes? }):
a companion essay that frames the whole collection, shown as an essay card on
its overview. It is in addition to info.text, which stays the short blurb.
Omitting article on an update keeps the current essay; null removes it. Add
one only when the essay already exists at that URL. To write a new one, use
save_essay (\`for: { kind: "catalogue", id }\`): it keeps the essay's IASP
source here and saves a Ghost draft, and publishing it in Ghost sets article.`
});

export const AUTHORING_WORKFLOW_TOPICS = Object.freeze(Object.keys(AUTHORING_WORKFLOW_GUIDANCE));

export function authoringWorkflowGuidanceResult(topic) {
  return { topic, markdown: AUTHORING_WORKFLOW_GUIDANCE[topic] };
}

export function authoringGuidanceResult(phase, completeGuidance, profile = null) {
  const markdown = profile
    ? profileGuidance(profile, phase)
    : phase === "complete"
      ? completeGuidance
      : AUTHORING_PHASE_GUIDANCE[phase];
  if (phase === "complete") {
    return {
      ...(profile ? { profile } : {}),
      markdown
    };
  }
  return {
    phase,
    complete: false,
    preserveExisting: true,
    ...(profile ? { profile } : {}),
    markdown
  };
}

export function completeAuthoringGuidance({
  formatNotes = "",
  workflowMechanics
}) {
  return [
    AUTHORING_FORMAT_GUIDANCE,
    formatNotes,
    AUTHORING_DESIGN_GUIDANCE,
    `## Workflow mechanics\n\n${workflowMechanics}`
  ].filter(Boolean).join("\n\n");
}

export const LOCAL_DRAFT_REVIEW_URL = "http://127.0.0.1:8787/admin/drafts";

function envProcess() {
  return typeof process !== "undefined" && process.env ? process.env : {};
}

function trimTrailingSlash(value) {
  return String(value).replace(/\/+$/, "");
}

export function localDraftReviewUrl(env = envProcess()) {
  const fromEnv = typeof env.AUTHORING_DRAFT_REVIEW_URL === "string"
    ? env.AUTHORING_DRAFT_REVIEW_URL.trim()
    : "";
  if (!fromEnv) return LOCAL_DRAFT_REVIEW_URL;
  const stripped = trimTrailingSlash(fromEnv);
  return stripped.endsWith("/admin/drafts")
    ? stripped
    : `${stripped}/admin/drafts`;
}

export function localDraftReviewHint(env = envProcess()) {
  return env.AUTHORING_DRAFT_REVIEW_URL?.trim()
    ? ""
    : " (needs npm run dev)";
}

export function mcpPublicationBoundaryGuidance() {
  return `After validate_puzzle_draft passes, the MCP workflow for a puzzle is complete.
save_puzzle_draft writes the working copy only. A person publishes that copy,
and that publish is what players see. Set \`publish_to_authoring=true\` on a
confirmed final edit of a category, a catalogue, or a
reassign_puzzle_classifications shelf move. Those writes go live on the
player. A classification publish updates the shelf on the live puzzle and
leaves the rest of that published document in place. MCP has no Cue or Freeze
operation. Cue and Freeze are outside MCP; they snapshot git.`;
}

export function localAuthoringGuidance(env = envProcess()) {
  return completeAuthoringGuidance({
    formatNotes:
      "See docs/SIMPLIFIED-PUZZLE-FORMAT.md for the prose reference. JSON-LD " +
      "is interchange-only (content:export/import) and is not accepted as a " +
      "stored draft. Author in the simplified format get_authoring_schema documents.",
    workflowMechanics: `Use list_categories or get_category for the live D1 taxonomy. A category is
registered when its document is published to D1. A genuinely new subject is
copied into terminology-mcp's cc-subjects scheme from a reference vocabulary:
find it with search_terms (excludeScheme: cc-subjects), then propose_term with
that hit as source. It arrives here, normally within a minute; wait for it
before saving puzzles that reference it. Do
not infer its absence from puzzles/categories.js or another Git checkout, and
do not move a puzzle to a parent category because a static Git view omits a
category that is published in D1.
Drafts may be temporarily invalid. Open one with create_puzzle_draft (the
puzzle goes in the document argument); save later passes with
save_puzzle_draft (draft_id plus document, optionally domain for a content-,
pedagogy-, or classification-only pass), then validate_puzzle_draft (draft_id) and address
every error. MCP maintains protected attribution and
editorial metadata outside the agent document; existing values are preserved.
Set stable category ids in category / categories / subcategories on the puzzle document. A
missing category or subcategory is copied into terminology-mcp from a reference
vocabulary (search_terms, then propose_term with source) and arrives here,
normally within a minute; update_subject_copy writes its blurb and links. Add or remove catalogue membership
with get_catalogue then update_catalogue; those write D1 working copies.
${mcpPublicationBoundaryGuidance()} Stdio MCP stores
drafts in the same D1 database hosted MCP uses, scoped to
AUTHORING_OWNER_SUBJECT (the Cloudflare Access subject).
Nothing but Freeze writes this checkout; merging its pull request stays a
separate human action in GitHub. Structural checks after a freeze
are \`npm run validate\` (and \`npm run content:check\` for packaged
sources). The full Playwright suite (\`npm test\`) is optional local
diagnosis when play or taxonomy issues appear -- not required for every
puzzle add. A dedicated MCP diagnostic tool for on-demand checks may be
added later.`
  });
}

export const LOCAL_AUTHORING_GUIDANCE = localAuthoringGuidance();

export const HOSTED_AUTHORING_GUIDANCE = completeAuthoringGuidance({
  formatNotes: "This is the only supported authoring shape.",
  workflowMechanics: `Use list_categories or get_category for the live D1 taxonomy. A category is
registered when its document is published to D1. A genuinely new subject is
copied into terminology-mcp's cc-subjects scheme from a reference vocabulary:
find it with search_terms (excludeScheme: cc-subjects), then propose_term with
that hit as source. It arrives here, normally within a minute; wait for it
before saving puzzles that reference it. Do
not infer its absence from puzzles/categories.js or another Git checkout, and
do not move a puzzle to a parent category because a static Git view omits a
category that is published in D1.
Drafts may be temporarily invalid. Retrieve the latest draft, save with
expected_revision, then validate and address every error. MCP maintains
protected attribution and editorial metadata outside the agent document;
existing values are preserved.
Set stable category ids in category / categories / subcategories on the puzzle document.
Copy a missing category or subcategory into terminology-mcp from a reference
vocabulary (search_terms with excludeScheme cc-subjects, then propose_term with
source); it is published here, normally within a minute. update_subject_copy
writes a subject's blurb and links.
Add or remove ordinary catalogue membership with get_catalogue then
update_catalogue. For a meta catalogue, use get_catalogue then
update_meta_catalogue.
Hosted learning introductions embed Markdown in
learningIntroduction.content.text with real line breaks in that string;
packaged files and binary assets are introduced during repository publication.
${mcpPublicationBoundaryGuidance()} Hosted authoring has no git checkout and
does not write the base branch; the player-facing Worker is not auto-deployed
on push. If play or taxonomy issues appear after a release, diagnose locally
with \`npm run validate\` and optionally \`npm test\` (a dedicated MCP
diagnostic tool for on-demand checks may be added later).`
});
