import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  CC_EDIT_OPTIONS,
  applyProvenanceFields,
  createProvenanceEditorHandler,
  postedProvenanceFields,
  provenanceEditClientFromEnv,
  readBoundedForm,
  RequestTooLargeError
} from "../modules/provenanceEditService.js";
import { createContentInterchangeService } from "../modules/contentInterchangeService.js";
import { createMemoryContentDocumentRepository } from "../modules/contentDocumentRepository.js";
import { createLocalDraftReviewHandler } from "../modules/localDraftReview.js";
import { createPuzzleDraftStore } from "../modules/puzzleDraftStore.js";
import { puzzleToSimplified } from "../modules/puzzleSimplified.js";

export const name = "provenance editor: provenance-mcp's element proxied, its fields applied on Save, saves never wait on it";

const ENV = { PROVENANCE_MCP_URL: "http://provenance.test" };
const ORIGIN = "http://127.0.0.1:8787";
const HOST = "127.0.0.1:8787";

function response() {
  return {
    status: 0, headers: {}, body: "",
    writeHead(status, headers = {}) { this.status = status; Object.assign(this.headers, headers); return this; },
    end(body = "") { this.body = String(body); return this; }
  };
}

function request(method, url, body = "", { origin = ORIGIN, type = "application/json" } = {}) {
  return {
    method, url, headers: { origin, host: HOST, "content-type": type },
    async *[Symbol.asyncIterator]() { if (body) yield Buffer.from(body); }
  };
}

// A stand-in provenance-mcp: /api/edit records what it was sent and answers
// with `answer`; the element script is a fixed text. `down` throws.
function fakeService() {
  const service = {
    down: false,
    answer: { status: 200, body: { provenance: { collaboration: "humanPrimary", contributors: [{ name: "Claude" }, { name: "Jane Editor", kind: "human" }] }, changed: true, view: {} } },
    edits: [],
    scripts: 0,
    fetch: async (url, init = {}) => {
      if (service.down) throw new Error("connect ECONNREFUSED");
      const path = new URL(url).pathname;
      if (path === "/elements/provenance-editor.js") {
        service.scripts += 1;
        return new Response("customElements.define('provenance-editor', class extends HTMLElement {});", { status: 200 });
      }
      if (path === "/api/edit") {
        service.edits.push(JSON.parse(init.body));
        const { status, body } = service.answer;
        return new Response(typeof body === "string" ? body : JSON.stringify(body), { status });
      }
      return new Response("not found", { status: 404 });
    }
  };
  return service;
}

export async function run() {
  // No service configured: no client, so every edit is unavailable.
  assert.equal(provenanceEditClientFromEnv({}), null);
  assert.equal(provenanceEditClientFromEnv({ PROVENANCE_MCP_URL: "off" }), null);
  // A malformed setting is no service, not a thrown request.
  assert.equal(provenanceEditClientFromEnv({ PROVENANCE_MCP_URL: "not a url" }), null);
  {
    const res = response();
    const handle = createProvenanceEditorHandler({ env: { PROVENANCE_MCP_URL: "not a url" }, loadWorkspace: async () => ({}) });
    assert.equal(await handle(request("POST", "/admin/provenance/edit", JSON.stringify({ fields: {} })), res), true);
    assert.equal(res.status, 503);
  }

  // Forms are read up to a cap.
  assert.equal((await readBoundedForm(request("POST", "/", "a=1&b=2"))).get("b"), "2");
  await assert.rejects(readBoundedForm(request("POST", "/", "a=".padEnd(65, "x")), 64), RequestTooLargeError);

  // The posted field: absent or blank is untouched; unreadable is refused.
  assert.equal(postedProvenanceFields(new URLSearchParams()), undefined);
  assert.equal(postedProvenanceFields(new URLSearchParams("provenance_fields=")), undefined);
  assert.deepEqual(postedProvenanceFields(new URLSearchParams({ provenance_fields: JSON.stringify({ part: "ai" }) })), { part: "ai" });
  assert.deepEqual(postedProvenanceFields(new URLSearchParams({ provenance_fields: "{nope" })), { invalid: true });
  assert.deepEqual(postedProvenanceFields(new URLSearchParams({ provenance_fields: "[1]" })), { invalid: true });

  // Applying on Save: the stored provenance, the fields, "you", CC's options.
  const service = fakeService();
  const client = provenanceEditClientFromEnv(ENV, { fetch: service.fetch });
  const stored = { collaboration: "ai", contributors: [{ name: "Claude" }] };
  assert.deepEqual(await applyProvenanceFields({ provenance: stored, fields: undefined, client }), { outcome: "untouched" });
  assert.equal(service.edits.length, 0, "an untouched editor never reaches the service");
  const applied = await applyProvenanceFields({ provenance: stored, fields: { part: "humanPrimary" }, authorName: "Jane Editor", client });
  assert.equal(applied.outcome, "applied");
  assert.deepEqual(applied.provenance, service.answer.body.provenance);
  assert.deepEqual(service.edits.at(-1), {
    provenance: stored,
    fields: { part: "humanPrimary" },
    options: { ...CC_EDIT_OPTIONS, authorName: "Jane Editor" }
  });
  assert.deepEqual(CC_EDIT_OPTIONS, { modelForm: "label", mixedDefault: "aiPrimary", suffixes: true, collapseFamilies: true, storeKind: true });
  service.answer = { status: 422, body: { error: { code: "noAuthorName", message: "No name to credit you by." }, view: {} } };
  assert.deepEqual(await applyProvenanceFields({ provenance: stored, fields: { part: "human" }, client }),
    { outcome: "refused", message: "No name to credit you by." });
  assert.deepEqual(await applyProvenanceFields({ provenance: stored, fields: { invalid: true }, client }),
    { outcome: "refused", message: "The provenance editor's fields could not be read." });
  // An outage, a proxy's error in the same shape, or no client: unavailable.
  service.answer = { status: 502, body: { error: { message: "Bad gateway" } } };
  assert.deepEqual(await applyProvenanceFields({ provenance: stored, fields: { part: "ai" }, client }), { outcome: "unavailable" });
  service.answer = { status: 200, body: "<html>" };
  assert.deepEqual(await applyProvenanceFields({ provenance: stored, fields: { part: "ai" }, client }), { outcome: "unavailable" });
  // JSON that isn't an /api/edit answer (a scalar, an array) is no answer, not a crash.
  for (const body of [42, "ok", [{ provenance: null }]]) {
    service.answer = { status: 200, body: JSON.stringify(body) };
    assert.deepEqual(await applyProvenanceFields({ provenance: stored, fields: { part: "ai" }, client }), { outcome: "unavailable" });
  }
  service.down = true;
  assert.deepEqual(await applyProvenanceFields({ provenance: stored, fields: { part: "ai" }, client }), { outcome: "unavailable" });
  assert.deepEqual(await applyProvenanceFields({ provenance: stored, fields: { part: "ai" }, client: null }), { outcome: "unavailable" });

  // The proxy: the element (kept through an outage) and the live preview.
  {
    const proxied = fakeService();
    const handle = createProvenanceEditorHandler({
      env: ENV, fetch: proxied.fetch,
      loadWorkspace: async () => ({ actor: { name: "Jane Editor" } })
    });
    const call = async req => {
      const res = response();
      return { handled: await handle(req, res), res };
    };
    assert.equal((await call(request("GET", "/admin/drafts"))).handled, false);
    const script = await call(request("GET", "/admin/provenance/editor.js"));
    assert.equal(script.res.status, 200);
    assert.match(script.res.headers["Content-Type"], /javascript/);
    assert.match(script.res.body, /customElements\.define/);
    proxied.down = true;
    assert.equal((await call(request("GET", "/admin/provenance/editor.js"))).res.status, 200, "kept through an outage");
    assert.equal(proxied.scripts, 1);
    assert.equal((await call(request("POST", "/admin/provenance/editor.js"))).res.status, 405);

    // Preview: "you" from sign-in and CC's options are added here, never posted.
    proxied.down = false;
    const body = JSON.stringify({ provenance: stored, fields: { part: "aiPrimary" }, options: { authorName: "Mallory" } });
    const preview = await call(request("POST", "/admin/provenance/edit", body));
    assert.equal(preview.res.status, 200);
    assert.deepEqual(proxied.edits.at(-1).options, { ...CC_EDIT_OPTIONS, authorName: "Jane Editor" });
    proxied.answer = { status: 422, body: { error: { code: "partInvalid", message: "No." }, view: {} } };
    const refused = await call(request("POST", "/admin/provenance/edit", body));
    assert.equal(refused.res.status, 422);
    assert.equal(JSON.parse(refused.res.body).error.message, "No.");
    // Anything that isn't /api/edit's own answer is an outage: 503, which
    // the element reads as no answer, never as a refusal.
    proxied.answer = { status: 502, body: { error: { message: "Bad gateway" } } };
    assert.equal((await call(request("POST", "/admin/provenance/edit", body))).res.status, 503);
    proxied.down = true;
    const down = await call(request("POST", "/admin/provenance/edit", body));
    assert.equal(down.res.status, 503);
    assert.equal(JSON.parse(down.res.body).error.code, "unavailable");
    assert.equal((await call(request("POST", "/admin/provenance/edit", body, { origin: "https://evil.example" }))).res.status, 403);
    assert.equal((await call(request("POST", "/admin/provenance/edit", "{nope"))).res.status, 400);
    assert.equal((await call(request("GET", "/admin/provenance/edit"))).res.status, 405);

    // Nothing configured: the element can't load, and the preview says so.
    const bare = createProvenanceEditorHandler({ env: {}, loadWorkspace: async () => ({}) });
    const res = response();
    await bare(request("GET", "/admin/provenance/editor.js"), res);
    assert.equal(res.status, 503);
  }

  // Save working copy: the rest of the form always saves; the provenance
  // change lands, is refused (stopping the save), or waits for the service.
  const directory = await mkdtemp(join(tmpdir(), "cc-provenance-edit-"));
  try {
    const contentService = createContentInterchangeService();
    const draftStore = createPuzzleDraftStore({ directory });
    const saving = fakeService();
    const handle = createLocalDraftReviewHandler({
      draftStore,
      contentService,
      contentDocuments: createMemoryContentDocumentRepository(),
      repositoryRoot: contentService.repositoryRoot,
      publicationActor: { subject: "local", name: "Jane Editor" },
      checkWikiLinks: null,
      provenanceEdits: provenanceEditClientFromEnv(ENV, { fetch: saving.fetch })
    });
    const source = contentService.state.puzzles.find(puzzle => puzzle.id === "energy-flow");
    const document = { ...puzzleToSimplified(source), id: "edit-board", provenance: stored };
    await draftStore.createDraft({ draftId: "edit-board", document });
    const save = async (fields, title) => {
      const record = await draftStore.getDraft("edit-board");
      const params = new URLSearchParams([
        ["confirm", "save-working-copy"],
        ["expected_revision", String(record.revision)],
        ["c0.section", "puzzle"], ["c0.field", "title"], ["c0.value", title],
        ...(fields === undefined ? [] : [["provenance_fields", typeof fields === "string" ? fields : JSON.stringify(fields)]])
      ]);
      const res = response();
      await handle(request("POST", "/admin/drafts/edit-board", params.toString(), { type: "application/x-www-form-urlencoded" }), res);
      return { res, saved: await draftStore.getDraft("edit-board") };
    };

    // Untouched: the service isn't asked, the provenance is kept.
    let result = await save(undefined, "Title one");
    assert.equal(result.res.status, 303, result.res.body);
    assert.equal(result.res.headers.Location, "/admin/drafts/edit-board");
    assert.equal(result.saved.document.title, "Title one");
    assert.equal(saving.edits.length, 0);

    // Applied: the service's provenance replaces the stored one, which is
    // what was sent (not anything the browser carried).
    result = await save({ part: "humanPrimary" }, "Title two");
    assert.equal(result.res.status, 303);
    assert.equal(result.saved.document.title, "Title two");
    assert.equal(result.saved.document.provenance.collaboration, "humanPrimary");
    assert.deepEqual(saving.edits.at(-1).provenance, stored);
    assert.equal(saving.edits.at(-1).options.authorName, "Jane Editor");

    // Down: the rest saves, the stored provenance stays, the page says so.
    saving.down = true;
    const before = result.saved.document.provenance;
    result = await save({ part: "human" }, "Title three");
    assert.equal(result.res.status, 303);
    assert.equal(result.res.headers.Location, "/admin/drafts/edit-board?provenance=unsaved");
    assert.equal(result.saved.document.title, "Title three");
    assert.deepEqual(result.saved.document.provenance, before);
    const page = response();
    await handle({ method: "GET", url: "/admin/drafts/edit-board?provenance=unsaved", headers: {} }, page);
    assert.match(page.body, /Saved, except the provenance change: the provenance service didn&#39;t answer/);

    // Refused: nothing is saved, and the reason is shown.
    saving.down = false;
    saving.answer = { status: 422, body: { error: { code: "humanWithAgent", message: "A human-only part can't keep an agent." }, view: {} } };
    result = await save({ part: "human" }, "Title four");
    assert.equal(result.res.status, 422);
    assert.match(result.res.body, /Not saved: A human-only part can&#39;t keep an agent\./);
    assert.equal(result.saved.document.title, "Title three");
    result = await save("{nope", "Title five");
    assert.equal(result.res.status, 422);
    assert.equal(result.saved.document.title, "Title three");
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}
