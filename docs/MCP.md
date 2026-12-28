# MCP authoring servers

Concept Clusters exposes the same AI-assisted authoring contract over local
stdio and hosted Streamable HTTP. Both surfaces provide published-content
discovery, progressive guidance and schemas, durable drafts, semantic
validation, and catalogue and category authoring. Neither surface writes
git or GitHub directly -- that is Admin Freeze, on the LAN authoring
checkout only.

Published puzzles, catalogues, and categories, and the live taxonomy, are D1
rows. Unpublished working copies live in Postgres on the LAN when
`AUTHORING_DATABASE_URL` is set, and in that same D1 database when it is not.
Git is an explicit bootstrap/Freeze-import source only; it is never a
silent fallback for `list_*`, `search_puzzles`, `get_*`, resources, validation
membership, or `seed_from_published`.

`document` uses the simplified schema described in
[SIMPLIFIED-PUZZLE-FORMAT.md](./SIMPLIFIED-PUZZLE-FORMAT.md). JSON-LD is an
interchange format, not an authoring or draft-storage format.

Puzzle `category`, `categories[]`, and `subcategories` keys are stable
category ids; category titles are display metadata. MCP draft reads return
those canonical ids as well. The server still reads legacy title references
while the corpus migration is being rolled out, but new clients should always
send ids.

The MCP resource
`concept-clusters://schemas/simplified-puzzle-v1` is the complete,
versioned JSON Schema for simplified input. Clients that do not inspect MCP
resources can call `get_authoring_schema` for the same schema as structured
tool output. With no arguments, that tool and `get_authoring_guidance` retain
their complete no-phase responses. Passing `phase: "core"`,
`"review"`, `"pedagogy"`, `"lesson"`, `"classification"`, or `"publication"` returns a much smaller working
projection for that pass. A projection is not a standalone format: apply it to
one accumulating draft and preserve fields from every earlier pass.
Draft-write tool schemas intentionally leave `document` permissive so
temporarily invalid simplified drafts remain writable; that permissiveness
should not be mistaken for the absence of a field contract.
Bridge terms have no separate pedagogical-role field; describe their
relationship in `fact`, optional `info`, and (when useful) `relationKind`.
Puzzle `provenance`, the legacy lesson byline, and human-managed `creator`,
`license`, and `derivedFrom` fields are outside the MCP document schema. The
server preserves existing values and stamps a recognized MCP client where
possible; human editorial workflows handle corrections. These fields remain
separate from `provenance` internally; this boundary does not migrate them into
a new provenance settings object. `language` remains optional agent-authored
metadata. JSON-LD is an explicit interchange format, not part of the active
authoring schema or draft storage path. Repository-owned timestamps, document
revisions, hashes, status, and lesson-progress fingerprints are supplied by
infrastructure and are not fields an agent has to author.

`get_puzzle_draft` with `domain: "construction"` returns the concept inventory
a puzzle was made from and the terms its board dropped, added, or moved. No
save accepts that domain; see
[STORAGE-DOMAINS.md](STORAGE-DOMAINS.md#the-construction-domain).

For smaller authoring payloads, `get_puzzle_draft` and
`save_puzzle_draft` accept `domain: "content"`, `domain: "classification"`, `domain: "pedagogy"`, or `domain: "lesson"`.
Shelf placement (`category`, `categories`, `subcategories`, `tags`, and
`level`) is `domain: "classification"`. `reassign_puzzle_classifications`
writes category membership for many puzzles in one call and keeps existing
tags and level. With `publish_to_authoring: true` it publishes that shelf
onto the live puzzle and leaves the rest of the published document in place.
Content is the core puzzle write surface. Classification is the shelf.
Pedagogy owns bridge relationship annotations, lenses, related puzzles, and
language, and includes content and classification as read-only `context`.
Lesson owns `learningIntroduction` and merges bibliography entries into
`info.citations`, with subject-only read-only `context` (clusters, bridge
facts, and `relationKind`, with lenses withheld). Focused responses omit protected attribution/editorial metadata
and system metadata, retaining only the draft id and revision needed for the
next save. The complete-document compatibility path also omits protected
fields and preserves them on save.

## How guidance reaches an agent

The server does not load either authoring document into every conversation. Its initial
MCP instructions are a routing layer, not a gated workflow. An agent may
research and compose a complete simplified `document`, then call
`create_puzzle_draft` exactly once to store the whole puzzle. It does not need
to call a guidance/schema tool first and does not need a server-side approval
token to create or save a draft.

When a client benefits from smaller focused material, it can instead use the
progressive route:

1. `get_authoring_guidance({ phase: "core" })` supplies the design judgment
   and research concerns needed to establish the puzzle.
2. `get_authoring_schema({ phase: "core" })` supplies the corresponding field
   projection. It is generated from the complete simplified-puzzle schema.
   Call steps 1 and 2 **sequentially** on local stdio — some hosts (notably
   Codex) close the MCP transport if both tools run in parallel.
3. The agent edits one accumulating draft, retrieves its latest revision, and
   preserves fields owned by earlier phases. On Codex, the first
   `create_puzzle_draft` / `save_puzzle_draft`. With `AUTHORING_DATABASE_URL`
   unset, that call needs outbound HTTPS to `api.cloudflare.com` (D1);
   approve network when prompted, then retry the same save — nothing is
   persisted until that call succeeds. With the URL set, the draft write
   goes to LAN Postgres. Published reads and Publish still use D1.
4. The same pair is requested with `review`, `pedagogy`, `lesson`, `classification`, or `publication` only
   when that concern is active. Omitting `phase`, or passing `complete`, returns
   the full fallback payload.
5. `get_workflow_guidance` supplies the steps for one workflow at a time:
   `puzzle-inventory`, `puzzle-split`, and `puzzle-fit` for a new topic puzzle,
   `puzzle-review` for reviewing an existing one, and `catalogue` for catalogue
   and category work. The inventory comes before
   step 1's board work; `check_puzzle_inventory` checks it, says which topic
   is next, and keeps one that passes. `create_puzzle_draft` attaches the kept
   inventory with the draft's id, or the one named by `inventory_id`.
6. `validate_puzzle_draft` evaluates the complete accumulated document rather
   than a phase projection.

`get_authoring_guidance` is served from
`modules/authoringDesignGuidance.js`; `get_authoring_schema` and the schema
resource are served from `modules/authoringSchemaResource.js`. The puzzle
topics of `get_workflow_guidance` carry the author-puzzle and review-puzzle
skills' own references, built into `modules/puzzleWorkflowText.js` by
`npm run skills:stamp`. Blocks between `<!-- checkout-only -->` markers in
those files name this repository's paths and scripts and are left out. The prose in
`AUTHORING.md` and `AUTHORING-REFERENCE.md` remains the fuller human
explanation and source material for the curated MCP guidance, but it is not
dynamically fetched by either tool.

## Start the server

Two MCP surfaces share these scripts. `mcp` / `mcp:stdio` is the local
stdio server Cursor and Gemini CLI launch. Cursor already starts
`tools/mcp-server.mjs` from `.cursor/mcp.json`; do not start a second
copy by hand. That process is not an HTTP server and is not part of
`npm run dev`. After MCP reloads, Cursor may leave older stdio servers
running; list or prune them with `npm run mcp:housekeep` or
`npm run mcp:prune` (keeps the newest match). Optional automatic pruning
on startup: set `MCP_PRUNE_SIBLINGS=1` in `.env`. Remote MCP is the LAN server at
`https://cc-authoring.majerus.us/mcp`. The
`authoring:d1:migrate:*` scripts select the local or remote D1 database.
`authoring:postgres:*` selects the LAN working-copy database. Both are
independent of which MCP process is running.

| Script | What it is |
|---|---|
| `mcp` / `mcp:stdio` | Local stdio server (`tools/mcp-server.mjs`). Loads repo-root `.env`. |
| `mcp:housekeep` | List stray `mcp-server.mjs` processes for this repo (dry run). |
| `mcp:prune` | Stop extra stdio servers; keep the newest one. |
| `mcp:restart` | Stop every stdio server started from this checkout, then print how each host (Claude Code, VS Code, Cursor, Codex) reconnects to a fresh one. The VS Code "MCP" status-bar menu offers this. |
| `mcp:portal:sync` | Dispatch [Sync MCP portal](../.github/workflows/sync-mcp-portal.yml) on main. The job copies the LAN authoring server's current tool list into the Cloudflare portal. Use it after a Deploy Authoring restart that changed that list. Clients still refresh their own tool lists, then start a new conversation, to see it ([Refreshing a changed tool list](MCP-CLIENTS.md#refreshing-a-changed-tool-list)). The VS Code "MCP" and "Deploy Authoring" menus offer this. |
| `authoring:d1:migrate:local` | D1 migrations for Wrangler's local database. |
| `authoring:d1:migrate:remote` | D1 migrations on the remote authoring database. [Deploy game](../.github/workflows/deploy-play-worker.yml) also applies them before it deploys. |
| `authoring:deploy` | From this machine, SSH to the LAN authoring server and bring `/opt/concept-clusters` up to date in one step: with no option, the branch it is already on; `-- --main` switches to `main`; `-- --pr <number>` switches to an open PR's branch (resolved with `gh`). It fetches, restores `puzzles/`, `catalogues/`, and `content/` to `HEAD` (a Freeze checkout of those directories stages them and would block the switch), checks out the branch, fast-forwards it to origin, installs packages with `npm ci` when `package-lock.json` differs from the one last installed (in a side folder, swapped in only if the install succeeds), applies that branch's `postgres/migrations/` (as `authoring:postgres:migrate` does, using the server checkout's `.env`), then restarts `concept-clusters-authoring.service`. It refuses before restarting when the branch is gone from origin or does not include `origin/main`, when the server's local branch has commits not on origin, when the checkout is detached, when HEAD does not end up at origin, or when the package install or a migration fails. The VS Code "Deploy Authoring" button offers the same three choices, plus the portal sync. Reads `AUTHORING_DEPLOY_PASSWORD` from the ignored local `.env` for SSH and sudo authentication. `-- --env` deploys no code: it makes the server checkout's `.env` a copy of this machine's, minus `AUTHORING_DEPLOY_PASSWORD` (the server's own login, which it never reads). It first lists, by name only, the settings it adds, removes, and changes (values are compared by digest and never shown), asks before writing (`--yes` skips the question), keeps the file's owner and mode, then restarts the service. The VS Code "Deploy Authoring: env" task runs it. `/admin` on the server shows the branch and commit it is running and how far that is behind GitHub. |
| `authoring:postgres:migrate` | Apply `postgres/migrations/` to `AUTHORING_DATABASE_URL`. |
| `authoring:postgres:copy` | Insert authoring rows from D1 that Postgres does not already have. Published player rows stay in D1. A later run does not replace working copies written since the cutover. |
| `authoring:postgres:dump` | `pg_dump` that database to `AUTHORING_DUMP_DIR`. Run it from a machine other than the database host. |
| `types:worker` | Regenerate the TypeScript types the Worker-runtime tests use. |

From the repository root:

```sh
npm install
npm run mcp
```

To capture what each MCP host sends in its call frame, see
[MCP client identity probes](MCP-CLIENT-PROBES.md).

An MCP host normally launches this command itself. The process writes protocol
messages only to stdout and diagnostics only to stderr.

Example client configuration:

```json
{
  "servers": {
    "concept-clusters": {
      "type": "stdio",
      "command": "node",
      "args": [
        "/absolute/path/to/concept-clusters/tools/mcp-server.mjs"
      ]
    }
  }
}
```

The server resolves the repository from its own module location, so the host's
working directory does not matter. It loads gitignored `.env` from that
repository root without overriding variables already present in the process
environment. Put shared stdio secrets there so Cursor, Gemini CLI, and other
MCP clients do not each need a copy. `GEMINI_API_KEY` in the same file is for
Gemini CLI itself, not the MCP server.

Stdio uses the same workspace as the LAN server. Set
`AUTHORING_DATABASE_URL` to put working copies in Postgres; leave it unset
and they stay in D1. Published reads, Publish, and the site-settings mirror
still need D1. Configure the stdio server environment with:

- `CLOUDFLARE_ACCOUNT_ID`
- `CLOUDFLARE_API_TOKEN` (D1 edit on `concept-clusters-authoring`)
- `AUTHORING_OWNER_SUBJECT` (the Cloudflare Access `sub` claim hosted MCP
  uses), or `CF_ACCESS_JWT` so the subject can be read from the token.
  If both are set, they must match.

`CLOUDFLARE_D1_DATABASE_ID` defaults to `wrangler.authoring.jsonc`'s
`AUTHORING_DB` id. GitHub credentials are used by the LAN Freeze publisher,
not by the MCP tools: configure `GITHUB_TOKEN` (or `GH_TOKEN`) plus
`GITHUB_OWNER`/`GITHUB_REPOSITORY`, or authenticate with `gh` against a
GitHub origin remote, when that checkout will create release pull requests.
`GITHUB_BASE_BRANCH` defaults to `main`.

The optional official MCP Inspector can exercise the tools interactively:

```sh
npx @modelcontextprotocol/inspector \
  node /absolute/path/to/concept-clusters/tools/mcp-server.mjs
```

## Recommended workflow

For a client that asks for confirmation on every write, prefer the one-shot
path: research and compose the complete simplified document, then call
`create_puzzle_draft` once with `draft_id` and `document`. Validate it and
return the draft id and revision for whatever human publication workflow the
team uses. If later revisions are necessary, call `get_puzzle_draft` followed
by one `save_puzzle_draft` using its current revision. The server imposes no
phase gate or approval token on either draft write; any confirmation dialog is
the MCP client’s policy and cannot be overridden by this server.

The following progressive workflow remains useful for agents that need it:

1. Call `list_categories` or `get_category` for the live D1 taxonomy. A
   genuinely new subject is proposed in terminology-mcp's `cc-subjects`
   by copying it from a reference vocabulary (`search_terms` with
   `excludeScheme: cc-subjects`, then `propose_term` with `source`) and
   published here by the subjects subscriber
   within a minute; that published category document is the registration
   event, even if no puzzle references it yet. Do not infer
   absence from `puzzles/categories.js` or another Git checkout, and do not
   move a puzzle to a parent category because a static Git view omits a
   category that is published in D1. For a new board,
   call `create_puzzle_draft` with a skeleton (`puzzle_id`, `title`,
   `   category`) or a supplied document. To edit a puzzle that predates D1
   drafts, call `create_puzzle_draft` with `seed_from_published: true` and
   that `puzzle_id`. Do not open a blank skeleton for a live id. You can still
   pass `get_puzzle`'s document into `create_puzzle_draft` if you already have
   it.
2. Optionally call both authoring tools with `phase: "core"`. Build the identity,
   clusters, terms, facts, bridges, info, links, and citations.
   Capture exact citation details when research finds them; do not defer a
   second search merely to reconstruct their final shape.
3. Save with `save_puzzle_draft`, passing the current revision.
4. Retrieve that latest accumulated draft, then use `phase: "review"` to check
   ambiguity, redundancy, seeds, bridge necessity, links/citations, and the
   optional bridge relationship fields. Preserve everything not being edited.
5. Repeat that retrieve-preserve-save pattern for `phase: "pedagogy"`,
   `phase: "lesson"`, `phase: "classification"`, and
   `phase: "publication"` when those passes apply. Use `phase: "complete"` (or
   omit `phase`) whenever the full contract or guidance is needed. Phases are
   reusable concern areas, not one-way gates: for example, an author can run
   `lesson` later to add or revise a learning introduction while leaving lenses
   that were already authored untouched.
6. Call `validate_puzzle_draft` and correct every reported error against the
   complete accumulated document.
7. Stop after `validate_puzzle_draft`. `save_puzzle_draft` writes the working
   copy only. A person publishes that copy, and that publish is what players
   see. MCP has no Cue or Freeze operation; those snapshot git.
   Set `category` /
   `categories` / `subcategories` on the draft after its category-editor
   document is published to D1. That category publication is the registration
   event; `update_subject_copy` writes a subject's blurb and links. Add or
   remove catalogue membership with
   `get_catalogue` then `update_catalogue` (or `update_meta_catalogue` for a
   meta catalogue). Those tools accept `publish_to_authoring: true` to
   promote a valid category or catalogue working copy to authoring play in
   the same call. It remains held; only a human Cues and Freezes it.

`preview_import` and `install_puzzle` (checkout installation) were removed:
they wrote the checkout directly, at cross purposes with D1 being the source
of truth. Admin Freeze is now the only thing that writes `puzzles/`,
`catalogues/`, and `content/`.

Validation is intentionally available at any point. A stored draft may be
incomplete or temporarily invalid; authoring publication and LAN Freeze
require a complete valid puzzle.

## Tools

| Area | Tools | Availability |
|---|---|---|
| Published content | `list_puzzles`, `search_puzzles`, `list_categories`, `get_category`, `get_puzzle`, `list_catalogues`, `get_catalogue` | Both |
| Guidance and contract | `get_authoring_guidance`, `get_authoring_schema`, `get_workflow_guidance`, `check_puzzle_inventory` | Both |
| Drafts | `create_puzzle_draft`, `get_puzzle_draft`, `save_puzzle_draft` (working copy only; a person publishes the puzzle), `list_puzzle_drafts`, `delete_puzzle_draft`, `reassign_puzzle_classifications` (`publish_to_authoring: true` publishes the shelf onto the live puzzle) | Both |
| Validation | `validate_puzzle_draft` | Both |
| Subject copy and catalogues | `update_subject_copy`, `preview_catalogue_creation`, `create_catalogue`, `preview_update_catalogue`, `update_catalogue`, `update_meta_catalogue` (`publish_to_authoring: true` publishes that document onto the player; Cue/Freeze only snapshot git) | Both |
| Ontology | `ontology_shared_terms`, `ontology_related_puzzles`, `ontology_query`, `ontology_status` (read-only joins across published puzzles, from the LAN Oxigraph server) | Both, when the machine can reach Oxigraph |

`search_puzzles` covers the authoring corpus and your working copies
(one row per id; a draft overlays the active authoring document). Set
`full_text: true` to search facts, lessons, and other prose without a
`text:` prefix. Structured title/term/tag matching stays the default for
gap-fill checks.

The ontology tools read Concept Clusters' named graphs on the LAN Oxigraph
server, which the authoring server's drain loop keeps in step with published
content. They find board labels shared across puzzles and unlinked neighbors
for `relatedPuzzles`; existence checks stay with `search_puzzles`, which also
sees drafts. Every response carries the graph's sync time. The tools are
always listed, so the tool catalog is the same everywhere, and say why they
cannot answer when Oxigraph is unreachable. `ONTOLOGY_SPARQL_BASE` overrides
the default `http://oxigraph.localdomain:7878`; `off` turns the store off.
`ONTOLOGY_TIMEOUT_MS` (default 10000) bounds each request. Vocabulary, graph
layout, and the load procedure are in [ONTOLOGY.md](./ONTOLOGY.md).

JSON-LD interchange (reading a puzzle/catalogue as portable JSON-LD,
exporting one without writing a file) isn't on this MCP tool surface --
use `npm run content:export`/`content:check` directly; see
[JSON-LD.md](./JSON-LD.md).

Tool results include concise text plus `structuredContent`, allowing an
authoring client to manipulate the document without scraping prose. The MCP
annotations mark discovery and preview as read-only; draft saving carries a
write hint, while draft deletion carries a destructive hint. Validation
records its latest result on a stored draft and is therefore annotated as a
write.

## Draft storage

Stdio and the LAN `/mcp` server share one workspace. When
`AUTHORING_DATABASE_URL` is set, working copies are Postgres: puzzle drafts
and their undo stack, catalogue and category drafts, waivers, review events,
link-check results, the model catalogue, freeze requests, and the authoring
copy of site settings. The same URL on a workstation points stdio at that
database. Without the URL, those rows stay in D1 and stdio uses
`D1DraftRepository` over the D1 HTTP API.

Published rows stay in D1 either way: `published_documents` and
`published_document_revisions` for puzzle, catalogue, and category. Publish
upserts that row. Sending the same document again leaves the revision and
any freeze cue unchanged. Play reads D1. Site settings are written to
Postgres and upserted into D1 on the same request, because play reads them
from D1. A later update of the same keys writes both copies again.

A Postgres draft write is one transaction. If the connection drops, the
server rereads `revision` and `content_hash` once before the caller retries.
The older D1 lost-response recovery stays on the D1 path until this Postgres
path has been quiet.

Rows are scoped to `AUTHORING_OWNER_SUBJECT`, which must be the same Access
`sub` remote MCP authenticated as, so a Cursor draft is the same row Claude
sees.

Git-to-D1 publication is an explicit bootstrap or Freeze/import step, not a
read fallback. `create_puzzle_draft` with `seed_from_published: true` copies
an existing published D1 snapshot into the working copy without overwriting
an existing draft. If the published row is absent, the call fails and asks
for the explicit bootstrap/import.

A completed agent review (`record_agent_puzzle_review`, default action
`complete`) stores the event with the working copies and sets
`last_agent_reviewed_at` on the published D1 row. An unpublished puzzle has
no such row, so the call returns `Unknown puzzle: <id>`. Issue actions
(`open`, `note`, `resolve`, `reopen`) do not need a published row.

`CONCEPT_CLUSTERS_DRAFT_DIR` remains only as a test/migration remnant.
It is not the default, and it is not a sync path into either store.

## Publication boundary

MCP writes puzzle working copies. A person publishes a puzzle, and that
publish is what the public player reads. `publish_to_authoring: true` remains
on category, catalogue, and shelf-reassignment writes, and those publishes
are live on the player. MCP has no Cue or Freeze operation; those snapshot
git. For the HTML authoring workflow, see [AUTHORING.md](AUTHORING.md) and
[CATALOGUES.md](CATALOGUES.md).

## Removed MCP surfaces

`submit_puzzle_for_publication` and `preview_repository_import` -- an
MCP-callable path that opened or previewed a dedicated GitHub pull request
for a single puzzle draft -- were removed once D1 Publish + Cue + Freeze
fully covered a single puzzle draft's path to production too. A human still
initiates the batch release process; no MCP tool opens or
previews a pull request any more.

`preview_import` and `install_puzzle` -- an MCP-callable checkout
install/uninstall path with a deterministic approval fingerprint over the
affected paths, target file state, and proposed contents -- were removed as
cross-purposed with D1 being the source of truth. `repositoryPublicationService.js`
still backs `tools/content-jsonld.mjs`'s `content:import` CLI command (see
[JSON-LD.md](JSON-LD.md)), with the same transactional write, rollback, and
repository-validation behavior; it is just no longer reachable from MCP.

The server exposes no arbitrary filesystem path or shell-execution tool.
Learning content in MCP drafts should either be embedded as
`learningIntroduction.content.text` or linked as an external essay via
`learningIntroduction.article` (or both); relative `src` imports remain
available to the file-based CLI, where a package directory provides a safe
resolution boundary.

## Shared architecture

The interfaces are deliberately thin:

```text
content-jsonld.mjs ───────┐
                          ├── contentInterchangeService
                          │   repositoryPublicationService
MCP stdio server ─────────┤   working copies: Postgres, or D1 when
LAN /mcp ─────────────────┘   AUTHORING_DATABASE_URL is unset
published rows ─────────────── D1, read by the player
```

`modules/contentInterchangeService.js` owns export and validation operations.
`modules/repositoryPublicationService.js` owns deterministic checkout
planning, preconditions, transactional writes, rollback, and live in-process
registry updates, for `tools/content-jsonld.mjs`'s `content:import` --
the MCP server no longer calls it. `modules/httpD1Database.js` is the D1 HTTP
client for published rows and for the D1 working-copy path.
File-backed `puzzleDraftStore.js` remains a test remnant. The CLI
and MCP server contain only argument/protocol adaptation.

Remote MCP terminates on the LAN authoring server's `/mcp`, behind
Cloudflare Access. Client setup is in
[MCP-CLIENTS.md](MCP-CLIENTS.md), and the server itself is described in
[MCP-REMOTE.md](MCP-REMOTE.md). Neither stdio nor the LAN
server writes git or GitHub; that is Admin Freeze, on the LAN authoring
checkout only. Authoring assumes network; there is no offline draft store.
