# MCP client identity probes

Use this when calibrating authorship attribution: which identity each MCP
host sends in the call frame (`clientInfo`, `_meta`, HTTP headers), not the
language model name.

Calibration belongs to provenance-mcp: its probe store, `initialize`
check-ins, sightings queue, and the admin page that drafts match rules from
them. Clients probe it in one of two ways:

- **HTTP clients** (Claude on the web, the Authoring MCP Portal, anything
  remote) call provenance-mcp's own `probe_mcp_client`. Concept Clusters'
  HTTP server has no probe.
- **Local stdio clients** call Concept Clusters' `probe_mcp_client`. It builds
  provenance-mcp's probe record from the stdio frame and relays it to
  `POST <PROVENANCE_MCP_URL>/api/probes` (`modules/mcpClientProbe.js`), marked
  `transport: "stdio"`, `via: "concept-clusters"`. With `PROVENANCE_MCP_URL`
  unset or `off`, the tool returns the record and says it was not recorded.

## Capture workflow

1. Start from a clean stdio slate: `npm run dev` (runs `mcp:prune` first) or
   `npm run mcp:prune` before connecting clients.
2. Connect one client at a time.
3. Ask that client to call **`probe_mcp_client`** with a label:

   ```json
   { "label": "cursor" }
   ```

4. Repeat for each host (labels below).
5. Review the captures on provenance-mcp's admin page (probes and sightings),
   and name the system for each new client there.

## Clients to probe

| Label | Transport | Where it connects | Config / entry |
|---|---|---|---|
| `cursor` | stdio | `concept-clusters-local` | [`.cursor/mcp.json`](../.cursor/mcp.json) |
| `codex` | stdio | `concept-clusters` | [`.codex/config.toml`](../.codex/config.toml) |
| `claude-code` | stdio | project or user MCP | Claude Code MCP settings (stdio → `tools/mcp-server.mjs`) |
| `gemini` / `gemini-cli` | stdio | user MCP | Gemini CLI MCP config (stdio → `tools/mcp-server.mjs`) |
| `copilot` | stdio | VS Code Copilot MCP | Copilot MCP settings (stdio → `tools/mcp-server.mjs`) |
| `kilo-code` | stdio | project MCP | `.kilo/kilo.json` (local → `tools/mcp-server.mjs`) |
| `claude-web` | HTTP | provenance-mcp | Claude web connector to provenance-mcp (directly or through the portal) |

### Cursor

Reload MCP after code changes (**Cursor Settings → MCP → restart** the server).
Then in chat:

> Call `probe_mcp_client` with `{ "label": "cursor" }`.

### Codex

Ensure Codex points at this repo's stdio server (see `.codex/config.toml`).
In a Codex session:

> Call `probe_mcp_client` with `{ "label": "codex" }`.

**Stdio quirk:** Codex closes the entire MCP transport when two stdio tool
calls start together. Always call `get_authoring_guidance` and
`get_authoring_schema` one after the other, not in parallel. If the transport
dies mid-session, run `npm run mcp:prune` and restart the Codex MCP connection
(reload MCP in Codex settings or start a new session) before resuming a draft.

**Network on draft writes:** Read-only tools (`get_authoring_*`, `list_*`,
`get_*`) need no outbound network. `create_puzzle_draft`, `save_puzzle_draft`,
`validate_puzzle_draft`, and publication tools call Cloudflare D1 at
`api.cloudflare.com` via repo-root `.env` (`CLOUDFLARE_ACCOUNT_ID`,
`CLOUDFLARE_API_TOKEN`, `AUTHORING_OWNER_SUBJECT`). Codex sandboxes that
traffic and will pause for network approval on the first write — approve it
(for the session if offered), then retry the same save with the same document
and `expected_revision`; nothing was persisted until the D1 call succeeds.

### Claude Code

Register the same stdio command as Cursor (`node tools/mcp-server.mjs` from
this repo). Then:

> Call `probe_mcp_client` with `{ "label": "claude-code" }`.

### Gemini CLI

Register stdio MCP per [Gemini CLI MCP docs](MCP-CLIENTS.md#gemini-cli).
Then:

> Call `probe_mcp_client` with `{ "label": "gemini" }`.

### GitHub Copilot

Register the same stdio command. Then:

> Call `probe_mcp_client` with `{ "label": "copilot" }`.

### Kilo Code

Register the stdio server in the project's `.kilo/kilo.json` (local →
`node tools/mcp-server.mjs`); it loads on the next Kilo session or after an
MCP reload. Then in a Kilo session:

> Call `probe_mcp_client` with `{ "label": "kilo-code" }`.

Observed (2026-09-14, CLI 7.6.2): the native client sends
`clientInfo { name: "kilo", version: "<release>" }` — the exact word `kilo`,
not `kilo-code` — and an empty per-call `_meta` besides a generic
`progressToken`. No model in the frame.

### Claude Web and other HTTP clients

Connect the client to provenance-mcp (its own connector or the Authoring MCP
Portal). Then:

> Call `probe_mcp_client` with `{ "label": "claude-web" }`.

provenance-mcp stores the probe and pairs it with the client's `initialize`
check-in when the call itself carries no `clientInfo` (2025-era protocols).

## Observed captures

| Label | Transport | `client` | `metaKeys` / other signal | Model? |
|---|---|---|---|---|
| `cursor` | stdio | `cursor-vscode` @ `1.0.0` | none | No |
| `codex` | stdio | `codex-mcp-client` / title **Codex** | `x-codex-turn-metadata` (incl. `model`) | **Yes** (`model` in turn metadata) |
| `claude-code` | stdio | `claude-code` / title **Claude Code** | `claudecode/toolUseId` | No |
| `copilot` | stdio | `Visual Studio Code` @ `1.134.0` | `vscode.conversationId`, `vscode.requestId` | No |
| `gemini` | stdio | `gemini-cli-mcp-client` | none | No |
| `claude-web` | HTTP | `Anthropic/ClaudeAI` @ `1.0.0` | per-request `clientInfo` (`2026-07-28`); user agent `Claude-User` | No |
| `muse-code` | stdio | `tbh` @ `0.1.0` | Native Muse Code runtime frame; Meta internal codename | No |
| `kilo-code` | stdio | `kilo` @ `7.6.2` | none; probes as plain `kilo`, not `kilo-code` | No |
| `harness` | stdio | `mcp-call` @ `1` | control from `tools/mcp-call.mjs` | No |

### Attribution takeaway

Map **host** from `client.name` (and vendor `metaKeys` / user agent when
needed to disambiguate). The native Muse Code runtime uses Meta's exact
`tbh` codename; match that name, not a broad prefix. Only Codex is known to
expose a **model** in the call frame today.

On draft create/save, the server sends the call frame to provenance-mcp's
stamping service (`POST <PROVENANCE_MCP_URL>/api/stamp`, from `modules/mcpClientIdentity.js` via `modules/provenanceStampService.js`).
The service identifies the client against its match table and returns the
draft's updated `provenance`; Concept Clusters stores it and writes the
`draft_assistance_stamps` row. Concept Clusters decides only whether the call
earns credit (`isCreditWorthyStamp`: drafted, or a substantial edit in a
credited write domain).

The frame carries client-describing fields only: `clientInfo`, the HTTP
user-agent, the `_meta` key names, Codex's `x-codex-turn-metadata`, and the
Cloudflare Access token's `oauth` claim (client id and redirect URI). Never the
Access subject or email.

Stamping is opt-in: `PROVENANCE_MCP_URL` names the service root
(`http://provenance-mcp.localdomain:8000` on the LAN authoring server). Unset
or `off`, every write is deferred. `tests/isolate-env.mjs` pins it to `off` so a test
run never reaches the live service.

If the service is unreachable (2 s timeout), or this server has no
`PROVENANCE_MCP_URL`, provenance is left unchanged and the call is logged as a
deferred stamp row carrying its frame, with `reason: "unreachable"` or
`"noService"` (rows from before the reason existed have none). The draft's next
MCP write replays its deferred rows, oldest first, and the LAN authoring server
sweeps every draft with unreplayed deferred rows at startup and hourly
(`modules/deferredStampSweep.js`), so a draft nobody touches again still gets
its provenance. "Generative assistance" is never written as a fallback, and a
stamp never fails the authoring call.

A pending stamp is flagged, never blocking (`modules/provenancePending.js`):

- The drafts list shows a **credit pending** badge, or **credit: name client**
  for an unidentified one, and the **Credit pending** filter selects them.
- The draft page says which saves wait and why. Its **Replay now** button runs
  the sweep's replay for that one draft.
- **Publish** asks once, then publishes the provenance the working copy has.
- **Publish selected** notes the pending credit beside the row.

Essays work the same way. A `save_essay` stamp is kept under the essay id, and
the save replays it on the essay's next `save_essay`. An essay id
(`puzzle-foo`) can also be a draft id, so every reader keeps rows of its own
kind only, by `tool`. The sweep also replays it
through the essay service, which renders the Ghost draft again because the
credit line is part of the body. The write applies only if the essay hasn't
changed since the sweep read it; otherwise an editor's credits stand and the
stamp waits for the next pass. Ghost refuses that render while the post is
published, so the stamp stays pending until a person unpublishes the post. The
sweep needs iasp-mcp to replay essays.

Pending essay credit is shown in two places:

- the essay panel;
- a puzzle's list row, when the essay is the puzzle's extended lesson.

An unrecognized client is pending the same way. The service answered, so its
provenance is stored, which may include the unnamed `generative assistance`
placeholder the service adds when no AI contributor is on record. The row is
deferred with `reason: "unidentified"` and its frame, plus `placeholderAdded`
when that write added the placeholder. A replay first asks `POST /api/identify`
with `observe: false`, which records no sighting:

- **Still unknown:** the row stays pending.
- **The name's sighting is `ignored` or `infrastructure`:** a closing row with
  `resolution: "dismissed"` ends it, with no credit.
- **Known now:** the write is stamped as it would have been. If it added the
  placeholder, the client takes the placeholder's place. If the placeholder is
  already gone, an editor named it first, so the editor's choice stands and a
  closing row with `resolution: "editorResolved"` records who the client was.

So adding a rule, or reviewing a sighting as a known system, credits the
client's earlier writes on the next write to each draft or the next hourly
sweep. Rows written before this rule existed carry no frame and stay as they
are; credit those on the draft review page.

Agent reviews ask `POST /api/identify` who called; it returns the same client
shape and writes no stamp. A review filed while the service was not configured
or did not answer stores `client_unchecked` (`noService` or `unreachable`) next
to the raw client name. Reviews are not replayed, so the review page labels it
an unchecked agent, with the reason, rather than an unrecognized one.

The **Provenance service** section on the LAN `/admin` page shows whether
`PROVENANCE_MCP_URL` is set, whether `GET /api/health` answers now, and how the
last real call went. Unset or unreachable shows as a warning.

### Recognition doctrine (read before adding rules)

- **Rules live in provenance-mcp.** Match rules, host labels, and the
  sightings queue for unrecognized clients are provenance-mcp's (its
  `tables/match-table.json` and conformance suite). A new client is added
  there, not here.
- **Recognition is live-frame only.** Probes feed the admin page's draft
  rules for a human to review; nothing turns a probe into a rule by itself. Identity is decided per call
  from the frame. There is no ingestion step, and adding one would promote
  self-declared labels into identity — do not do this.
- **Unrecognized means unnamed, never guessed.** An unrecognized frame is
  stamped `unidentified` with the name it presented. Never add a rule that
  credits an anonymous or shared-helper frame to a specific agent, not even
  "temporarily" — the failure mode is invisible by construction (no error, no
  flag, wrong author).
- **Probe labels name the identified host; they are never matcher input.**
  A label records which agent the owner verified on the other end of the
  captured frame. Frames are matched; labels are attached. Nothing may
  identify a call by its label.
- **Guidance stays universal; records stay author-originated.** Authoring
  guidance tells every drafting client *to* attribute, never *as whom*. Agents
  may supply their own `provenance` contributor name; the service stamps the
  identified MCP host. Current writes use the modern `provenance` shape; JSON-LD
  interchange is handled only by the explicit import/export boundary.

**Host labels:** `modules/authoringHosts.js` still supplies picker and review
labels in Concept Clusters; it no longer drives identification.

**Credit/byline policy:** `modules/authoringSettings.js` — templates, max
length, default author, preferred render (`directed` / `compact`), and accept
patterns for known bylines (authoring-only; not ops/deploy).
The player-facing byline derives from puzzle-level `provenance` when it can.
A human may still retain or edit an opaque
`learningIntroduction.credit` line when no derived byline is available, e.g.:

`By Cursor, with editorial direction by Jane Doe`

Corpus dry-run / apply on canonical files:

`npm run content:normalize-credits` (add `-- --write` to apply).

That names the drafting tool first and keeps the human as accountable editor
(COPE/CASRAI: AI tools are not legal authors). Humans still own and apply the
freeform lesson credit; agents must not write it.

## What the stdio probe returns

```json
{
  "probe": {
    "capturedAt": "2026-11-30T…",
    "label": "cursor",
    "client": { "name": "…", "title": "…", "version": "…" },
    "metaKeys": ["…"],
    "perRequestClientInfo": null,
    "userAgent": null,
    "protocolVersion": "2025-11-25",
    "access": null
  },
  "forwarded": { "ok": true, "stored": { … } }
}
```

- **`probe`**: provenance-mcp's probe record shape. `client` comes from the
  per-request `clientInfo` when the client sends it (2026-07-28), otherwise
  from `initialize`. `userAgent` and `access` are always null on stdio.
- **`metaKeys`**: names of the vendor keys the host put on `_meta`, without
  `progressToken`. Values are not sent.
- **`forwarded`**: whether provenance-mcp recorded it, with its reply, or the
  reason it did not.

The record never carries the user, the session id, or request content.

On `create_puzzle_draft` / `save_puzzle_draft`, the server upserts the MCP
host into puzzle-level `provenance` (Codex may include model in the contributor
name). Scope/role/date detail is stored in D1 (`draft_assistance_stamps`) on
create/save when MCP identity is recognized. Hosted MCP also writes a summary
row to the authoring Analytics Engine dataset. The lesson byline is derived
from `provenance` when possible; humans still own any opaque
`learningIntroduction.credit` text.

## Assistance stamp audit (D1)

Each successful MCP identity stamp on `create_puzzle_draft` / `save_puzzle_draft`
appends one row to D1 table `draft_assistance_stamps` (`record_json` holds
draft id, tool name, role, date, scopes, client system, collaboration mode).
This is audit telemetry only — not stored on the draft document itself.

Prefer a host's registered native authoring MCP server: direct tool calls retain
the host's real `clientInfo` and call metadata. `tools/mcp-call.mjs` is the
fallback for clients that cannot make those direct calls. It launches a
separate stdio client, whose default identity is deliberately generic
`mcp-call`, so it cannot receive a caller-specific stamp by itself. A calling
agent that knows its actual envelope can forward it with `--client-info` /
`--meta` or the matching
`CONCEPT_CLUSTERS_MCP_CALL_CLIENT_INFO` /
`CONCEPT_CLUSTERS_MCP_CALL_META` environment variables. The helper warns on an
unstamped create/save call; it never guesses or impersonates a client. When
Kilo Code's own VS Code backend launches the helper, it recognizes Kilo's
exact `KILO_APP_NAME` plus `KILOCODE_FEATURE`/`KILO_CLIENT` markers and forwards
the native-compatible `{name: "kilo", version}` surface as a low-trust
fallback. When Codex launches the helper from a shell tool, it recognizes
Codex's `CODEX_THREAD_ID` (a UUID) and forwards the `{name: "codex-mcp-client", title: "Codex"}`
surface the same way. Neither fallback claims a model or per-call metadata,
and arbitrary environment names are never inferred. The audit row is written
before the tool result returns, so the one-shot helper does not exit before
the stamp insert finishes.

For isolated scripts or CI that need stable surface attribution but cannot
expose a full envelope, configure
`CONCEPT_CLUSTERS_MCP_CALL_CLIENT_NAME=muse-code` outside the checkout. Do not
put this in the checkout's `.env`: any other client using that checkout would
then be misattributed as Muse Code. This form attributes the surface only;
forward the full envelope when model or reasoning metadata is available.

A host with a fixed model but no per-call model in its own protocol frame
(e.g. Kilo Code always running one configured model) can pair that with
`CONCEPT_CLUSTERS_MCP_CALL_CLIENT_MODEL=GLM 4.7 Flash`. This is the lowest
trust tier: it is the caller declaring its own model, not an observed one, so
a host's own live-frame model (Codex's turn metadata, Muse's contributor
name) always takes precedence when present. `CLIENT_MODEL` is ignored unless
`CLIENT_NAME` (or `--client-info`, where the caller can just include `model`
in that JSON) is also set — there is no host to attach a bare model claim to
otherwise. Update the environment variable when the host's model changes;
nothing here is observed or re-verified per call.

Apply migration `0008_draft_assistance_stamps` locally with
`npm run authoring:d1:migrate:local` (and remotely before deploy with
`npm run authoring:d1:migrate:remote`).

## Related scripts

| Script | Purpose |
|---|---|
| `npm run mcp:prune` | Stop extra stdio servers; keep newest |
| `node tools/mcp-call.mjs probe_mcp_client '{"label":"harness"}'` | One-shot stdio probe from terminal (relayed when `PROVENANCE_MCP_URL` is set) |
| `node .agents/skills/author-puzzle/scripts/plan-split-boards.mjs --plan plans/<id>-split-plan.json --pass fit` | Emit one-board-at-a-time contract; default transport `mcp-call` |

For **split boards**, never fit or complete two boards in one MCP burst. Run the
planner once per board; obey its JSON (`steps`, `forbidden`, `stopAfter`). After
board 1 validates, re-run with `--continue --board <board-1-id>` for board 2.
