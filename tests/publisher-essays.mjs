import assert from "node:assert/strict";
import http from "node:http";
import { once } from "node:events";
import { InMemoryTransport, LATEST_PROTOCOL_VERSION } from "@modelcontextprotocol/server";
import { authoringAdminNav } from "../modules/authoringAdminIndex.js";
import { createContentInterchangeService } from "../modules/contentInterchangeService.js";
import { createMemoryContentDocumentRepository } from "../modules/contentDocumentRepository.js";
import { sweepDeferredStamps } from "../modules/deferredStampSweep.js";
import { DraftNotFoundError } from "../modules/draftRepository.js";
import { renderEssayPanel } from "../modules/essayPanel.js";
import { applyEssayLinks, syncEssayFromGhost } from "../modules/ghostEssayLinks.js";
import { createAuthoringMcpServer } from "../modules/hostedMcpAuthoringServer.js";
import { essayServiceFor, handleEssayAdminRequest, loadEssayPanelSummary } from "../modules/iaspClient.js";
import { createPublisherClient } from "../modules/publisherClient.js";
import { clientForPublisher, createPublisherEssayService } from "../modules/publisherEssays.js";

export const name = "publisher essays: save_essay and the panel, with essays kept in the publishing app";

const KEY = "c".repeat(64);
const SOURCE = "---\ntitle: Tides\n---\n\nThe sea rises.\n";
const TIDES = { kind: "catalogue", id: "tides" };
const PAST = "2027-01-01T10:00:00.000Z";
const LINK = "https://essay.example.org/tides/";

/** The app's agent API, as far as Concept Clusters uses it, by iasp-publisher's README. */
function fakeApp() {
  const pieces = new Map();
  const app = {
    pieces,
    requests: [],
    /** What the next review request answers, when it isn't the usual. */
    review: null,
    /** A whole answer to give instead: { status, body }. */
    instead: null
  };
  const answer = (method, url, body) => {
    const [, name, part] = /^\/api\/agent\/pieces(?:\/([^/]+)(?:\/(review))?)?$/.exec(url.pathname) || [];
    const piece = pieces.get(name);
    if (!name) {
      const target = url.searchParams.get("for");
      const limit = Number(url.searchParams.get("limit") || 50);
      const offset = Number(url.searchParams.get("offset") || 0);
      const all = [...pieces.values()].filter(p => !target || (p.for && `${p.for.kind}:${p.for.id}` === target));
      return [200, { site: "essay", total: all.length, pieces: all.slice(offset, offset + limit).map(({ source: _source, ...p }) => p) }];
    }
    if (method === "GET") {
      const { title: _title, ...rest } = piece;
      return [200, { site: "essay", current_version: piece.version, ...rest }];
    }
    if (part) {
      const given = app.review || { result: "sent", version: body.version, preview_url: "https://essay.example.org/p/1/", issues: [], warnings: [] };
      if (given.result === "sent") piece.review = { ...piece.review, state: "in review" };
      return [given.status || (given.result === "sent" ? 201 : 409), { site: "essay", name, ...given }];
    }
    if (body.base_version !== (piece?.version ?? null)) {
      return [409, { site: "essay", name, result: "stale", current: piece ? { version: piece.version, source: piece.source, for: piece.for } : null }];
    }
    if (piece && piece.source === body.source) return [200, { site: "essay", name, result: "unchanged", version: piece.version }];
    const version = `v${Number(piece?.version.slice(1) || 0) + 1}`;
    app.put(name, { ...piece, for: body.for ?? piece?.for, version, source: body.source, saved_by: `${body.saved_by}, through Concept Clusters`, review: { state: "draft", changes_requested: null } });
    return [201, { site: "essay", name, result: "saved", version }];
  };
  app.put = (name, piece) => pieces.set(name, {
    name, title: "Tides", for: null, version: "v1", source: SOURCE, saved_by: "codex", saved_at: PAST,
    review: { state: "draft", changes_requested: null },
    published: [{ destination: "Ghost", state: "not published", version: null, url: null, main: false, post_id: null }],
    ...piece
  });
  const server = http.createServer(async (req, res) => {
    let text = "";
    for await (const chunk of req) text += chunk;
    const url = new URL(req.url, "http://app");
    const body = text ? JSON.parse(text) : null;
    app.requests.push({ method: req.method, path: url.pathname.replace("/api/agent/", ""), body });
    const [status, out] = app.instead ? [app.instead.status, app.instead.body]
      : req.headers.authorization === `Bearer ${KEY}` ? answer(req.method, url, body) : [401, { error: "No." }];
    res.writeHead(status, { "content-type": "application/json" }).end(typeof out === "string" ? out : JSON.stringify(out));
  });
  return Object.assign(app, {
    async start() {
      server.listen(0, "127.0.0.1");
      await once(server, "listening");
      app.url = `http://127.0.0.1:${server.address().port}`;
    },
    stop: () => new Promise(resolve => { server.close(resolve); server.closeAllConnections(); })
  });
}

function fakeResponse() {
  const res = { status: 0, headers: {}, body: "" };
  res.writeHead = (status, headers = {}) => { res.status = status; Object.assign(res.headers, headers); return res; };
  res.end = (body = "") => { res.body = String(body); return res; };
  return res;
}

/** Calls the server's tools as an MCP client named `clientName` would. */
async function mcpClient(essays, contentDocuments, actor, clientName = "claude-code") {
  const [client, transport] = InMemoryTransport.createLinkedPair();
  const server = createAuthoringMcpServer({
    draftRepository: { async get({ draftId }) { throw new DraftNotFoundError(draftId); }, async list() { return []; } },
    contentDocuments, contentService: createContentInterchangeService(), actor, essays
  });
  const pending = new Map();
  let nextId = 1;
  client.onmessage = message => {
    pending.get(message.id)?.(message);
    pending.delete(message.id);
  };
  const request = (method, params) => new Promise(resolve => {
    pending.set(nextId, resolve);
    client.send({ jsonrpc: "2.0", id: nextId++, method, params });
  });
  await server.connect(transport);
  await client.start();
  await request("initialize", { protocolVersion: LATEST_PROTOCOL_VERSION, capabilities: {}, clientInfo: { name: clientName, version: "1" } });
  await client.send({ jsonrpc: "2.0", method: "notifications/initialized" });
  return {
    tools: async () => (await request("tools/list", {})).result.tools,
    call: async (tool, args) => {
      const { result, error } = await request("tools/call", { name: tool, arguments: args });
      return error ? { isError: true, text: error.message } : { isError: Boolean(result.isError), text: result.content[0].text, data: result.structuredContent };
    },
    close: () => server.close()
  };
}

export async function run() {
  const app = fakeApp();
  await app.start();
  const actor = { subject: "owner" };
  const docs = createMemoryContentDocumentRepository();
  const catalogue = id => docs.publish({ kind: "catalogue", id, document: { id, title: id, info: { text: "Blurb." }, entries: [] }, actor });
  await catalogue("tides");
  await docs.createDraft({ kind: "catalogue", id: "being-written", document: { id: "being-written", title: "x", entries: [] }, actor });
  const puzzle = (id, extra = {}) => docs.publish({ kind: "puzzle", id, document: { id, title: id, category: "Science", clusters: [], bridges: [], ...extra }, actor });
  await puzzle("no-lesson");
  await puzzle("with-lesson", { learningIntroduction: { requirement: "optional", content: { text: "Hello." } } });
  const env = { AUTHORING_DATABASE_URL: "postgres://example.invalid/db", ESSAY_PUBLISHER_URL: app.url, ESSAY_PUBLISHER_KEY: KEY };
  const workspace = { contentDocuments: docs, draftRepository: null, actor };
  const silent = { warn: console.warn, error: console.error };
  console.warn = console.error = () => {};
  const clients = [];
  try {
    // The setting decides where essays are kept. Without it nothing changes.
    assert.equal(essayServiceFor(workspace, { ...env, ESSAY_PUBLISHER_URL: "" }).inPublisher, undefined);
    const essays = essayServiceFor(workspace, env);
    assert.equal(essays.inPublisher, true);

    const mcp = await mcpClient(essays, docs, actor);
    clients.push(mcp);
    const save = (args = {}) => mcp.call("save_essay", { for: TIDES, markdown: SOURCE, ...args });

    // The target is checked here, before the app hears of it.
    for (const [target, reason] of [
      [{ kind: "catalogue", id: "nothing" }, /There is no catalogue 'nothing'/],
      [{ kind: "puzzle", id: "nothing" }, /There is no puzzle 'nothing'/],
      [{ kind: "puzzle", id: "no-lesson" }, /has no learningIntroduction/]
    ]) {
      const refused = await save({ for: target });
      assert.equal(refused.isError, true);
      assert.match(refused.text, reason);
    }
    assert.deepEqual(app.requests, []);

    // A new essay: saved with what it is for, then sent for review, as the agent's.
    const first = await save({ csl: "apa" });
    assert.equal(first.isError, false, first.text);
    assert.deepEqual(app.requests.map(r => [r.method, r.path]), [["GET", "pieces"], ["POST", "pieces/catalogue-tides"], ["POST", "pieces/catalogue-tides/review"]]);
    assert.deepEqual(app.requests[1].body, {
      base_version: null, source: SOURCE, for: TIDES, csl: "apa", saved_by: "claude-code",
      client: { clientInfo: { name: "claude-code", version: "1" } }
    });
    assert.deepEqual(app.requests[2].body, { version: "v1", sent_by: "claude-code" });
    assert.deepEqual(
      [first.data.version, first.data.review.result, first.data.page_url, first.data.review_url],
      ["v1", "sent", `${app.url}/pieces/catalogue-tides`, `${app.url}/pieces/catalogue-tides/review`]
    );

    // Revising needs the version it started from, and never says again what it is for.
    const blind = await save({ markdown: `${SOURCE}More.` });
    assert.match(blind.text, /There is an essay for catalogue 'tides' already.*base_version/);
    const revised = await save({ markdown: `${SOURCE}More.`, base_version: "v1", stage: null });
    assert.equal(revised.data.version, "v2");
    const sent = app.requests.at(-2).body;
    assert.deepEqual([sent.base_version, sent.stage, "for" in sent, "csl" in sent], ["v1", null, false, false]);
    const stale = await save({ markdown: "Other.", base_version: "v1" });
    assert.deepEqual([stale.isError, stale.data.result, stale.data.current.version], [false, "stale", "v2"]);
    assert.match(stale.text, /Nothing was saved/);
    assert.equal(app.pieces.get("catalogue-tides").source, `${SOURCE}More.`);
    assert.match((await save({ for: { kind: "catalogue", id: "being-written" }, base_version: "v1" })).text, /no essay for catalogue 'being-written' yet/);

    // The same text again is still sent, so that a failed send can be tried once more.
    app.requests.length = 0;
    assert.match((await save({ markdown: `${SOURCE}More.`, base_version: "v2" })).text, /^Nothing differs/);
    assert.equal(app.requests.at(-1).path, "pieces/catalogue-tides/review");

    // A save that isn't sent is still a save, and says why it wasn't.
    app.review = { status: 422, result: "errors", issues: [{ severity: "error", message: "Not the saved quote." }] };
    const wrong = await save({ markdown: "Wrong.", base_version: "v2" });
    assert.deepEqual([wrong.isError, wrong.data.version, wrong.data.review.result], [false, "v3", "errors"]);
    assert.match(wrong.data.next, /wasn't sent for review: the checks found errors/);
    app.review = { status: 500, result: undefined };
    const unsure = await save({ markdown: "Lost.", base_version: "v3" });
    assert.deepEqual([unsure.isError, unsure.data.version, unsure.data.review.result], [false, "v4", "not-sent"]);
    assert.match(unsure.data.review.reason, /failed to answer \(500\)/);
    app.review = null;

    // Arguments of the old tool, which now belong in the front matter, aren't dropped unnoticed.
    assert.equal((await save({ title: "T", base_version: "v4" })).isError, true);
    assert.equal(app.pieces.get("catalogue-tides").version, "v4");

    // The app may have the essay under any name; a name that is taken by something else isn't written over.
    app.put("why-tides", { for: { kind: "puzzle", id: "with-lesson" } });
    await save({ for: { kind: "puzzle", id: "with-lesson" }, markdown: "Lesson.", base_version: "v1" });
    assert.equal(app.pieces.get("why-tides").source, "Lesson.");
    app.put("catalogue-being-written", { for: { kind: "puzzle", id: "x" } });
    assert.match((await save({ for: { kind: "catalogue", id: "being-written" } })).text, /is for something else/);
    app.pieces.delete("catalogue-being-written");

    const got = await mcp.call("get_essay", { for: TIDES });
    assert.deepEqual([got.data.essay.current_version, got.data.essay.source, got.data.essay.title], ["v4", "Lost.", "Tides"]);
    assert.equal((await mcp.call("get_essay", { for: { kind: "catalogue", id: "being-written" } })).data.essay, null);
    const described = (await mcp.tools()).filter(t => /essay$/.test(t.name));
    assert.deepEqual(described.map(t => [t.name, Object.keys(t.inputSchema.properties).includes("base_version")]), [["save_essay", true], ["get_essay", false]]);

    // An essay that is still only here isn't started a second time there.
    await catalogue("old");
    const old = { kind: "catalogue", id: "old" };
    await docs.publish({ kind: "essay", id: "catalogue-old", actor, document: { id: "catalogue-old", title: "Old", for: old, source: "Old." } });
    for (const copy of [await save({ for: old }), await mcp.call("get_essay", { for: old })]) assert.match(copy.text, /hasn't been copied/);
    assert.equal(app.pieces.has("catalogue-old"), false);
    await catalogue("older");
    await docs.createDraft({ kind: "essay", id: "catalogue-older", actor, document: { id: "catalogue-older", title: "Old", for: { kind: "catalogue", id: "older" }, source: "Old." } });
    assert.match((await save({ for: { kind: "catalogue", id: "older" } })).text, /hasn't been copied/);

    // The panel: each state, with a link to the page where a person acts.
    const panel = async (target = TIDES, options) => renderEssayPanel(await loadEssayPanelSummary({ contentDocuments: docs, target, actor, env }), options);
    const stands = (state, place = {}) => {
      const piece = app.pieces.get("catalogue-tides");
      piece.source = SOURCE;
      piece.review = { ...piece.review, state };
      piece.published = [{ destination: "Ghost", state: "not published", version: null, url: null, main: false, post_id: null, ...place }];
    };
    const live = { state: "current", version: "v4", url: LINK, main: true, post_id: "p1" };
    for (const [state, place, badge, words] of [
      ["draft", {}, "not sent for review", /can send it/],
      ["in review", {}, "awaiting review", /your decision/],
      ["changes requested", {}, "changes requested", /You asked/],
      ["changed since approval", { ...live, version: "v3" }, "newer version not reviewed", /Readers have an earlier version/],
      ["approved", {}, "approved, not published", /when you are ready/],
      ["approved", { ...live, state: "behind", version: "v2" }, "approved, not published", /Readers have an earlier version/],
      ["approved", live, "published", /Readers have this version/],
      ["draft", { ...live, state: "not approved" }, "not sent for review", /never approved/]
    ]) {
      stands(state, place);
      const html = await panel();
      assert.ok(html.includes(`<span class="badge">${badge}</span>`), `${state}: ${html}`);
      assert.match(html, words);
      assert.ok(html.includes(`href="${app.url}/pieces/catalogue-tides${state === "in review" ? "/review" : ""}"`), state);
      assert.equal(html.includes(`href="${LINK}"`), Boolean(place.url));
      assert.equal(html.includes('data-essay-state="published"'), badge === "published");
      // Without iasp-mcp there is nothing to sync with.
      assert.doesNotMatch(html, /data-essay-sync=/);
    }
    assert.match(await panel(), /about 3 words · saved 2027-01-01 10:00 UTC by claude-code, through Concept Clusters/);
    assert.match(await panel({ kind: "catalogue", id: "being-written" }), /none in the publishing app.*save_essay/s);
    assert.match(await panel({ kind: "catalogue", id: "being-written" }, { hasArticle: true }), /isn't kept there/);
    assert.match(await panel(old), /hasn&#39;t been copied/);
    app.pieces.get("catalogue-tides").title = "<script>x</script>";
    assert.doesNotMatch(await panel(), /<script>/);
    app.pieces.get("catalogue-tides").title = "Tides";

    // While the app is down, or its settings are wrong, the page still opens and says why.
    for (const [settings, why] of [
      [{ ESSAY_PUBLISHER_URL: "http://127.0.0.1:1" }, /can't be reached/],
      [{ ESSAY_PUBLISHER_KEY: "wrong" }, /doesn't accept Concept Clusters' key/],
      [{ ESSAY_PUBLISHER_KEY: "" }, /ESSAY_PUBLISHER_KEY isn't set/],
      [{ ESSAY_PUBLISHER_URL: "iasp-essay" }, /isn't an address/]
    ]) {
      const down = { ...env, ...settings };
      const summary = await loadEssayPanelSummary({ contentDocuments: docs, target: TIDES, actor, env: down });
      assert.equal(summary.state, "unavailable");
      assert.match(summary.note, why);
      assert.match(renderEssayPanel(summary, { hasArticle: true }), /Players still have the link/);
      // Saving fails; it never goes back to Concept Clusters' own store.
      await assert.rejects(essayServiceFor(workspace, down).save({ for: TIDES, markdown: "x", agent: "a", actor }), why);
    }
    await assert.rejects(docs.getDraft({ kind: "essay", id: "catalogue-tides", actor }));
    for (const body of ["<html>", { error: 1 }, { error: "secret detail" }]) {
      app.instead = { status: 502, body };
      assert.match((await save({ base_version: "v4" })).text, /failed to answer \(502\)/);
    }
    app.instead = { status: 400, body: { error: "'x' can't name a piece" } };
    assert.match((await save({ base_version: "v4" })).text, /The publishing app answered: 'x' can't name a piece/);
    app.instead = null;
    // Whether a save whose answer was lost was made isn't known.
    const slow = createPublisherClient({ url: app.url, key: KEY, fetch: async () => { throw new TypeError("fetch failed"); } });
    await assert.rejects(slow.save("x", {}), /may or may not have been made/);

    // The list of essays that match nothing, a page of the app's list at a time.
    await catalogue("gone");
    await docs.unpublish({ kind: "catalogue", id: "gone", actor });
    for (let n = 0; n < 205; n++) app.put(`fine-${n}`, { for: TIDES });
    app.put("lost", { for: { kind: "catalogue", id: "nowhere" }, title: "Lost & found" });
    app.put("withdrawn", { for: { kind: "catalogue", id: "gone" } });
    app.put("unlabelled", {});
    app.put("odd", { for: { kind: "chapter", id: "one" } });
    app.put("too-early", { for: { kind: "puzzle", id: "no-lesson" } });
    const list = await essays.unmatched({ actor });
    assert.equal(list.total, app.pieces.size);
    assert.deepEqual(list.unmatched.map(e => e.name), ["lost", "withdrawn", "unlabelled", "odd", "too-early"]);
    const loadWorkspace = async () => workspace;
    const ask = async (method, url, { headers = {}, settings = env } = {}) => {
      const res = fakeResponse();
      return { handled: await handleEssayAdminRequest({ method, url, headers }, res, { loadWorkspace, env: settings }), ...res };
    };
    const page = await ask("GET", "/admin/essays");
    assert.equal(page.status, 200);
    assert.match(page.body, /5 of 212 essays/);
    assert.match(page.body, new RegExp(`<a href="${app.url}/pieces/lost"[^>]*>Lost &amp; found`));
    assert.match(page.body, /There is no catalogue &#39;nowhere&#39;/);
    assert.equal((await ask("POST", "/admin/essays")).status, 405);
    const down = await ask("GET", "/admin/essays", { settings: { ...env, ESSAY_PUBLISHER_URL: "http://127.0.0.1:1" } });
    assert.deepEqual([down.status, /can't be listed/.test(down.body)], [503, true]);
    assert.equal((await ask("GET", "/admin/essays", { settings: { AUTHORING_DATABASE_URL: "x" } })).handled, false);
    for (const key of ["lost", "withdrawn", "unlabelled", "odd", "too-early"]) app.pieces.delete(key);
    assert.match((await ask("GET", "/admin/essays")).body, /Every essay in the publishing app \(207\) has its catalogue/);
    for (let n = 0; n < 205; n++) app.pieces.delete(`fine-${n}`);
    const nav = process.env.ESSAY_PUBLISHER_URL;
    process.env.ESSAY_PUBLISHER_URL = "";
    assert.doesNotMatch(authoringAdminNav(), /admin\/essays/);
    process.env.ESSAY_PUBLISHER_URL = app.url;
    assert.match(authoringAdminNav(), /href="\/admin\/essays"/);
    if (nav === undefined) delete process.env.ESSAY_PUBLISHER_URL;
    else process.env.ESSAY_PUBLISHER_URL = nav;

    // The other admin routes.
    stands("approved", live);
    assert.equal(JSON.parse((await ask("GET", "/admin/essays/catalogue/tides/summary.json")).body).state, "approved");
    assert.equal((await ask("GET", "/admin/essays/catalogue/tides/source.md")).body, SOURCE);
    assert.equal((await ask("GET", "/admin/essays/catalogue/being-written/source.md")).status, 404);
    const own = { headers: { origin: "http://cc.example", host: "cc.example" } };
    const credit = fakeResponse();
    await handleEssayAdminRequest(
      Object.assign((async function* () { yield Buffer.from(""); })(), { method: "POST", url: "/admin/essays/catalogue/tides/credit", headers: { ...own.headers, "content-type": "application/x-www-form-urlencoded" }, destroy() {} }),
      credit, { loadWorkspace, env }
    );
    assert.deepEqual([credit.status, JSON.parse(credit.body).credit], [409, "refused"]);
    assert.equal((await ask("POST", "/admin/essays/catalogue/tides/sync", own)).status, 503, "no iasp-mcp");

    // Ghost's publish still links the essay here, and touches no source. Sync finds the post that the app names.
    const post = { id: "p1", title: "Tides", slug: "tides", status: "published", url: LINK, custom_excerpt: "Sea.", reading_time: 3, tags: [{ name: "#cc-catalogue-tides" }] };
    const asked = [];
    const withIasp = createPublisherEssayService({
      publisher: createPublisherClient({ url: app.url, key: KEY }), contentDocuments: docs,
      iasp: { async getGhostPost({ post_id }) { asked.push(post_id); return post; } }
    });
    assert.equal((await withIasp.summary({ for: TIDES, actor })).hasGhostPost, true);
    assert.match(renderEssayPanel(await withIasp.summary({ for: TIDES, actor })), /data-essay-sync="\/admin\/essays\/catalogue\/tides\/sync"/);
    const deps = { contentDocuments: docs, actor, essays: withIasp };
    const synced = await syncEssayFromGhost(deps, TIDES);
    assert.deepEqual([synced.sync, synced.results.map(r => [r.action, r.error ?? null]), asked], ["synced", [["link", null]], ["p1"]]);
    assert.equal((await docs.getPublished({ kind: "catalogue", id: "tides" })).document.article.url, LINK);
    assert.equal((await syncEssayFromGhost(deps, { kind: "puzzle", id: "with-lesson" })).sync, "no Ghost post");
    const delivered = await applyEssayLinks(deps, { post: { current: { ...post, url: `${LINK}2/` }, previous: { status: "draft" } } });
    assert.deepEqual(delivered.map(r => [r.action, r.error ?? null]), [["link", null]]);

    // The sweep that credits the essays kept here leaves these alone.
    assert.deepEqual(await sweepDeferredStamps({
      draftRepository: {
        async listDraftsWithDeferredStamps() { return []; },
        async listPendingDeferredStamps() { return [{ tool: "save_essay", draftId: "catalogue-old", ownerSubject: "owner" }]; }
      },
      stampService: {}, essays, contentDocuments: docs
    }), { drafts: 0, essays: 0, replayed: 0, updated: 0, skipped: 0 });

    // What describes the client fits the app's limits, and says nothing of the user.
    assert.deepEqual(clientForPublisher({
      clientInfo: { name: "n".repeat(600), model: 4 }, userAgent: "u", metaKeys: ["k".repeat(101), ...Array(60).fill("k")],
      meta: { "x-codex-turn-metadata": { model: "gpt", session: "s", reasoning_effort: null } }, oauth: { clientId: "private", redirectUri: "https://claude.ai/cb" }
    }), {
      clientInfo: { name: "n".repeat(500) }, userAgent: "u", metaKeys: Array(50).fill("k"),
      meta: { "x-codex-turn-metadata": { model: "gpt" } }, oauth: { redirectUri: "https://claude.ai/cb" }
    });
    assert.deepEqual(clientForPublisher({}), {});
  } finally {
    Object.assign(console, silent);
    for (const client of clients) await client.close();
    await app.stop();
  }
}
