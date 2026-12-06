#!/usr/bin/env node
// Checks Concept Clusters' lookup-free byline renderer (renderProvenanceL1 in
// modules/authoringProvenance.js) against provenance-mcp's credit line.
// Needs the service (PROVENANCE_MCP_URL); run it after a provenance-mcp
// deploy that touches the credit line, or after changing the renderer.
//
//   node tools/check-provenance-byline-drift.mjs [--conformance PATH] [--no-corpus]
//
// 1. Wording: GET /api/credit-templates must match CREDIT_TEMPLATES,
//    CREDIT_PREFERRED_TEMPLATE and CREDIT_MAX_LENGTH.
// 2. Conformance: each case of provenance-mcp's conformance/credit-line.json
//    (default: a sibling provenance-mcp checkout) is put in stored form by
//    POST /api/edit (normalize + storeKind, as stamps and the editor write
//    rows), then rendered by both; the lines must agree.
// 3. Corpus: every stored provenance (published and working copies, puzzles
//    and essays) in Postgres must render the same line here and in the
//    service. Skipped when Postgres is not configured or with --no-corpus.
//
// Exits 1 on any difference.
import fs from "node:fs";
import path from "node:path";
import { loadProjectEnv } from "../modules/loadProjectEnv.js";

const args = process.argv.slice(2);
const argValue = flag => (args.includes(flag) ? args[args.indexOf(flag) + 1] : undefined);
const repositoryRoot = new URL("..", import.meta.url).pathname;
loadProjectEnv({ repositoryRoot });

const {
  CREDIT_MAX_LENGTH, CREDIT_MIXED_DEFAULT, CREDIT_PREFERRED_TEMPLATE, CREDIT_TEMPLATES, renderProvenanceL1
} = await import("../modules/authoringProvenance.js");
const { CC_EDIT_OPTIONS } = await import("../modules/provenanceEditService.js");

const service = (process.env.PROVENANCE_MCP_URL || "").trim();
if (!service || service === "off") {
  console.error("PROVENANCE_MCP_URL is not set: nothing to compare against.");
  process.exit(2);
}

async function call(method, route, body) {
  const response = await fetch(new URL(route, service), {
    method,
    headers: body ? { "content-type": "application/json" } : {},
    body: body ? JSON.stringify(body) : undefined
  });
  const answer = await response.json().catch(() => null);
  if (!response.ok) throw new Error(`${route} answered ${response.status}: ${JSON.stringify(answer?.error ?? answer)}`);
  return answer;
}

const CC_CREDIT = { mixedDefault: CREDIT_MIXED_DEFAULT, suffixes: true, collapseFamilies: true };
const serviceLine = async (provenance, params = {}) =>
  (await call("POST", "/api/credit", { provenance, params: { ...CC_CREDIT, ...params } })).creditLine ?? null;
const ccLine = (provenance, params = {}) => renderProvenanceL1(provenance, params) ?? null;

const failures = [];
function compare(label, provenance, cc, svc) {
  if (cc !== svc) failures.push({ label, provenance, cc, svc });
}

// 1. Wording.
const wording = await call("GET", "/api/credit-templates");
const wordingMismatches = [];
for (const [id, template] of Object.entries(wording.templates || {})) {
  if (CREDIT_TEMPLATES[id] !== template) wordingMismatches.push(`template ${id}: service "${template}", here "${CREDIT_TEMPLATES[id]}"`);
}
for (const id of Object.keys(CREDIT_TEMPLATES)) {
  if (!(id in (wording.templates || {}))) wordingMismatches.push(`template ${id}: here only`);
}
if (wording.preferred !== CREDIT_PREFERRED_TEMPLATE) wordingMismatches.push(`preferred: service ${wording.preferred}, here ${CREDIT_PREFERRED_TEMPLATE}`);
if (wording.maxLength !== CREDIT_MAX_LENGTH) wordingMismatches.push(`maxLength: service ${wording.maxLength}, here ${CREDIT_MAX_LENGTH}`);
console.log(`Wording: ${wordingMismatches.length ? "DIFFERS" : "same"}`);
for (const line of wordingMismatches) console.log(`  ${line}`);

// 2. Conformance cases, in stored form.
const conformancePath = argValue("--conformance") ||
  path.resolve(repositoryRoot, "..", "provenance-mcp", "conformance", "credit-line.json");
if (fs.existsSync(conformancePath)) {
  const { cases = [] } = JSON.parse(fs.readFileSync(conformancePath, "utf8"));
  let compared = 0;
  for (const testCase of cases) {
    const input = testCase.input?.provenance;
    if (!input) continue;
    const { provenance: stored } = await call("POST", "/api/edit", {
      provenance: input, fields: {}, options: { ...CC_EDIT_OPTIONS, authorName: "", normalize: true, storeKind: true }
    });
    // A conformance case without a stored mode tests the service's inference; keep it unset.
    const subject = input.collaboration === undefined ? { ...stored, collaboration: undefined } : stored;
    const params = testCase.params || {};
    compare(`conformance ${testCase.id}`, subject, ccLine(subject, params), await serviceLine(subject, params));
    compared++;
  }
  console.log(`Conformance: ${compared} cases compared (${conformancePath})`);
} else {
  console.log(`Conformance: skipped, no file at ${conformancePath} (pass --conformance PATH)`);
}

// 3. Corpus.
if (args.includes("--no-corpus")) {
  console.log("Corpus: skipped (--no-corpus)");
} else {
  const { resolveLocalAuthoringWorkspace } = await import("../modules/localAuthoringWorkspace.js");
  const ws = await resolveLocalAuthoringWorkspace({ repositoryRoot });
  const { contentDocuments, draftRepository, actor } = ws;
  if (!contentDocuments || !draftRepository) {
    console.log("Corpus: skipped, Postgres content and draft stores are not configured");
  } else {
    const documents = [];
    for (const kind of ["puzzle", "essay"]) {
      for (const row of await contentDocuments.listPublished({ kind })) {
        const published = await contentDocuments.getPublished({ kind, id: row.id });
        if (published?.document?.provenance) documents.push([`published ${kind}:${row.id}`, published.document.provenance]);
      }
    }
    for (const draft of await draftRepository.list({ actor, includeDocument: true })) {
      if (draft.document?.provenance) documents.push([`working copy ${draft.draftId ?? draft.id}`, draft.document.provenance]);
    }
    for (const draft of await contentDocuments.listDrafts({ kind: "essay", actor, includeDocument: true })) {
      if (draft.document?.provenance) documents.push([`working copy essay:${draft.id}`, draft.document.provenance]);
    }
    for (const [label, provenance] of documents) {
      compare(label, provenance, ccLine(provenance), await serviceLine(provenance));
    }
    console.log(`Corpus: ${documents.length} stored provenances compared`);
  }
}

for (const { label, provenance, cc, svc } of failures) {
  console.log(`\n${label}\n  here:    ${cc}\n  service: ${svc}\n  stored:  ${JSON.stringify(provenance)}`);
}
const ok = !failures.length && !wordingMismatches.length;
console.log(`\n${ok ? "No drift." : `${failures.length} line(s) differ${wordingMismatches.length ? ", wording differs" : ""}.`}`);
process.exit(ok ? 0 : 1);
