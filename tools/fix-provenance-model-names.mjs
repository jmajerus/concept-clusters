#!/usr/bin/env node
// One-off (2026-12): store contributor names in the form provenance-mcp's
// credit line prints, so Concept Clusters can render bylines from stored
// names with no lookup. Affects only names the service would rewrite, e.g.
// "Claude Code (Claude Opus 5.5)" → "Claude Code (Opus 5.5)" and
// "Codex (gpt-6-luna)" → "Codex (GPT-6 Luna)". Nothing else in a document
// changes: not kind, not storage form, not other contributors, not any other field.
//
//   node tools/fix-provenance-model-names.mjs           report only (default)
//   node tools/fix-provenance-model-names.mjs --apply   write
//
// The service supplies each new name (POST /api/edit, options.normalize);
// this tool only copies names it returns. A row is written only when the
// service's credit line is unchanged and the stored names then print the
// same line. Published puzzles are republished at their current revision
// (re-queues the play replica, cued for Freeze); working copies are saved
// at their current revision, so a copy saved meanwhile is skipped, not
// overwritten. Running it again finds nothing to do.
import { loadProjectEnv } from "../modules/loadProjectEnv.js";

const apply = process.argv.includes("--apply");
const repositoryRoot = new URL("..", import.meta.url).pathname;
loadProjectEnv({ repositoryRoot });

const { resolveLocalAuthoringWorkspace } = await import("../modules/localAuthoringWorkspace.js");
const { renderProvenanceL1 } = await import("../modules/authoringProvenance.js");
const { CC_EDIT_OPTIONS } = await import("../modules/provenanceEditService.js");

const service = (process.env.PROVENANCE_MCP_URL || "").trim();
if (!service || service === "off") throw new Error("PROVENANCE_MCP_URL is not set.");
const ws = await resolveLocalAuthoringWorkspace({ repositoryRoot });
const { contentDocuments, draftRepository, actor } = ws;
if (!contentDocuments || !draftRepository) throw new Error("Postgres content and draft stores are not configured.");

const CREDIT = { mixedDefault: CC_EDIT_OPTIONS.mixedDefault, suffixes: true, collapseFamilies: true };
async function post(path, body) {
  const response = await fetch(new URL(path, service), {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body)
  });
  const answer = await response.json().catch(() => null);
  if (!response.ok) throw new Error(`${path} answered ${response.status}: ${JSON.stringify(answer?.error ?? answer)}`);
  return answer;
}
const nameOf = row => typeof row === "string" ? row : row?.name;
const creditLine = async provenance => (await post("/api/credit", { provenance, params: CREDIT })).creditLine ?? null;

/** The provenance with only the service's renamed names, or null when nothing is renamed. */
async function renamed(provenance) {
  const { provenance: normalized } = await post("/api/edit", {
    provenance, fields: {}, options: { ...CC_EDIT_OPTIONS, authorName: "", normalize: true }
  });
  const rows = provenance.contributors || [];
  const next = normalized?.contributors || [];
  if (next.length !== rows.length) throw new Error("the service changed the number of contributors");
  const changes = [];
  const contributors = rows.map((row, index) => {
    const before = nameOf(row);
    const after = nameOf(next[index]);
    if (!after || after === before) return row;
    changes.push([before, after]);
    return typeof row === "string" ? after : { ...row, name: after };
  });
  return changes.length ? { provenance: { ...provenance, contributors }, changes } : null;
}

async function plan(label, provenance) {
  const fix = await renamed(provenance);
  if (!fix) return null;
  const [serviceBefore, serviceAfter] = [await creditLine(provenance), await creditLine(fix.provenance)];
  const ccBefore = renderProvenanceL1(provenance) ?? null;
  const ccAfter = renderProvenanceL1(fix.provenance) ?? null;
  const problem = serviceBefore !== serviceAfter ? `service line would change: ${serviceBefore} → ${serviceAfter}`
    : ccAfter !== serviceAfter ? `CC would still print ${ccAfter}, service prints ${serviceAfter}` : null;
  return { label, ...fix, ccBefore, ccAfter, problem };
}

const work = [];
for (const row of await contentDocuments.listPublished({ kind: "puzzle" })) {
  const published = await contentDocuments.getPublished({ kind: "puzzle", id: row.id });
  const document = published?.document;
  if (!document?.provenance) continue;
  const step = await plan(`published puzzle:${row.id}`, document.provenance);
  if (step) work.push({ ...step,
    write: () => contentDocuments.publish({
      kind: "puzzle", id: row.id, document: { ...document, provenance: step.provenance }, actor,
      expectedRevision: Number(published.revision)
    }),
    // Separate from the publish: once published, a rerun no longer plans the row, so a failed cue is reported on its own.
    after: () => contentDocuments.setFreezeCue({ kind: "puzzle", id: row.id, actor, cued: true }) });
}
for (const draft of await draftRepository.list({ actor, includeDocument: true })) {
  if (!draft.document?.provenance) continue;
  const step = await plan(`working copy ${draft.draftId ?? draft.id}`, draft.document.provenance);
  if (step) work.push({ ...step, write: () => draftRepository.save({
    draftId: draft.draftId ?? draft.id, document: { ...draft.document, provenance: step.provenance }, actor,
    expectedRevision: Number(draft.revision)
  }) });
}

let written = 0, skipped = 0;
const uncued = [];
for (const step of work) {
  console.log(`${step.label}${step.problem ? `  SKIP: ${step.problem}` : ""}`);
  for (const [before, after] of step.changes) console.log(`  ${before}  →  ${after}`);
  console.log(`  byline: ${step.ccBefore}\n      →  ${step.ccAfter}`);
  if (step.problem) { skipped++; continue; }
  if (!apply) continue;
  try {
    await step.write();
    written++;
  } catch (error) {
    skipped++;
    console.log(`  NOT WRITTEN: ${error.message}`);
    continue;
  }
  if (!step.after) continue;
  try {
    await step.after();
  } catch (error) {
    uncued.push(step.label);
    console.log(`  WRITTEN, BUT NOT CUED FOR FREEZE: ${error.message}`);
  }
}
console.log(`\n${work.length} to fix, ${skipped} skipped${apply ? `, ${written} written` : " (report only: pass --apply to write)"}.`);
if (uncued.length) console.log(`Written but not cued for Freeze (cue these by hand on the admin page): ${uncued.join(", ")}`);
process.exit(0);
