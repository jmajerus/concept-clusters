# Development notes

For how to add puzzle content, see [AUTHORING.md](AUTHORING.md) instead
— this doc is about the code itself.

## Local development

For puzzle, layout, and other browser-only work, start the lightweight
development server:

```
npm run dev
```

It serves the site at `http://127.0.0.1:8787` by default (loopback only),
does not watch or rebuild files, and picks up edits whenever the browser is
refreshed. Each running server records a per-repository, per-port lease in
the git-ignored authoring data directory. Starting `npm run dev` again
gracefully stops (and, after a bounded timeout, force-stops) only a matching
server from this checkout before binding the port; an unrelated listener is
never killed. To stop without restarting: `npm run dev:stop` (optionally
`npm run dev:stop -- --port 8788`). To use a different port, append it after
`--`, for example `npm run dev -- 8788`. Bind off loopback with
`AUTHORING_LISTEN_HOST=0.0.0.0` or `npm run dev -- --host 0.0.0.0` (no
auth prompt on loopback; an all-interface bind requires `ADMIN_KEY` for
`/admin` routes). Set
`AUTHORING_DRAFT_REVIEW_URL` to the URL agents should print, for example
`http://authoring.example:8787/admin/drafts`. The same server also serves a
read-only review of stdio MCP's working copies at
`http://127.0.0.1:8787/admin/drafts` (or that public URL), an authoring
index at `/admin`, catalogues at `/admin/catalogues`, and categories at
`/admin/categories` — see [AUTHORING.md](AUTHORING.md) and
[CATALOGUES.md](CATALOGUES.md). Wrangler does not start unless you ask for
Worker mode.

`npm run local` starts the same server in the background if it is not
already running, then opens the Library in a browser; `npm run local:admin`
opens it with the reviewer board (`&admin`). The VS Code "Local" status-bar
button offers both, plus running the server in a terminal (`npm run dev`)
and stopping it (`npm run dev:stop`).

The server's lease and authoring scratch state live outside version control:
by default under `<repo>/.concept-clusters/authoring/` (already gitignored),
or under `AUTHORING_DATA_DIR` when configured. Use
`node tools/authoring-workspace.mjs` to print the resolved paths. Review logs
and other scratch files belong there, not in the MCP protocol workspace.

`AUTHORING_D1_TIMING=1` logs one line per request that touched D1: total
time, number of D1 HTTP calls, their summed time, their wall-clock time
(close to the sum means the calls ran one after another), and the slowest
statement. `AUTHORING_D1_TIMING=2` also lists each call with its start
offset, duration, and response size.

The local server keeps the large columns of its list queries in memory
(`modules/d1LargeColumnCache.js`): published documents' `document` and
`layout_json`, and working copies' `document`, `content_json`,
`pedagogy_json`, and `layout_json`. Each list still reads every other column
from D1, plus the length of each large one, and reuses a row's cached large
columns only while its `updated_at`, `content_hash`, `revision`, and lengths
are unchanged; other rows are fetched whole. Every write to a large column
must also set `updated_at` (`tests/d1-large-column-cache.mjs` checks every
`UPDATE` in `modules/`, `tools/`, and new migrations). The server fills the
cache in the background at start, holds about 64 MB of cached text at most
(least recently used out first), and is emptied by a restart;
`AUTHORING_D1_CACHE=0` turns it off. The timing log's `reused=` counts rows
served from it. One write can slip past it: rewriting a large column to a
value of the same length in the same millisecond as the previous write. The
lists then show the earlier value until that row's next write or a restart;
D1 itself, saves, publishes, and freezes are unaffected.

The local server and the `tools/` scripts reach D1 through the D1 REST API
unless a D1 proxy is configured. The proxy (`src/d1-proxy-worker.ts`,
`wrangler.d1-proxy.jsonc`) is a small Worker with a D1 binding that accepts
the REST API's `/query` request and response shapes, so each query costs one
hop to the nearest Cloudflare location instead of a trip into the REST API.
To use it, set in `.env`:

```
AUTHORING_D1_PROXY_URL=https://concept-clusters-d1-proxy.<subdomain>.workers.dev
AUTHORING_D1_PROXY_TOKEN=<the proxy's D1_PROXY_TOKEN secret>
```

The token lets its holder run any SQL, like a D1-edit API token; keep it out
of git. Unset `AUTHORING_D1_PROXY_URL` to go back to the REST API. The proxy is
deployed by hand, not by CI:

```
npx wrangler secret put D1_PROXY_TOKEN -c wrangler.d1-proxy.jsonc
npx wrangler deploy -c wrangler.d1-proxy.jsonc
```

`AUTO_LAYOUT_PASS=1` turns on the automatic layout pass for working copies:
the server checks D1 every minute for working copies changed since it was
first turned on, and once a working copy's board (clusters, terms, bridges)
has not changed for `AUTO_LAYOUT_SETTLE_MINUTES` (default 5), runs the layout
pass on it and saves the results into the working copy. Runs go one at a time
and never replace an author's layouts; see "The automatic layout pass" in
[AUTHORING-REFERENCE.md](AUTHORING-REFERENCE.md#the-automatic-layout-pass).
Turn it on for one server only, the shared authoring server: two would lay
out the same working copies twice. Its state is `auto-layout-pass.json` in
the authoring data directory.

Use the full Cloudflare runtime only when working on the Worker routes,
analytics, admin dashboard, or cron:

```
npm run dev -- --worker
```

`DEV_WORKER=1 npm run dev` is the same switch. `npm run dev:worker` remains
a thin alias. Worker mode still binds `http://127.0.0.1:8787`: Node serves
`/admin` (authoring index), `/admin/drafts` with the same workspace and
Access owner as stdio MCP, and `/admin/catalogues` from the same content
documents, and proxies everything else to Wrangler. Working copies are
Postgres when `AUTHORING_DATABASE_URL` is set, and D1 otherwise. Published
rows stay on D1. Static assets still come
from
[`site/`](../site/), a tree of symlinks into the files the browser actually
loads — that keeps Wrangler's asset watcher off `.wrangler/` (watching the
repo root restart-loops). Player analytics `/admin` on the player Worker
and `/api/event` go through Wrangler when you hit that Worker directly.

Worker mode can still exhaust Linux inotify instances when Cursor is already
watching the repo (`EMFILE` in the Wrangler log). Refresh the browser after
edits; do not raise the inotify cap or flatten `site/` for day-to-day work.

A persistent LAN checkout running this server (e.g. as a systemd service)
doubles as a real-environment test bed for a pull request before merging
it: deploy the branch there (`npm run authoring:deploy -- --pr <number>`,
then plain `npm run authoring:deploy` after each push; see [MCP.md](MCP.md)) and
exercise it against the actual
production GitHub token and D1 database, not a fresh sandbox. That
matters specifically because it's *not* a fresh sandbox -- a CI runner
starts from a pristine checkout every time, so it structurally cannot
reproduce bugs rooted in accumulated real-world state: file ownership
left over from a previous manual session, a branch that's been sitting
there a while, whatever state a prior run left behind. The freeze
self-sync work in PR #182 is a concrete example: a checkout-ownership and
git-reflog bug only existed on the LAN box's actual, previously-lived-in
checkout, and a clean CI checkout would have passed straight through it.

Node does not reload modules that are already imported, so that server
serves the commit it started on, whatever is checked out since. The
"Authoring server" section at the top of `/admin` shows that running branch
and commit, how far it is behind `origin/main` (and the branch's own origin
ref), and whether the checkout has moved since the restart. The section
turns amber when the server is behind or the checkout has moved; pages such
as the Puzzles list can show false results until it is redeployed.

`/admin/server-revision.json` returns the same status as JSON, and
`/admin/server-revision/events` streams it as Server-Sent Events: the
current status on connect, then a message whenever it changes. Both are
behind the same admin login. Changes come from three sources:

- **The checkout.** While a stream is open, the server watches `.git` for
  HEAD and ref changes, so a checkout or pull on the server shows up at
  once.
- **A GitHub push webhook.** With `AUTHORING_GITHUB_WEBHOOK_SECRET` set in
  the server's environment, `POST /hooks/github` accepts GitHub push
  deliveries signed with that secret (`X-Hub-Signature-256`), fetches
  origin, and re-evaluates. Configure the webhook in the repository's
  settings: payload URL `https://<public host>/hooks/github`, content type
  `application/json`, the same secret, push events only. The route sits
  outside `/admin` because GitHub cannot log in; without the secret it does
  not exist.
- **A fallback poller.** While a stream is open, the server runs
  `git ls-remote` for main and the running branch every
  `AUTHORING_GITHUB_POLL_SECONDS` (default 60, or 300 when the webhook
  secret is set, to catch missed deliveries; 0 turns it off), and fetches
  only when a tip moved.

`node tools/authoring-status.mjs --watch` listens on that stream from a
workstation and prints one line of JSON per event for the
[vscode-status-probe](https://github.com/jmajerus/vscode-status-probe)
status-bar extension, which `.vscode/settings.json` configures
(`statusProbe.items`, `watch: true`). Without `--watch` it prints one line
and exits. The item reads `main`, a PR as `#267`, or a short branch name,
with `↓N` (behind its origin branch), `✗main` (missing commits from main),
or `⟳` (checkout moved since the restart) in amber; hover for detail, click
for `/admin`. During a deploy the item shows `…` while the server restarts,
then the new status. The script needs `AUTHORING_DRAFT_REVIEW_URL` and the
server's `ADMIN_KEY` in the ignored `.env`.

The admin header links to the sibling servers' admin pages when
`CORPUS_MCP_ADMIN_URL` and `QUOTE_MCP_ADMIN_URL` are set in `.env` (for
example `https://corpus-mcp.example.org/admin`); a category page's "Corpus
books tagged" link uses the first. Unset, those links are left out. They
reach the LAN server with the rest of `.env` (`npm run authoring:deploy -- --env`).

### Essays in the publishing app

Essays are moving to iasp-publisher, a separate app on the LAN that keeps
their source, versions and credit, and where a person reviews and publishes
them. iasp-mcp's design document has the reasons
([Concept Clusters uses the app](https://github.com/jmajerus/iasp-mcp/blob/main/docs/editor-and-resolved-document.md#concept-clusters-uses-the-app)).

Two settings in `.env` turn this on. Without them, essays stay here, as in the
next section.

| Setting | What it is |
|---|---|
| `ESSAY_PUBLISHER_URL` | The essay instance's address, such as `http://iasp-essay.localdomain:8000`. This alone is the switch |
| `ESSAY_PUBLISHER_KEY` | The key it has for Concept Clusters in its `PUBLISHER_APP_KEYS` |

**Don't set them until every essay kept here has been copied to the app.**
`save_essay` and `get_essay` refuse an essay that is still only here, so none
is ever in two places.

To copy them (`essayCopy.js`; nothing is changed or deleted here):

1. Give Concept Clusters a key in the app's settings, as `PUBLISHER_APP_KEYS`,
   and the same one here, as `ESSAY_PUBLISHER_KEY`.
2. `npm run essays:copy -- write essays.json` writes them to a file. It names
   any whose credit is still waiting to be recorded.
3. In iasp-publisher, `npm run import -- essay essays.json` says what it would
   do, and does it with `--apply`.
4. `npm run essays:copy -- compare http://iasp-essay.localdomain:8000` compares
   each copy with its original: the source, what it is for, the render options,
   the credit, the Ghost post, and whether it is published.
5. Set `ESSAY_PUBLISHER_URL` and deploy. Then compare once more: if an essay was
   saved here in between, repeat from step 2. The import leaves alone any that
   was changed in the app.

With the settings in place (`publisherEssays.js`):

- **`save_essay`** checks that the catalogue or puzzle exists, and that a puzzle
  has a lesson to extend. Then it saves the source in the app and sends it for
  review. Revising an essay takes `base_version`, from `get_essay`: if someone
  saved in between, nothing is saved and the answer has the newer text. If a
  save can't be sent, such as for an error in the markup, the answer says why.
- **The app treats what an essay is for as a label** and asks nothing here.
  `/admin/essays` lists the essays whose label matches nothing, such as one
  saved through iasp-mcp with a mistyped id.
- **The essay panel** shows where the essay stands and links to its page in the
  app. Its credit is changed there.
- **The link still comes from Ghost's webhook**, as below, and so does
  **Sync from Ghost**, for the post that the app names.
- **While the app is down**, pages open and the panel says so, `save_essay`
  fails without saving here, and players notice nothing.
- **Turning it on changes the two tools' arguments**, so sync the MCP portal
  and reconnect clients afterwards.
- `npm run essays:rerender` and the hourly credit replay leave essays alone.

### Essays linked from Ghost

This is how essays work while Concept Clusters keeps them. The webhook and its
links stay the same with the publishing app.

An essay for a catalogue or a puzzle's extended lesson is IASP Markdown that
Concept Clusters keeps as the master copy: an `essay` document (id
`catalogue-<id>` or `puzzle-<id>`, in Postgres only) with the `source`, its
`renderOptions`, its `renderings`, and `iasp`: which IASP it was last saved
against (the IASP vocabulary's place in terminology-mcp's change log, and
iasp-mcp's deployed commit), so a later renderer knows the dialect the source
was written in. Ghost holds one rendering; a PDF or EPUB could be made from
the same source.

An agent saves it with the MCP tool `save_essay` (`for`, `markdown`). The LAN
server asks iasp-mcp (`IASP_MCP_URL`, its `/mcp` endpoint) to render it into a
Ghost draft with `publish_to_ghost`, which never publishes, then saves the
essay's working copy with that rendering: the Ghost post id, its URL, and
`renderedSha256`, the fingerprint of the body sent. Ghost first: when Ghost
refuses (a published post must be unpublished before it is revised), nothing
is saved. A revision is another `save_essay` with the same `for`, which revises
the same post. `get_essay` reads the working and published copies. Without
`IASP_MCP_URL`, the tools say essays aren't available.

The draft carries a Ghost internal tag naming what it is for:
`#cc-catalogue-<id>` or `#cc-puzzle-<id>`. An essay saved straight to Ghost
with iasp-mcp's `publish_to_ghost` is linked the same way, but no source is
kept for it. Publishing the post in Ghost is the review step, and the
link follows from it: with `AUTHORING_GHOST_WEBHOOK_SECRET` set,
`POST /hooks/ghost` accepts Ghost's post webhooks (`X-Ghost-Signature`) and
sets `catalogue.article`, or the puzzle's `learningIntroduction.article`, from
the published post (URL, title, custom excerpt, reading time).

- **Narrow write.** Only the article field changes, on the published document
  and on the owner's working copy. Nothing else in a working copy goes live,
  and a later publish of the working copy keeps the link.
- **State, not events.** Ghost's payload names no event, so a published post
  is linked to the targets its tags name, and every link to the essay's URL
  that its tags no longer name is removed. Unpublishing, removing a tag, or
  changing the slug all remove the stale link. Deleting a published post may
  not: unpublish it first.
- **Not yet published.** A catalogue or puzzle that has only a working copy
  gets the link there; it goes live when a person publishes that working copy.
- **A puzzle needs a lesson.** An extended lesson continues a puzzle's
  `learningIntroduction`; a puzzle without one is not linked, and `save_essay`
  refuses it.
- **The source goes live with the link.** When the published post is the one
  the essay's working copy was rendered to, the same webhook publishes that
  working copy: one review in Ghost covers the link and the source. It asks
  iasp-mcp (`rerender_ghost_post`, report only) whether the published body is
  the one sent; if a person edited it in Ghost, the rendering is marked
  `editedInGhost`. Such a fix belongs in the source, since the next
  `save_essay` replaces the body. Only the act of publishing does this: an edit
  to a post that is already live (a re-render, or a fix made in Ghost) updates
  the link but not the essay. Unpublishing removes the link and leaves the
  essay's published copy.
- **Re-rendering.** After an iasp-mcp renderer change that the site stylesheet
  can't carry, `npm run essays:rerender` reports what would change for each
  published essay and `-- --apply` saves it (iasp-mcp's `rerender_ghost_post`).
  A post edited in Ghost is left alone, a published post whose words or links
  would change is refused, and an essay with a newer save awaiting review is
  skipped. The new fingerprint is recorded on both copies.
- **Credit.** An essay's `provenance` (the same shape as a puzzle's) is kept on
  the essay, never read from its source. `save_essay` stamps the agent from
  the MCP frame, as a puzzle save does (drafted on the first save, edited
  after; audit rows keyed by the essay id). Every render passes it to
  iasp-mcp as `credit` (placement `titlepage`), which prints provenance-mcp's
  credit line in a `note.ai` box after the title, in place of any front-matter
  `provenance` or `ai-disclosure`. The save, the publish check, and a
  re-render all pass the same credit, so the fingerprints agree. An essay with
  no `provenance` sends no credit. The essay panel's credits form is the
  puzzle page's provenance editor (see Provenance editor below)
  (`POST /admin/essays/<kind>/<id>/credit`, form-encoded, same origin only).
  Saving it renders the Ghost draft again; a published post is refused, so a
  person unpublishes it in Ghost first and publishes it again after. Credits
  are all that form saves, so while provenance-mcp is down it saves nothing
  and says so.
- **Not replicated.** Essays never reach the public play database and are not
  part of Freeze.
- **On the edit screens.** The puzzle page (in its learning introduction) and
  the catalogue editor (under Companion essay) show an essay panel: the
  essay's title, state (draft in Ghost, published, revision awaiting
  review), word count, an edited-in-Ghost warning, and links to the Ghost
  preview and editor, the published essay, and the source. It edits only the
  credits: an essay is revised with `save_essay` and reviewed in Ghost. The catalogue
  editor reads `GET /admin/essays/<kind>/<id>/summary.json`; the source is
  `GET /admin/essays/<kind>/<id>/source.md`.
- **Sync from Ghost.** The panel's button (`POST /admin/essays/<kind>/<id>/sync`,
  same origin only) does what Ghost's publish delivery would have done, for
  when it was missed, say while the server restarted: it asks iasp-mcp
  (`get_ghost_post`) for the post, and only if Ghost has it published, links
  it and publishes the essay's source. A post still a draft in Ghost is left
  for its review there.
- **Ghost setup.** In Ghost, add a custom integration webhook for
  `post.published`, `post.published.edited` and `post.unpublished`, with
  target `https://<authoring host>/hooks/ghost` and the same secret. Results
  are logged on the server as `[ghost essay] link|unlink|essay <slug> → <kind> <id>`.


### Provenance editor

The puzzle page's Provenance section and the essay panel's credits form are
provenance-mcp's `<provenance-editor>` element: provenance-mcp owns the
editor's rules and the element, and Concept Clusters keeps none of its own
(`provenanceEditorElement.js` mounts it; `provenanceEditService.js` is the
server side). The element offers your part, naming an unnamed agent, adding
a drafting client, each agent's model, reasoning and switch, and a reviewer,
with a live preview.

- **Proxied.** The browser talks only to this server:
  `GET /admin/provenance/editor.js` serves the element (fetched from the
  service and kept for a while), and `POST /admin/provenance/edit` (same
  origin only) forwards the live preview to the service's `POST /api/edit`.
  The server adds who "you" are (sign-in's display name, else
  `AUTHORING_AUTHOR_NAME`; never a posted name) and Concept Clusters' credit
  options: models stored as labels, AI-primary for an unspecified mixed mode,
  reasoning and switch suffixes, and one Claude entry for the family.
- **On Save.** The element posts one field, `provenance_fields` (JSON), and
  only once the editor changed something. Save sends those fields with the
  provenance *stored* here to `/api/edit` and keeps what it returns.
- **Never blocks a save.** If the service doesn't answer, the rest of the
  working copy is saved, the stored provenance is kept, and the page says the
  provenance change wasn't saved (`?provenance=unsaved`). While the service
  is down at page load, the element shows the stored "current" and "byline
  (derived)" lines instead of the editor and posts nothing. A refusal (422,
  say a part that needs your name when there is none) stops the save with the
  reason, and the live preview shows it before Save.
- **Notes CC adds.** Beside the element: agents that called themselves
  something the service doesn't recognize, writes recorded without a service,
  which Claude clients reported a Claude credit, and pending credit with
  Replay now (see [MCP-CLIENT-PROBES.md](MCP-CLIENT-PROBES.md)).

## Files

| File | Purpose |
|---|---|
| `index.html` | Entry point; loads everything |
| `styles.css` | Visual design (lab-notebook direction: graph-paper board, marker-hue clusters) |
| `puzzles/` | **The authoring format.** One file per puzzle, grouped into category subdirectories, each exporting its puzzle manifest; a resource-bearing puzzle may also have id-prefixed Markdown/assets beside it. `puzzles/index.js` is the Node/CI eager registry (`PUZZLES`); `puzzles/manifest.js` is the player snapshot, including board and layout fingerprints, generated from the registry by `npm run puzzles:build-manifest` and never committed: the Worker's `build.command` builds it at deploy, the dev server at start, and the test scripts before a run; full matching modules are fetched on demand. Adding a puzzle requires no game-code changes — see [AUTHORING.md](AUTHORING.md) |
| `puzzles/categories.js` | Category records and assignments, optional category `info`, stable subcategory registries, and category-relative membership helpers — category metadata is included in Freeze snapshots |
| `puzzles/domains.js` | Snapshot of the published domain documents, rewritten by every Freeze; live rows replace `DOMAINS` in place (`modules/domainRegistry.js`) |
| `catalogues/` | Curated catalogue data: canonical puzzle IDs plus optional editorial reasons. All Puzzles is derived rather than authored — see [CATALOGUES.md](CATALOGUES.md) |
| `content/` | Versioned canonical simplified puzzle sources plus JSON-LD interchange/context and JSON Schema contracts — see [CANONICAL-CONTENT.md](CANONICAL-CONTENT.md) and [JSON-LD.md](JSON-LD.md) |
| `.concept-clusters/` | Git-ignored local state. Remnant file drafts may still live under `drafts/`. Authoring scratch (review log, inventories, split plans, loss ledgers, proposals) lives under `authoring/` unless `AUTHORING_DATA_DIR` points elsewhere — see [Local development](DEVELOPMENT.md#local-development) |
| `d1/migrations/` | Versioned schema for published documents and, when `AUTHORING_DATABASE_URL` is unset, authoring drafts — see [MCP-REMOTE.md](MCP-REMOTE.md) |
| `postgres/migrations/` | Versioned schema for LAN working copies. Apply with `npm run authoring:postgres:migrate` |
| `wrangler.authoring.jsonc` | The `concept-clusters-authoring` D1 database and its migrations, for the migrate scripts, the Worker-runtime tests, and `localD1Config.js`; it has no entry point and deploys nothing |
| `game.js` | Entry point (loaded as `<script type="module">`): puzzle loading, mode switching, and shared gameplay wiring. Delegates navigation, overview DOM, layout authoring, the rules engine, and all four renderers to `modules/` |
| `modules/` | Native ES modules, no bundler — see "Code modules" below |
| `d3.v7.min.js` | Vendored D3 v7.9.0, loaded as a classic script before `game.js`; `modules/*.js` read the same global `d3` it sets |
| `validate.mjs` | Schema/consistency checker for the `puzzles/` registry — run with `node validate.mjs` |
| `tests/` | Regression suite — `npm run test:quick` (node-only), `npm test` / `npm run test:standard` (standard, with browser), `npm run test:extended` (see below) |
| `tools/layouts-auto.mjs` | Automatic layout pass over published puzzles (`npm run layouts:auto`): live then extended search, Graph repair, board-size escalation, and (with `--write`) automatic layouts saved to each puzzle's working copy, never replacing an author's — see "Saved layouts" in [AUTHORING-REFERENCE.md](AUTHORING-REFERENCE.md#saved-layouts) |
| `tools/check-wiki-links.mjs` | Verifies `termInfo`/bridge/cluster `info` Wikipedia links resolve — run with `npm run check-wiki-links` (see below) |
| `site/` | Symlinked public tree Wrangler serves as Worker static assets (`wrangler.jsonc` `assets.directory`); keeps `.wrangler/` out of the asset watcher |
| `src/worker.js` | Cloudflare Worker: serves static assets, the D1-backed public publication read routes, `/api/event`, and `/admin` (see "Deployment & analytics" below) |
| `modules/wikipediaTitles.js`, `modules/wikiLinkCheck.js`, `modules/wikiLinkCheckStore.js` | One resolver for "does this Wikipedia title exist", the per-document / corpus-wide check built on it, and its remembered results (`wiki_link_checks`, Postgres when `AUTHORING_DATABASE_URL` is set) — shared by the CLI, the draft page, `check_puzzle_links`, and the LAN server's Monday link-health timer |

## Code modules

`game.js` used to be one 1,500+ line script. It's now the module entry
point (`<script type="module" src="game.js">` in `index.html`), and the
genuinely separable pieces live in `modules/*.js` — plain native ES
modules, no bundler, no build step, following the same pattern as the
author's other project, Letter Punk (`public/modules/`, including the
same `modules/package.json` containing just `{"type": "module"}`, so
Node's own module resolution treats the directory correctly if
anything ever imports from it directly):

| Module | Exports | Depends on |
|---|---|---|
| `shareLink.js` | `encodeMoves`/`decodeMoves` | nothing — pure data in, data out |
| `termInfo.js` | `resolveLink`/`normalizeInfo`/`searchLink`/`linkLabel` | nothing — pure |
| `geometry.js` | Shared centered-rectangle, overlap, segment intersection/clipping, and distance primitives | nothing — pure 2D math |
| `layoutTransition.js` | `afterNextPaint`/`animatePositionTargets`/shared easing and reduced-motion timing | browser animation APIs only |
| `puzzleGraph.js` | `pillWidth`/`buildNodesAndLinks` | `termInfo.js` |
| `analyticsClient.js` | `trackEvent`/`trackPuzzleLoad`/`trackPuzzleCompleted` | nothing — takes `mode`/state as explicit parameters instead of closing over game.js's own reassignable variables |
| `playerSessionStore.js` | Versioned per-puzzle local progress records | `layoutDocument.js` for the puzzle revision fingerprint |
| `puzzleManifest.js` | Non-serializing puzzle module origins plus package-scoped local resource resolution | browser/Node URL APIs only |
| `learningIntroduction.js` | Learning-introduction normalization, gating, and lazy Markdown loading | `puzzleManifest.js` |
| `learningIntroductionStore.js` | Content-fingerprint-aware read/skipped acknowledgement records | nothing — caller supplies storage |
| `learningIntroductionElement.js` | Controlled `<cc-learning-introduction>` offer/review dialog | `learningIntroduction.js`, `puzzleManifest.js`, `safeMarkdown.js`, `authoringProvenance.js` |
| `authoringProvenance.js` | Lookup-free provenance shape, validation, and lesson byline (`resolveLessonByline`) | nothing — pure |
| `safeMarkdown.js` | DOM-built safe Markdown subset plus allowlisted IASP lesson blocks; no raw-HTML insertion | `lessonBlocks.js`, browser DOM APIs |
| `lessonBlocks.js` | IASP fenced-block allowlist for lessons (`epigraph`, `note.insight`, `note.definition`, `sidebar.example`), fence parsing, validation issues | none |
| `learningIntroductionValidation.js` | Node-side manifest, Markdown, and packaged-image validation | Node file APIs plus the learning/resource modules |
| `contentValidation.js` | Shared browser-safe puzzle and catalogue semantic validation | `colorPalette.js`, `lensValidation.js` |
| `categoryValidation.js` | Repository-aware subcategory registry and assignment validation | `contentValidation.js`, `puzzles/categories.js` |
| `contentInterchangeService.js` | Reusable puzzle/catalogue listing, JSON-LD export, validation, learning-content materialization, and live service state | JSON-LD adapters, semantic/lesson/category validation, registries |
| `repositoryPublicationService.js` | Deterministic import plans, approval fingerprints, file preconditions, transactional publication, rollback, and live registry updates; backs `tools/content-jsonld.mjs`'s `content:import` only, not MCP | `contentInterchangeService.js`, Node filesystem/process APIs |
| `puzzleDraftStore.js` | File-backed draft remnant for tests; not the stdio default | Node filesystem APIs |
| `d1LargeColumnCache.js` | Local server's cache of the large columns of the corpus and working-copy list queries; always re-reads small columns and lengths | `d1RequestTiming.js` |
| `httpD1Database.js` | D1 HTTP client with Worker-like `prepare` / `bind` / `batch`, over the REST API or the D1 proxy Worker | `fetch` |
| `localD1Config.js` | Account, database, token (or D1 proxy URL and token), and Access-owner resolution for stdio D1 | `wrangler.authoring.jsonc`, env |
| `repositoryDraftStore.js` | Adapts `DraftRepository` to the local MCP draftStore shape | `draftRepository.js` |
| `localAuthoringWorkspace.js` | Wires Postgres working copies when `AUTHORING_DATABASE_URL` is set, otherwise D1 repositories, for stdio MCP and the LAN server | Postgres repos, D1 repos, HTTP D1, file remnant |
| `authoringAdminIndex.js` | GET `/admin` directory of puzzles, catalogues, and categories, plus the LAN server's running revision, LAN Freeze (generated release summary, optional PR context, then Confirm / Cancel), and Refresh from GitHub | `contentFreezePlan.js`, `githubProductionManifest.js` |
| `constructionRecordSection.js` | The edit page's collapsed, read-only construction record: terms dropped, added, or moved since the inventory, then the inventory itself | `puzzleInventory.js` |
| `draftReviewPage.js` | HTML for `/admin/drafts`: publish-path status, GitHub production, list Show filters (Working copies = badge, Drafts = never in GitHub, Modified = changed since the last Freeze, Cued = cued for the next one, Published only = no private draft), Publish (stays on editor), Publish & Cue, Revert when the working copy differs, Cue/Hold (Cue returns to list), local Open board / Play, and New puzzle | `stagingPlayLinks.js`, `puzzles/categories.js`, `authoringAdminIndex.js` |
| `catalogueReviewPage.js` | HTML for `/admin/catalogues` and `/admin/categories` (list, create, publish, Publish & Cue, Cue/Hold, withdraw) | `authoringAdminIndex.js` |
| `contentDocumentRepository.js` | D1 and in-memory catalogue/category drafts plus shared `published_documents` and puzzle layout persistence | `draftRepository.js`, `layoutDocument.js` |
| `contentDocumentSeed.js` | Idempotent git → D1 published seed; puzzle corpus merge; lazy working-copy open; MCP catalogue draft upsert | `contentDocumentRepository.js` |
| `contentDocumentCitations.js` | Puzzle citations that guard subcategory-id deletion and category withdrawal (category title renames keep their stable id) | `puzzles/categories.js` |
| `contentFreezePlan.js` | Add/update/delete id lists from live D1 vs git registries; list-row freeze-add decorations | `contentDocumentSeed.js`, `puzzles/categories.js` |
| `contentFreezeApply.js` | Materialize and validate a freeze plan in this checkout, return its exact GitHub file changes, and optionally restore the checkout | `contentFreezePlan.js`, `publicationArtifacts.js` |
| `githubRepositoryClient.js` | GitHub REST/GraphQL client (branches, commits, trees, blobs, pull requests); Freeze's only consumer, since the per-puzzle GitHub PR path it also used to serve was removed | `fetch` |
| `freezePublicationService.js` | Create or update one tracked GitHub release PR from the current Freeze plan; reconcile merged cues as git-seeded production | `d1FreezePublicationRepository.js`, `githubRepositoryClient.js` |
| `playCorpus.js` | Assemble Library browse (with search prose) and owner drafts from published D1 rows | `contentDocumentSeed.js`, `puzzleBrowse.js` |
| `localPlayCorpus.js` | LAN play corpus and published layout save route; inject play-corpus meta on `index.html` | `playCorpus.js`, `contentDocumentSeed.js`, `layoutDocument.js` |
| `playCorpusClient.js` | Browser boot: detect authoring meta, fetch D1 corpus, JSON puzzle loader | `puzzleLoader.js` |
| `publicPlayService.js` / `publicPlayClient.js` | Production publication index and lazy board route; browser selects frozen modules only when board and layout fingerprints match D1 | `contentDocumentRepository.js`, `puzzleLoader.js` |
| `authoringPuzzleSearch.js` | MCP search: published D1 ∪ owner drafts; checkout-aware callers may also supply Git; `full_text` searches prose without a `text:` prefix | `librarySearch.js`, `puzzleBrowse.js` |
| `localCatalogueReview.js` | D1-backed `/admin/catalogues` and `/admin/categories`: create, edit, Publish, Publish & Cue, Cue/Hold, Revert, withdraw, delete working copy | `contentDocumentRepository.js`, `catalogueReviewPage.js`, `contentDocumentCitations.js` |
| `catalogueAuthorEngine.js` | Pure catalogue working-copy mutations (add/remove/reorder/reasons) | — |
| `catalogueStudio.js` | LAN `/?catalogue=&view=author` inspector over Library cards | `catalogueAuthorEngine.js` |
| `draftReviewSubmit.js` | Same-origin POST helper for Publish, Publish & Cue, Cue/Hold, Revert, withdraw, and delete from `/admin/drafts/<id>` | — |
| `localDraftReview.js` | D1-backed mapping, live validation, GET `/admin/drafts` corpus list, GET `/admin/drafts/<id>` (lazy working copy), New puzzle POST, document GET/PUT, play.json, and GitHub-production snapshot | `localAuthoringWorkspace.js`, `contentInterchangeService.js`, `draftReviewPage.js`, `draftReviewSubmit.js`, `puzzleSkeleton.js`, `contentDocumentSeed.js`, `githubProductionManifest.js` |
| `authoringBoard.js` | Lenient Graph `{ nodes, links }` from a partial simplified draft (0–1 clusters, unplaced terms) | `puzzleGraph.js`, `colorPalette.js` |
| `authorEngine.js` | Pure construct-canvas mutations (add/join/bridge/inspectors); does not reuse play `handleTap` | `authoringBoard.js`, `colorPalette.js` |
| `localDevHttp.js` | Shared local HTTP bootstrap: `npm run dev`, optional Worker proxy, and `npm run local`; owns the dev-server lease and bounded shutdown (including detached Wrangler child process groups); Freeze refreshes the GitHub production snapshot (joined with the freeze patch); Refresh from GitHub writes origin membership only | `localDevHousekeep.js`, `localDraftReview.js`, `contentInterchangeService.js`, `authoringWorkspacePaths.js`, `githubProductionManifest.js`, `tests/lib/server.mjs` |
| `localDevHousekeep.js` | Per-repository/per-port dev-server leases, exact PID/start-time/argv/cwd/command ownership checks, stale-lease pruning, host-independent reclamation, and graceful shutdown with verified parent/worker escalation; foreign listeners are never stopped | `authoringWorkspacePaths.js`, OS process/socket APIs |
| `authoringWorkspacePaths.js` | Git-ignored authoring data dir (`AUTHORING_DATA_DIR` or `.concept-clusters/authoring`), including the GitHub production snapshot of `puzzles/index.js` | Node filesystem APIs |
| `githubProductionManifest.js` | Parse and snapshot production puzzle ids from origin `puzzles/index.js` or the GitHub API; Freeze joins that set with the freeze patch; Refresh from GitHub prefers the API and falls back to last origin refs if `git fetch` cannot write `.git` | `authoringWorkspacePaths.js` |
| `authoringServerRevision.js` | The branch and commit the LAN server started on, compared with the current checkout, `origin/main`, and the branch's origin ref; `createServerRevisionMonitor` turns `.git` changes, push webhooks, and the fallback `ls-remote` poller into change events for `/admin/server-revision/events` | — |
| `githubPushWebhook.js` | `POST /hooks/github`: verifies GitHub's `X-Hub-Signature-256` against `AUTHORING_GITHUB_WEBHOOK_SECRET` and triggers a fetch and status refresh on push | — |
| `ghostEssayLinks.js` | `POST /hooks/ghost`: verifies Ghost's `X-Ghost-Signature` against `AUTHORING_GHOST_WEBHOOK_SECRET` and links a published essay as the article of the catalogue or puzzle its `#cc-…` tag names, publishing its kept source | — |
| `provenanceEditorElement.js` | Mounts provenance-mcp's `<provenance-editor>` on the puzzle page and in the essay panel; browser-safe | — |
| `provenanceEditService.js` | The editor's server side: proxies the element and its preview, and applies its fields on Save through provenance-mcp's `/api/edit` | provenance-mcp |
| `essayCopy.js` | The essays as a file for the publishing app's import, and comparing each copy with its original (`npm run essays:copy`) | — |
| `essays.js` | Essay documents (an essay's IASP source, kept as the master copy) and the service behind `save_essay`, `get_essay`, the webhook's publish, and `npm run essays:rerender` | — |
| `iaspClient.js` | iasp-mcp's Ghost tools over MCP (`IASP_MCP_URL`), the LAN workspace's essay service (here or in the publishing app), and the essay admin routes | — |
| `publisherClient.js` | The publishing app's agent API (`ESSAY_PUBLISHER_URL`, `ESSAY_PUBLISHER_KEY`) | iasp-publisher |
| `publisherEssays.js` | Essays kept in the publishing app: the service behind `save_essay`, `get_essay`, the panel, and the list of essays that match nothing | `essays.js`, `publisherClient.js` |
| `essayPanel.js` | The essay panel on the puzzle and catalogue edit screens (state and links, no editing); loaded by the browser too | — |
| `authoringDeployPlan.js` | `npm run authoring:deploy` argument parsing, PR-to-branch resolution, and the remote script that redeploys or switches, fast-forwards, installs changed packages, and refuses to restart on a branch that does not include `origin/main` | — |
| `authoringEnvSync.js` | `npm run authoring:deploy -- --env`: the `.env` sent to the LAN authoring server (all but `AUTHORING_DEPLOY_PASSWORD`), the names-only comparison with the server's copy, and the remote scripts that read its digests and overwrite it in place | — |
| `authoringStatusProbe.js` | Turns `/admin/server-revision.json` into the one-line `{ text, tooltip, level, open }` JSON that `tools/authoring-status.mjs` prints for the status-bar extension | — |
| `mcpAuthoringServer.js` | MCP tool schemas and handlers over the shared content/draft services | official MCP server SDK, Zod, shared services |
| `draftRepository.js` | Runtime-neutral draft repository contract, limits, fingerprints, errors, and in-memory reference implementation | `nonCryptographicHash.js` |
| `d1DraftRepository.js` | Owner-scoped D1 implementation with one current document, optional draft layout document, `expectedRevision` OCC, and a capped working-copy undo stack | D1 binding, `draftRepository.js`, `layoutDocument.js` |
| `hostedAuthoringContentService.js` | Worker-safe published-content discovery, JSON-LD validation, guidance, and Git-transition previews | puzzle/catalogue registries and runtime-neutral validators |
| `hostedMcpAuthoringServer.js` | Focused authenticated hosted tool/resource surface | official MCP server SDK, draft/content services |
| `learningIntroductionValidationCore.js` | Runtime-neutral learning-introduction structure and embedded-Markdown checks | `learningIntroduction.js` |
| `jsonLdProfile.js` | Version/type constants plus constrained JSON-LD profile checks | nothing — pure data validation |
| `puzzleJsonLd.js` | Stable-ID puzzle import/export adapter | `jsonLdProfile.js`, category slugging |
| `catalogueJsonLd.js` | Catalogue manifest and portable `@graph` bundle adapters | puzzle adapter, profile, category helpers |
| `lensEngine.js` | Pure Concept Lens phase, current-lens, result, and renderer-class helpers | nothing — pure data/state |
| `catalogueRegistry.js` | All Puzzles derivation, catalogue lookup/membership, category partitions, entries, and progress | `puzzles/categories.js`, `puzzles/domains.js`; git `catalogues/index.js` in Node / production boot |
| `librarySearch.js` | Library search matching: puzzle rank (title/category/tag, citation author/title, subcategory, board terms, optional full-text prose) and catalogue title/description, including nested catalogues | `catalogueRegistry.js`, `puzzles/categories.js` |
| `catalogueNavigation.js` | Catalogue-aware URL parsing and route serialization | `catalogueRegistry.js`, `puzzles/categories.js` |
| `appNavigation.js` | Active catalogue context, route dispatch, `pushState`/`popstate`, and puzzle-opening rules | `catalogueNavigation.js`, `catalogueRegistry.js`, injected view/load callbacks |
| `overviewRenderer.js` | Library/catalogue/category/related cards, progress, breadcrumbs, overview sharing, and puzzle-info DOM; authoring play searches facts/lessons/drafts | `catalogueRegistry.js`, `librarySearch.js`, `playerSessionStore.js`, `termInfo.js`, injected navigation callbacks |
| `layoutAuthoring.js` | `createLayoutAuthoringController(...)` → `{ onPuzzleLoaded, onModeSwitched, onBoardResized, syncStarFreeStripButtons }` (`onModeSwitched` follows `game.js` `setMode`, which switches the layout view in place); owns the mode-neutral `?author=layout` panel (saved-layout loading and reporting, the Fixed positions checkbox), the Board settings card beside it (board size, the Star free-term strip), the Experiments card (bridge pre-connect, lens flow trace, lens reveal cue and its Try row), the Site settings card, and the `?admin` Edit layout button. These cards are the only controls for layout board settings and site settings, and every puzzle control on them saves through `saveLayoutBoard`, never the draft document. Every control saves in place and puts the saved layout document into the puzzle in memory; one that changes how the board starts then calls the injected `restartBoard` | `layoutDocument.js`, `layoutHints.js`, `layoutStore.js`, `starLayoutRepository.js`, `lensRevealCue.js`, injected state/board accessors |
| `layoutApi.js` | Browser save/clear client: one mode's layout (`saveLayout`) or the board settings (`saveLayoutBoard`); receives the merged layout document | `layoutDocument.js`, D1 authoring routes |
| `layoutDocument.js` | The layout document: per-mode entries and board settings, merge and normalize, `savedAt` stamps, author/auto `source`, the publish merge (`mergePublishLayout`), auto-over-author checks, `boardSizeOwner`, and `LayoutConflictError` for conditional writes | `puzzleBoardSize.js` |
| `layoutHints.js` | Reads a saved layout as an arrangement: Graph and Circle hints (cluster order, rotation, offsets) and Star adaptation; the minimal hint-shape check | nothing — pure |
| `layoutPublication.js` | Save- and publish-time layout validation: strict for an exact layout being saved, shape-only for hints, lenient with `warnings`/`fallbackModes` for layouts a content edit outdated | `layoutDocument.js`, the three layout schemas |
| `layoutRecentre.js` | Re-centres a layout onto another board size (positions keep their place relative to the centre), checks it still fits, and re-centres saved fixed layouts for an unchanged puzzle in memory on load and on a size change | `layoutDocument.js`, `layoutHints.js` |
| `layoutAttention.js` | Which saved layouts need attention, from the stored document alone: defect counts by severity tier (shared with `tools/layouts-auto.mjs`) and fixed layouts outdated by a puzzle revision or board size. Feeds the puzzle list's Layouts chips | `layoutDocument.js`, `layoutHints.js`, `puzzleBoardSize.js`, `simplifiedPuzzleSchema.js` |
| `layoutPassJobs.js` | Runs `tools/layouts-auto.mjs --json` for one puzzle (or `--draft` working copy) as a child process for the layout-authoring panel's Run layout pass / Save automatic layouts and for the automatic pass; one run per puzzle or `draft:<id>`, last result kept. Served by `localPlayCorpus.js` at `/admin/puzzles/<id>/layouts-auto` (`?draft=<id>` for a working copy; POST starts, GET reports) | Node `child_process` |
| `autoLayoutWatcher.js` | `AUTO_LAYOUT_PASS=1`: polls D1 for changed working copies and runs the layout pass on each once its board settles, one at a time, with its state in the authoring data directory | `layoutPassJobs.js`, D1 working copies |
| `layoutBudget.js` | Search budgets: `standard` (live play) and `extended` (the automatic pass, `&layoutBudget=extended` on the D1 authoring player only) | nothing — data |
| `playerLayoutEffort.js` | Classifies player drags and decides whether a board is the player's own (see "Saved player sessions") | nothing — pure |
| `circleMemberOrder.js` | Circle member stacking: compact base order, the compact-stack radius, `pillAnchor` (an ideal line leaves its target from the facing side end, or the top or bottom centre of an end-row target), and the re-stack that avoids crossings between those lines, then hides the least of them under other pills, then prefers an end row facing the bridge | `geometry.js` |
| `graphLayoutSchema.js` / `circleLayoutSchema.js` | Renderer-independent validation for authored Graph/Circle documents | `layoutDocument.js` revision fingerprint |
| `authoringStudio.js` | `createAuthoringStudio(...)` → `{ load, hide, handleTap, isConstruct }`; LAN `/?draft=` Construct inspectors; `/?draft=&view=play` hides the studio | `authorEngine.js`, `authoringBoard.js` |
| `graphLayout.js` | Deterministic Graph candidate generation and scoring, hint-steered search, and `repairGraphLayout` (single-pill moves that strictly reduce defects) | `geometry.js`, `layoutHints.js` |
| `gameLogic.js` | `createGameEngine(...)` → `{ handleTap, connectToCluster, checkClusterCompletion, showSolution }`; Table cell assignments reuse ordinary taps through `connectToCluster` | none directly — everything it needs (DOM-touching functions, `isDone`/`isBridge`, live `state`/`mode` accessors) is injected |
| `graphRenderer.js` | `createGraphRenderer(...)` → `{ buildGraph }` | `graphLayout.js`, `layoutTransition.js`, injected dependencies (optional `onBackgroundClick` for construct) |
| `starRenderer.js` | `createStarRenderer(...)` → `{ buildStarGraph }` | `geometry.js`, `layoutTransition.js`, `puzzleGraph.js`, injected dependencies |
| `setRenderer.js` | `createSetRenderer(...)` → `{ buildSetGraph }` | `geometry.js`, `layoutTransition.js`, `puzzleGraph.js`, injected dependencies |
| `tableRenderer.js` | `createTableRenderer(...)` → `{ buildTable }`; alphabetic term rows, diagonal cluster headings, shared membership checkboxes and lens feedback; no coordinates or simulation | `idealTarget.js`, `lensEngine.js`, `termInfo.js`, injected dependencies |

The three UI controllers, the authoring studio, and the engine/renderer modules use a
factory-with-injected-dependencies convention (mirroring Letter Punk's
own `createGameEngine`/etc.) rather than closing over `game.js`
internals. For the engine and renderers this matters because `state`
and `mode` are *reassigned* — a fresh `state` object per `loadPuzzle`
call, a new mode string per `setMode` call — so each factory takes
`getState`/`getMode` accessors, not one-time values. The four renderers
also share `state` itself as a coordination point: whichever mode is active sets
`state.paint`/`drawLinks`/`onLinkAdded` (and
`state.captureManualOffset`/`reconcileManualOffset`, for Circle mode's
manual-drag-position preservation) so `gameLogic.js`'s `handleTap`
never has to know which rendering mode is currently active.

One consequence worth knowing: a module's top-level scope doesn't leak
onto `window` the way the old classic `<script>` did. `game.js` still
deliberately exposes a small `window.CC` object (`state`/`mode` as
getters, plus `isDone`/`isBridge`/`handleTap`/`showSolution`) — see the
"test/debug hooks" comment near the bottom of the file — purely so
`tests/*.mjs` (which drive a real browser via Playwright and read page
state through `page.evaluate`) and manual devtools poking still have
something to reach through. Nothing else outside `game.js` should rely
on globals; import what you need instead.

## Saved player sessions

Each puzzle has a revision-aware local record under
`ccPlayerSession:v1:<puzzle-id>`. It stores semantic connection pairs,
the puzzle's last-used mode, completion state, optional Concept Lens
progress, a map of independent mode layouts, and layout effort. Lens progress includes
the current round, selection/reveal phase, and selected term words.
Connection pairs use term text rather than transient numeric node ids;
the compact numeric representation remains exclusive to share URLs.

The three diagram modes implement the renderer layout-adapter contract
(`capture`, `apply`, `validate`, `metrics`, and `autoLayout`). The same
adapter serves player sessions and layout authoring; an authoring purpose
selects the renderer's authored document shape while the default preserves the
player-session snapshot shape. Star resumes term and cluster-title
positions, Graph resumes its term positions and player pins, and Circle
resumes cluster centers and connected bridge pills (ordinary terms remain
deterministically positioned inside their circle).

Table remembers its mode and uses the same semantic moves and lens state,
but stores no coordinates. Its adapter declares only `mode: "table"`;
switching back to a diagram restores that diagram's own arrangement.
Table is available in play and in `?author=layout` for inspection and playtesting.
Its authoring preview exposes shared lens settings and their Try controls but
hides coordinate saves, geometry metrics, layout passes, and diagram board size.
It has no authoring layout document or capture adapter. Construct editing
continues to use the diagram modes; draft Play and layout-preview links accept Table.
Its `state.tableOrder` retains the current visit's alphabetical, focused-cluster,
or completed grouped view across mode switches. Heading sorts inspect only
confirmed memberships. Grouped views repeat bridges using the same node
objects, with distinct row IDs; lens selections and feedback stay synchronized
across those rows. View changes never write connection history, and solving
does not automatically change the single-table view's selected order.
Within a cluster, ordinary members are alphabetical and bridges follow their
revealed ideal endpoint, with alphabetical siblings and an indented glyph.
Bridges without a placed endpoint occupy a final Shared connections section.
`clusterGroup` derives both order and parent annotations from confirmed
memberships; its render signature includes endpoint identity so indentation
updates even when the row sequence stays the same. Alphabetical and Other
terms lists stay flat.

Table feedback uses `connectToCluster`'s outcome from the shared rules engine
to remember only incorrect choices. Every blocked unchecked cell uses the
lens error palette for 650 ms; an existing check gets a cluster-color outline.
Renderer disposal clears its timers. Optional `tableFeedback` session metadata
stores the per-puzzle remember preference and rejected term/cluster pairs.
Normalization ignores invalid markers without dropping moves or lens progress,
and old sessions default to no notes. Markers stay unchecked, carry accessible
descriptions, and are shared across repeated rows. Turning remembering off
hides prior notes and stops recording; Start over clears them. Share URLs
continue to contain only the puzzle's normal correct-move history.

Show term info adds an optional final column using only each node's ordinary
`info.text`. It never includes earned bridge facts or endpoint annotations.
Column visibility is remembered in `ccTableShowTermInfo`; cluster columns keep
their 44 px width, and descriptions wrap beside the sticky term column on
mobile. Group and section headings update their spans as visibility changes.

Separate completed clusters is an optional display preference stored in
`ccTableSeparateCompleted`. It uses a working membership table and a completed
area containing one compact table panel per cluster, with distinct heading and
row IDs. Below 800 px of available board width, that area stacks beneath the
working table. The split view gives small diagram canvases a wider display frame
without changing their authored canvas dimensions. Working-table heading sorts
remain available; the separate completed panel already groups its clusters.
Completion follows the game's ordinary-member rule. Each completed cluster's
last ordinary move determines its position, newest first; replay, diagram
switches, and cluster resets therefore need no separate ordering metadata.
Later bridge placements update the groups without changing their positions.
Unfinished bridges remain in the working table and appear in completed groups
only for confirmed memberships. A finished bridge leaves the working table
once at least one completed group can display it. Every repeated row uses the
same underlying node for canonical annotations and lens selections. The completed
list creates no membership columns or inputs; unfinished bridge placements and
remembered rejection markers remain in the working table. Panel group titles
provide cluster details and context menus. The column heading row is shown only
when term info is enabled, and descriptions fit the completed panel's available
width. A responsive grid flows cluster panels across the available width and
wraps them into additional rows. Completed panels have natural height and
visible overflow, so all terms remain exposed without internal scrollbars.
Once `made === need`, the working table hides and completed panels occupy the
full board width, including during all lens phases. Keyboard focus follows a
migrating checkbox to its completed term button. Vertical arrows stay within
each cluster; horizontal arrows move to the adjacent cluster panel, or from
the first cluster back into the working table while classification continues.

`tableLensEffects.js` implements DOM counterparts of the SVG reveal effects.
The game dispatches to the active renderer's effects while retaining shared cue
resolution, answer targeting, reduced-motion policy, and directed trace plans.
Ripple pulses term outlines; Spotlight dims non-answer rows; every displayed
copy of an answer term participates. Explanation hover/tap pings the same
labels. Cues wait for a target to become visible and finish before traces start.
Directed trace legs reuse `lensFlowTracePlan` and `LENS_FLOW_TRACE_TIMING`;
endpoint pulses and bridge underline sweeps follow the authored direction.
Undirected and bidirectional bridges get simultaneous endpoint/bridge pulses
without implying a one-way flow. A missing ideal endpoint uses the cluster
title; unplaced ideal terms are never disclosed. Reduced-motion traces remain
stationary until the next lens. Each run owns its timers, animations, observer,
and temporary classes. Lens changes, row regrouping, Try replacement, and
renderer disposal cancel them without firing a cancelled cue's continuation.
Authoring Try and Try flow trace do not save settings or change lens answers;
the working-copy controls still save through the shared layout-board API.

Layout effort (`modules/playerLayoutEffort.js`) records how much the player
has arranged each mode's board, so polishing can respect it. Each renderer
reports the start and end of a player drag (`onPlayerDragStart` /
`onPlayerDragEnd` on `state`); `game.js` measures the board's defects with
the renderer's own `metrics()` before and after, in that engine's severity
order. A drag that moves a pill at least 30 board units is deliberate. It
counts unless it made the board worse, so a drag made purely for taste
counts as much as one that fixes a crossing, and a worsening drag counts
against. Drags on the solved board weigh 1; drags while the board is still
being built weigh ½, since the force simulation keeps adjusting what they
place. The record per mode is `{ kept, worsened, buildKept, buildWorsened }`.
At a net weighted score of 2 the board is the player's: the polish control
then calls the renderer's `repairPlayerLayout` (Graph, Circle) or runs Star's
detangle with `preservePlayerLayout`, which keeps positions and moves only
pieces involved in a real crossing or overlap. Otherwise polishing goes to
the saved layout (Star via `polishToSaved`, skipping its live detangle). A
mode record with any invalid counter reads as no effort and never invalidates
the rest of the session.

Restoration precedence is:

1. Explicit `&moves` or `&solved` URL state.
2. A compatible local player session.
3. The active renderer's authored/automatic layout fallback.

An explicit `?mode=` still overrides the saved mode for that page view
without changing the saved per-puzzle preference. Switching modes through
the controls does update it. Start Over clears that puzzle's saved moves
and all saved mode layouts. A changed puzzle revision makes an older
record inapplicable rather than attaching connections or coordinates to
changed content.

Learning-introduction acknowledgement deliberately uses a separate
`ccLearningIntroduction:v1:<puzzle-id>` record. It stores only `read` or
`skipped` plus a server-derived content fingerprint;
resetting board progress therefore does not make a learner repeat preparatory
material, and changing the lesson automatically invalidates stale
acknowledgement without asking an author to bump a field.

## Concept Lens lifecycle

Puzzles without `lenses` still move directly from `assembling` to
`complete`. A puzzle with lenses instead follows:

```text
assembling → lens-preparing → lens-selecting ⇄ lens-revealed → complete
```

`gameLogic.js` detects map completion but delegates the sequence to
`game.js`, which owns the panel, persistence, and final completion
analytics. `lens-preparing` waits for any renderer-specific solved-layout
pass — including an uncrossing pass on a live player completion, not only
Show Solution — then `freezeForLenses` stops movement so every round
reuses a stable spatial map. After that freeze, a drag is still a literal
placement so the last connected node can be nudged; taps continue to
select lens answers. All four renderers read the same pure class result
from `lensEngine.js` and otherwise retain their own layout logic. Related
puzzles and the completion event are deferred until the final lens is
finished.

Circle's completed-layout pass exhaustively evaluates the meaningful
angular cluster orders (the catalog currently has at most four clusters),
along with rotations and radial scales. For each arrangement it places
bridge pills from a bounded set of corridor candidates and scores hard
circle/pill/heading overlaps before line crossings, lines through headings
or unrelated circles, and total edge length. Cluster headings are geometric
obstacles, not merely a drawing layer, so a bridge cannot win by covering
one. Player-pinned circles and bridge pills remain fixed throughout the
search. Circle gets a taller wide-mode viewBox (`1050×780`) than Star to fit
two rows of the largest content-sized circles without crowding.

Graph's completed-layout pass exploits the solved board's real term-level
topology: ordinary terms form small hub-and-spoke clusters, while bridge
nodes connect specific ideal terms across clusters. It exhaustively
evaluates meaningful angular cluster orders, rotations, and radial scales.
Each candidate is settled with a private deterministic D3 simulation and
then scored from its actual geometry—pill overlaps and bounds first, then
line crossings, lines through unrelated pills, and total edge length. A
drag on a solved Graph board pins that term as a player preference; later
polish passes and saved-session restoration preserve it.

## Testing

The site itself has no dependencies and one build step: `puzzles/manifest.js`
is generated from `puzzles/index.js` (`npm run puzzles:build-manifest`) and
never committed. `npm run dev`, `wrangler dev`/`deploy`, and the test scripts
build it; any other way of serving the folder needs that command run first.
`tests/` is the one part of this project with dependencies, since driving a
real browser needs one. First time, or after pulling changes to `package.json`:

```
npm install
npx playwright install chromium   # only needed once, downloads the browser
```

Then, any time, use the quick node-only loop:

```
npm run test:quick
```

No Chromium or dev server is needed. Engines, schemas, canonicalization,
freeze planning, draft-review rendering, and MCP tool contracts run here.
The target is under roughly 15 seconds. A test that touches the browser
cannot be in this suite — the runner hands quick tests a page that throws on
first use, so a misplaced test fails loudly instead of quietly needing
Chromium.

```
npm test
```

The standard suite is the quick suite plus the routinely affordable browser
tests and process-spawning local-dev checks, in a throwaway static server and
headless browser. Its target is under roughly 60 seconds and it is the
pre-commit run; in practice about 20 seconds, because the browser tests run
four at a time (`--lanes=N`, or `TEST_LANES=N`; `--lanes=1` is the old
one-at-a-time order, for chasing a suspected cross-test interaction). The
suite is bounded below by its longest single test, so shortening the suite
now means shortening `playCorpus`, not adding lanes. The corpus-wide browser sweeps, navigation scenarios, and
layout-quality searches are reserved for:

```
npm run test:extended
```

Run the extended suite when changing shared rendering, layout algorithms,
navigation/session behavior, the test runner itself, or before a release—not
after every content or documentation edit. The JSON-LD interchange tests
live here only: JSON-LD is a roadmap item, not an operational feature.
`npm run test:all` is retained as an alias for compatibility.

Each tier earns its name by its budget (quick under ~15 s, standard under
~60 s). A tier that outgrows its budget sheds a test to the next tier
rather than keeping the name.

The standard suite can also be partitioned by the surface being changed:

```
npm run test:play       # play-side standard tests plus shared infrastructure
npm run test:authoring  # authoring-side standard tests plus shared infrastructure
npm run test:shared     # only shared infrastructure
```

The same filter works with any tier, for example
`npm run test:extended -- --side=play`.

Puzzle PRs are gated by `npm run validate`, JSON-LD `content:check`, and the
Worker unit suite in
[.github/workflows/content-validation.yml](../.github/workflows/content-validation.yml).
Hosted puzzle PRs omit `puzzles/index.js` (GitHub cannot union-merge concurrent
registry splices); CI and
[.github/workflows/sync-puzzle-registry.yml](../.github/workflows/sync-puzzle-registry.yml)
run `npm run puzzles:ensure-registry` so on-disk modules still get registered.
Always run `npm run validate` when puzzle content changed; it catches schema
mistakes the browser suite doesn't (and runs in milliseconds, no browser
needed).

Each file in `tests/` covers one concern; add a puzzle-authoring
regression by writing a module that exports `name` and an async
`run(page, baseURL)`, then adding it to the list in `tests/run.mjs`.
`tests/layout-sanity.mjs` is part of the extended suite and is the one to lean on when
adding puzzles with unusual cluster counts or shapes — it's the
automated version of the overlap checks used by hand throughout this
project's early layout work.

`tools/check-wiki-links.mjs` is separate from `npm test` on purpose —
it calls Wikipedia's API, so it's a manual/occasional run rather than
something that should block every commit or need network access to
just run the regression suite:

```
npm run check-wiki-links            # trusts titles checked in D1 within the last week
npm run check-wiki-links -- --force # re-checks everything
```

It verifies that every term or bridge still relying on the
auto-generated Wikipedia search actually has a matching article. That verifies
the compatibility fallback; it
does not make uncurated search the preferred authoring outcome. A verified
direct resource is normally better, with search retained deliberately only
when its result set offers useful exploratory paths. The tool also checks every curated
`wiki:Title` in `links` (and leftover link/extraLink) resolves too, including `wiki:Title#Section`
(the checker verifies the article; the heading is author-verified).
That's almost always a real typo if it doesn't — see
[AUTHORING.md](AUTHORING.md) for the `wiki:` shorthand itself. It also flags a resolved title that turns out to be
a Wikipedia disambiguation page rather than an actual article — a real
dead end, not just an imprecise match (`ATP` was a real example: its
auto search landed on a disambiguation page, not the molecule).

**What it can't catch: a title that resolves to a real article, just
the wrong one** — "consumers" once linked cleanly to `Consumer` (the
economics sense) instead of `Consumer (food chain)`, and this tool had
nothing to flag, since that link wasn't broken by its definition of
broken. See "Give a term its own `link` only when that destination is
distinct" in [AUTHORING.md](AUTHORING.md) for what actually catches that
(reading the article, not just checking it exists) and why an unverified
guess is worse than leaving a term unlinked, with the cluster carrying
the topic page when that's the right zoom-out.

Board terms, clusters, and bridges no longer receive an automatic
Wikipedia search chip. `check-wiki-links.mjs` therefore checks authored
`wiki:` titles, plus overview surfaces (puzzle, category, catalogue) that
still use a search fallback when they have no authored `links`. An
"auto-search" finding from this tool is for those overview surfaces, not
an acceptable steady state for a board term. Results are remembered in
the `wiki_link_checks` table — Postgres when `AUTHORING_DATABASE_URL` is
set, otherwise D1 — the same rows the LAN server's Monday link-health
timer, the draft page's link flags, and the `check_puzzle_links` MCP tool
share — so re-running only hits the network for titles nobody has checked
recently. Without that store configured it still runs, asking Wikipedia
for everything.

## Catalogue routing and browser history

`modules/catalogueNavigation.js` is the single parser/serializer for
Library, catalogue, category, subcategory, related-set, and puzzle context
URLs. `modules/appNavigation.js` owns active catalogue context and
DOM/history route dispatch, while `modules/overviewRenderer.js` owns
the catalogue-facing DOM. Catalogue membership and filtering stay in
the pure `modules/catalogueRegistry.js`.

Initial route precedence is:

1. a valid `?puzzle=` (with a catalogue retained only when it contains
   that puzzle);
2. a valid legacy `?puzzles=` related set;
3. an explicit valid `?catalogue=` plus `category`, optional
   `subcategory`, or `view=all`;
4. an explicit catalogue overview;
5. a legacy bare `?category=` within All Puzzles;
6. `?library` or a parameter-free root visit;
7. the existing showcase/remembered-next fallback for stale or unrecognized
   parameterized routes.

An invalid explicit catalogue opens the Library. A valid puzzle paired
with an invalid or nonmember catalogue still opens the puzzle under
neutral All Puzzles context.

UI navigation calls `history.pushState`, and `popstate` reparses and
renders the URL. Before leaving a puzzle reached from a route without a
puzzle parameter, `appNavigation.js` replaces that otherwise-ambiguous
history entry with the actual puzzle URL so Back can return to the puzzle
the player really left.

`moves` and `solved` replay only once after initial bootstrap. Later
same-document navigation, Back, and Forward restore canonical local
sessions but never replay those stale URL instructions. A valid manual
`mode` parameter is preserved while navigating within that page view;
ordinary Share links still do not generate it.

See [CATALOGUES.md](CATALOGUES.md) for the data model and full URL list.

## Sharing links

The Share button (`game.js`, near `shareBtn`) copies a URL encoding
whatever's currently on the board, built from three independent query
params it generates itself:

- **`?puzzle=<id>`** — selects that puzzle. `<id>` is the puzzle's own
  `id` field (see `puzzles/`). A missing or unrecognized id doesn't
  error — it falls through to default-landing instead (see "Default
  landing" below), same as a stale/unrecognized `?category=`/
  `&puzzles=`.
- **`&solved`** — a bare flag (no value). Re-runs `showSolution()` on
  load, which already recomputes the canonical authored solution from
  whatever the *current* puzzle data is. Used whenever the puzzle is
  fully solved at share time, since it's both terser than `&moves` and
  — because it never encodes anything puzzle-specific — still works
  correctly even if the puzzle is edited after the link was shared.
- **`&moves=<encoded>`** — used instead, when the puzzle is only
  partly solved, to hand a board back and forth between two people:
  each connection made so far is a (source, target) pair of node ids
  (`state.moveHistory`, appended to in `handleTap`'s connect branch),
  packed two-characters-per-connection into a base64url-ish alphabet
  (`MOVE_ALPHABET`). On load these pairs replay as simulated taps
  through `handleTap` itself — the same mechanism `showSolution()`
  already uses — rather than reconstructing board state some other
  way, so fact cards, ideal-bridge highlighting, and completion
  detection all just happen naturally. Unlike `&solved`, node ids are
  a *positional* ordering (see `loadPuzzle`'s node-building loop), so
  this only round-trips correctly against the same puzzle content it
  was generated from — editing a puzzle after sharing a `&moves` link
  is the one case this doesn't handle gracefully (it degrades to
  whatever partial state decoding produces, or the plain puzzle if
  decoding fails outright, never an error).

When the puzzle was entered through a valid Library route, Share preserves
its originating `&category=<slug>` and optional
`&subcategory=<stable-id>`. Curated routes also include
`&catalogue=<id>`. Every association is checked against canonical membership
before it is emitted; direct shares remain compact and All Puzzles routes
omit `catalogue=all`.

Mode (Graph vs. Star vs. Circle) is deliberately never part of a link
the Share button generates — it's a per-visitor display preference
already persisted via `localStorage`, not something a sharer should
force on whoever opens the link. But a fourth param,
**`?mode=graph`/`?mode=star`/`?mode=sets`**, is still read (just never
written by Share): meant to be added by hand
to one's own bookmarks — a personal list where a given puzzle is
preferred in a given mode — it overrides the stored preference for
that page view only, without persisting the override back to
`localStorage`. A garbage value falls back to the normal stored/default
logic rather than erroring.

Circle mode's button is labeled "Circle" (renamed from "Sets" once a
second node-link mode, Star, made the old label's mathematical framing
read oddly next to "Graph"/"Star" naming the board's *shape* instead),
but its internal `mode` value, `localStorage` key, and `&mode=` param
are all still `sets` — chosen deliberately, so this rename doesn't
break anyone's existing `?mode=sets` bookmark. `setRenderer.js` and its
`set-*` CSS classes/state fields (`state.setLayout`, `.set-circle`,
etc.) keep the old name too, for the same reason plus consistency
within the code itself.

Replaying `&moves`/`&solved` is a one-time bootstrap step after the
initial load, not folded into `loadPuzzle` itself — Start Over and later
same-document route changes can both call `loadPuzzle`, and neither should
re-apply a URL's state once the player has reset or switched puzzles.

### Sharing a group: the overview screen

Legacy category and related-set params share a *set* of puzzles instead
of one, landing on the overview view (`#puzzle-overview`, toggled opposite `#puzzle-view`
through `overviewRenderer.js`) rather than dropping the visitor straight into a puzzle
the way `?puzzle=` does — modeled on a course's module list, not a
locked lesson sequence, since neither grouping has a defined order
across its puzzles. The visitor picks one; nothing is entered on their
behalf.

- **`?category=<slug>`** — every puzzle sharing that `category` string,
  filtered live against the current `PUZZLES` registry rather than a
  frozen list of ids, so the link keeps working (and keeps growing) as
  puzzles are added to that category later. The value is a slug
  (`categorySlugFor` in `puzzles/categories.js`, e.g.
  `media-information-literacy`), not the raw display string — the old
  `?category=Media+%26+Information+Literacy` form still resolves too
  (`resolveCategory` in `catalogueRegistry.js` falls back to a literal match),
  so a link shared before this existed doesn't break, but the Share
  button only ever emits the slug form now. An unrecognized value
  (neither a known slug nor a known raw name) falls through to the same
  default-landing logic an unrecognized `?puzzle=` id does (see
  "Default landing" below).
- **`&subcategory=<id>`** — an optional category-relative partition. It is
  honored only alongside a valid category and only when represented in the
  active catalogue. `all` opens every puzzle in the parent category;
  generated `other` opens currently unassigned puzzles. Invalid or empty
  partitions fall back to the parent category rather than leaving the
  subject. Puzzle routes retain this context only when the puzzle belongs to
  that subcategory.
- **`&puzzles=<id1>,<id2>,...`** — an explicit id list, for sharing a
  `relatedPuzzles` set (see the puzzle schema reference in
  `AUTHORING.md`) rather than a whole category. Unrecognized ids are
  silently dropped, not treated as an error; if *none* of them resolve,
  this also falls through to default-landing.

The overview screen's own subtitle (`#overview-subtitle`, populated via
the same `renderInfoLine` helper `#puzzle-info` uses) is sourced
differently for each: a `?category=` overview shows that category's
own `info`, if registered (`puzzles/categories.js`, see "Category info"
in `AUTHORING.md`); a `&puzzles=` overview shows the *first* listed
puzzle's own `relatedPuzzles.info` — that puzzle is always the "anchor"
by construction, since the only two things that ever produce a
`&puzzles=` link (the completion screen's own share link, and the
overview's own Share button re-encoding whatever it's currently
showing) both preserve that ordering. Either way, no `info` registered
or authored just means no subtitle at all, not an error.

Both are reachable without hand-typing a URL: the overview screen has
its own Share button (`#overview-share-btn`, reusing the same
`copyLink` helper the puzzle Share button does), and the
completion-screen "Related puzzles" section (shown once a puzzle with
`relatedPuzzles` is fully solved) has a "Share these related puzzles"
link that bundles the just-finished puzzle plus its listed related ones
into a `&puzzles=` link.

Getting back to an overview later doesn't require re-sharing a link:
the global **Library** button (`#browse-puzzles`, next to the picker)
opens All Puzzles plus the curated catalogues. A catalogue overview
derives category cards from its own canonical members; All Puzzles
therefore preserves the old comprehensive subject browser without
making that browser the Library itself. A category adds a subcategory-card
level only when its active puzzle set contains at least one registered
assignment; otherwise it keeps the original direct puzzle list. Registered
but absent subcategories stay hidden, while unassigned members appear under a
generated Other card. Every card in an overview list (`.related-card`)
carries a right-aligned label naming what a click does — `.card-play`
("Play ▶", bold) for a puzzle card, `.card-count` ("4 puzzles →",
muted) for a category card — since a card received cold, with no other
context (a shared `&puzzles=` link's recipient especially), otherwise
has nothing on it inviting the click or distinguishing the two. The compact
header picker stays visible as a shortcut to category, subcategory, and
catalogue landing pages; individual puzzles remain on the corresponding
Library lists. Breadcrumb and Back-to-catalogue controls retain the
local return path while related puzzles remain the completion handoff.

### Default landing

A parameter-free root visit opens the Library, which is now the main landing
page. A `?puzzle=`/`?category=`/`&puzzles=` route that names nothing real
still lands directly on a live, playable puzzle rather than a blank state.
`goToDefaultLanding` (`game.js`) picks that fallback via:

- If this browser has a remembered last-played puzzle
  (`localStorage.ccLastPuzzle`, set by `loadPuzzle` on every puzzle
  load, whichever path led there) **and** that puzzle lists a
  `relatedPuzzles` entry, it advances to that entry's puzzle — the one
  deliberately-authored "what's next" signal this catalog has, so a
  returning visitor with one available moves forward through it rather
  than replaying the same puzzle again.
- Otherwise — there is no remembered puzzle, or the remembered puzzle has
  no `relatedPuzzles` to advance into — it picks
  a puzzle at random from `puzzles/showcase.js`'s
  `SHOWCASE_PUZZLE_IDS`, a short hand-picked sample rather than the
  whole catalog: a few good ones to make a first impression with, not a
  judgment call on the rest (see that file's own comment). Falls back
  to the whole catalog if that pool is somehow empty, so this never
  dead-ends the page.

Both lookups are fresh each time, not trusted blindly, in case the
puzzle or its listed `relatedPuzzles` entry has since been removed from
the catalog. `validate.mjs` catches a stale/typo'd id in
`SHOWCASE_PUZZLE_IDS` the same way it catches one in `relatedPuzzles`.
The Library is also available through the explicit `?library` route and the
header control. The fallback remains puzzle-first only for stale or
unrecognized parameterized links.

`tests/sharing.mjs` covers the legacy puzzle/group params, including the
Start-Over/later-navigation-shouldn't-replay distinction for `&moves`, that
`&mode=` never persists, a couple of malformed `&moves` values that
must degrade to a plain load, the overview screen's own behavior
(category listing, id-list filtering, its Share button emitting a
slugified `?category=`, a raw pre-slug category name still resolving
correctly, picker navigation between category overviews), and default-landing
fallback itself (the next-vs-random branch exercised directly against known
puzzles, and that an unrecognized `?puzzle=`/`?category=`/`&puzzles=`
falls back to the same logic rather than erroring).
`tests/catalogues.mjs` covers Library/catalogue/category routing,
membership-relative counts, history, context-aware picker and related
navigation, sharing, canonical completion progress, term-info placement,
and narrow-screen behavior. `tests/subcategories.mjs` covers progressive
subcategory activation, category-relative helpers, All/Other partitions,
filtered counts, direct and invalid routes, context-preserving sharing,
direct-route fallback, history, breadcrumbs, and narrow-screen behavior.
`tests/library-search-engine.mjs` covers Library search matching and
ranking (title/category/tag, citation author/title, subcategory, board
terms, catalogue title/description, nested catalogues).
`tests/library-search.mjs` covers the Library search box itself: live
filtering, mixed catalogue/puzzle results, navigation, and reset.

## Deployment & analytics

Live at https://concept-clusters.jmajerus.workers.dev — the site runs
as a Cloudflare Worker with static assets (`wrangler.jsonc`) — one
Worker serves `index.html` and friends via the `ASSETS` binding (same
static files as before; this used to be a Cloudflare Pages project),
plus a few small backend pieces that need somewhere to run:

- **Public play** — the public Worker reads only published D1 puzzles,
  categories, and catalogues through its `AUTHORING_DB` binding. Its
  `/api/publications` response is the authority for Library membership,
  browse metadata, and withdrawals. The Worker omits browse records that
  equal the frozen manifest, keeping the response small. The browser loads
  a frozen module when its board and layout fingerprints match D1; otherwise
  it loads `/api/puzzles/<id>.json` on demand. The public Worker uses the
  route-scoped Cache API to cache successful responses at the edge for 30
  seconds while browsers revalidate. In an open tab, the index is
  checked on the next navigation after 30 seconds; a changed index reloads
  the selected route. If the index cannot be reached at boot, public play
  falls back to the deploy's static copy (the manifest and frozen modules)
  and says so; navigation retries the index every 30 seconds and reloads
  into live play once it answers. The static copy is as of the last Freeze,
  so during an outage it can show a puzzle withdrawn since: freeze soon after
  withdrawing one.
  Plain local static serving has no public-play meta tag and remains
  independent of D1.

- **Gameplay analytics** — `game.js` fires a `puzzle_load` event
  (puzzle, mode) whenever a puzzle loads, and a `puzzle_completed`
  event (incorrect-move count, time elapsed, whether Show Solution was
  used and whether there was progress before it) whenever one finishes
  — both to `POST /api/event`. Fire-and-forget: never awaited, wrapped
  in try/catch, silently no-ops if the endpoint is unreachable (e.g.
  `tests/` plain static server, which stubs this route to a bare 204 —
  see `tests/lib/server.mjs`). Not full interaction tracking, just
  these two moments. `puzzle_load` also carries the player's country,
  region, and city (from Cloudflare's own `request.cf` — edge-provided
  GeoIP inference, not client-supplied, so it can't be spoofed via the
  request body) — aggregate counts only, no per-user tracking.
- **Weekly link-health check** — the LAN authoring server
  (`modules/linkHealthSchedule.js`, Mondays at 06:00 UTC) collects every
  authored `wiki:` link from the published puzzles and resolves them with
  the same `modules/wikipediaTitles.js` the CLI uses, writing results to
  `wiki_link_checks`. The server's `/admin/link-health` page shows them.
  Wikipedia article titles do occasionally get renamed or merged; this
  catches that drift automatically.
- **Admin dashboard** (`src/admin.js`, `/admin`) — a password-gated
  page that queries Analytics Engine directly (server-side, via the
  SQL HTTP API — no token ever reaches the browser) and renders the
  gameplay data above as plain HTML tables. Its MCP tool-call and
  link-health sections query the `concept_clusters_authoring_events`
  dataset, which nothing writes to, so they are not a live feed; current
  link-health results are on the LAN server's `/admin/link-health`. Needs two
  secrets that aren't set by a normal deploy:
  ```
  npx wrangler secret put ADMIN_KEY   # a passphrase you choose
  npx wrangler secret put API_TOKEN   # Cloudflare API token, Account Analytics Read only
  ```
  Then visit `/admin?key=<ADMIN_KEY>` once — it sets a session cookie
  and redirects to the clean `/admin` URL. Without `API_TOKEN` set,
  the page still renders (login works) but shows a configuration
  warning instead of data.

The `puzzle_*` events write to one Analytics
Engine dataset (`concept_clusters_events`), discriminated by an
event-type blob — mirroring the pattern from the author's other
project, Letter Punk (`src/worker.js` and `src/admin.js` there).
Regenerate the manifest after editing any `wiki:` link:

```
npm run check-wiki-links
```

**Local dev**: `npm run dev -- --worker` (use that flag, not bare
`wrangler dev`, so `/admin/drafts` still reads local MCP JSON).

**Deploy**: The public play Worker deploys from `main` through
[`.github/workflows/deploy-play-worker.yml`](../.github/workflows/deploy-play-worker.yml).
A push to `main` that changes the Worker, the static site, or the manifest
starts it. The VS Code **Deploy game** button, and `npm run deploy`, dispatch
that same workflow when a push did not. Neither uploads the local checkout.
Gameplay is reviewed on localhost and on the LAN authoring server
(`/?draft=<id>&view=play`). Publishing in D1 makes a puzzle or correction
playable after the cache window; the workflow also applies pending D1
migrations before it deploys. The Pages predecessor auto-deployed on
`git push`.

## Known limitations

- Pill width is estimated from character count (`modules/puzzleGraph.js: pillWidth`); very long terms may clip
- Mobile works but isn't polished — a horizontal-overflow regression (the board rendering past the viewport edge) is covered by `tests/mobile-layout.mjs`, but touch target sizing and pinch-zoom are still unaddressed (see roadmap #9)
- Cluster colors support seven non-semantic hues (`teal`, `blue`, `amber`, `magenta`, `olive`, `brown`, `cyan`); purple is reserved for bridges and natural green/red for success/error feedback — see [AUTHORING-REFERENCE.md](AUTHORING-REFERENCE.md#cluster-colors)
- The 32-node puzzle limit and derived layout behavior are covered in [AUTHORING-REFERENCE.md](AUTHORING-REFERENCE.md#puzzle-node-limit)
- Cluster names are visible as a permanent heading in Circle and Star modes but never surface anywhere in (plain) Graph mode — there, cluster identity is color-only, and a cluster's name only appears via a wrong-guess hint message or the fact card after that cluster is fully completed. A player who hasn't triggered either yet may not know a colored cluster's name at all — deliberately so, per the player's own request: it's part of what makes Graph mode's extra challenge (over Star mode's otherwise-identical board) real

## Roadmap ideas (in rough priority order)

1. **Consider Vite** (or similar) — no longer needed for module imports (see "Code modules" above and `puzzles/`, both done with plain native ES modules), but would still add a real dev server and let `d3.v7.min.js` load via `import` instead of a classic `<script>` global, if that ever becomes worth the added build step
2. **Graphical board authoring** — the LAN construct canvas on `/?draft=` is the authoring environment (add terms, join clusters, create bridges, inspectors). `/admin/drafts` stays a prose ledger plus Publish / Cue / Hold. Freeze is on `/admin`. Working copies are Postgres on the LAN when `AUTHORING_DATABASE_URL` is set. See [docs/dev-briefs/graphical-board-authoring.md](dev-briefs/graphical-board-authoring.md). Catalogue and category documents are at `/admin/catalogues` and `/admin/categories`; published rows stay on D1, and LAN `/?catalogue=&view=author` edits Library cards. See [docs/dev-briefs/content-as-data.md](dev-briefs/content-as-data.md) and [docs/dev-briefs/graphical-catalogue-authoring.md](dev-briefs/graphical-catalogue-authoring.md).
3. **Richer authoring assistance** — local and Access-authenticated MCP authoring now exist, including draft history, validation, and LAN Freeze publication. Fact-checking and definition suggestions can follow as author-controlled assistance rather than broad web or Git tools. They write the same drafts `/admin/drafts` edits.
4. **Dark mode** — the palette is centralized in CSS custom properties, so this is a token swap
5. **Drag-to-connect** — drag a free node onto a cluster node as an alternative to tap-tap
6. **Bridge chains across puzzles** — sequence puzzles so completed clusters seed the next puzzle, letting students assemble a whole unit's concept map over time
7. **Assessment mode** — no seeds shown; grade the structure students build
8. **Touch/mobile polish** — larger hit targets, pinch-zoom on the board
9. **Player data export/import** — download everything the game keeps in local storage (progress, per-mode board arrangements, layout effort, learning-introduction acknowledgements) as one JSON file, and load it on another machine; standard browser download and file picker, no accounts or server. Share links already carry a single puzzle's progress, but not layouts
10. **Ontology graph viewer** — a read-only LAN admin page that queries the Oxigraph ontology graph live (see [ONTOLOGY.md](ONTOLOGY.md)) and draws it with the bundled d3: a puzzle id or SPARQL box in, puzzles linked by shared labels out, edges weighted by how many they share. For when result tables stop being enough; the YASGUI editor at the Oxigraph root covers ad hoc queries until then. Not an import into terminology-mcp, whose editor would turn puzzle-scoped terms into editable vocabulary
11. **Depth-agnostic subjects, if three levels stop being enough** — the taxonomy keeps three well-defined layers (domain, category, subcategory), each with its own record and job, and terminology-mcp's `cc-subjects` depth limit holds it there. Reconsider when the catalog grows enough that a fourth level is wanted: one subject-node record at every depth instead of per-layer kinds, and puzzles referencing their most specific node, ideally by terminology-mcp term id so moves and slug changes never rewrite a puzzle. Until then, per-layer tooling is cheaper than the indirection. See [dev-briefs/subjects-from-terminology-mcp.md](dev-briefs/subjects-from-terminology-mcp.md)
