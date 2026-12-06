#!/usr/bin/env node
// One-off (2026-12): mark stored human contributors with kind "human", so
// Concept Clusters can render bylines with one rule, "a row with no kind is
// generative", and no author-name lookup. Optionally renames a human at the
// same time. Rows written since storeKind (PR #350) already carry a kind;
// this finishes the older ones. Nothing else in a document changes.
//
//   node tools/mark-human-contributors.mjs                              report only
//   node tools/mark-human-contributors.mjs --rename "old=New Name"      also rename
//   node tools/mark-human-contributors.mjs --apply [--rename ...]       write
//
// The service decides which rows are human (POST /api/edit with storeKind and
// normalize, which kinds every row; only the kind is taken from its answer);
// this tool only adds kind "human" to those rows and applies the rename. A row
// is written only when the service's credit line is unchanged apart from the
// rename. Published puzzles are republished at their current revision
// (re-queues the play replica, cued for Freeze); working copies are saved at
// their current revision, so a copy saved meanwhile is skipped, not
// overwritten. Running it again finds nothing to do.
import { loadProjectEnv } from "../modules/loadProjectEnv.js";

const args = process.argv.slice(2);
const apply = args.includes("--apply");
const renameArg = args[args.indexOf("--rename") + 1];
const rename = args.includes("--rename") ? renameArg?.split("=") : null;
if (rename && (rename.length !== 2 || !rename[0].trim() || !rename[1].trim())) {
  throw new Error('--rename takes "old name=new name".');
}
const [renameFrom, renameTo] = rename ? rename.map(part => part.trim()) : [];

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
const kindOf = row => typeof row === "string" ? undefined : row?.kind;
const creditLine = async provenance => (await post("/api/credit", { provenance, params: CREDIT })).creditLine ?? null;

/** The provenance with human rows marked (and renamed), or null when nothing changes. */
async function marked(provenance) {
  const { provenance: kinded } = await post("/api/edit", {
    provenance, fields: {}, options: { ...CC_EDIT_OPTIONS, authorName: "", storeKind: true, normalize: true }
  });
  const rows = provenance.contributors || [];
  const next = kinded?.contributors || [];
  if (next.length !== rows.length) throw new Error("the service changed the number of contributors");
  const changes = [];
  const contributors = rows.map((row, index) => {
    const name = nameOf(row);
    const human = kindOf(next[index]) === "human" || kindOf(row) === "human";
    if (!human) return row;
    const newName = rename && name === renameFrom ? renameTo : name;
    if (kindOf(row) === "human" && newName === name) return row;
    changes.push(`${name}${kindOf(row) ? ` (${kindOf(row)})` : ""}  →  ${newName} (human)`);
    return { ...(typeof row === "string" ? {} : row), name: newName, kind: "human" };
  });
  return changes.length ? { provenance: { ...provenance, contributors }, changes } : null;
}

async function plan(label, provenance) {
  const fix = await marked(provenance);
  if (!fix) return null;
  const [serviceBefore, serviceAfter] = [await creditLine(provenance), await creditLine(fix.provenance)];
  const expected = rename && serviceBefore ? serviceBefore.split(renameFrom).join(renameTo) : serviceBefore;
  const ccBefore = renderProvenanceL1(provenance) ?? null;
  const ccAfter = renderProvenanceL1(fix.provenance) ?? null;
  const problem = serviceAfter !== expected ? `service line would change: ${serviceBefore} → ${serviceAfter}`
    : ccAfter !== serviceAfter ? `CC would print ${ccAfter}, service prints ${serviceAfter}` : null;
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
  for (const change of step.changes) console.log(`  ${change}`);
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
