# Curated catalogues

Concept Clusters separates four kinds of navigation:

- **Library** is the top-level screen where a player chooses a catalogue.
- **All Puzzles** is the comprehensive catalogue, derived from `PUZZLES`.
- **Catalogue** is an editorial selection for an audience, theme, or
  learning purpose.
- **Category** is the canonical subject partition inside the active
  catalogue.

Related puzzles remain a separate, local recommendation: they answer
"what might be useful next?" rather than "which collection selected this
puzzle?"

## LAN authoring

On the LAN authoring server (and `npm run dev`), `/admin/catalogues`
lists leaf and meta catalogues from D1. The hosted Worker serves MCP only
and has no admin pages. Leaf catalogues edit as Library
cards at `/?catalogue=<id>&view=author`. Meta catalogues edit at
`/admin/catalogues/<id>`; their entries are other catalogues.
**Publish** writes the shared D1 snapshot used by public play and leaves
the current editor open. A fresh visit or navigation after the 30-second
cache window picks up publication changes.
Create a catalogue or category from those lists. **Cue for freeze** marks
the published snapshot for the next freeze into git and returns to the
relevant catalogue or category list. **Publish & Cue** combines both
operations and also returns to the list. **Clear freeze cue** removes its
explicit cue and keeps the editor open. The snapshot stays published for
public play. **Unpublish** withdraws the published row after the cache
refreshes (git seed will not restore it). **Delete working copy** removes only the owner’s draft. **Freeze** from `/admin`
refreshes the static copy in git. Freeze automatically includes a missing
published leaf catalogue, puzzle, or category that the cued document needs;
the Admin plan shows the parent for each inclusion. Derived catalogues (`all`, `new`, `level-*`)
stay out of that list. An **add on next freeze** badge marks a cued, published
D1 catalogue that git does not have yet. **Not cued for freeze** means it has
no explicit cue; it remains available to public play and may still be
included in Freeze as a dependency of another cued document. MCP
`create_catalogue` and `update_catalogue` write the same D1 drafts for leaf catalogues;
`update_meta_catalogue` updates an existing meta catalogue.

LAN play at `/` uses those published D1 catalogues (and puzzles, and
categories). Public play also reads published D1 categories and catalogues;
it reuses static puzzle modules when their content and layout fingerprints
match the published snapshot.

## Canonical puzzle ownership

Catalogue files contain stable puzzle IDs, not puzzle objects. The
canonical puzzle remains in `puzzles/`, and its player session remains
under `ccPlayerSession:v1:<puzzle-id>`.

This lets one puzzle belong to several catalogues without copying its
content, progress, or completed state. A completed puzzle immediately
contributes to every catalogue containing that ID.

All Puzzles is generated from the current `PUZZLES` array. It has no
authored entry list and must not be duplicated in `catalogues/`.

New Puzzles is likewise generated, not authored: the most recently
registered puzzles by `PUZZLES` array position (append-only, so position
already means "newest" with no date field needed). Same rule applies --
`new` is reserved and must not be duplicated in `catalogues/`.

A level catalogue (`level-introductory`, `level-intermediate`,
`level-advanced`) is generated the same way -- every puzzle whose optional
`level` field (see AUTHORING.md's "Learning level") currently matches, in
`PUZZLE_LEVELS`' fixed order. Same rule applies -- the `level-` prefix is
reserved and must not be duplicated in `catalogues/`. Unlike All/New
Puzzles, a level catalogue can legitimately not exist at all: with zero
matching puzzles it's simply absent from the Library (and from a direct
`?catalogue=level-introductory` link, same "not available" fallback as
any unknown id) rather than rendering an empty card -- `level` is opt-in,
so most puzzles won't have one set for a long time. See
`catalogueRegistry.js`'s `levelCatalogue`/`levelCatalogues`.

A domain catalogue (`domain-humanities`, `domain-life-sciences`, ...) is
All Puzzles filtered to one domain in `DOMAINS` (the published domains;
`puzzles/domains.js` is their snapshot): every puzzle with at least one category -- primary or
additional -- in that domain, so a multidisciplinary puzzle appears under
several domains by the same mechanism it appears under several
categories. This is the domain "landing page" TAXONOMY-ROADMAP.md
deferred, realized as a derived catalogue rather than a new `?domain=`
route so that progress, breadcrumbs, share links, the header picker, and
the category partition all come from the existing catalogue plumbing.
Its title and description are the domain's own; there is no separate
copy to author. Same rules as a level catalogue: the `domain-` prefix is
reserved, an empty domain is simply absent (no "other" catalogue for the
deliberately domain-less Trivia and Vocabulary -- All Puzzles' subject
list is the only place an "Other subjects" heading belongs), and
`ordered: false`. Two things are scoped to the domain rather than
inherited from All Puzzles: `categoriesForCatalogue` lists only the
domain's own categories (a member cross-listed under a foreign category
is still a member, but that category isn't one of this catalogue's
subjects), and `primaryCategoryInCatalogue` files a puzzle under its
first category *in that domain* -- so the "Browse by subject" cards, the
flat `view=all` list (grouped by category, like All Puzzles, but with no
domain headings), the puzzle route, and the breadcrumb all agree. Domain
cards carry no "New" badge, for the All Puzzles reason: twelve partitions
of the whole collection would keep it permanently lit. See
`catalogueRegistry.js`'s `domainCatalogue`/`domainCatalogues`.

The Library screen itself is sectioned rather than one flat card list,
so a first-time visitor sees the breadth of the collection -- every
subject area, each with its own count and progress -- before clicking
anything: All/New/level cards lead unheaded, the domain catalogues
follow under "Subject areas" (alphabetical by title, the same no-implied-
ranking rule as the category-browse headings), and the curated catalogues
close under "Catalogues". See renderLibrarySections in
overviewRenderer.js. The header picker lists the domain catalogues under
a "Subject areas" group, the one derived kind it includes.

A Library catalogue card also gets a "New" badge if the catalogue
itself was recently added -- not just if it contains a new puzzle. This
relies on `catalogues/index.js`'s `CATALOGUES` array being append-only
the same way `PUZZLES` is: register a new file at the end of the array,
not inserted elsewhere, or it will be silently miscounted as older than
it is.

## Schema

Each file under `catalogues/` exports one object:

```js
export default {
  id: "getting-started",
  title: "Getting Started",
  info: {
    text:
      "An approachable cross-disciplinary introduction to clusters, bridges, and lenses."
  },
  entries: [
    {
      id: "energy-flow",
      reason:
        "Begin with a familiar system whose clusters and bridges are easy to observe."
    }
  ]
};
```

Required:

- `id`: a unique, URL-safe slug; `all`, `new`, and the `level-` and
  `domain-` prefixes are reserved (`isDerivedCatalogueId` in
  catalogueRegistry.js is the one rule every check shares);
- `title`: the player-facing catalogue name;
- `entries`: a nonempty array of canonical puzzle references.

Optional:

- `info`: the usual `{ text, link, extraLink }` information shape;
- `article`: a companion essay for the whole catalogue, the same
  `{ url, title?, summary?, estimatedMinutes? }` shape as a puzzle's
  `learningIntroduction.article`. See "Companion essay" below;
- `entries[].reason`: a short explanation of the editorial choice;
- `ordered`: a boolean, default `true`. Set `ordered: false` when a
  catalogue is a themed grouping without a deliberate sequence -- the
  All Puzzles list's "play the containing catalogue" nudge (see
  showPuzzleCatalogueSuggestion in overviewRenderer.js) drops its
  "play it in sequence" phrasing for these.

Entry order is always a light recommendation, never a lock or
prerequisite -- `ordered` only controls whether the UI *implies* a
sequence, not whether one is enforced.

A catalogue's own overview screen normally leads with an "All puzzles
in this catalogue" card linking to the flat, editorially-ordered list.
An *ordered* catalogue (the default -- see `ordered` above) skips that
card and shows its puzzles inline instead, always, regardless of how
many there are: an ordered catalogue's whole point is a sequence worth
taking in at a glance, and a card leading to a screen that would just
show the same list anyway is a redundant click. In practice ordered
catalogues also tend to be short, curated ones, so this rarely means a
long page -- but count isn't the gate; `ordered` is, deliberately, so
there's one flag to reason about instead of a threshold to explain. The
two synthetic catalogues (All Puzzles, New Puzzles) are excluded from
this even though they default to `ordered !== false` like everything
else -- neither has a real editorial sequence (see below), and All
Puzzles alone would mean inlining the entire collection.

An *unordered* catalogue (`ordered: false`) keeps the "All puzzles"
card -- with no sequence to show at a glance, the flat click-through
still makes sense. At or below `INLINE_PUZZLE_LIST_THRESHOLD` puzzles (7,
in `overviewRenderer.js`) *within a single category*, the "Browse by
subject" cards below it inline that category's puzzles the same way,
under a small heading instead of a card leading to its own screen --
this is unordered-only too: inlining a small category for an ordered
catalogue would one-click-promote whichever categories happened to be
small, with no regard for where those puzzles actually fall in the
sequence (this is exactly why the catalogue-level card is skipped
entirely for an ordered catalogue instead of applying the same
per-category logic there).
A catalogue whose partition is a single category inlines it regardless
of size: one card is a click that can only go one place. Judged on the
whole partition, not per domain group -- a multi-domain catalogue with
one category per domain still offers a real choice between cards. Today
this is what a single-category domain catalogue (Business & Management,
Communication & Media) is. See isSoleCategory in `overviewRenderer.js`.

When every category of an unordered catalogue inlines (all at or below
the threshold, or the sole category), the "All puzzles in this
catalogue" card is skipped too: `view=all` is category-grouped as well,
so it would lead to the same puzzles under the same headings already on
screen. See everyCategoryInlines in `overviewRenderer.js`. The route
itself still works by URL.

When the catalogue-level list is inlined (any ordered catalogue), the
"Browse by subject" section itself becomes "By subject": a plain-text
reference index (category name, then that category's puzzle titles,
joined by " · " rather than a comma -- several titles contain a comma
themselves, e.g. "Power Over, Power To" -- with any subcategory noted
in parentheses), not cards. Every puzzle is already listed once, above,
with a direct link -- a card that would just lead back to a subset of
the same puzzles has no navigation left to offer, only a categorization
to communicate. See renderSubjectSummary in overviewRenderer.js.

### Companion essay

`article` links an external essay that frames the collection: why these
puzzles belong together and in what order, which no single puzzle's lesson
can say. It renders as an essay card ("Read essay ↗", with the reading time
when set) at the top of the catalogue's overview, above its puzzles or child
catalogues. It sits beside `info`, never in place of it: `info.text` stays
the short blurb shown on Library cards, in search, and as the overview
subtitle. Leaf and meta catalogues both accept it.

The card is labelled "Essay". A puzzle's essay is labelled "Extended lesson"
instead when it continues an embedded lesson; a catalogue has no embedded
lesson to extend, so its essay frames the collection rather than continuing
a lesson.

`url` must be a full http(s) URL. Essays are typically published on the
lesson Ghost site. Edit the fields in the leaf catalogue studio
("Companion essay") or send `article` to `create_catalogue`,
`update_catalogue`, or `update_meta_catalogue`; an update that omits
`article` keeps the current one, and `null` removes it. A working copy may
hold a half-filled essay, but publishing refuses one without a valid URL.

Register a new file at the end of `catalogues/index.js`'s `CATALOGUES`
array -- see "New Puzzles" above for why append order matters, now that
the "New" badge relies on it too. Run `npm run validate`;
validation rejects missing or duplicate puzzle IDs, duplicate catalogue
IDs, invalid information values, empty reasons, the reserved `all`/`new`
IDs, and normalized ID collisions.

### Meta catalogues

`kind: "meta"` (optional; omitted means an ordinary catalogue, fully
backward-compatible) turns `entries` into references to other catalogues
instead of puzzles -- a curated grouping of catalogues, one level deep only
(a meta catalogue's entries must themselves be ordinary catalogues;
`npm run validate` enforces this, along with no duplicates and no
self-reference). It renders as just another card on the Library screen;
clicking it reuses the same card-list screen, scoped to its children,
instead of the usual category-partitioned puzzle list. Its own progress and
puzzle count are the deduped union of every child's puzzles, computed fresh
at render time, not stored.

A catalogue nested under a meta catalogue is suppressed from the flat
top-level Library list by default, to keep that screen from growing one
card per catalogue indefinitely -- it's still fully reachable through its
meta parent, by direct URL, and by the Library search box (which matches
catalogue titles and descriptions, including nested ones). Set
`showInLibrary: true` on a nested catalogue to keep it listed at both
levels.

Author them in D1 at `/admin/catalogues/<id>`. MCP `create_catalogue` /
`update_catalogue` still do not accept `kind: "meta"`. No JSON-LD
interchange support yet.

#### `relatedCatalogues` ("see also")

Optional, meta catalogues only. Same `{ info?, entries: [{ id, reason? }] }`
shape as a puzzle's `relatedPuzzles` (see AUTHORING.md), but pointing at
other catalogues instead of other puzzles -- for a catalogue that's related
in spirit but doesn't fit the meta's primary sequence in `entries` (a leaf
catalogue built around a different theme that happens to share ground with
this one, say). Unlike `entries`, this is not nesting: a related catalogue
isn't suppressed from the flat Library list, gets no breadcrumb segment,
and (unlike `entries`, which is capped at ordinary catalogues one level
deep) may itself be a meta catalogue. `info` is optional set-level framing
for when several related catalogues share one connective thread -- same as
`relatedPuzzles.info`, skip it for a single entry and let that entry's own
`reason` carry the explanation instead of repeating boilerplate ("related,
but outside the sequence") that the "See also" heading already conveys.
Validation rejects an id already present in `entries`, a self-reference,
duplicates, and an id that doesn't
resolve to a registered catalogue.

Renders as a "See also" section below the meta catalogue's own card list --
real, clickable catalogue cards, not descriptive text, and visually
separate from `entries` so it doesn't read as a fifth member of the
sequence. Same runtime/local-only caveat as `kind: "meta"` above: no JSON-LD
interchange support yet.

## Category partitioning

Catalogue files do not repeat category membership. Each selected
puzzle's canonical `category` value supplies that partition.

Consequently, category names and counts are catalogue-relative. Science
may contain three puzzles in Getting Started and four in All Puzzles
without either catalogue owning a second category definition.

## URLs

Supported catalogue routes are:

```text
?library
?catalogue=getting-started
?catalogue=getting-started&view=all
?catalogue=getting-started&category=science
?puzzle=energy-flow&catalogue=getting-started
?puzzle=energy-flow&catalogue=getting-started&category=science
```

`view=all` is the catalogue's editorially ordered puzzle list. The
catalogue overview itself remains the subject-partition screen.

Legacy `?puzzle=`, `?category=`, `?puzzles=`, `moves`, `solved`, and
`mode` forms remain supported. A direct puzzle URL has neutral All
Puzzles context. If a puzzle URL names a catalogue that does not contain
it, the puzzle still opens but the invalid association is dropped.

An invalid explicit catalogue opens the Library. A bare root visit opens the
Library as the main landing page. Stale or unrecognized parameterized routes
still use the existing live showcase or remembered-next fallback.

The global header picker contains category, registered subcategory, and
catalogue landing pages rather than every individual puzzle. Category and
subcategory choices open the standard All Puzzles Library routes. Every real
ordinary catalogue appears in the "Catalogues" group, while meta catalogues
appear under "Catalogue collections" with a `◈` marker that remains visible
when the select is closed. Library/All Puzzles/New Puzzles are synthetic and
aren't listed. Every option jumps straight to that catalogue's overview.

Its selection stays in sync with whichever category, subcategory, or curated
catalogue is currently being browsed and resets to the placeholder on puzzle,
Library, and Related screens. See syncPickerToContext in
game.js and appNavigation.js's setContext, the single choke point every
route change passes through.

## History and sharing

Library, catalogue, category, and puzzle navigation use
`history.pushState`; Back and Forward therefore traverse the actual
hierarchy. One-time `moves` and `solved` values are replayed only during
initial bootstrap, never again during `popstate`.

Catalogue and catalogue-category overview Share buttons reproduce their
current filtered views. Puzzle Share links include a valid curated
catalogue (and originating category when available). Direct or All
Puzzles shares omit `catalogue=all` to keep their existing compact form.

## Progress

Catalogue progress is computed at render time:

```text
canonical member puzzles with a completed player session
---------------------------------------------------------
total canonical member puzzles
```

There are no catalogue-specific session keys, completion thresholds,
scores, or locks. Lens puzzles use the existing player-session meaning
of completion: their map and lens sequence must be complete.

## Editorial guidance

Use a catalogue when the selection itself communicates a useful
audience, theme, or learning purpose. Do not use it as:

- another name for an academic category;
- a prerequisite pathway or locked sequence;
- a copy of a puzzle with catalogue-specific wording;
- a replacement for a small, conceptual related-puzzle recommendation.

A future pathway could add sequence, prerequisites, or milestones. This
first catalogue layer deliberately does not.
