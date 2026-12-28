import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export const name = "Authoring inventory completeness: source accounting and connections";

const CHECKER = ".agents/skills/author-puzzle/scripts/check-completeness.mjs";

function runInventory(document) {
  const directory = mkdtempSync(join(tmpdir(), "cc-inventory-"));
  const path = join(directory, "inventory.json");
  writeFileSync(path, JSON.stringify(document, null, 2));
  const result = spawnSync(process.execPath, [CHECKER, "--level", "inventory", path], {
    encoding: "utf8"
  });
  rmSync(directory, { recursive: true, force: true });
  assert.equal(result.status === 0 || result.status === 2, true, result.stderr || result.stdout);
  return JSON.parse(result.stdout);
}

function baseInventory(distinctions) {
  return {
    id: "test-inventory",
    title: "Test Inventory",
    category: "Biology",
    thesis: "A one-sentence thesis for testing.",
    distinctions,
    excluded: [{ item: "noise", reason: "out of scope for this test fixture" }],
    noConnectionsBecause: "This fixture is about term-count checks, not spanning concepts.",
    scope: { in: "test", out: "test", openQuestions: [] }
  };
}

function distinction(id, termCount) {
  const terms = Array.from({ length: termCount }, (_, index) => `${id}-term-${index + 1}`);
  return {
    id,
    name: id,
    job: `Conceptual job for ${id}.`,
    candidateTerms: terms,
    anchor: { title: `Anchor for ${id}`, url: "https://example.com" }
  };
}

export async function run() {
  const uniform = runInventory(baseInventory([
    distinction("d1", 4),
    distinction("d2", 4),
    distinction("d3", 4)
  ]));
  assert.equal(uniform.ok, true);
  assert.ok(!uniform.blocking.some(gap => gap.id === "uniform-inventory-counts"));

  const uneven = runInventory(baseInventory([
    distinction("d1", 5),
    distinction("d2", 3),
    distinction("d3", 4)
  ]));
  assert.equal(uneven.ok, true);
  assert.ok(!uneven.blocking.some(gap => gap.id === "uniform-inventory-counts"));

  const missingConnections = runInventory({
    ...baseInventory([
      distinction("d1", 5),
      distinction("d2", 3)
    ]),
    noConnectionsBecause: undefined
  });
  assert.equal(missingConnections.ok, false);
  assert.ok(missingConnections.blocking.some(gap => gap.id === "connections"));

  const withConnection = runInventory({
    ...baseInventory([
      distinction("d1", 5),
      distinction("d2", 3)
    ]),
    noConnectionsBecause: undefined,
    connections: [{
      distinctions: ["d1", "d2"],
      concept: "shared mechanism",
      because: "The same process spans both groupings."
    }]
  });
  assert.equal(withConnection.ok, true);

  const badConnection = runInventory({
    ...baseInventory([
      distinction("d1", 5),
      distinction("d2", 3)
    ]),
    noConnectionsBecause: undefined,
    connections: [{
      distinctions: ["d1"],
      concept: "shared mechanism",
      because: "Too few distinction ids."
    }]
  });
  assert.equal(badConnection.ok, false);
  assert.ok(badConnection.blocking.some(gap => gap.id === "connection-arity"));

  // Each malformed map is blocked for its own reason, and only that one.
  const [d1, d2] = [distinction("d1", 3), distinction("d2", 3)];
  const spanning = ids => ({
    ...baseInventory([d1, d2]),
    connections: [{ distinctions: ids, concept: "shared mechanism", because: "Spans both." }]
  });
  for (const [gap, inventory] of [
    ["duplicate-job", baseInventory([d1, { ...d2, job: "  conceptual  JOB for d1. " }])],
    ["distinction-identity", baseInventory([d1, { ...d2, id: undefined }])],
    ["distinction-identity", baseInventory([d1, { ...d2, name: " " }])],
    ["duplicate-distinction-id", baseInventory([d1, { ...d2, id: "d1" }])],
    ["distinction-term-shape", baseInventory([d1, { ...d2, candidateTerms: ["valid term", null] }])],
    ["connection-repeats-distinction", spanning(["d1", "d1"])]
  ]) {
    assert.deepEqual(runInventory(inventory).blocking.map(item => item.id), [gap]);
  }
  assert.equal(runInventory(spanning(["d1", "d2"])).ok, true);
}
