# Hosted MCP authoring

Remote authoring is the LAN server's `/mcp`, behind Cloudflare Access.
Stdio uses the same workspace. The authoring Worker remains only as the
deploy that answers `/mcp` and `/admin` with 410 after
`npm run mcp:hosted:release`. Until that release, the previous Worker still
serves `https://concept-clusters-authoring.jmajerus.workers.dev/mcp`.

For instructions on connecting leading chat clients, CLIs, agent platforms,
and model APIs, see
[Connecting AI clients to the hosted MCP server](MCP-CLIENTS.md).

```text
Local stdio MCP ── working copies (Postgres when AUTHORING_DATABASE_URL is set)
Remote HTTP MCP  ── the same working copies, through the LAN /mcp server
Human Publish ── published D1 (what the player reads) ── Cue + Freeze ── git snapshot
```

The lifecycle boundary is intentional. Working copies are the authoring
record. Published D1 is what play reads. A puzzle publish upserts that row.
Sending the same document again leaves the revision and any freeze cue
unchanged. Git Freeze is a snapshot of the published row, used when the
static fingerprints still match. Git-to-D1 seeding is an explicit
bootstrap/import operation; MCP never silently falls back to Git or seeds a
missing row while answering a read. An MCP working copy is created by
`create_puzzle_draft`, optionally with `seed_from_published`, but that option
requires the puzzle already to have a published D1 row.

A draft is one mutable row: an integer `revision` is an optimistic-concurrency
token for multi-pass saves (`expected_revision` on `save_puzzle_draft`), not a
ledger of old documents. Postgres holds the working copy when
`AUTHORING_DATABASE_URL` is set; D1 holds it otherwise. D1 always holds the
published row. Cue and Freeze copy a published snapshot into git.

A Postgres draft write is one transaction. If the connection drops, the
server rereads `revision` and `content_hash` once before the caller retries.
The older D1 lost-response recovery stays on the D1 path until this Postgres
path has been quiet.

A completed agent review stores its event with the working copies and sets
`last_agent_reviewed_at` on the published D1 row. An unpublished puzzle has
no such row, so `record_agent_puzzle_review` with the default action
`complete` returns `Unknown puzzle: <id>`. Issue actions do not need a
published row.

A new topic puzzle starts from a concept inventory
(`get_workflow_guidance` with `topic: "puzzle-inventory"`, then
`check_puzzle_inventory`). An agent may then compose the entire simplified
puzzle and store it in one `create_puzzle_draft` call. The server does not
enforce the inventory: guidance/schema phases are optional aids, not
server-side gates, and draft create/save have no approval token. A client may
still require a human confirmation for any state-changing MCP call; that is a
client policy (for example, Claude Web’s), outside the server’s control.
`save_puzzle_draft` does not publish a puzzle. A person publishes the working
copy, and that publish is what players see. `publish_to_authoring` remains on
category, catalogue, and shelf-reassignment writes, and those publishes are
live on the player. Cue and Freeze snapshot git.

`document` is the simplified format
([SIMPLIFIED-PUZZLE-FORMAT.md](./SIMPLIFIED-PUZZLE-FORMAT.md)) -- the only
supported authoring shape. A document with a top-level `@context` belongs to
the explicit JSON-LD interchange tools ([JSON-LD.md](./JSON-LD.md)) and is not
accepted by current draft writes. A simplified draft saved with input that
doesn't yet validate is stored exactly as given, not rejected -- consistent
with drafts generally being allowed to stay temporarily invalid between saves.
JSON-LD is rejected rather than stored in that fallback path.

Puzzle `category`, `categories[]`, and `subcategories` keys are stable
category ids; category titles are display metadata. MCP draft reads return
those canonical ids as well. Legacy title references are converted at the
authoring boundary for compatibility, but new clients should always send ids.

The MCP resource
`concept-clusters://schemas/simplified-puzzle-v1` exposes the complete,
versioned JSON Schema for simplified input. Clients that do not inspect MCP
resources can call `get_authoring_schema` for the same schema as structured
tool output. The `document` parameters on draft-write tools remain
deliberately permissive so incomplete drafts can still be stored; clients
should use the schema resource or tool, rather than `tools/list` alone, to
discover nested authoring fields such as `bridges[].relationKind` and
`bridges[].direction`.
Bridge terms are ordinary authored concepts; there is no separate role field.
Puzzle `provenance`, the legacy lesson byline, and human-managed `creator`,
`license`, and `derivedFrom` fields are outside the MCP document schema. The
server preserves existing values and stamps a recognized MCP client where
possible; human editorial workflows handle corrections. They remain separate
from `provenance` internally; this boundary does not migrate them into a new
settings object. `language` remains optional agent-authored metadata. JSON-LD
remains available through the explicit interchange CLI, but current draft
inputs and D1 rows use the simplified shape directly. Repository-owned
timestamps, document revisions, hashes, status, and lesson-progress
fingerprints are generated or stored by infrastructure rather than supplied
by an agent.

The guidance and schema tools accept an optional `phase`: `core`, `review`,
`pedagogy`, `lesson`, `classification`, `publication`, or `complete`. They also accept the optional
authoring profile: `vocabulary-context` or `trivia-quiz`. An unprofiled
guidance response is profile-neutral. Supplying a profile selects that
profile's compact overview for `complete`, or only its focused brief for a
named phase; it does not append every profile's rules to generic guidance.
The profile selects guidance; omit `puzzleKind` for the default `topic-based`
kind and set it explicitly for `trivia-quiz` or `vocabulary-context`. It is
independent of taxonomy and lens mode, belongs to the existing `content`
domain, and creates no new storage projection. Draft reads and writes also
accept an optional
`domain`: `content`, `classification`, `pedagogy`, `lesson`, or the
backwards-compatible `complete` default. A focused domain is a real write
boundary, not just prose guidance:

- `domain: "content"` returns the core puzzle document and the shelf as read-only context.
- `domain: "classification"` returns `category`, `categories`, `subcategories`, `tags`, and `level`, plus id and title as read-only context.
- `domain: "pedagogy"` returns bridge relationship annotations, lenses, related puzzles, and language, plus a
  read-only `context` containing content and classification.
- `domain: "lesson"` returns `learningIntroduction` and any lesson-authored `info.citations`, plus a
  subject-only read-only `context` (id, title, `puzzleKind`, category, cluster names/facts/terms, bridge terms/facts/`relationKind`, and any board `info.citations`) with lenses omitted.
- `domain: "complete"` preserves the whole authored-content compatibility
  contract while protected metadata remains hidden and server-preserved.

Focused draft responses carry only `draftId`, `revision`, the selected domain,
and its document/context. Protected attribution/editorial values and system
metadata stay outside every agent document. Saves preserve those values,
materialize the complete document, and follow the same validation/publication
path. Write semantics differ by domain:

- Every focused save (`content`, `pedagogy`, `lesson`, or `classification`) is a
  [JSON Merge Patch (RFC 7396)](https://www.rfc-editor.org/rfc/rfc7396) over
  that domain's current projection. Omitted fields are kept, `null` removes a
  field, and objects merge recursively.
- Lists of identified items merge item by item, using the list semantics of
  a [Kubernetes strategic merge patch](https://kubernetes.io/docs/tasks/manage-kubernetes-objects/update-api-object-kubectl-patch/):

  | List | Merge key |
  |---|---|
  | `clusters` | `id`, or `name` when the entry has no id |
  | `bridges` (content and pedagogy) | `id`, or `term` when the entry has no id |
  | `lenses`, `lenses[].options`, `relatedPuzzles.entries` | `id` |
  | `info.citations` (content and lesson) | `url` when both entries have one, else `author` + `title` + `year` |

  An entry patches the item it names, an unknown key appends a new item, and
  items the patch leaves out are kept in place. `{ "id": "beta",
  "$patch": "delete" }` (or the matching `url` / `author` + `title` + `year` on
  `info.citations`) removes an item from that domain. A `{ "$patch": "replace" }` entry
  makes the rest of that list a whole replacement for that domain, which is also how to
  reorder. A pedagogy `bridges` entry carries only annotation fields; deleting
  it removes that bridge's annotations, not the bridge. Content and lesson each
  store their own `info.citations` entries on `content_json` and `lesson_json`,
  and read-time assembly unions them into the puzzle bibliography (raising
  `citation-union-conflict` or `citation-union-ambiguity` in `validation.flags`
  when both domains disagree on a field or cite a near-matching duplicate).
- Every other list (`seeds`, `floatingTerms`, `terms`, `tags`, `categories`,
  links, lens `targets`) replaces whole, as in RFC 7396. `$patch` is rejected
  anywhere else outside a keyed list.
- When a content patch moves a term off a cluster, that term's `termInfo`
  note is removed too, unless the same patch sets it.
- A `complete` save replaces the whole agent-authored document.

Every focused save response carries two reports:

- `cleared`: everything the save removed, as paths. Fields appear by name
  (`info.citations`), list items by id, term, name, or value
  (`clusters[beta]`, `clusters[alpha].seeds[two]`, `tags[book]`), and fields
  inside kept items by both (`bridges[shared].idealTerms`).
- `kept`: keyed items left in place although the patch named most of their
  list (more than half, with none marked). That shape usually means an agent
  expected omission to delete; the response message says how to remove them.

An agent can confirm what a write changed instead of inferring it. The legacy
human-owned `learningIntroduction.credit` is not exposed and is preserved when
its introduction remains present.
`repair: true` is accepted for complete or content saves, not classification, pedagogy, or lesson saves,
because it repairs content-domain fields. The save still requires
`expected_revision`.

The smaller guidance/schema responses support progressive authoring over one
accumulating draft:

1. `core` establishes identity, clusters, terms, facts, bridges, info,
   verified links, and citations. Record the exact citation object
   `{ title, author?, publisher?, year?, pages?, url? }` when research finds a
   source rather than attempting to rediscover it later.
2. `review` checks ambiguity, redundancy, seed quality, bridge necessity,
   sources, and optional relationship
   fields such as `relationKind`, `direction`, and `idealTerms`.
3. `pedagogy` owns bridge annotations and lenses.
4. `lesson` owns `learningIntroduction` and merges lesson or quotation sources
   into `info.citations` (`domain=lesson`), leaving lenses untouched.
5. `classification` sets the shelf: primary category, full membership,
   subcategory placement, tags, and level. Get and save that projection with
   `domain=classification`. Leave level unset unless it matches that
   category's existing ceiling. Add a tag only for a search word the title,
   category, citations, subcategories, and board terms do not already cover.
6. `publication` adds related puzzles and language. Attribution and
   rights metadata stay protected and are not part of the agent schema.

For `profile: "vocabulary-context"`, the core pass treats clusters as tight
synonym or near-synonym neighborhoods, the review pass tests the nearest
substitutions for one best contextual fit, and the pedagogy pass authors
natural single-blank lenses that teach usage distinctions rather than simple
matching. Close relatedness is intentional; unresolved equal answers are not.
The profile covers content and pedagogy together, so it does not replace
either focused write domain. Homonym or homograph bridges remain an optional
pattern rather than the profile's template, and `preSolve` remains a
per-puzzle judgment.

For `profile: "trivia-quiz"`, clusters, board terms, and quiz lenses are
co-designed: groups supply meaningful scope, evidence, or comparison frames
for factual questions about the curated material. `lensMode: "quiz"` is the
normal form; `preSolve` is still a per-puzzle choice when clustering is either
obvious or worth preserving as a challenge. The domain-less `Trivia` category
is the current browse convention for cross-disciplinary material, not the
profile selector; the profile can be used with a disciplinary category.

Before every later pass, call `get_puzzle_draft`, edit the latest document or
selected domain, and send only the fields the pass changes. Focused `get_authoring_schema`
responses bind pure phases to a write `domain` (`core` → `content`;
`classification` → `classification`; `pedagogy` / `publication` → `pedagogy`; `lesson` → `lesson`);
`review` omits `domain` because it mixes content inspection with pedagogy
bridge annotations. A phase schema is a
focused field projection, not a standalone replacement schema or an independent
validator; the complete schema resource remains canonical. Phases can be
revisited in any order when their concern needs further work; they are not
one-way lifecycle gates.

## What is implemented

The LAN `/mcp` server uses Cloudflare's stateless `createMcpHandler()` with
Streamable HTTP. It accepts current MCP requests through the
handler's stateless compatibility lane; it does not create MCP Durable Objects
or retain protocol sessions. A browser GET after Access login receives
`Method not allowed`; clients must POST.

The tools are:

| Area | Tools |
|---|---|
| Published content | `list_puzzles`, `search_puzzles`, `list_categories`, `get_category`, `get_puzzle`, `get_catalogue`, `list_catalogues`, `get_authoring_guidance`, `get_authoring_schema`, `get_workflow_guidance`, `check_puzzle_inventory` |
| Drafts | `create_puzzle_draft`, `get_puzzle_draft`, `save_puzzle_draft`, `reassign_puzzle_classifications`, `list_puzzle_drafts`, `delete_puzzle_draft` |
| Review | `validate_puzzle_draft`, `preview_catalogue_creation`, `preview_update_catalogue` |
| Subject copy and catalogues | `update_subject_copy`, `create_catalogue`, `update_catalogue`, `update_meta_catalogue` |
| LAN reference pilot | `plan_puzzle_references` (read-only), `file_zotero_reference` (explicit Zotero collection and Postgres mirror write) |
| LAN essays | `save_essay` (keep an essay's IASP source and render it to a Ghost draft), `get_essay` (read-only); see [DEVELOPMENT.md](DEVELOPMENT.md#essays-linked-from-ghost) |

Published puzzles, the authoring guidance, and the simplified-puzzle v1 schema
are also available as MCP resources. There is deliberately no arbitrary
filesystem, Git, SQL, or shell tool, and no operation that writes directly to
the base branch.

These tools, their input schemas, result shapes, resources, and server
instructions come from the same registration factory used by local stdio MCP.
The reference pilot tools register only in a Postgres-backed workspace, over
both stdio and HTTP (including the tunnel). Refresh the derived
published-citation coverage index with
`npm run authoring:citations:refresh-usage` after applying the Postgres
migrations; `npm run authoring:citations:sync-zotero` first mirrors works
already filed directly in the curated Zotero collection. The HTTP surface
otherwise differs only in transport, authentication, and analytics.
Neither surface exposes checkout installation any more (`preview_import` /
`install_puzzle` were removed as cross-purposed with D1 being the source of
truth); Admin Freeze is the only thing that writes the checkout.

The MCP endpoint is tool-only: it has no visual editor, buttons, page
navigation, or Cue/Freeze operation. `save_puzzle_draft` writes the working
copy only. Hosted authoring has no git checkout and does not write the base
branch; this repo does not auto-deploy the player-facing Worker on push. Only
LAN Freeze writes git and opens the release pull request; merging that pull
request stays a separate human action. The player already reads the published
D1 row, so Freeze updates the git snapshot rather than the first moment a
puzzle can be played.

`list_categories` and `get_category` read the category editor's D1 working
copies and published rows, with D1 puzzle rows used only for puzzle counts and
membership. A published D1 category document is the registration event and is
authoritative even when no puzzle references it yet. Their summaries include
slugs, puzzle counts, and configured subcategories. Never use
`puzzles/categories.js` or another Git checkout to decide whether a live
category exists. An unresolved category string found in a published D1 puzzle
may still be shown for repair, but it is explicitly `registered: false` until
the category document is published.

A new category or subcategory is copied into terminology-mcp's `cc-subjects`
from a reference vocabulary: `search_terms` with `excludeScheme: cc-subjects`,
then `propose_term` with that hit as `source`. The subjects subscriber
publishes it here, normally within a minute, before puzzles reference it. Set the puzzle document's `category` to
that category's stable id. `update_subject_copy` writes a subject's blurb and
links. It, `create_catalogue`, `update_catalogue`, and `update_meta_catalogue` accept
`publish_to_authoring: true` to publish that valid working copy onto the
player in the same call. `save_puzzle_draft` does not.
`reassign_puzzle_classifications` accepts the flag and publishes the shelf
onto the live puzzle, leaving the rest of that published document in place.

`create_catalogue` / `preview_catalogue_creation` and their update
counterparts `update_catalogue` / `preview_update_catalogue` use published D1
puzzle ids and catalogue rows. Import or publish the needed D1 rows before
linking a catalogue; the MCP endpoint does not consult the Git checkout for
membership validation.
`update_catalogue` sends the catalogue's whole
`{id, title, info, entries}` document, not a single-entry patch: it
replaces the entries list wholesale, so an omitted existing entry is
removed and the caller controls ordering directly, the same way replacing
a puzzle document replaces its whole canonical file. `update_meta_catalogue`
is the separate, update-only D1-working-copy path for existing meta catalogues:
it accepts their complete `kind: "meta"` document, where entries are existing
non-meta catalogue ids. It neither creates nor deletes meta catalogues and
does not open a pull request.

Semantic review and revision proposals do not require additional MCP tools.
The connected model can compose them from `get_puzzle_draft`,
`validate_puzzle_draft`, and `get_authoring_guidance`; `save_puzzle_draft`
remains the deliberate boundary for overwriting the draft's document.

## Where the rows live

With `AUTHORING_DATABASE_URL` set, the working-copy tables below live in
Postgres (`postgres/migrations/`). D1 keeps `published_documents` and
`published_document_revisions`, and it keeps a mirrored `site_settings` row
because public play reads D1. Each site-settings write updates Postgres and
then upserts that mirror. Without the URL, the working-copy tables remain in
D1. The tracked D1 migrations still create:

- `puzzle_drafts` for owner, status, current materialized document, revision
  (OCC token), content hash, last validation result, the optional confirmed
  layout document for unpublished play, and the persisted `content_json`,
  `classification_json`, `pedagogy_json`, `lesson_json`, and protected
  `provenance_json` and `administration_json` projections (`0019_authoring_domains`,
  `0028_classification_domain`, `0031_administration_domain`, `0038_lesson_domain`). Focused domain saves update the selected
  projection and set `document_stale` (migration `0024_document_stale`) without
  rewriting the materialized `document` cache; validate and publish rematerialize.
  Layout storage comes from `0022_puzzle_draft_star_layout.sql` plus the
  generic-column rename in `0023_rename_layout_json.sql`; and
- `puzzle_draft_history` for the capped previous-working-copy stack used by
  revert operations; and
- `content_drafts` for owner-scoped catalogue and category working copies; and
- `published_documents` plus `published_document_revisions` for the shared
  live document of each puzzle, catalogue, or category id. Puzzle rows also
  carry the confirmed mode-neutral layout document copied from a draft at
  Publish in `layout_json` (`0021_puzzle_star_layout.sql` created the original
  column and `0023_rename_layout_json.sql` gives it its generic name); and
- `draft_assistance_stamps` for append-only MCP assistance audit (scope, role,
  date, client system); this detail is not part of the puzzle document.

`save_puzzle_draft` requires `expected_revision` matching the draft's current
generation (from `get_puzzle_draft` / `create_puzzle_draft` / `list_puzzle_drafts`).
A matching complete save replaces the current document; a matching focused
save merge-patches only the selected domain, reassembles the complete
document, and then bumps the integer. A stale token fails closed. `tools/save-working-draft.mjs`
reads `working/<id>.json` and submits `--expected-revision` (or the recorded
`working/<id>.revision` baseline). It does not write when that baseline is
stale or the draft does not exist, and it does not substitute the current
revision. Distinct saves push the
previous working copy onto a
capped history stack (`puzzle_draft_history`). A revert operation pops one save at
a time. `save_puzzle_draft` does not publish. A person publishes the working
copy after review. `create_puzzle_draft` does not publish either.

`delete_puzzle_draft` removes a draft's row outright, for cleaning up an
abandoned or test draft.

When a category has been renamed, the one-time corpus repair is run from the
authoring checkout with `npm run content:propagate-category-renames` (dry-run)
and then `--apply` after the report is reviewed. It updates revisioned D1
rows (including their persisted domain projections), leaves historical
`previousTitles` and draft undo history intact, and
reports Git files for the normal Freeze PR rather than editing production
source directly. See [Category rename propagation](dev-briefs/category-rename-propagation.md).

Draft access is always filtered by the authenticated Access subject. The
application limits hosted draft documents to 1,250,000 bytes, leaving useful
headroom below D1's two-megabyte value and row limit. Binary or unusually
large instructional assets belong in R2 or the repository, not a draft row.

## Human publication boundary

Puzzle MCP calls end at draft creation, saving, and validation. The endpoint
has no visual review surface, page navigation, or Cue/Freeze operation.
Category, catalogue, and shelf publishes with `publish_to_authoring` are live
on the player. A puzzle publish is a human action on the draft page.

The separate HTML authoring workflow, including review controls and list
navigation, is documented in [AUTHORING.md](AUTHORING.md) and
[CATALOGUES.md](CATALOGUES.md). The hosted Worker has no git working tree, so
only LAN Freeze can prepare a release snapshot; merging remains a separate
GitHub action.

## Authoring activity

Every tool call writes one Analytics Engine data point to the `ANALYTICS`
binding (dataset `concept_clusters_authoring_events`), a separate dataset
from the player-facing game Worker's `concept_clusters_events` — same
reasoning as keeping this a separate Worker: different audience, different
risk profile. The wrapper lives in `modules/hostedMcpAuthoringServer.js`
(`track()`), applied uniformly around every registered tool from the outside,
so instrumenting a new tool needs no changes to that tool's own handler.

This is deliberately just a call counter for `mcp_tool_call`, not usage
analytics in the fuller sense: schema (one event type, `mcp_tool_call`) is
`blob1` = event name,
`blob2` = tool name; `blob3` = the requested phase for
`get_authoring_schema`/`get_authoring_guidance` only (omitted phase is recorded
as `complete`); `blob4` = target kind (`puzzle`, `catalogue`, `publication`,
`category`, or `global`); `double1` = 1 (count column). `index1` is the stable
target identifier: puzzle/draft id, catalogue id, publication-request id for
review-only operations, category name, or `global` when the call has no object.
The phase dimension measures retrieval of a phase response, not whether the
agent subsequently followed it or changed a draft. Stable identifiers are used
instead of display titles so analytics remain continuous across title changes.
No actor, outcome, or duration. Per-author and friction/funnel breakdowns
were considered and dropped — at this project's actual scale (one owner
alternating AI/human edits, low call volume) they'd measure a multi-author
audience and a drop-off funnel that don't exist, and a failing tool is
something a person watches happen in the same chat, not something that
needs a dashboard to surface. What's left is the one question that's
actually answerable at this scale: which endpoints get used, and roughly
how often relative to each other. A missing binding or a write failure is a
silent no-op — telemetry must never break an authoring call, matching the
fire-and-forget convention in `modules/analyticsClient.js` and `src/worker.js`.

Successful MCP assistance stamps on `create_puzzle_draft` / `save_puzzle_draft`
also write `authoring_assistance_stamp` rows (`blob1` = event name,
`blob2` = tool, `blob3` = client system, `blob4` = role, `blob5` =
comma-separated scopes, `blob6` = date; `index1` = draft id). That preserves
scope/role/date audit detail outside stored drafts. The full record is in D1
table `draft_assistance_stamps` — see
`docs/MCP-CLIENT-PROBES.md`.

`src/admin.js` queries this dataset (same `ACCOUNT_ID`/`API_TOKEN` as the
game Worker's dashboard — reads don't need their own binding) for call counts
by tool, a separate schema/guidance phase breakdown, and activity grouped by
target object, all over the last 30 days. Analytics Engine accepts the
additional blob columns and changed index meaning without a migration. The
object query requires the new target-kind blob, so historical rows whose index
held the tool name are not misreported as objects; older phase rows remain
visible as `legacy (pre-phase)`.

## Local development

The sections below keep the Worker release path. `npm run mcp:hosted:release`
is what makes the deployed Worker answer `/mcp` with 410. Day-to-day remote
MCP is the LAN server, and day-to-day local MCP is stdio.

This section is the **hosted** authoring Worker running on your machine via
Wrangler. It is not the stdio MCP (`npm run mcp` / `mcp:stdio`) that Cursor
and Gemini CLI launch.

Install dependencies, apply the migration to Wrangler's local D1 database,
and start the authoring Worker:

```sh
npm install
npm run authoring:d1:migrate:local
npm run mcp:hosted:dev
```

The endpoint is `http://localhost:8788/mcp`. Localhost alone may use the
explicit `AUTHORING_DEV_SUBJECT` from `wrangler.authoring.jsonc`, so MCP
Inspector can connect without an external OAuth round trip. That bypass cannot
activate on a non-local hostname.

For local publication calls, put `GITHUB_TOKEN` in the ignored `.dev.vars`
file. Discovery, draft, and validation tools can still run without making a
GitHub request.

Run the Worker-specific verification with:

```sh
npm run mcp:hosted:types
npm run typecheck:worker
npm run test:worker
npx wrangler deploy --dry-run -c wrangler.authoring.jsonc
```

The Vitest suite runs inside workerd with an isolated D1 binding and applies
the tracked migrations before each test file.

## Cloudflare Access setup

Do not deploy this write-capable endpoint as a public MCP server.

Unlike D1, the `ANALYTICS` Analytics Engine dataset needs no separate create
step — `analytics_engine_datasets` in `wrangler.authoring.jsonc` is enough;
Cloudflare provisions the dataset on first `writeDataPoint()` call.

1. Create the authoring D1 database and update its binding in the isolated
   configuration:

   ```sh
   npx wrangler d1 create concept-clusters-authoring \
     --binding AUTHORING_DB --update-config \
     -c wrangler.authoring.jsonc
   ```

2. Create an Access application for the authoring hostname and restrict it to
   the intended author identity. For MCP clients, configure Cloudflare's MCP
   Managed OAuth/AI Controls flow for that application.
3. Create a fine-grained GitHub personal access token scoped only to
   `jmajerus/concept-clusters`, with **Contents: read and write** and **Pull
   requests: read and write**. It does not need Administration, Actions, or
   Workflows permission. A GitHub App installation token can replace this
   bootstrap credential later without changing the publication boundary.
4. Store it as an encrypted Worker secret, never in the repository:

   ```sh
   npx wrangler secret put GITHUB_TOKEN -c wrangler.authoring.jsonc
   ```

5. In `wrangler.authoring.jsonc`, verify:

   - `AUTHORING_HOSTNAME` with the exact public Worker/custom hostname;
   - `TEAM_DOMAIN` with the full `https://<team>.cloudflareaccess.com` URL; and
   - `POLICY_AUD` with the Access application's audience tag;
   - `GITHUB_OWNER` and `GITHUB_REPOSITORY` with the publication repository;
   - `GITHUB_BASE_BRANCH` with the protected review target.

   These are identifiers, not credentials. OAuth client secrets, GitHub
   tokens must use Wrangler secrets and must never be committed.
6. Release the authoring service, then test through MCP Inspector or another
   OAuth-capable client. The release applies every pending D1 migration first
   and deploys the Worker only if migration succeeds:

   ```sh
   npm run mcp:hosted:release
   ```

The Worker independently verifies every `Cf-Access-Jwt-Assertion` against the
team's rotating remote JWK set, issuer, and application audience before it
constructs the MCP server or D1 repository. The Access subject becomes the
draft owner. Missing or invalid tokens fail closed.

## Why this is a separate Worker

[`wrangler.authoring.jsonc`](../wrangler.authoring.jsonc) deploys
`concept-clusters-authoring` independently of the player Worker. The authoring
service has D1, authentication, write-capable tools, MCP dependencies, and a
different risk profile; none of those bindings or routes are added to the
public game Worker.

Durable Objects are deferred until the visual portal needs live simultaneous
editing. Today a draft has a single owner alternating between AI and human
edits. Draft saves use `expected_revision` so a stale multi-pass write cannot
clobber a newer one; publication history still lives in pull-request commits.

## Pull-request review

Freeze's release pull request is the only one this Worker's content
eventually reaches GitHub through. The Content validation workflow runs
structural `npm run validate`, canonical `content:check`, and the authoring
Worker unit suite against it; it does **not** run the full Playwright
browser suite (`npm run test:extended`) on every pull request. Merging
remains a deliberate GitHub review action; neither an MCP tool nor the
Worker can merge a pull request or update `main`.

A future optional MCP diagnostic tool could invoke repository checks
on demand (validate, targeted content:check, `npm run test:quick` or `npm test`, and optionally
`npm run test:extended`) when
an authoring session hits errors; until then, run those commands locally.

## Continuous deployment

`list_puzzles`, `get_puzzle`, `list_catalogues`, and `get_catalogue` read
`contentService`, which imports `puzzles/index.js` and `catalogues/index.js`
as static ES modules — a snapshot bundled into the Worker at `wrangler
deploy` time. Merging to `main` never refreshes that snapshot by itself.
(`create_catalogue`, `preview_catalogue_creation`, and draft validation don't
have this problem — they resolve puzzle and catalogue ids against the live
GitHub base branch instead, so recently merged puzzles are usable through
those tools immediately, before any redeploy. `update_catalogue` and
`preview_update_catalogue` only get half of that: the entries you submit
resolve against the live GitHub base branch the same way, but which
catalogue ids exist, and their `kind`, still comes from the Worker-bundled
snapshot -- so a catalogue itself needs a redeploy after its own
`create_catalogue` PR merges before `update_catalogue` can find it. In
practice this rarely matters for the catalogue-created-ahead-of-a-puzzle
case: the catalogue is usually created (and its PR merged, redeploying the
snapshot) well before someone comes back to add the puzzle it was waiting
on.)

The [Deploy authoring worker](../.github/workflows/deploy-authoring-worker.yml)
workflow closes that gap: it runs `npm run mcp:hosted:release` on every push
to `main` that touches `puzzles/`, `catalogues/`, `content/`, `modules/`, the
authoring Worker/configuration, or `d1/migrations/`. The release applies
pending D1 migrations before deploying the Worker and stops without deploying
if migration fails. This prevents a new Worker revision from querying columns
that production has not created yet.

It requires two repository secrets:

- `CLOUDFLARE_API_TOKEN` — a **new** token scoped to this Worker and database
  (**Account.Workers Scripts: Edit** and **Account.D1: Edit**; nothing
  broader). Do not reuse or
  widen the analytics-read token used elsewhere in this project.
- `CLOUDFLARE_ACCOUNT_ID` — from the Cloudflare dashboard URL or
  `npx wrangler whoami`; not secret, but kept alongside the token rather
  than hardcoded in `wrangler.authoring.jsonc`.

Add both under Settings → Secrets and variables → Actions before merging any PR
that changes `puzzles/`, `catalogues/`, `content/`, `modules/`, or the authoring
worker, or the workflow will fail closed with an auth error rather than deploy
with excess permission.

[Sync MCP portal](../.github/workflows/sync-mcp-portal.yml) is separate. The MCP
status-bar menu runs it when a LAN restart changed the tool list, and the job
copies that server's tool list into the portal. Clients still keep their own
copies: refresh the client tool list after this job, then start a new
conversation
([Refreshing a changed tool list](MCP-CLIENTS.md#refreshing-a-changed-tool-list)).
It reuses `CLOUDFLARE_ACCOUNT_ID`
and needs its own token:

- `CLOUDFLARE_MCP_PORTAL_TOKEN` — **MCP Portals Read** and **MCP Portals Write**
  on this account. Do not add that permission to `CLOUDFLARE_API_TOKEN`.
- `MCP_PORTAL_ORIGIN_HOST` (an Actions **variable**, not a secret) — the LAN
  authoring server's public host, such as `cc-authoring.example.org`. The job
  syncs the one portal server whose `/mcp` endpoint is on that host.
