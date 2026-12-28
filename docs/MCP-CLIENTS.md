# Connecting AI clients to the hosted MCP server

> Last verified: October 22, 2026

Concept Clusters provides a remote Model Context Protocol (MCP) server for
AI-assisted puzzle authoring. Its URL is publicly reachable, but access is not
public: Cloudflare Access authenticates every user and admits only identities
allowed by the server's Access policy.

Use this exact Streamable HTTP endpoint:

```text
https://cc-authoring.majerus.us/mcp
```

That is Cloudflare's Concept Clusters MCP server endpoint, which reaches the
LAN authoring server through the tunnel. It is the primary server for puzzle
authoring.

An agent authoring Concept Clusters puzzles connects to two servers:

| Server | URL | Used for |
|---|---|---|
| Concept Clusters | `https://cc-authoring.majerus.us/mcp` | Everything about the puzzle: drafts, content, classification, pedagogy, validation, catalogues |
| Authoring portal | `https://authoring.majerus.us/mcp` | Supporting services: reading the corpus, choosing references from Zotero, quotes, terminology, rich lesson texts |

The portal carries the cross-client authoring-suite tools that any client
application shares: whatever helps an agent research and write a puzzle. It
does not carry the Concept Clusters tools.

Do not enter a GitHub personal access token, Cloudflare service token, or
Worker secret in an MCP client. A compatible client discovers Cloudflare's
OAuth endpoints, opens the Access sign-in page in a browser, and stores its
own OAuth token. The GitHub credential remains an encrypted Worker secret.

Model-provider API keys and MCP credentials are also separate. A provider key
authorizes inference or provider administration; it does not authorize access
to Concept Clusters. An API integration normally needs both:

1. a least-privileged model-inference key for the chosen provider; and
2. a Cloudflare Access OAuth token obtained for the signed-in author.

Never put either credential in this repository, in the MCP URL, or in prompts.
Store provider keys in the client or deployment platform's secret store. Let
an OAuth-capable MCP client acquire and refresh its own Access token.

Client menus, subscription requirements, and MCP support change relatively
quickly. Treat the steps below as a project-specific companion to the linked
vendor documentation rather than a replacement for it.

## Before connecting

You need:

- an identity permitted by the Concept Clusters Cloudflare Access policy;
- an MCP client that supports remote Streamable HTTP servers and OAuth; and
- permission in that client or workspace to add a custom MCP server.

The authentication sequence should be:

1. The client requests the `/mcp` endpoint and receives an HTTP `401` OAuth
   challenge.
2. The client discovers Cloudflare Access's authorization metadata.
3. The client opens a browser for Access sign-in.
4. After a successful policy check, the client reconnects with an OAuth access
   token.
5. Cloudflare supplies the authenticated identity assertion that the LAN
   authoring server independently verifies before exposing any tools or drafts.

A normal browser visit to the endpoint is not a useful MCP test. Use one of
the clients below so it can complete protocol negotiation and OAuth.

## Client compatibility

| Client | Suitable for this server | Current qualification |
|---|---|---|
| ChatGPT web | Yes | Full write-capable MCP is currently available to Business and Enterprise/Edu; Pro custom MCP access is limited to read/fetch capabilities. |
| Claude, Claude Desktop, and Cowork | Yes | Remote custom connectors are currently offered on Free, Pro, Max, Team, and Enterprise; Free is limited to one custom connector. |
| Gemini CLI | Yes | Supports remote HTTP MCP and automatic OAuth discovery. This does not imply equivalent support in the consumer Gemini web application. |
| Kimi Code CLI | Yes | Supports remote HTTP MCP, browser OAuth, and Kimi Platform API-key login. |
| Kilo Code | Yes (local stdio) | Supports project `.kilo/kilo.json` MCP configuration and namespaced tool permissions. |
| Cline (VS Code extension/CLI) | Yes | Supports remote Streamable HTTP MCP and OAuth. Config is user/global-level only — Cline does not read a project-committed config file, unlike Cursor or VS Code's built-in MCP support. |
| OpenAI Responses API | Yes, for an application integration | Has a native remote-MCP tool. Use a normal project API key for inference and supply a separately acquired Access OAuth token; do not use an OpenAI admin key. |
| Anthropic Messages API | Yes, for an application integration | Has a native remote-MCP connector for tools. Use a normal workspace API key and a separately acquired Access OAuth token; do not use an Anthropic Admin API key. |
| ElevenLabs Agents | Expected | Supports Streamable HTTP MCP and OAuth auth connections. Configure through the dashboard where possible; this project has not yet completed an end-to-end test. |
| OpenRouter, DeepSeek, or Venice model API | Through an MCP-capable host or custom adapter | Their model APIs expose function/tool calling, but do not natively register an arbitrary remote MCP server. The host must run MCP and OAuth. |
| Microsoft Copilot Studio | Expected | Supports Streamable HTTP and an OAuth dynamic-discovery onboarding path; this project has not yet completed an end-to-end Copilot Studio test. |
| MCP Inspector | Yes | Best for protocol inspection, OAuth diagnosis, and direct tool testing. |

## ChatGPT

ChatGPT calls custom MCP integrations **apps**. The current full MCP workflow
is available in ChatGPT web and requires developer mode. Workspace policy and
the user's plan determine whether the authoring server's write tools can be
used.

1. Enable developer mode:
   - Business administrators can use **Settings > Apps > Advanced settings >
     Developer mode**, or begin from **Workspace settings > Apps > Create**.
   - Enterprise/Edu administrators first grant the relevant permission under
     **Permissions & Roles > Connected Data**. An authorized user then enables
     developer mode under **Settings > Apps > Advanced Settings**.
2. Open **Settings > Apps > Create**.
3. Name the app `Concept Clusters Authoring` and enter the endpoint above.
4. Choose OAuth authentication when prompted.
5. Select **Scan tools**. Complete the Cloudflare Access browser sign-in and
   wait for the scan to finish.
6. Create the app. For private testing it can remain a developer app; an
   administrator can separately review and publish it to the workspace.
7. Enable the app for a normal chat and run the read-only verification below.

ChatGPT agent mode does not currently use custom apps. Deep research can use
custom apps only for read/fetch actions, so conduct the full draft and
publication workflow in a normal supported chat.

See OpenAI's current [developer mode and MCP apps documentation][chatgpt-mcp].

## Claude

For an individual Claude account:

1. Open **Customize > Connectors**.
2. Select **+**, then **Add custom connector**.
3. Enter `Concept Clusters Authoring` and the endpoint above.
4. Leave the optional OAuth client ID and secret blank so the client can use
   automatic discovery and dynamic registration.
5. Add the connector, select **Connect**, and complete Cloudflare Access
   sign-in.
6. In a conversation, use **+ > Connectors** to enable the connector.
7. Run the read-only verification below.

For Team or Enterprise, an Owner or Primary Owner first adds the connector
under **Organization settings > Connectors**. Members then find it under
**Customize > Connectors** and authenticate individually.

Claude Desktop remote connectors are account-managed connectors. Do not add
this remote URL to `claude_desktop_config.json`, which is a separate mechanism
for locally launched MCP servers.

When a later deploy changes a tool, refresh this connector's tool list and
then start a new chat. A chat that is already open keeps the list it started
with. See [Refreshing a changed tool list](#refreshing-a-changed-tool-list).

See Claude's current [remote custom connector documentation][claude-mcp].

## Gemini CLI

Gemini CLI can register the endpoint at user scope:

```sh
gemini mcp add --scope user --transport http \
  concept-clusters-authoring \
  https://cc-authoring.majerus.us/mcp
```

Start Gemini CLI and inspect or authenticate the connection:

```text
/mcp list
/mcp auth concept-clusters-authoring
```

OAuth opens a browser and returns to a temporary localhost callback. Run this
from a machine that can open a browser and receive that callback. Do not add
`--trust`: the server intentionally exposes draft-writing and pull-request
publication tools whose calls should remain visible for approval.

See the current [Gemini CLI MCP documentation][gemini-mcp].

## Kilo Code

This checkout includes a project-level `.kilo/kilo.json` entry for the local
authoring server. Kilo loads project configuration when the workspace session
starts, so reload the VS Code window or start a new Kilo session after pulling
changes to that file. Confirm the server is **connected** and that its tools
are listed before authoring.

Kilo exposes MCP tools under namespaced names such as
`concept-clusters_save_puzzle_draft`. The project config auto-approves the
trusted `concept-clusters_*` namespace so a write does not need to fall back
to a shell command merely because of a repeated approval prompt. Native MCP
calls are still required for the live Kilo client envelope and full assistance
metadata. Do not run `node tools/mcp-call.mjs` when the namespaced native tool
is available; if it is missing, reload MCP or start a fresh session.

When the puzzle document is already in `working/<id>.json` under the authoring
data dir, `node tools/save-working-draft.mjs <id> --expected-revision <n>`
calls `save_puzzle_draft` with the revision that file was based on. If the
draft has moved, the helper exits and writes nothing. It does not adopt the
current revision. A missing draft still uses `create_puzzle_draft`.

See Kilo's [MCP configuration and permissions documentation][kilo-mcp].

## Kimi Code CLI

Kimi Code is the most direct supported route for a Moonshot AI/Kimi API key:

1. Start Kimi Code, run `/login`, choose **Kimi Platform**, and paste a
   purpose-specific Kimi API key when prompted. Do not put the key in the MCP
   configuration.
2. Add this user-level entry to `~/.kimi-code/mcp.json`:

   ```json
   {
     "mcpServers": {
       "concept-clusters-authoring": {
         "url": "https://cc-authoring.majerus.us/mcp"
       }
     }
   }
   ```

3. In Kimi Code, run:

   ```text
   /mcp-config login concept-clusters-authoring
   ```

4. Complete the Cloudflare Access browser sign-in, then use `/mcp` to confirm
   that the server and its tools are available.
5. Retain manual approval for tool calls, especially draft and publication
   actions.

See the official [Kimi Code authentication][kimi-code] and
[Kimi Code MCP configuration][kimi-mcp] documentation.

## Cline

Cline (the VS Code extension, and its CLI) only reads a **global, user-level**
MCP config — it does not discover a project-committed file the way Cursor or
VS Code's built-in MCP support do. `.cline/mcp.json` in this repository is a
copy-paste source, not a file Cline loads on its own; use one of these two
places instead.

**VS Code extension:**

1. Open the Cline panel and select the **MCP Servers** icon, then
   **Configure MCP Servers**. This opens `cline_mcp_settings.json`, stored in
   VS Code's global extension storage (not this repo).
2. Paste in the same `mcpServers` object from `.cline/mcp.json`:

   ```json
   {
     "mcpServers": {
       "concept-clusters-local": {
         "command": "node",
         "args": ["/home/john/Workspace/concept-clusters/tools/mcp-server.mjs"]
       },
       "concept-clusters-authoring": {
         "type": "streamableHttp",
         "url": "https://cc-authoring.majerus.us/mcp"
       }
     }
   }
   ```

   The `"type": "streamableHttp"` is required, not cosmetic: Cline defaults a
   bare `url` entry to the legacy SSE transport, and the server only
   implements Streamable HTTP, so an SSE connection attempt fails with
   `SSE error: Non-200 status code (405)`.
3. For the hosted `concept-clusters-authoring` entry, complete the Cloudflare
   Access browser sign-in when Cline prompts for it.
4. Keep tool-call approval on, especially for draft and publication actions.

**CLI:** add the same `mcpServers` object to `~/.cline/mcp.json` instead of
`cline_mcp_settings.json`.

Only the local stdio entry (`concept-clusters-local`) is needed for a normal
checkout; add the hosted `concept-clusters-authoring` entry only when working
without a local checkout. See [Understand tool effects](#understand-tool-effects)
below either way.

See the official [Cline MCP documentation][cline-mcp].

## OpenAI Responses API

An application using the Responses API can include Concept Clusters as a
native remote MCP tool. Configure the tool with the endpoint above and pass
the author's Cloudflare OAuth access token in the tool's `authorization`
field. The application—not the OpenAI API—must perform the OAuth authorization
flow, store tokens securely, and refresh them.

Use an ordinary, project-scoped OpenAI API key for the Responses API request.
An **OpenAI admin key is not appropriate**: admin keys manage organization
users, projects, and API-key lifecycles and carry substantially broader
privileges. Keep approval enabled for write-capable MCP tools.

See OpenAI's [remote MCP tool reference][openai-remote-mcp] and
[Admin API key reference][openai-admin-keys].

## Anthropic Messages API

An application using Anthropic's Messages API can declare this endpoint in
`mcp_servers` and provide the author's Cloudflare OAuth token as the server's
`authorization_token`. The application remains responsible for the OAuth
flow and token refresh. Anthropic's API connector currently exposes MCP tools,
not every possible MCP primitive.

Use an ordinary Anthropic workspace API key for the Messages API request. An
**Anthropic Admin API key is not appropriate**: it is intended for
organization-level administration and reporting rather than model inference.

See Anthropic's [MCP connector documentation][anthropic-mcp-connector] and
[Admin API documentation][anthropic-admin-api].

## ElevenLabs Agents

ElevenLabs Agents can connect to Streamable HTTP MCP servers. The preferred
setup is through the dashboard:

1. Open **MCP server integrations** and select **Add Custom MCP Server**.
2. Enter `Concept Clusters Authoring` and the endpoint above.
3. Select or create an OAuth authorization-code auth connection for the
   server, then complete Cloudflare Access sign-in.
4. Test the connection so ElevenLabs lists the tools, and attach it to the
   intended agent.
5. Use **Always Ask** initially. If desired, later auto-approve only the
   read-only discovery tools while retaining approval for draft and
   publication tools.

An ElevenLabs API key is unnecessary when configuring the integration in the
dashboard. If configuration is automated through the ElevenLabs API, a
read-only key cannot create or update an MCP integration; use the narrowest
key scope that grants the required Agents/MCP configuration writes. Do not
use an unrestricted key merely for convenience.

ElevenLabs supports the required transport and documents OAuth auth
connections, but this particular server remains an end-to-end test item. See
the [ElevenLabs MCP guide][elevenlabs-mcp] and
[OAuth support changelog][elevenlabs-mcp-oauth], plus its
[API-key security guidance][elevenlabs-api-keys].

## OpenRouter, DeepSeek, and Venice

These providers can supply the model for an agent host, but their model APIs
currently expose function/tool calling rather than a native arbitrary remote
MCP connector. Consequently, an API key alone cannot connect the provider to
Concept Clusters. Use one of these architectures:

- select the provider in an MCP-capable client that also handles Cloudflare's
  browser OAuth flow; or
- build a small application that acts as both MCP client and model tool-call
  dispatcher.

The two credentials stay separate in either design: the host uses the
provider key for inference and an author-specific OAuth token for Concept
Clusters. It must also preserve human approval for state-changing tools.

Provider-specific guidance:

- **OpenRouter:** use a normal API key. OpenRouter's server tools and its own
  MCP server are different features; neither registers this external MCP
  endpoint automatically.
- **DeepSeek:** use a normal API key with a host that supports DeepSeek's
  OpenAI-compatible API. DeepSeek function calls are returned to the host for
  execution; the host must translate those calls to MCP.
- **Venice:** use an **Inference Only** key with a spending limit and expiry.
  An Admin key can create and delete other API keys and is unnecessary for
  model inference or MCP tool use.

See the official [OpenRouter tool-calling guide][openrouter-tools],
[DeepSeek tool-call guide][deepseek-tools], and
[Venice API-key guide][venice-api-keys].

## Microsoft Copilot Studio

The expected Copilot Studio setup uses its MCP onboarding wizard:

1. Open the agent's **Tools** page.
2. Select **Add a tool > New tool > Model Context Protocol**.
3. Supply a clear name and description plus the endpoint above.
4. Choose **OAuth 2.0**, then **Dynamic discovery**.
5. Create the MCP definition, create a connection, complete Cloudflare Access
   sign-in, and select **Add to agent**.
6. Confirm the server's tools appear before publishing or sharing the agent.

Concept Clusters uses the Streamable HTTP transport supported by Copilot
Studio, and its deployed Access configuration publishes OAuth discovery and
dynamic-registration endpoints. This path should nevertheless be treated as
provisional until it has been tested from the intended Power Platform tenant,
where administrator permissions and data policies may also apply.

See Microsoft's current [Copilot Studio MCP onboarding documentation][copilot-mcp].

## MCP Inspector

Use the reference MCP Inspector when a chatbot reports only a generic
connection or authentication error. The current Inspector requires Node.js
22.19 or newer.

```sh
npx @modelcontextprotocol/inspector \
  --server-url https://cc-authoring.majerus.us/mcp \
  --transport http
```

Open the one-time local URL printed by the command. Connect to the server,
complete OAuth in the browser, inspect `tools/list`, and call a read-only tool
such as `list_categories`.

See the official [MCP Inspector documentation][mcp-inspector].

## Read-only connection verification

Start with these requests, whether entered as client tool calls or expressed
as natural-language prompts:

1. “Use `list_categories` and report how many categories are available.”
2. “Use `get_authoring_guidance` and summarize the authoring workflow without
   creating or changing a draft.”
3. “Use `list_puzzles` to list the published Art puzzles.”

If these work, transport negotiation, OAuth, identity propagation, and tool
discovery are all functioning. Prefer a read-only check like the ones above
over creating a disposable draft merely to test connectivity — `delete_puzzle_draft`
can clean one up afterward, but it refuses to delete a draft that was ever
submitted for publication (see `MCP-REMOTE.md`), so it isn't a guaranteed undo.

## Starting an authoring session

`get_authoring_guidance` carries design judgment — what makes a puzzle good,
not just schema-valid — that the tool list and schema validation alone don't
convey. Both MCP servers' `instructions` already tell a connecting model to
call it before drafting, but not every client surfaces that field with the
same weight it gives the tool list itself, so it's worth reinforcing
directly at the start of an authoring conversation:

> Before drafting anything, call `get_authoring_guidance` and follow its
> design judgment throughout this session.

For a new topic puzzle, add:

> Start from a concept inventory: call `get_workflow_guidance` with
> `topic: "puzzle-inventory"`, and pass `check_puzzle_inventory` before
> creating a draft.

To have an existing puzzle reviewed, ask for this instead:

> Review the next puzzle due: call `get_workflow_guidance` with
> `topic: "puzzle-review"` and follow it. File changes as a proposal.

When the work later enters MCP catalogue/category tools, call
`get_workflow_guidance` with `topic: "catalogue"`.
Catalogue membership and subject copy are D1: `update_subject_copy` /
`create_catalogue` / `update_catalogue` / `update_meta_catalogue`. Those tools write D1 working copies; an explicit
`publish_to_authoring: true` publishes a valid category or catalogue onto the
player. Cue and Freeze remain outside MCP and snapshot git. Call
`get_workflow_guidance` with `topic: "catalogue"` only when using those
tools. This
keeps operational instructions out of the initial context until that
workflow is actually in use. Local stdio and hosted MCP expose the same
guidance and workflow tools; neither MCP surface exposes checkout preview or
installation. The separate HTML authoring workflow is documented in
[AUTHORING.md](AUTHORING.md) and [CATALOGUES.md](CATALOGUES.md).

If the client offers persistent custom or system instructions — Claude.ai's
Custom Instructions or Project instructions, a custom GPT's instructions,
Gemini's system prompt — put that line there instead of retyping it per
session. It then applies automatically to every future authoring
conversation with that client, rather than depending on remembering to add
it each time.

## Understand tool effects

| Tool family | Effect |
|---|---|
| Published-content discovery and authoring guidance | Read-only |
| Draft creation and saving | Writes private draft state to D1; `save_puzzle_draft` requires `expected_revision` |
| Draft deletion | Permanently removes a draft row; refused if the draft has any publication history |
| Draft validation | Reads draft state and returns analysis |
| Publication | `save_puzzle_draft` writes a working copy and does not publish a puzzle. A person publishes that copy, and that publish is what players see. MCP exposes no Cue, Freeze, pull-request, or merge operation; hosted authoring has no git checkout and does not write `main` |
| Categories and catalogues | Writes D1 working copies; `publish_to_authoring: true` publishes a valid category or catalogue onto the player. Cue and Freeze snapshot git |
| Pull-request merge | Not exposed by this server; merging remains a separate human review action in GitHub |

Drafts are isolated by the authenticated Cloudflare Access subject. A client
connected as a different identity cannot see another author's drafts.

MCP has no visual editor, buttons, or page navigation. Its tool-level workflow
ends with a saved/validated draft and, when explicitly requested, an optional
held D1 publication. The separate HTML authoring workflow and LAN Freeze
process are documented in [AUTHORING.md](AUTHORING.md) and
[CATALOGUES.md](CATALOGUES.md).

## Refreshing a changed tool list

A tool's name, description, and input schema exist in three places. A change
reaches a conversation only after each place has the new copy.

1. The LAN authoring server defines the tools. Deploy Authoring restarts that
   process, which is what updates the definition.
2. Cloudflare's Concept Clusters MCP server endpoint,
   `https://cc-authoring.majerus.us/mcp`, stores its own copy of that list. Cloudflare refreshes the stored copy on its own schedule, and a
   maintainer can copy the LAN list in immediately with Sync MCP portal
   (`npm run mcp:portal:sync`, or the VS Code **MCP** menu). The server's
   tool page in the Cloudflare dashboard shows that stored copy. A call such
   as `get_authoring_guidance` runs on the LAN server and returns its current
   text; that text is not read from the stored list.
3. The client stores a third copy, taken when the connector connects or when
   its tool list is refreshed. A conversation keeps the copy it was given
   when it started.

Do these in order. Sync the portal first when the LAN tool list changed, and
confirm the dashboard tool page shows the new text. Then refresh the client's
list. Then start a new conversation.

In Claude, open **Customize > Connectors**, open **Concept Clusters
Authoring**, open the **⋮** menu beside **Disconnect**, and choose **Refresh
tools list**. The tools under Tool permissions are the connector's new copy.
That refresh replaces the whole list: new tools, removed tools, and a new
description or input schema on a tool that was already there. Start a new
chat after it finishes, and enable the connector in that chat. The new chat
loads the list the refresh stored.

**Refresh tools list**, disconnecting, reconnecting, and signing in again all
update the connector. A chat that is already open keeps its original list
through all of those. Refreshing after the chat has started leaves that chat
on the old wording, including when the tool name and inputs did not change
and only the description did.

Other clients split the same way. A session that connected before the portal
sync keeps the old list until that client reloads the server and a new
conversation starts.

`get_tool_catalog` is the check inside a chat that already has the tool. Its
description quotes the catalog id of the list that chat was given. The call
runs on the server and returns `interfaceCurrent`. False means this chat's
list does not match the server: sync the portal if its tool page is old,
refresh the connector, then start a new chat. A chat that started before the
tool was in the connector has no such call. The server's instructions tell a
model that can see the tool to call it before authoring and to stop when the
result is false.

If the dashboard tool page shows a **Modified** label, the portal is serving
an override of the server definition. **Reset to server definition** on that
tool drops the override. A client refresh still has to follow that reset,
and the conversation still has to be a new one.

## Troubleshooting

### The client opens a normal Access page but never completes OAuth

Confirm that Managed OAuth remains enabled for the Access application under
**Zero Trust > Access controls > Applications > Edit > Advanced settings**.
With Managed OAuth enabled, an unauthenticated MCP request receives `401` plus
OAuth discovery metadata rather than an ordinary browser-cookie redirect.

### Access reports that the identity is not allowed

The OAuth exchange does not bypass Access policy. Ask the server administrator
to confirm that the signing-in identity matches an Allow policy for the MCP
application.

### Authentication succeeds but no tools appear

- Confirm the URL ends in `/mcp`.
- Disconnect and reconnect the integration, then rescan or reload its tools.
- In ChatGPT, verify developer mode and workspace permission are still active.
- In Claude, remove and re-add the connector if its definition has become
  stale.
- Use MCP Inspector to distinguish OAuth failure from `tools/list` failure.

### "SSE error: Non-200 status code (405)" after authenticating

OAuth succeeded but the client is speaking the legacy HTTP+SSE transport
instead of Streamable HTTP; the server only implements the latter, so it
returns `405` on the SSE handshake. Seen in Cline, whose config defaults a
bare `url` entry to SSE — add `"type": "streamableHttp"` to that server's
config entry (see the Cline section above) and reconnect. Any client with an
explicit transport setting needs the same correction.

### A conversation quotes an old tool description

The portal catalog and the connector can both be current while the open
conversation still quotes the description it loaded at the start. Follow
[Refreshing a changed tool list](#refreshing-a-changed-tool-list): sync the
portal, refresh the client's tool list, then start a new conversation. Asking
again in the chat that was already open keeps returning the old text.

### The client sees tools but cannot author or publish

Check whether the client plan or conversation surface permits write-capable
custom MCP tools. In particular, ChatGPT Pro's current custom MCP support is
limited to read/fetch behavior, and ChatGPT deep research does not invoke
write actions.

## Maintainer check

When updating this guide, verify the endpoint still returns an OAuth challenge
and advertises protected-resource metadata:

```sh
curl --silent --show-error --dump-header - --output /dev/null \
  https://cc-authoring.majerus.us/mcp
```

The response should be HTTP `401` with a `WWW-Authenticate` header containing
a `resource_metadata` URL. Do not weaken Access merely to make a client
connection test pass.

Cloudflare explains this flow in its [Managed OAuth documentation][cloudflare-oauth].

[chatgpt-mcp]: https://help.openai.com/en/articles/12584461-developer-mode-apps-and-full-mcp-connectors-in-chatgpt-beta
[claude-mcp]: https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp
[gemini-mcp]: https://github.com/google-gemini/gemini-cli/blob/main/docs/tools/mcp-server.md
[kilo-mcp]: https://kilo.ai/docs/automate/mcp/using-in-kilo-code
[kimi-code]: https://platform.kimi.ai/docs/guide/kimi-code-cli
[kimi-mcp]: https://www.kimi.com/code/docs/en/kimi-code-cli/customization/mcp.html
[cline-mcp]: https://docs.cline.bot/mcp/mcp-overview
[openai-remote-mcp]: https://developers.openai.com/api/docs/guides/tools-connectors-mcp
[openai-admin-keys]: https://platform.openai.com/docs/api-reference/admin-api-keys
[anthropic-mcp-connector]: https://docs.anthropic.com/en/docs/agents-and-tools/mcp-connector
[anthropic-admin-api]: https://platform.claude.com/docs/en/manage-claude/overview
[elevenlabs-mcp]: https://elevenlabs.io/docs/eleven-agents/customization/tools/mcp
[elevenlabs-mcp-oauth]: https://elevenlabs.io/docs/changelog/2026/3/23
[elevenlabs-api-keys]: https://elevenlabs.io/docs/overview/administration/workspaces/api-keys
[openrouter-tools]: https://openrouter.ai/docs/guides/features/tool-calling
[deepseek-tools]: https://api-docs.deepseek.com/guides/tool_calls
[venice-api-keys]: https://docs.venice.ai/guides/getting-started/generating-api-key
[copilot-mcp]: https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-add-existing-server-to-agent
[mcp-inspector]: https://modelcontextprotocol.io/docs/tools/inspector
[cloudflare-oauth]: https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/managed-oauth/
