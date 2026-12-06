# Authoring field and edge-case reference

This annex contains the exhaustive schema examples, field mechanics,
extended rationale, and uncommon presentation options for Concept Clusters
puzzles. Start with [Authoring a puzzle](AUTHORING.md), which keeps the
governing design tradeoffs and normal workflow together.

AI agents should retrieve `get_authoring_guidance` and
`get_authoring_schema` by phase before consulting this file. Load only the
specific section needed for an unusual field, edge case, or validation
problem; do not place this complete annex into routine authoring context.

The schema examples below show the runtime puzzle object where useful. MCP
drafts use the equivalent [simplified puzzle
format](SIMPLIFIED-PUZZLE-FORMAT.md), and `get_authoring_schema` is the
machine-readable field contract.

## Direct repository mechanics

Puzzles are plain data, one file per puzzle under `puzzles/<category>/`
(for example, `puzzles/science/energy-flow.js`), each default-exporting one
puzzle object. A puzzle with packaged resources such as a learning
introduction uses `definePuzzle(import.meta.url, { ... })` so relative files
resolve safely; ordinary puzzles need no wrapper.

For a direct repository addition, create the module in its category directory,
then import it and add it to `PUZZLES` in `puzzles/index.js`. Registration order
is not player-facing navigation order: share links and other references use the
puzzle's `id`, never its array position. Run `node validate.mjs` after editing.
It checks term and seed counts, collisions, `idealTerms`, bridge topology,
Concept Lens targets and reason keys, and the other schema rules below.

Pull requests opened through MCP intentionally omit the `puzzles/index.js`
change. Concurrent submissions would otherwise conflict on that shared file,
and GitHub does not support `merge=union` for JavaScript import lists.
`tools/ensure-puzzle-registry.mjs` runs in CI so validation sees the module and
runs again after merge through the Sync puzzle registry workflow. On those
pull requests, an on-disk module without a matching index entry is expected.

For exchanging a complete puzzle—or installing one without manually editing
its module and registry—use the [simplified
format](SIMPLIFIED-PUZZLE-FORMAT.md), which is also used by MCP drafts and
canonical `content/puzzles/*.ccpuzzle.json` files. `content:import` and
`content:export` speak JSON-LD specifically; see [JSON-LD.md](JSON-LD.md).
JSON-LD is portable interchange, not the everyday authoring format.

## Schema reference

```js
{
  id: "unique-string",          // used internally; not shown to players
  title: "Shown to the player",
  category: "science",          // stable category id; title comes from registry
                                 // and a shared ?category= overview screen;
                                 // reuse an
                                 // existing category to add to that
                                 // group, and see puzzles/categories.js
                                 // + "Categories and subcategories" below
                                 // group itself a blurb/link
  categories: ["science", "engineering"], // optional multidisciplinary
                                 // membership; category must remain first
  subcategories: {              // optional and category-relative
    science: "physics",
    engineering: "control-systems"
  },
  tags: ["book"],                // optional, informal -- see "Tags" below
  level: "introductory",         // optional, opt-in -- see "Learning level" below
  info: { link: "wiki:Puzzle Topic" }, // optional, see "Puzzle info &
                                 // links" below
  relatedPuzzles: {             // optional, see "Related puzzles" below
    info: { text: "What this whole set of puzzles has in common." }, // optional
    entries: [ {
      id: "another-puzzle-id",
      via: ["shared-concept-id"], // optional, informal -- see below
      reason: "One sentence: why a player who just finished this one might want that one next."
    } ]
  },
  learningIntroduction: {       // optional pre-puzzle lesson; see
                                 // "Learning introductions" below
    requirement: "recommended", // "optional" | "recommended" | "required"
    title: "Before You Begin",
    summary: "What this short preparation helps the learner notice.",
    estimatedMinutes: 4,
    content: {
      src: "./unique-string.intro.md",
      mediaType: "text/markdown"
    },
    links: [ {
      href: "https://example.org/source",
      label: "Source title"
    } ]
    // Bibliographic references belong on puzzle info.citations (one list);
    // the Lesson dialog renders that same list under References.
  },
  provenance: {                 // optional structured attribution; see below
    contributors: ["Claude"]
  },
  lenses: [ {                   // optional post-solve rounds; see
                                 // "Concept Lenses" below
    id: "direct-evidence",
    prompt: "Which concepts can function as evidence cited directly from the text?",
    targets: ["term1", "term4", "bridge term"], // 1–6 real node words
    explanation: "Why this cross-cutting set belongs together.",
    reasons: { term1: "Why this particular term qualifies." } // optional
  } ],
  clusters: [ /* 2–6 of these; total-node cap is the real limit */ {
    name: "Revealed on completion",
    color: "teal",              // "teal" | "blue" | "amber" | "magenta" | "olive" | "brown" | "cyan"
    fact: "One-line teaching payoff shown when the cluster completes.",
    terms: ["term1", "term2", "term3"],   // 3–5 recommended
    seeds: ["term1", "term2"],            // normally 2, pre-connected; 1 only for a 2-term cluster
    termInfo: {                 // optional, see "Term info & links" below
      term1: "One-line definition, shown to the player on hover/tap."
    },
    info: { link: "wiki:Cluster Article Title" } // optional, see
                                 // "Cluster info & links" below
  } ],
  bridges: [ /* 0–3 of these */ {
    term: "bridge term",        // must NOT appear in any cluster's terms
    conceptId: "shared-concept-id", // optional, see "Related puzzles" below
    clusters: [0, 1],           // 2 normally; [0, 1, 2] in the ternary pilot
    relationKind: "dynamic",    // optional, see "Bridge relation kinds" below
    direction: { kind: "through", from: 0, to: 1 }, // optional, binary only
    fact: "Explains WHY it spans both — the key teaching moment.",
    idealTerms: ["term1", null], // optional; one entry per clusters item
    info: "One-line definition" // optional, same shape as termInfo above
  } ]
}
```

## Extended design rationale

These are deliberate; preserve them unless there's a real reason not to
(see the README's "Design brief" for the reasoning behind each one).

- **No trap words.** Every term belongs unambiguously to its declared
  cluster(s). Ambiguity is noise, not challenge — the difficulty should
  come from knowing the concepts, not from disambiguating wordplay. This
  is hardest to hold to when adapting fiction, memoir, or poetry: a
  source's own vocabulary rarely arrives pre-stabilized the way academic
  terminology does, and coining an evocative but subjective phrase
  straight from the text (`"Ruined Youth"`, `"Living Corpse"`) tends to
  produce exactly the fluid, overlapping boundaries this rule exists to
  prevent. Map to the underlying analytical mechanism instead — a
  narrative device, a psychological pattern, a structural mode the work
  itself is enacting — so the term names something precise and citable
  rather than a mood.
- **Seed pairs are the orienting clue.** Pick the two most instantly
  recognizable terms as seeds; leave the least obvious term as the
  "aha" the player has to work out. A minimum-size two-term cluster
  keeps only one seed, so its one remaining term is still an aha.
- **Bridges are the relationship layer.** Use them to encode a real
  conceptual connection between two clusters, not to trick the player.
  If you can't find a genuine connection between two clusters, it's
  fine to leave that pair unbridged rather than manufacture one. A
  puzzle may have no bridges, or its genuine bridges may leave multiple
  connected components. Graph, Star, and Circle modes all support those
  layouts; visual separation can honestly communicate that the authored
  concepts do not form one integrated network.
- **A bridge can pass every structural check and still not earn its place.**
  Ask whether it deepens understanding of *why* the two clusters share their
  underlying logic, or is closer to a citation/provenance fact — accurate,
  even clever, but trivia relative to the puzzle's actual thesis. This shows
  up most when a connection was found *in order to* link two clusters that
  would otherwise sit apart, rather than emerging from the material. (Real
  example: a bridge naming the scholar who happened to write about three
  frameworks was true but taught only who-wrote-what; it was replaced with a
  bridge naming the actual historical doctrine that explains why those
  frameworks share their logic.)
- **A hover/info surface never silently changes what it says.** Once a
  player has read something on a given hover panel, a later hover
  shouldn't make that same spot say something different with no
  obvious, attributable cause — there's no genre convention here that
  trains players to expect that, so discovering it anyway reads as the
  game contradicting itself, not as a feature (in the worst case, it
  can feel like the game is gaslighting the player about what they
  just read). If a piece of content is meant to be gated behind an
  achievement, give it its own separate, permanent surface instead of
  swapping it into a spot that already said something else — see how
  `info.text` (always shown) and `fact` (its own fact-card, never
  shown in the hover panel even after being earned) deliberately stay
  out of each other's way in "Cluster info & links" below.

### Let the material determine the puzzle's shape

The schema's counts are constraints, not composition targets. Do not begin
with an implicit template such as “3 clusters × 4 terms, 3 bridges, and 3
lenses” and then make the subject fit it. Cluster count, terms per cluster,
bridges, and lenses should each follow a separate pedagogical judgment:

- Create one cluster for each coherent conceptual grouping the lesson needs.
  Do not merge two teachable stages merely to keep the cluster count low, or
  split one idea merely to make the board symmetrical.
- Give each cluster the terms needed to establish its idea. A concise
  three-term cluster and a richer five- or six-term cluster can belong on the
  same board. Do not pad a small cluster with marginal examples or omit a
  useful distinction to equalize the rows.
- Add only genuine bridges. Bridge count need not track cluster count, and
  every cluster need not participate in the same number of bridges.
- Use as many lenses as there are distinct, defensible post-solve lessons
  worth the player's time. Three is a common lesson length, not a required
  value; a compact puzzle may need fewer, while a layered puzzle may support
  four or five without repetition.

Natural variability does **not** mean manufacturing irregularity. A puzzle
can legitimately have equal-sized clusters or three lenses. The question is
whether those counts emerged from the concepts or from an invisible quota.
Changing counts only to make a catalogue look less regular merely replaces
one aesthetic constraint with another.

Before finalizing one puzzle—and especially after generating several puzzles
in a batch—perform a regularity audit. Inspect these counts:

```text
cluster count:
terms per cluster:
total nodes and applicable node cap:
lens count:
targets per lens:
```

The symmetry check is the term counts. When three or more clusters share one term count, validation raises `uniform-partition`. When the cluster count equals that number, the prompt says so. Bridge count is not part of that check. A bridge is kept or cut because the clusters require that relationship. A board in which every cluster has a real bridge is a normal result of concept-gathering.

For an even term count, ask whether the material independently supports it. If a cluster combines separable ideas, split it; if a cluster contains padding, trim it; if a fact already names a distinct concept the term list omitted, add it. If a lens restates another lens, remove or replace it. Keep a repeated count when the concepts genuinely justify it. Do not add or remove terms merely to make the board look less even.

If the prompt fires on a reviewed puzzle that has no concept-gathering inventory, write that inventory in this review. The map is the repair. It is not a board edit and not an open issue. Stop when it is saved, and fit it onto the board only after the human approves it. Early puzzles were often sparse as well as even: each cluster was closed at a small finished number, so the concepts that would have made it larger and uneven were never gathered. Gathering them usually changes the counts. A full gather can still come out even, and then the board stays.

A worked case of the in-cluster check: a puzzle contrasting Hobbes, Machiavelli, and Morgenthau had settled on four terms each, but "state of nature" and "war of every man against every man" were the same idea twice for Hobbes, and "national interest" and "interest defined as power" were the same idea twice for Morgenthau — while Machiavelli's own fact text pointed at "the lion and the fox" as a genuinely distinct concept that had been left out to keep the count at four. Re-deriving each cluster's size from distinctness alone gave 5/3/3, not 4/4/4, and every one of those numbers is more honest than the template it replaced. The same cross-reference — does the puzzle's own prose already name a term it excluded? — is the highest-precision check available for a lens's target set too, stronger than the raw target count (see the high-target-lens check below).

A high-target lens deserves one more specific check: if its targets are one
cluster's entire term list plus every bridge already touching that cluster,
ask whether solving it teaches anything the board's own bridge lines don't
already show. A player can often read "these are connected" straight off
the drawn bridges without the lens revealing anything new — in which case
the fix isn't a better-worded prompt for the same target list, it's a
narrower target list built around a real distinction the current framing is
flattening. Selecting only *some* of a cluster's available bridges, or
reaching into a different cluster for a term chosen for a specific reason,
is normal and not what this check is about — the warning sign is reaching
for *all* of them, which needs no judgment to produce and teaches no more
than the board already displays. When a whole cluster genuinely does belong
in a lens on its own merits, say so directly in the prompt (e.g. "besides
everything in the X cluster, which other concepts also apply to Y?")
instead of leaving the inclusion looking coincidental.

The 32-node ceiling remains firm even when the natural structure is larger.
It is a refusal point, not a size to fill, and it is the only size agents
are given. Do not evade it by compressing distinct ideas into vague clusters
or by dropping essential terms. Layout is derived from node count, routed
edges, term length, and play mode; authors and agents do not set renderer
fields and do not split in order to change the canvas. Split into focused,
linked puzzles when the subject has a natural seam that teaches better as
two lessons, and whenever one honest treatment would exceed 32; see
[Puzzle node limit](#puzzle-node-limit) and [Related puzzles](#related-puzzles).

### Star-mode cold-read check

Before submitting, check playability against what a Star-mode player
actually has (Star is the primary, richest-experience mode): each cluster's
terms alongside only its cluster's visible hub name — no fact, nothing
completion-gated. For each term, is its home obvious from term-plus-hub-name
alone? If not, does `termInfo` hover text resolve it? If neither does,
that's a real trap word or an under-supported term, regardless of how well
it reads in the authored fact.

Cluster terms should pass this cleanly — a term that doesn't cohere with its
own hub even once named is a genuine gap. Bridge terms are supposed to
resist it: figuring out which two hubs a bridge spans is the intended "aha,"
so the bar there is "not actively misleading toward the wrong hub," not
"instantly placeable."

Check this at the board level, not just per term. A board whose bridges are
mostly vague or weakly supported can still read as a wall of connective
tissue, even to a player who already knows the material well. Each bridge
should earn its place by stating a concrete relationship in its fact.

## Ideal bridge terms

A bridge's `idealTerms` field names the specific term within a cluster
that is the canonical endpoint of the authored relationship — e.g. the
`veto` bridge connects to Roman Republic through `tribunes`, not `Senate`
or `consuls`. This is part of the board's topology, not a record of which
node a player happened to tap.

Connecting to **any** completed node in the right cluster still counts
as selecting the correct cluster — requiring one specific tap would
recreate the exact trap-word guessing game the "no trap words" rule exists
to avoid (now between cluster-mates instead of within a cluster). The board
nevertheless resolves that bridge side to the author's canonical endpoint.
If the endpoint term has not yet been placed, the line waits at a stable
cluster proxy rather than revealing the term's answer; it moves to the
endpoint when the term is placed. Tapping the endpoint directly still earns
brief recognition, but a different valid tap never creates a different
graph.

Only add an `idealTerms` entry when a term is *genuinely* the best
fit — usually because you'd naturally name it when writing the
bridge's `fact` (e.g. "Roman **tribunes** invented it..."). Many
bridges are honestly whole-cluster relationships with no standout
term (e.g. `melting point` bridging Solid/Liquid — no single term
among `crystal`/`rigid`/`fixed shape` is more "melting-point-related"
than another). Leave the field, or either entry, `null` in that case
rather than force a false precision.

For an experimental ternary bridge, `idealTerms` has three entries in
the same order as `clusters`. The same rule against false precision
applies: omit the field rather than manufacture three privileged terms.

## Term info & links

Any term or bridge can optionally carry a short definition, shown to
the player on hover (desktop) or tap (all devices, and the only way
this reaches touch screens, which have no hover) — a small dot marks
which nodes have one, so players know where it's worth trying. Add it
only where the cluster's own `fact` doesn't already make the term's
meaning clear on its own; not every term needs one.

The simplest form is a plain string:

```js
termInfo: {
  chlorophyll: "The green pigment in plant cells that absorbs light energy for photosynthesis."
}
```

A plain string is a local definition only — it does not add a Wikipedia
search chip. Put the cluster's topic page on the cluster. Give the term
its own `link` only when that destination is actually distinct:

```js
termInfo: {
  mitochondria: {
    text: "The organelle where cellular respiration happens.",
    link: "wiki:Mitochondrion"
  }
}
```

`links` is the ordered list of references, first entry first. Provide
help at the appropriate level of granularity; omitting links means no
chip. An optional `label` on an entry gives that source a specific visible
name. Later entries are further reading:

```js
termInfo: {
  "lateral reading": {
    text: "A verification habit of jumping to outside sources to check a site's credibility, rather than staying on the page and evaluating it in isolation.",
    links: [
      "wiki:Media literacy",
      {
        href: "https://www.poynter.org/fact-checking/media-literacy/2023/lateral-reading-the-best-media-literacy-tip-to-vet-credible-sources/",
        label: "Poynter guide to lateral reading"
      }
    ]
  }
}
```

A `links` entry may be a string, which receives an automatic label, or a
`{ href, label? }` object. Preserve editorial order and add a source only when
it contributes a distinct authority, perspective, example, or level of
analysis. There is no hard maximum, but ordinarily keep the list short.
`link`, `linkLabel`, `extraLink`, and `seeAlso` remain valid on published
puzzles and fold into `links` at runtime; new content should use `links`.

As with any link, verify a candidate source actually exists and is genuinely
on-topic before adding it (fetch the page, don't rely on a plausible-looking
title or memory). `check-wiki-links.mjs` verifies `wiki:` targets in the
primary and supplementary fields, but non-Wikipedia URLs still require manual
verification. See [INFO-LINKS.md](INFO-LINKS.md) for the complete shape.

`links` entries, and leftover `link` / `seeAlso` values,
accept two forms:

- **`"wiki:Article Title"`** — shorthand for a verified Wikipedia
  article, the common case. Use the article's exact title; spaces are
  fine, no need to underscore or encode anything by hand. An optional
  `#Section heading` is a page fragment (`wiki:Irony#Dramatic irony`),
  not a second article title — verify the heading exists.
- **`"https://..."`** — a full URL, for anything not on Wikipedia.

`npm run validate` flags a link that's neither of those — almost always a
forgotten `wiki:` prefix, which would otherwise silently render as a
broken link at runtime instead of failing loudly at authoring time. It
also flags a `termInfo` key that doesn't match one of that cluster's
own terms, the same kind of typo that would otherwise fail silently
(the entry just never shows).

That only checks the *shape* of a link, not whether it actually goes
anywhere — a `wiki:` title can still be a typo of a real article.
A term with no `termInfo.link` has no outbound chip (the cluster's
topic page, if any, lives on the cluster). Run `npm run check-wiki-links`
to verify every authored `wiki:` title against Wikipedia itself (see
[DEVELOPMENT.md](DEVELOPMENT.md#testing) for details); it's not part of
`validate.mjs` since it needs network access.

**Provide help at the appropriate level of granularity.** Cluster-sized
help belongs on the cluster; a term gets a `link` only at term-sized
specificity (another article, or a real `#Section` of a coarser one);
search is the right surface only when the results page itself is what
this lesson needs. Copying the same URL onto every node is the wrong
grain. Omitting a link means no chip.

A `link` that exists and isn't a disambiguation page *sounds* checked, but
`check-wiki-links.mjs` only confirms the title resolves to *some* real
article, not that it's the *right* one. "consumers" once linked to
`wiki:Consumer` — a real, unambiguous, entirely wrong article (the
economics sense: a person who buys goods) instead of `wiki:Consumer
(food chain)`, the ecology one the puzzle actually means. Both
"meter" and "consuls" had the same failure: a real article existed
under the plain common-word title, just not the one the puzzle
context needed (the SI unit instead of poetic metre; a modern
diplomatic posting instead of the Roman Republic office). None of
these were caught by the tool, because there was nothing wrong to
catch by its definition of wrong.

**A confidently-wrong direct link is worse than leaving the term
unlinked.** A wrong `link` fails silently and looks authoritative
while doing it. So: if a
title is short, a common English word, or plausibly has an unrelated
everyday meaning (person, place, thing, unit, whatever), don't stop at
"the tool didn't flag it" — actually open the article (or fetch a
short extract) and confirm its subject matches what the term means *in
this puzzle's context* before writing the link down. If you can't
verify a distinct destination, leave the term unlinked and put the
containing topic on the cluster when that's the right zoom-out.

A `link` with no `text` is completely valid for this — see "Link-only
overrides" below — so committing to a verified explicit link never
requires writing a definition you don't have yet:

- **Check for a named-framework primary source first**, before
  reaching for Wikipedia at all, when the term belongs to a specific
  researcher's, institute's, or book's own coined vocabulary rather
  than a general concept. This kind of specialist vocabulary is often
  thinly covered on Wikipedia or not covered at all, and the
  temptation is to zoom out to whatever `wiki:` article resolves
  nearby — commonly a biography of the person who coined the term.
  **A biography of the term's originator is not the containing topic**
  and doesn't belong in the next bullet no matter how cleanly it
  resolves: it explains who the person is, not what the term means,
  which is exactly the "sounds checked but tells the reader nothing"
  failure this whole section exists to prevent. If the source material
  itself — the institute's own site, the book — defines the term more
  specifically and accurately than Wikipedia ever will, verify it
  manually (see "As with any link..." above) and use it directly as a
  plain `"https://..."` URL. The extra manual-verification cost is
  worth paying for a source that actually explains the concept.

  When what's being cited is a specific book, page, or passage rather
  than a link-worthy web page — quoting a particular edition, page
  range, or printing — a plain URL can't carry that detail. Use
  `citations` instead of (or alongside) `link`/`seeAlso` for that; see
  [INFO-LINKS.md](INFO-LINKS.md#citations).
- **Zoom out to the containing topic**, when the term itself is too
  specific/descriptive to have its own article — the same grain
  principle. Put that page on the **cluster** when the containing topic
  *is* the cluster. "14 lines" does not need its own `wiki:Sonnet`
  copy. A term-level zoom-out is only when that article is a different
  grain from the cluster's page: "fixed shape" can take `wiki:Solid`
  inside a broader states-of-matter cluster. "standardized weights"
  zooms out to `wiki:Indus Valley Civilisation` the same way.
- **A dictionary, for something too small to have an article at all.**
  If even a broad topic doesn't exist and the term is really just a
  phrase that needs defining rather than a concept worth an
  encyclopedia entry, link to an open dictionary (e.g. Wiktionary)
  instead — a plain `"https://..."` URL, since the `wiki:` shorthand
  is Wikipedia-specific. Renders as "Learn more ↗" rather than
  "Wikipedia ↗", same as any other non-Wikipedia link.
- **Otherwise, commit to a verified title, or leave the term unlinked.**
  Most terms that deserve their own chip have a clean, single matching
  article; author that page. Search is the right grain only when the
  results page itself is the exploration surface this lesson needs.
  `wiki-link-cache.json` (built by `check-wiki-links.mjs`) records each
  checked title's `resolvedTitle` — the exact article it resolves to —
  but treat that as a candidate to confirm, not an answer to copy:
  `resolvedTitle` is exactly what told us "consumers" resolves cleanly
  to `Consumer`, and it does — just not the sense that means anything
  here. Read what the article is actually about before using it,
  especially for a term that's also an ordinary English word.

## Link-only overrides

`link` doesn't require `text` alongside it:

```js
termInfo: {
  sunlight: { link: "wiki:Sunlight" }
}
```

Use this whenever you're confident in a **distinct** destination but
don't have (or don't need) a hand-written definition — the info-dot
only appears for nodes with `text`, so a link-only override stays
invisible in the UI. It attaches a unique page without adding a dot
that would falsely promise a note. Do not use a link-only override to
copy the cluster's own Wikipedia page onto the term; that page belongs
on the cluster.

The player-facing label is derived from where the link actually goes,
not which field produced it, so it stays accurate even if a term ends
up with both `link` and `extraLink` set: an authored Wikipedia search
URL says "Search ↗", any Wikipedia article says "Wikipedia ↗" (either
field, any language edition), and anything else says "Learn more ↗".
Missing-link search chips are no longer synthesized at runtime.

A bridge's own `info` field works the same way, one level up
— directly on the bridge object rather than nested under a term name,
since a bridge is a single term rather than a map of several. Use it for a
concise explanation or a verified destination that supports the relationship
stated by the bridge fact. Source support for a broader claim belongs with
the puzzle's lesson content. See `oxygen` in the first puzzle (`energy-flow`)
for a plain-string example.

## Cluster info & links

A cluster can carry an `info` field too, one level up from a bridge's
— same shape, same rules, same `wiki:`/full-URL/`check-wiki-links.mjs`
verification story as everything above. It exists for a reason
specific to clusters, though: a cluster's `name` is usually a real,
citable topic in its own right — "Photosynthesis", "Fundamental
forces of physics" — and often a *richer* Wikipedia article than any
single term inside it, which is worth surfacing on hover in Star mode
(the title node) and Circle mode (the heading), the same info-dot/hover
mechanic terms already use.

`info` and `fact` are independent, and stay independent even after the
cluster is completed:

```js
info: {
  text: "How plants convert light into chemical energy.",
  link: "wiki:Photosynthesis"
}
```

- **`info.text`/`info.link`/`info.extraLink`** all show on hover from
  the moment the puzzle loads, regardless of completion state — none of
  it is spoiler-gated. **`info.text` is real, live content a player can
  read before finishing the cluster, so keep it non-spoiling on
  purpose** — a plain, dictionary-style definition of the topic that
  never names any of the cluster's own terms is the safe shape; naming
  a term (or something close enough to give one away) undermines the
  same "no trap words" challenge `fact` itself is already careful not
  to spoil. Optional, same as everywhere else — a cluster with no
  authored `info.text` just shows nothing on hover beyond the name and
  whatever link is available.
- **`fact`** stays exactly what it's always been — a completion
  *reward*, shown once as its own fact-card (`addFactCard` in
  `game.js`) the first time the cluster is fully connected, gated on
  `state.shownClusters` so that's impossible to see early. It never
  appears in the hover panel, even after being earned — deliberately:
  it's already sitting permanently on the page by then, so repeating it
  in a second place would just be noise, and a hover panel whose text
  silently changes mid-play would read as a bug ("didn't this say
  something else a minute ago?"), not a feature.

As with any link, this needs the same verification discipline as
everything above — `check-wiki-links.mjs` checks every authored `wiki:`
title on a cluster, term, puzzle, or bridge. Don't write down `wiki:`
for a cluster name that's short, common, or plausibly ambiguous without
actually opening the article and confirming it's the topic this puzzle
means, not just that *some* article exists at that title. A confidently
wrong cluster link is worse than leaving the cluster unlinked.

**Provide help at the appropriate level of granularity.** A cluster's
`name` is usually a coarser article than any single term inside it, which
is why `info.link` exists on the cluster. A term gets its own `link` at
term-sized specificity (`wiki:Enthymeme` inside Logos; a `#Section` when
that heading is the right landing). Omitting a link means no chip —
runtime does not inherit the cluster link onto terms, and does not
synthesize a Wikipedia search. Bridges follow the same optional-link rules
as every other authored concept.

A cluster's own `info.citations` is valid and round-trips through the
puzzle's canonical document, but currently has no rendering surface in the app —
neither Star mode's cluster-title hover nor Circle mode's cluster-info
hover show `seeAlso` or `citations` today. Author cluster-level
citations only if the data itself has independent value; for anything
that needs to actually be seen by a player, attach it to puzzle
`info.citations` instead.

## Puzzle info & links

A puzzle itself can carry an `info` field, same `{ text, link, extraLink }`/
`wiki:` shape as everywhere else:

```js
info: { text: "How energy moves through living systems, from sunlight to decomposers.", link: "wiki:Bioenergetics" }
```

Keep `text` compact — it renders as a permanent one-line subtitle (see
below), and a puzzle whose subtitle runs several sentences reads as a
visual outlier against the rest of the catalogue, where most stay to a
single clause. Reach for `citations` (see below) rather than lengthening
`text` when a puzzle needs to carry more than a line's worth of
attribution.

Unlike a cluster (which skips `text` because `fact` already plays that
role), a puzzle has no other reveal mechanism for a top-level
description — there's nothing else that ever explains what a puzzle as
a whole is about — so `text` is genuinely useful here, not redundant.
It's shown as a permanent one-line subtitle under the puzzle's title
(`#puzzle-info` in `game.js`), visible from the moment the puzzle
loads, not hover-gated or completion-gated the way term/cluster info
and cluster `fact` are — describing a puzzle's topic doesn't spoil
anything about how to solve it. When absent, the subtitle simply
doesn't render at all, the same graceful-degradation behavior as every
other optional `info`.

For a puzzle built directly from a book (see [Tags](#tags) below —
this is exactly what the `"book"` tag marks), this is also the natural
place for a real `citations` entry — the permanent subtitle is the one
spot every visitor sees regardless of which term or bridge they hover:

```js
info: {
  link: "wiki:Finite and Infinite Games",
  text: "James Carse's distinction between games played to end, within fixed limits, and games played only to keep the playing going.",
  citations: [
    {
      author: "Carse, James P.",
      title: "Finite and Infinite Games: A Vision of Life as Play and Possibility",
      publisher: "Free Press",
      year: "1986"
    }
  ]
}
```

See [INFO-LINKS.md](INFO-LINKS.md#citations) for the full shape.

## Related puzzles

A puzzle can optionally list other puzzles worth playing next. They are
shown to the player once *this* puzzle is fully complete—including its
Concept Lenses, when present—and are directly navigable: clicking one
loads it immediately. See "Sharing a
group: the overview screen" in [DEVELOPMENT.md](DEVELOPMENT.md). The
field is `{ info, entries }`, not a bare array — `info` describes the
*set itself*, `entries` is the actual list:

```js
relatedPuzzles: {
  info: { text: "Recognizing manipulation across media types." }, // optional
  entries: [
    {
      id: "quotations-and-attribution",
      via: ["provenance", "authentication"],
      reason: "Compare attribution of words with authentication of synthetic images, audio, video and documents."
    }
  ]
}
```

The puzzle field is exactly `{ info?, entries }`; it has no `order` or
`boardOrder` member. When a split plan needs a sequence, that plan keeps its
top-level `boardOrder` as external metadata. Copy only the player-facing
`info` and `entries` into the puzzle document; the entries array itself carries
the next-choice order (`entries[0]` is the default landing).

- **`entries[].id`** must be a real puzzle id, or the same puzzle's own
  forward link to a sibling that will register in a follow-on PR (split
  pairs). `validate.mjs` allows a puzzle to reference ids listed in its
  own `relatedPuzzles.entries` even before those siblings exist; it still
  rejects self-links and duplicate entries.
- **`entries[].reason`** is required and is exactly what the player
  sees under the target puzzle's title — write it as a reason to
  click, not a description of the target puzzle in isolation.
- **`entries[].via`** is informal today, not a formal registry — a
  plain list of words naming the shared thread, for your own and other
  authors' benefit skimming the data later. It is *not* validated
  against real `conceptId`s (see below); most current `via` entries
  don't have one.
- **`info`** is optional and, unlike an entry's `reason` (which is
  about one specific *other* puzzle), describes the whole set as one
  thing — same `{ text, link, extraLink, seeAlso, citations }`/`wiki:`
  shape as everywhere else. Shown as this puzzle's own "Related
  puzzles" subtitle, and reused as the subtitle when this puzzle's set
  is shared and reopened
  as an overview (`&puzzles=...` — see "Sharing a group" in
  [DEVELOPMENT.md](DEVELOPMENT.md) for how the *first* id in a shared
  list is treated as the "anchor" whose `relatedPuzzles.info` applies).

This relationship is a directed edge, not a symmetric pair — puzzle A
listing B doesn't require B to list A back. Keep it that way rather
than force reciprocity everywhere; a puzzle can be a reasonable "next
step" from several others without all of *those* being equally good
next steps from it.

**Prefer targets outside this puzzle's own catalogue(s).** A catalogue
already gives a player an easy path to every one of its members —
browsing it, or its `view=all` list (see
[CATALOGUES.md](CATALOGUES.md)) — so a `relatedPuzzles` entry pointing
at a catalogue-mate mostly restates something catalogue membership
already provides for free. `relatedPuzzles` earns its keep by surfacing
a connection a player *wouldn't* otherwise stumble onto through normal
category/catalogue browsing — something in a different subject or
catalogue entirely. There's also a concrete mechanical reason to avoid
it within one catalogue: `entries[0]` is literally what routes a
returning visitor to their next puzzle (see below), a signal completely
independent of the catalogue's own `entries` order (itself only "a
light recommendation, never a lock or prerequisite" — see
CATALOGUES.md's Schema section). Cross-linking catalogue-mates gives
the same puzzles two different, unsynchronized notions of "what comes
next" instead of one.

Order within `entries` is mostly free — the overview screen this drives
is a module list to choose from, not a locked sequence — with one
exception: `entries[0]` is what a returning visitor lands on by default
after finishing this puzzle and later returning to the site with no
specific link (see "Default landing" in
[DEVELOPMENT.md](DEVELOPMENT.md)). Put whatever's genuinely the best
next step first if that matters to you; it's a light nudge, not a
locked path — the player can still pick any other entry, or any other
puzzle entirely, at any time.

A bridge can optionally carry a matching `conceptId` — a plain string,
shared across the bridges (in different puzzles) that represent the
same underlying concept:

```js
// In both puzzle A and puzzle B's bridges array:
{ term: "provenance", conceptId: "provenance", ... }
```

This is what makes a `via` entry more than a label when it's used —
"provenance" naming a real, shared bridge concept in both puzzles,
not just a word that happens to appear in each. It's optional and
currently under-used (only "provenance" is tagged this way as of this
writing); adding it is worthwhile whenever two puzzles' bridges really
are the same concept, but there's no expectation every `via` entry
gets one.

## Tags

`tags` is an optional array of freeform strings, deliberately informal
— not a vocabulary, not validated against a registry, just words for a
puzzle to be found by. It is a shelf field, saved with classification,
not part of the lesson. The same spirit as `relatedPuzzles.entries[].via`
above, applied at the puzzle level instead of one relationship. Add a
tag only when the word is absent from the title, category, citations,
subcategory titles, and board terms.

Findable through the Library search box, which matches title, category,
tags, citation authors and titles, subcategory titles, and board terms
(cluster names, cluster terms, bridge terms) together with no special
syntax: typing "book" surfaces every puzzle tagged `"book"` the same way
typing a category name already surfaces puzzles in that category — no
`tag="..."` operator to learn. Citation matching is why a puzzle based
on a named book is findable by its author: "Shay" and "Jonathan Shay"
both hit a citation authored `Shay, Jonathan`, even though library
catalogues store the name inverted. Title, category, and tag hits rank
above citation hits, which rank above subcategory hits, which rank above
board-term hits. The same box also matches catalogue titles and
descriptions, including catalogues nested under a meta parent and
suppressed from the top-level Library list.

Elements must be non-empty strings. This is one step stricter than
`via`: tags feed directly into search matching (`tag.toLowerCase()`),
so a malformed entry would break that outright rather than just look
untidy in authored data.

## Learning level

`level` is an optional string, one of `"introductory"`, `"intermediate"`,
or `"advanced"` (`PUZZLE_LEVELS` in `puzzles/categories.js`) -- unlike
`tags`, this is a small fixed vocabulary, not freeform text, because it
has to be enumerable for "which level catalogues currently exist" to be
answerable at all (see below).

Deliberately opt-in and omitted by default, not something every puzzle
needs. It is a shelf field, saved with classification. "Introductory"
vs. "advanced" is a comparison with the hardest puzzles already in that
category, unlike `category` (usually obvious from subject matter) or the
position-derived New Puzzles catalogue (zero judgment either way).
"Advanced" means the prior knowledge matches that category's ceiling,
not that the draft's own terms feel specialized. Set it only when that
comparison is clear; leaving it unset is the normal result, not a gap
to fill in.

Setting it does one thing: the puzzle becomes a member of that level's
auto-catalogue (`level-introductory`, `level-intermediate`,
`level-advanced` -- reserved ids, an authored catalogue can never use
this prefix). A level catalogue is synthesized on the fly from whichever
puzzles currently carry that `level`, the same way All Puzzles and New
Puzzles already are (see catalogueRegistry.js's `levelCatalogue`) --
never an authored file, never stored. A level with zero members doesn't
appear in the Library at all, so setting `level` on a handful of puzzles
doesn't require classifying the rest of the corpus to avoid a sparse or
broken-looking card.

A level catalogue reuses the same category-partition screen every
catalogue already gets, unordered (`ordered: false` on the synthesized
object) since a level cross-section of the whole library has no
editorial sequence -- so opening "Introductory Puzzles" and browsing to
Science already gives "introductory science puzzles" for free, with no
separate per-category-per-level catalogue needed.

## Bridge relation kinds

A bridge can optionally carry a `relationKind`, naming what kind
of connection it is:

```js
{ term: "negative feedback", relationKind: "dynamic", ... }
```

**Classify the connection the bridge's `fact` describes, never the
term in isolation.** `{ term: "oxygen", relationKind: "dynamic" }`
doesn't claim oxygen itself is a process — it says the fact describes
oxygen moving between the two clusters. Six values are valid —
`validate.mjs` enforces this — the result of two revisions after a
full-catalog pilot pass surfaced gaps in earlier, narrower versions:

- **`dynamic`** — one cluster affects, regulates, moves into, transforms,
  exchanges with, or constrains the other.
- **`foundation`** — both clusters depend on, or are partly built from,
  the same underlying thing.
- **`cross-cutting`** — the same concept, pattern, practice, or device
  shows up meaningfully in both clusters — independently, or serving a
  different function in each — without implying dependency, causation,
  inheritance, or disagreement between them.
- **`contrast`** — the clusters disagree about, or interpret
  differently, the bridge concept.
- **`continuity`** — a practice, institution, form, or idea is
  inherited, transmitted, adapted, or echoed across time or traditions.
- **`evaluation`** — the bridge connects evidence or claims with a
  practice used to test, validate, contextualize, or interpret them.

Leave it unset unless a bridge clearly fits one of these six — this is
not meant to reach full coverage, and an unset value never implies a
weaker or incomplete bridge. Don't rewrite a bridge's `fact` just to
force a classification: the fact is the primary teaching content,
`relationKind` is secondary metadata layered on top of it. The pilot
pass left a handful of genuinely split bridges (`markets`, `agreement`,
`phrase`, `free will`, `sample`) unset for exactly this reason —
resolving them later through independent review is fine; stretching a
definition to cover them now isn't.

`contrast` and `cross-cutting` are the two easiest to blur together —
both can involve two clusters treating the same concept "differently."
The practical test:

```text
Do the clusters oppose one another about this concept
(disagree, offer competing explanations, take opposing positions)?
    Yes -> contrast

Does the concept simply recur, function differently, or invite
different questions across the clusters, without either side
actually contradicting the other?
    Yes -> cross-cutting

Still unclear?
    Leave relationKind unset
```

**`relationKind` is a small, optional pedagogical facet, not an
ontology of the bridge term.** It exists to help a player notice how a
bridge is functioning in *this* puzzle, not to formally classify what
kind of thing negative feedback or oxygen "really is" -- that's a much
larger and, for this project, unnecessary undertaking. Don't add a
finer-grained predicate field alongside it, however tempting a specific
borderline bridge makes that feel -- it would recreate exactly the
duplicate-authoring, spoiler-risk problem `relationKind` itself was
already revised twice to avoid (see that same doc). If a bridge is
genuinely ambiguous, leaving it unset is the intended outcome, not a
gap to close.

## Bridge direction

A binary bridge can optionally assert a meaningful topology:

```js
{
  term: "afferent pathway",
  clusters: [0, 1],
  direction: { kind: "through", from: 0, to: 1 },
  ...
}
```

Five relationships are available:

| Kind | Completed path | Meaning |
| --- | --- | --- |
| omitted or `undirected` | `A — X — B` | Connection only; no direction asserted |
| `through` | `A → X → B` | Flow, influence, or development from A toward B |
| `bidirectional` | `A ↔ X ↔ B` | Reciprocal influence or exchange |
| `outward` | `A ← X → B` | The bridge supplies, shapes, or produces both sides |
| `inward` | `A → X ← B` | Both sides converge to produce or explain the bridge |

For `through`, `from` and `to` are explicit cluster indices, and both
must occur in the bridge's `clusters` array. Do not infer direction
from that array's order: the order already aligns entries in
`idealTerms`, and an editing reorder should not silently reverse the
conceptual claim. The other directional kinds apply symmetrically to
both arms and therefore do not take `from` or `to`.

Add `direction` only when reversing it would make the bridge's `fact`
false or materially change its meaning, or when the inward/outward
distinction reveals a real convergence or common source. Read the
bridge fact as a miniature diagram: which arrow arrangement does that
sentence actually describe? Direction may describe flow, influence,
transformation, regulation, exchange, or consequence; it does not have
to claim simple deterministic causation.

Omitting `direction` means that no direction is asserted. It does not
claim reciprocal arrows. Prefer omission over explicitly authoring
`{ kind: "undirected" }`; the explicit form is accepted only so the
topology vocabulary remains complete. Shared foundations, contrasts,
and intentionally unspecified connections should normally remain
undirected. Use `bidirectional` only when the fact actually describes
reciprocal influence or exchange.

Direction and `relationKind` are independent. A `dynamic` relationship
may be directed, reciprocal, or cyclic, while a collection of directed
bridges may form a larger sequence or feedback loop. The current schema
supports direction only on binary bridges. Ternary relationships can
represent several different structures and should remain undirected
until a richer schema is justified.

## Learning introductions

`learningIntroduction` is one optional Markdown document. Play labels the
button **Lesson** (the dialog title still defaults to **Before You Begin**).
Write the lesson the subject needs, in the order the subject needs: domain
knowledge, vocabulary, framing, examples, how the ideas relate, and why the
groupings hold. Teach the vocabulary the subject turns on, and say what
those ideas are, at the depth the subject needs. Keep the subject's order.
Where that lesson reaches a board term whose meaning is not plain from the
words themselves, use the term and say what it is. A long board is not a
list to work through. Write one in almost every case:
the author cannot know what the player already knows. Write about the
**subject**. Do not mention clusters, bridges, lenses, boards, sorting, or
how play works. Those words name the machinery. Do not author a preview, a
teaser, or a split.

Play shows the whole lesson in the dialog before the board.

The three requirement levels deliberately behave differently:

- `optional` leaves the board immediately available and places a **Before
  you begin** invitation above it.
- `recommended` first presents the invitation, while allowing **Start
  puzzle** without reading.
- `required` holds the board until the learner chooses **Start puzzle** in
  the lesson. Use this sparingly, for example when the puzzle depends on a
  particular source. Choosing **Start puzzle** acknowledges the lesson.
  Closing the dialog, including Escape, returns to
  the invitation and leaves the board held.

A read or skipped choice is stored separately from puzzle progress. It is
content-aware: the player derives a fingerprint from the introduction, so
changing the lesson causes it to be offered again without an author-maintained
revision field. **Start over** intentionally does not erase that choice. A
shared solved/moves link also waits at a recommended or required introduction
rather than briefly exposing its board first.

### Inline and outboard Markdown

Short content can stay inline:

```js
import { definePuzzle } from "../../modules/puzzleManifest.js";

export default definePuzzle(import.meta.url, {
  id: "energy-flow",
  // ...
  learningIntroduction: {
    requirement: "optional",
    title: "Energy in an Ecosystem",
    estimatedMinutes: 3,
    content: {
      text: `## Follow the energy

Energy enters most ecosystems through sunlight, while matter is reused.`,
      mediaType: "text/markdown"
    }
  }
});
```

Prefer an outboard file once the prose is more than a few lines:

```js
learningIntroduction: {
  requirement: "recommended",
  title: "Reasoning from Evidence",
  summary: "Distinguish observations, explanations, and revisable decisions.",
  estimatedMinutes: 4,
  content: {
    src: "./from-evidence-to-action.intro.md",
    mediaType: "text/markdown"
  }
}
```

Resource-bearing puzzles must use the `definePuzzle(import.meta.url, ... )`
wrapper shown above. Existing flat puzzle modules keep their current names;
their sibling resources must begin with the complete puzzle id:

```text
puzzles/public-health/
├── from-evidence-to-action.js
├── from-evidence-to-action.intro.md
└── from-evidence-to-action.assets/
    └── evidence-cycle.svg
```

This convention prevents a puzzle from claiming a neighboring puzzle's
resources. Relative paths cannot escape the puzzle package. External pages
belong in `links`, not in `content.src`; the lesson remains a locally
versioned part of the puzzle.

`links` is an optional further-reading list using the same entry shape as
`info.links` (a URL or `wiki:Article Title` string, or `{ href, label? }`).
Play still reads leftover `sources` (`{ label, href }`) and folds them
into `links` on ingest; they are not in the authoring schema. Shown under a "Further reading" heading.
Bibliographic credit is **not** authored on the lesson. Use puzzle
`info.citations` (title required; see [INFO-LINKS.md](INFO-LINKS.md#citations)).
When a learning introduction exists, that same list renders at the bottom
of the Lesson dialog under a **References** heading (below `links` when
both are present); without a lesson, it renders on the board.
`learningIntroduction.credit` is an optional hand-written byline a human
sets on the drafts page; when set it replaces the byline derived from
puzzle-level `provenance`. The Lesson modal and drafts pick the visible
byline via `resolveLessonByline`. See
[authoring provenance shape](dev-briefs/authoring-provenance-shape.md).

### Provenance

Puzzle-level `provenance` is the current model of record for authoring
attribution. Agents should send the compact L2 shape, normally just bare
contributor names; provenance-mcp writes each row with its kind (a row is
human only when it says `kind: "human"`), Concept Clusters infers the
collaboration mode from the kinds, and the server stamps the identified MCP
host. Player bylines are derived from provenance, not authored
as `learningIntroduction.credit`. Optional `reviewedBy` is human-owned
attribution on that derived byline, not a contributor or sign-off.

JSON-LD remains an explicit, on-demand interchange format; it is not accepted
by the current draft authoring or storage path. Attribution uses the same
puzzle-level `provenance` shape in both current simplified documents and
interchange exports. Scope/role/date audit detail belongs in the append-only
D1 assistance-stamp record, not in the puzzle document.

The first implementation intentionally supports a safe Markdown subset:
headings, paragraphs, emphasis, strong text, inline code, fenced code,
ordered and unordered lists, blockquotes, horizontal rules, HTTP(S) links,
and local images. Raw HTML is displayed as text rather than executed. Every
Markdown image needs non-empty alt text and should use a puzzle-scoped path:

```md
![Three observations feeding a provisional explanation](./from-evidence-to-action.assets/evidence-cycle.svg "Evidence is interpreted before action is chosen.")
```

The quoted image title becomes a visible caption. Lesson Markdown and its
images load only when the learner opens the lesson. `validate.mjs` checks the
manifest, file size, local-file existence, package boundaries, source links,
and image alt text before deployment.

### Authoring about the subject, not the board

The introduction succeeds when the learner understands the **subject** better
and still meets the board as a fresh act of grouping and relating. It is not
a guided tour of the puzzle. A useful review is:

- Teach facts and vocabulary necessary to understand the nodes as ideas in
  the domain.
- Supply context, stakes, and examples that belong to the subject — not to
  "how this board is organized."
- Never use puzzle schema vocabulary in the lesson (`cluster`, `bridge`,
  `lens`, `board`, `seed`, "wired to," sorting instructions, and the like).
- Do not name the puzzle's groupings as groupings, pair terms with their
  homes, or spell out bridge relationships — not because that "spoils a
  quiz," but because the lesson is not about the mechanism.
- Reserve the interpretive payoff of a Concept Lens for its post-solve
  round.
- End with a question that activates observation or comparison in the
  subject, without identifying an answer set on the board.

For optional or recommended content, a runtime loading failure is visible
but nonfatal. Required content remains blocking on failure; validation is
therefore particularly important before choosing `required`. Structured
lesson JSON, shared category/catalogue resources, remote lesson bodies, and
portable puzzle-package export are intentionally deferred until real
authoring needs justify the additional schema.

## Concept Lenses

`lenses` adds an optional learning phase after the map is solved. Each
round asks the player to reclassify terms across the completed map using
a different attribute. Ordinary and bridge terms can be targets; cluster
titles cannot. The solved layout remains fixed while the player selects
terms, checks the answer, and reads the explanation.

There is no preferred lens count in the schema. Choose the shortest sequence
that teaches the worthwhile secondary patterns on this particular board.
Adding a lens only to reach a familiar count lengthens the lesson without
adding insight; stopping at three when a fourth non-redundant comparison is
central leaves useful structure unexplored. When authoring a batch, compare
lens counts and purposes across the puzzles as part of the regularity audit
above, but do not vary them for appearance alone.

```js
lenses: [
  {
    id: "requires-outside-context",
    prompt: "Which concepts require knowledge beyond the text itself?",
    targets: [
      "historical setting",
      "genre",
      "intended audience",
      "contextualization"
    ],
    explanation:
      "These concepts situate the work in circumstances not fully contained in its words and form.",
    reasons: {
      "historical setting": "Historical conditions come from evidence outside the work.",
      "contextualization": "This practice explicitly relates the work to outside circumstances."
    }
  }
]
```

### Choose the lens's purpose deliberately

A lens can serve more than one teaching purpose:

- A **reinforcing lens** examines an important distinction within one
  cluster. It may be dominated by that cluster, but should do more than
  restate the cluster title.
- A **hybrid lens** begins with a cluster-centered idea and follows its
  consequences into other clusters, where those additional terms extend,
  qualify, or complicate the original idea.
- A **cross-cutting lens** reveals a genuinely different way to organize
  the completed map. Its targets should draw meaningfully from several
  clusters, so the answer cannot be found simply by selecting one cluster
  color.

These are authoring purposes, not schema types, quotas, or quality grades.
Cross-cutting is welcome when it works; it is not the preferred purpose
and not a reason to pad, concatenate, churn, or drop a lens. A puzzle may
use more than one kind. In particular, a rule such as “no
cluster supplies more than half the targets” would mistakenly reject
worthwhile reinforcing and hybrid lenses. Instead, ask:

- Could a player answer mostly by selecting one existing cluster?
- If so, is that concentration the intended lesson? Keep a reinforcing
  or hybrid lens; do not add a second clause to the prompt to recruit
  another cluster’s terms so the set will look cross-cutting.
- Cross-cutting is one bounded question whose genuine answers already
  span clusters, not two questions concatenated to span them.
- Do bridge targets add genuine meaning? Because a bridge touches several
  clusters structurally, its presence alone does not make a lens
  conceptually cross-cutting.

### Matrix-first authoring

For a puzzle intended to showcase cross-cutting lenses, design the primary
clusters and secondary lenses together rather than adding the lenses only
after the cluster puzzle is finished:

```text
Clusters: the primary columns — what kind of concept is this?
Lenses:   the secondary rows — where else does this concept participate?
```

A small authoring worksheet can expose that hidden structure before the
wording is polished:

```text
Node                  Cluster       Lens A   Lens B   Lens C
term one              climate         ✓                ✓
term two              livelihood               ✓       ✓
term three            adaptation      ✓        ✓
```

The matrix does not need to be numerically balanced. Use it to notice
whether:

- a lens exactly or nearly reproduces a cluster;
- two lenses have nearly identical answer sets;
- a few broad nodes appear in almost every round;
- much of the board never participates in the lens phase; or
- a claimed cross-cutting lens depends on bridge membership to span more
  than one cluster without actually revealing a second organizing axis.

One reliable regional or comparative pattern combines:

- **anchor concepts**, which make the profile recognizable;
- **profile components**, drawn from several clusters to make it
  multidimensional; and
- **transfer concepts**, which recur across multiple lenses and create the
  comparative challenge.

Repeated targets can be valuable. A term appearing in two lenses may show
that one practice, process, or condition participates in different
regional or conceptual configurations. Repetition becomes a problem only
when the same rationale makes several rounds substantially redundant.

### Prompt and answer-set review

Apply the same no-trap-words discipline used for the main puzzle:

- Fit the set to a learning objective. A focused question whose honest
  answers are one, two, or three terms is a complete lens, not a stub to
  pad toward 6. 1–6 unique targets is the legal range, not a size to fill:
  include every term that answers the question, omit every term that does
  not. Cross-cutting is welcome when those answers already span clusters;
  do not concatenate a second clause, recruit extra terms, or drop the
  lens to force a span. Reinforcing lenses may stay inside one cluster
  when that is the honest question. Bridge membership alone does not make
  a lens conceptually cross-cutting.
- Write a prompt precise enough to support a defensible yes-or-no answer.
  If a knowledgeable player could reasonably defend an excluded term,
  narrow the wording or include it.
- A reinforcing lens should be a more specific distinction than its
  dominant cluster, not a recitation of it. A real instance from this
  project: a Disturbance cluster of four camera techniques asked “Which
  two Disturbance techniques work by making space itself look
  geometrically wrong -- not just unstable or overwhelming, but showing
  spatial relationships that couldn't physically exist?” Targets: Dutch
  tilt, dolly zoom. The explanation named why the other two fail the
  test: a whip pan obscures space through speed; a slow zoom advances on
  it. Neither distorts geometry. That is the job — two honest answers,
  bounded wording, and exclusions the prompt itself makes indefensible.
  A cross-cutting lens should be a different organizing axis than the
  original partition, not two cluster-questions concatenated.
- Provide a short teaching explanation. Optional `reasons` may explain
  individual targets; every reason key must also appear in `targets`.

Before finalizing a lens, explicitly review its most plausible exclusions:

```text
Lens:
Decision rule:
Correct targets:
Most plausible excluded nodes:
Why each is excluded:
Does the prompt need narrowing?
```

Broad phrases such as “associated with,” “important to,” “connected to,”
and “known for” often admit more answers than the authored target set.
More bounded formulations—“directly involved in,” “primarily functions
as,” “is a defining feature of,” or “which concepts on this board combine
to characterize”—can make the intended threshold clearer. Avoid wording
such as “most specifically characterize” when the answer deliberately
includes transfer concepts shared with other profiles.

For regional or cultural profiles, scope the claim carefully. Name the
puzzle's subject and, when relevant, its time frame. The explanation
should make clear that the selected concepts form a representative profile
within that scope; they do not define every place, community, livelihood,
or historical period in the region.

### Sequence lenses as a learning progression

Order multiple lenses so the rounds build on one another rather than read
as unrelated quizzes. Useful progressions include:

1. a concrete or observable attribute;
2. a function or process;
3. a comparison or principle (cross-cutting only when the answers already
   span clusters); and
4. an interpretive, evaluative, or synthesis distinction.

Do not invent a later round just to complete that sequence. A compact
lens that asks a focused question of one, two, or three terms is already
doing the job.

A sequence may instead follow an argument such as conditions → processes
→ consequences → responses. Later explanations can briefly compare their
answer set with an earlier round, drawing attention to a shared term while
also naming the different context in which it operates.

### Second-order synthesis lenses

A final **second-order synthesis lens** can ask the player to reason about
the preceding lens answers themselves rather than only about the original
clusters. For example:

```js
{
  id: "shared-regional-features",
  prompt: "Which concepts appeared in more than one of the preceding regional profiles?",
  targets: [
    "terraced farming",
    "irrigation",
    "transhumance",
    "seasonality"
  ],
  explanation:
    "These features recur across different profiles. Their recurrence reveals comparison and transfer, not that the regions are interchangeable."
}
```

Use this form only after the source rounds it summarizes, and make its
answer derivable from those revealed sets. It works especially well when
transfer concepts have already appeared in two carefully contrasted
profiles. The explanation should state what the recurrence teaches and
why sharing a feature does not erase the larger differences between the
profiles.

### Soft authoring diagnostics

Treat target distribution as evidence for review, not as an automatic
quality score. Useful diagnostics include:

- target count by cluster;
- exact or near-exact matches between a lens and a cluster;
- pairwise overlap between lens answer sets;
- nodes selected by no lens;
- nodes selected by nearly every lens;
- bridge targets whose structural arity supplies most of the apparent
  cross-cluster coverage; and
- the most plausible excluded nodes for each prompt.

Do not impose arbitrary balance requirements. The question is whether the
observed distribution serves the declared purpose of the round and whether
the complete sequence reveals a useful secondary structure.

`validate.mjs` enforces the structural rules, including unique ids, real
node targets, target count, cross-cluster coverage, and valid reason keys.
The conceptual defensibility of the answer set, the purpose of the lens,
and the quality of the matrix remain authoring judgments.

## Ternary bridges (experimental)

A bridge may name three cluster indices when one relationship is
genuinely collective and pairwise decomposition would change its
meaning:

```js
{
  term: "Borromean knot",
  clusters: [0, 1, 2],
  fact: "The relationship belongs to the three-part structure, not to any isolated pair."
}
```

This is a constrained pilot:

- `validate.mjs` accepts bridge arity 2 or 3, not arbitrary larger
  hyperedges.
- A ternary bridge completes only after one connection to each of its
  three clusters.
- After its first connection, feedback reports progress as `1 of 3`,
  `2 of 3`, and so on. Arity is not revealed while the node is untouched.
- `relationKind`, when present, classifies the one collective relation
  described by `fact`. Do not assign a different kind to each leg.
- `direction` is not supported for ternary bridges; leave it unset
  rather than forcing a multi-source or multi-destination relationship
  into the binary shape.
- Prefer at most one ternary bridge in an experimental puzzle. Every
  additional connection should add understanding rather than repeat an
  already-obvious answer.

Use a ternary bridge only when removing any one participating cluster
materially changes the concept. If the fact is really three separate
pairwise explanations, author three binary bridges instead. If the
connection merely summarizes an already-solved board and repeated taps
would add little, use a synthesis explanation rather than a game piece.

See `docs/N-ARY-BRIDGE-PILOT.md` for the experiment's scope and
playtesting questions.

## Categories and subcategories

A category isn't part of any single puzzle file — it's just the
`category` string several puzzles happen to share — so its own `info`
lives in a separate registry, `puzzles/categories.js`, keyed by that
exact string:

Catalogue membership is managed separately from puzzle authorship and
category metadata. See [CATALOGUES.md](CATALOGUES.md) when a puzzle
should be added to a curated Library collection.

```js
// puzzles/categories.js
export const CATEGORIES = {
  "Science": {
    info: { text: "Where things come from and how they work.", link: "wiki:Science" }
  }
};
```

`info` is the same shape and rules as everywhere else. Shown as the
subtitle on that category's overview screen (`?category=<slug>` or the
Library's All Puzzles catalogue — see "Sharing a group" in
[DEVELOPMENT.md](DEVELOPMENT.md)). Registering a category here is
entirely optional and doesn't make it "more real" — any string a
puzzle uses for `category` is already a valid, working category on its
own; an unregistered one's overview simply shows no subtitle.
`validate.mjs` checks two things about this file specifically: every
registered entry's `info` shape (same as any other `info`), and that
every registered name is actually used by at least one puzzle's
`category` field (almost always a typo on one side or the other,
otherwise).

An entry can also set `slug`, e.g. `{ slug: "sci", info: {...} }` — what
a `?category=` link actually encodes for this category, in place of the
auto-derived one `categorySlugFor` (same file) would otherwise fall
back to. Auto-derived is enough on its own for a clean URL and needs no
authoring at all; the only reason to set one explicitly is to *pin* it,
so the link keeps working even if this category's display name (the
object key itself) is later reworded — the same reason a puzzle's `id`
stays separate from its `title`. On the authoring server the document
`id` is that stable category reference; the document title is display copy.
See [Rewording a category name](#rewording-a-category-name) for how legacy
title citations are handled during migration. `validate.mjs` also
checks that no two categories in use resolve to the same slug,
registered or auto-derived.

### Rewording a category name

Puzzles join a category by the stable **category id** (`category`,
`categories`, and the keys of `subcategories`). Copy on the category document
(title, blurb, links, domain, and subcategory titles) can change freely:

1. For a category outside `cc-subjects`, on `/admin/categories/<id>`, change the title
   (a subject category is renamed in terminology-mcp, and the subscriber does this step)
   and publish. The document id (URL slug) stays the same. The old title
   is appended to the category's `previousTitles` automatically -- that
   list is the category's own rename history and survives Freeze into
   `puzzles/categories.js`.
2. Legacy puzzle documents that still contain the old title are read through
   the category registry and canonicalized to the stable id on their next
   save. The one-time `content:migrate-category-identifiers` command performs
   this conversion across current D1 rows and Git artifacts.

The follow-up `content:canonicalize` pass folds the remaining legacy authored
fields and converts any retained JSON-LD puzzle source to simplified JSON;
see [CANONICAL-CONTENT.md](CANONICAL-CONTENT.md). JSON-LD remains available
for explicit future interchange, but is not a current repository source.

After migration, renaming a title never requires a puzzle rewrite. The
`previousTitles` ledger remains only as a read-compatibility aid for old
interchange or working-copy data.

A previous title that is later reused as some other category's current
title stops acting as an alias -- the live title always wins.

The authoring server still **blocks** a subcategory-id removal and a
category withdraw while any live published puzzle cites them; neither
has a history to resolve through.

**Direct git edit** (when not using the authoring desk): change the
key in `puzzles/categories.js` to the new title, add the old one to
`previousTitles`, keep or set `slug` to the existing URL id, and move
`puzzles/<old-slug>/` modules if `slugify(title)` changed. Then
`node validate.mjs`. Freeze later will emit those same file
add/update/delete steps from live D1.

Do not change a category document id after create. To replace a
subcategory id, add the new id, point puzzles at it, publish them, then
remove the unused old id.

### Optional subcategories

A category may define one additional browsing level when it has enough
puzzles to benefit from recognizable internal fields, periods, genres, or
topic areas. Subcategories are subject classification—not curated sequences,
difficulty levels, or free-form tags—and the application intentionally
supports only one subcategory assignment per category membership.

Register stable IDs under the category metadata:

```js
export const CATEGORIES = {
  Art: {
    info: { text: "How visual choices organize perception and meaning." },
    subcategories: {
      "visual-form": {
        title: "Visual Form",
        info: {
          text: "How composition, color, and spatial relationships shape seeing.",
          link: "wiki:Visual arts"
        }
      },
      "representation-and-interpretation": {
        title: "Representation & Interpretation",
        info: {
          text: "How artworks transform appearances and acquire meaning.",
          link: "wiki:Representation (arts)"
        }
      }
    }
  }
};
```

The object key is the stable URL ID; `title` is display copy and may be
reworded later. IDs must already be lowercase URL-safe slugs. `all` and
`other` are reserved because the browser generates those partitions.
Library search matches both the title and the ID (hyphens read as spaces),
so a puzzle in `computing-and-society` is findable by "Computing & Society"
or "computing and society" even when those words never appear in its
title.

Assign a puzzle with a mapping keyed by stable category id:

```js
{
  category: "art",
  subcategories: {
    art: "visual-form"
  }
}
```

The mapping is category-relative because a multidisciplinary puzzle can sit
in a different internal field in each subject:

```js
{
  category: "computer-science",
  categories: ["computer-science", "business-organizations"],
  subcategories: {
    "computer-science": "human-computer-interaction",
    "business-organizations": "work-design"
  }
}
```

Assignments are optional even after a category is subdivided. The Library
generates an **Other** card whenever the active category or catalogue contains
unassigned puzzles, making gradual adoption safe. It also hides registered
subcategories that have no puzzles in the active catalogue. A category with
no represented assignments retains the original direct puzzle list instead
of adding an unnecessary navigation step.

## Puzzle node limit

The complete board may contain at most 32 nodes: count every cluster term and
every bridge. The validator enforces this limit. It is a refusal point, not a
size to fill, and it is the only node count agents are asked to respect.
Layout starts from a floor chosen by the node count and play mode, then grows
when routed edges and the total length of the terms make that floor too tight.
Authors and agents omit renderer fields. They should not remove a distinct
term, or split the subject, to satisfy an internal layout threshold. Split
into focused, linked puzzles through `relatedPuzzles` when the subject has a
natural seam that teaches better as two lessons, and whenever an honest
treatment needs more than 32 nodes.

## Saved layouts

Each renderer can lay out a solved board on its own, but that search runs
while the player waits: from about a second on most boards to more than a
minute on the densest. A saved layout removes the wait. The board goes
straight into the polish animation instead of searching first, so every
puzzle should have one. Most come from the automatic layout pass, described
below. An author's own layout, from layout authoring, always takes
precedence over an automatic one.

### Exact positions and hints

A Graph or Circle layout is saved either as **exact positions** or as a
**hint**:

- **Exact positions** (the "Fixed positions" checkbox checked): while the
  puzzle and board size still match what was saved, players get these
  positions with no search at all.
- **Hint** (unchecked, the default for a mode with no saved layout yet):
  the engine keeps the saved arrangement (the order of
  clusters around the board, the rotation, and each term's or bridge's
  offset) and recomputes positions. That is a short search, about a second,
  on every load.

Every mode of a puzzle shares one board, so the size setting and a
layout's margins mean the same thing in Graph, Star and Circle. A
board-size change re-centres a layout: every position keeps its place
relative to the board's centre, so growing the board adds an even margin
all round and shrinking it takes margin away. A saved exact layout whose
only difference is the board size stays exact wherever it still fits.

An exact layout already carries its hint. Once a puzzle edit, or a size
change it no longer fits, makes the exact positions stale, the engine uses
the same saved layout as a hint automatically. So exact is the faster choice and loses
nothing in resilience to edits. Star layouts are always exact; a stale Star
layout is adapted instead: positions are scaled to the board, each cluster
title stays beside its own terms, and only nodes the layout has never seen
are placed fresh. The adapted board then settles around those positions and
gets the same repair as a generated one, so a freshly placed term does not
land on a pill or a line.

**A saved layout is never discarded.** Stale, wrong-sized, or crossed
layouts are used as hints or adapted, and their remaining problems are
reported, but nothing ever replaces them with a fresh search.

### Layout authoring

Open the puzzle in layout-authoring mode (`sets` is labelled Circle):

```text
http://localhost:8787/?puzzle=revolutions-modern-world&mode=sets&author=layout
```

The **Layout** link beside Play on the puzzle list opens it for that puzzle or
working copy, and **Edit layout** in the admin view does the same. The cards sit
beside the board on a wide screen and directly under it otherwise. The mode
buttons switch in place: a mode not yet visited polishes from its saved layout
(or generates one), and returning to a mode restores the arrangement you left,
unsaved drags included. The address bar follows the mode, so a reload opens it
from its saved layout.

- **On open**, a puzzle with a saved layout for the mode solves straight
  into it. The status line says what loaded and what problems remain, for
  example "Loaded saved Graph layout as a hint (arrangement kept, positions
  recomputed)" or "Saved Star layout no longer matches exactly (…); adapted
  it to this board". Automatic layouts are labelled as such.
- **Prepare layout** solves an unsolved board. On a board that is already
  solved, it generates a fresh layout, ignoring the saved one, unless the
  last polish ran out of time: then it retries that polish.
- **Polish limit** sets how long polishing may search before it stops
  (8 seconds by default, as players get; 20 or 45 seconds, or no limit).
  The page freezes while the search runs, and past about 20 seconds the
  browser may offer to stop it; choose Wait to let it finish. A polish that
  runs out of time leaves the board as it found it. The choice is kept in
  this browser.
- **Dragging** a term or cluster title is literal placement: the force
  simulation stays stopped. Drags save to a browser-local draft (Save draft,
  Load draft, Clear draft), which is scratch space and never published.
- **Save Layout** saves the current mode's layout, as exact positions or a
  hint per the checkbox. Exact positions must pass the renderer's full check;
  a hint needs only a usable shape. It saves to the puzzle's working copy,
  opening one from the published puzzle when none is open; players see it
  once that working copy is published. Saving one mode never discards the
  others.
- The **Board settings** card beside the panel holds the settings that cover
  every mode. **Board size** (the slider, in 5% steps from −25% to +25%) and
  the **Star free-term strip** button (in Star mode) save with the layout the
  same way, on the working copy. A size change keeps your arrangement,
  re-centred on the new board.
  Setting the size back to 0% is recorded as an explicit choice, which the
  automatic pass then leaves alone.
- The **Experiments** card below it holds settings that change play. They
  save on the working copy like the rest: **Bridge
  pre-connect**, and the **lens flow trace** (on puzzles with lenses; answer a
  lens on the prepared board to see it). The working-copy editor's Board
  experiments section sets the same fields.

The layout endpoints are `/admin/drafts/<draft-id>/layout.json` and
`/admin/puzzles/<puzzle-id>/layout.json`. Both write the working copy: a
save or clear addressed to a published puzzle lands on its working copy,
opening one when there is none, and the reply names it (`draftId`, with
`openedWorkingCopy: true` when it was just opened). A save carries one mode's layout,
`{ "mode": "graph", "layout": … }`, or board settings, `{ "board": … }`; the
server merges it into the stored document:

```json
{
  "schemaVersion": 1,
  "modes": {
    "star": { "...": "Star layout" },
    "graph": { "...": "Graph layout", "fixed": true },
    "sets": { "...": "Circle layout", "fixed": false }
  },
  "board": { "sizeFactor": 1.1, "starFreeStrip": true }
}
```

Each mode entry and the board settings also record `source` (`author` or
`auto`) and `savedAt`.

### Publishing

Layouts follow the same path as every other write domain: they are edited
on the working copy, and **Publish** (or **Publish & Cue**) is the only way
they reach players. Publishing carries the working copy's layout to the
published puzzle as it is, so a mode cleared on the working copy is cleared
for players too. Two protections apply. If the published puzzle holds a
newer entry for a mode, or newer board settings, the newer one is kept. And
an author's layout is never replaced by an automatic one. The publication
notice says when the published puzzle's version was kept. The edit page asks
before publishing while its own form has unsaved edits, since publishing
sends the saved working copy.

A content edit can make a saved layout stale. That never blocks publishing:
the notice names each mode whose exact layout players get as a hint
or adapted. Re-save it in layout authoring to fix exact positions again.

Freeze writes the published layout into the generated puzzle module, so no
separate layout file or registry is needed.

### The automatic layout pass

The puzzle list's **Layouts** column shows what each puzzle has saved, one
chip per mode (G, S, C), for the working copy when there is one. Green is an
author's layout, blue the automatic pass's, grey `–` none (live search); the
text says whether the board uses it as fixed positions or a hint. A chip
marked `!` needs repair, and its tooltip says why: defects recorded when the
layout was saved, a hint whose saved starting point had defects, or a fixed
layout the puzzle or board size has outdated, which players get as a hint or
adapted, unchecked. The list judges from the saved layout alone, without
laying out boards. Running the pass fills missing modes and replaces
outdated automatic layouts. It never replaces an author's layout, so an
outdated author layout stays marked until an author saves it again; that,
and whatever else stays marked, needs an author.

On the server running the automatic pass, a working copy it is watching
also gets a marker after its chips: `auto …` (the board changed since the
last run; waiting for it to settle, or queued), `auto ▶` (running),
`auto ✓` (finished on the current board; the tooltip lists what each mode
was left with), or `auto ✗` (failed; the tooltip says why).

**Layout work** lists every puzzle with layouts for a person to look at: a
missing or marked mode, an automatic pass still to come or failed, or a
finished one whose layouts are not published yet. Under **Recent** the
newest are on top, so a working copy the pass has just laid out comes first.
Puzzles whose automatic pass has not finished (`auto …`, `auto ▶`) sit
apart in a **Pending** section at the top, so the main list is the work that
is ready now; the list shows each puzzle as of when the page loaded, so
reload to see progress. `auto ✓` with no `!` is ready to look over; a `!`
marks a mode to edit.
Publishing takes a reviewed puzzle off the list; one published with a mode
still marked stays on it.

For one puzzle, use the layout-authoring panel on the local authoring
server. **Run layout pass** is a dry run: it reports, per mode, the problems
left and the strategy that got there, plus the board size the pass chose or
suggests. The picker beside it runs the pass for the mode on screen or for
all modes; one mode is quicker when only one mode needs work. **Save
automatic layouts** then runs the same modes again and saves, after a
confirmation, and reloads the board to show the result. A run takes from
under a minute to a few minutes; the panel shows progress and keeps the last
report. The pass works on the published puzzle, or, with a working copy open,
on that working copy, saving into it; players see those layouts once the
working copy is published.

On the shared authoring server the pass also runs by itself on working
copies: a few minutes after a working copy's board (clusters, terms, and
bridges) last changed, it lays out all three modes and saves them into the
working copy, so the layout page usually opens on saved layouts. Edits that
leave the board alone, such as facts or lenses, do not start it again, and a
working copy with your own layout in every mode is left alone. The
panel shows the automatic run like one started by hand; if it finishes while
the page is open, reload to see the layouts. A run that fails waits for the
next board change, or for **Run layout pass**.

For many puzzles at once, use the command line:

```text
npm run layouts:auto -- <puzzle-id> [...]
npm run layouts:auto -- --all
```

The pass solves published puzzles in a headless browser against the local
authoring server (`npm run dev`) and reports each board's remaining problems.
It is a dry run unless given `--write`, which saves results to the live
publication rows players see; start with a few puzzles before `--all`. Other
options: `--modes graph,sets,star`, `--min-size <factor>` (the board size to
start from, such as `1.1` for +10%), `--draft <draft-id>` (one working copy
instead of published puzzles), `--lanes <n>` (puzzles at once), and
`--report <file>` (full results as JSON).

For each board, strategies run in order until the board is clean: the live
search, then a larger search budget, which for Graph ends with a local
repair of single pills. On a large board the larger search could run for
the better part of an hour, so it stops after 3 minutes per board and keeps
the best layout found by then; the report marks that mode "stopped after
3 min, best found", and any problems left show as `!` as usual. Where the board size is the pass's to choose, it
starts from the size in Board settings (on the command line, `--min-size`,
else the default) and never goes below it, so a roomier size you find
comfortable stays the floor. A run over every mode grows the board from there
in 5% steps up to +25% until every mode is clean, and keeps the smallest size
that works. A run over one mode keeps its start size, since a new size would
move the modes it does not lay out, and saves that size with its layout. The
size is the pass's to choose only when no author has set one and no mode has
an author's layout, since a new size would move those layouts. Otherwise the
current size stays. Either way, when the pass did not grow the board itself,
the report suggests the size at which the board would come out clean.

Results are saved with `source: "auto"`: as exact positions when they pass
the full check, otherwise as hints. An author's layout or board size is
measured and reported, never replaced, and the server refuses an automatic
save over one. Restart `npm run dev` after pulling changes to these routes:
the server loads them at startup.

### What players get

Show Solution, and the polish button on a board nobody arranged, go to the
saved layout, with the polish animation. A board the player arranged
themselves keeps their positions: polishing then moves only the pieces
involved in an actual crossing or overlap, or nothing at all on a clean
board. How the game decides that a board is the player's is in
[DEVELOPMENT.md](DEVELOPMENT.md#saved-player-sessions).

Run `npm run validate` and `npm test` (the standard suite; `npm run test:quick` is the node-only loop between edits) before committing. Use
`npm run test:authoring` for the authoring-side standard slice and reserve
`npm run test:extended` for shared
rendering/layout changes and occasional release-level verification.

## Cluster colors

Seven cluster hues are available: `teal`, `blue`, `amber`, `magenta`,
`olive`, `brown`, and `cyan`. Use each at most once within a puzzle. Purple is
reserved for bridges and can't be used for a cluster.

Natural green and red are reserved for success and error feedback,
including Concept Lens results: green reveals correct and missed targets,
while red marks extra selections. Gray remains the unchecked selection
color. Line styles also distinguish these states, so color is never the
only cue. Keeping semantic colors out of the cluster palette prevents the
feedback layer from being confused with the solved map underneath it.
