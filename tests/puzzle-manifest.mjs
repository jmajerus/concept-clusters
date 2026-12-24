import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { isDeepStrictEqual } from "node:util";
import { puzzleForCanonicalPublication } from "../modules/puzzleSimplified.js";
import { puzzleBrowseFromFull } from "../modules/puzzleBrowse.js";
import { createPuzzleLoader, PuzzleLoadError } from "../modules/puzzleLoader.js";
import { buildPuzzleManifest } from "../tools/build-puzzle-manifest.mjs";

export const name = "puzzle manifest and lazy loader";

// Puzzles whose two git files are known to disagree. Take an id out once a
// Freeze has written both of its files again.
const KNOWN_MISMATCHES = new Set([
  // The Austin citation was added to the content file alone.
  "excusable-not-justifiable"
]);

// Freeze writes each puzzle twice: the content file and the module players
// load. Repeating its content step on every module must give the content file
// back, so an edit made to only one of them is caught, by name.
async function assertModulesMatchSources(entries) {
  // `large` is a legacy display hint that only some content files carry.
  const comparable = ({ large, ...document }) => JSON.parse(JSON.stringify(document));
  const mismatched = [];
  for (const { id, module } of entries) {
    const source = JSON.parse(
      await readFile(new URL(`../content/puzzles/${id}.ccpuzzle.json`, import.meta.url), "utf8")
    );
    const { default: puzzle } = await import(new URL(module, new URL("../puzzles/", import.meta.url)));
    const { simplified } = puzzleForCanonicalPublication(puzzle);
    if (!isDeepStrictEqual(comparable(simplified), comparable(source)) && !KNOWN_MISMATCHES.has(id)) {
      mismatched.push(id);
    }
  }
  assert.deepEqual(mismatched, [], "these puzzles' content files and modules disagree");
}

export async function run() {
  const sample = {
    id: "demo",
    title: "Demo puzzle",
    category: "Science",
    clusters: [
      { name: "A", fact: "Fact", terms: ["alpha", "beta"], seeds: ["alpha"], floatingTerms: ["beta"] }
    ],
    bridges: [{ term: "bridge-term", fact: "Bridge fact" }]
  };
  const browse = puzzleBrowseFromFull(sample);
  assert.deepEqual(browse._searchTerms, ["A", "alpha", "beta", "bridge-term"]);

  // Cards show an Essay badge from the browse record, so it keeps the link
  // (and only the link) of an extended lesson.
  const lesson = { requirement: "recommended", title: "Lesson", content: { text: "Hello." } };
  assert.equal(
    puzzleBrowseFromFull({ ...sample, learningIntroduction: lesson }).learningIntroduction.article,
    undefined
  );
  assert.deepEqual(
    puzzleBrowseFromFull({
      ...sample,
      learningIntroduction: {
        ...lesson,
        article: { url: "https://example.org/essay/", title: "Essay", summary: "Long." }
      }
    }).learningIntroduction.article,
    { url: "https://example.org/essay/" }
  );

  // Cards show how many lenses a puzzle has, never what they ask.
  assert.equal(browse.lensCount, undefined);
  const withLenses = puzzleBrowseFromFull({ ...sample, lenses: [{ id: "one" }, { id: "two" }] });
  assert.equal(withLenses.lensCount, 2);
  assert.equal(withLenses.lenses, undefined);

  const built = await buildPuzzleManifest({ write: false });
  assert.ok(built.entries.length > 0, "manifest should include puzzles");
  assert.equal(built.entries.length, built.entries.filter(e => e.id && e.module).length);
  // The manifest is derived from the registry alone: no dates or other state
  // a rebuild could lose. First publication lives in D1.
  for (const entry of built.entries) {
    assert.equal(Object.hasOwn(entry, "published"), false, `${entry.id} carries a published date`);
  }

  const { ensurePuzzleRegistry } = await import("../tools/ensure-puzzle-registry.mjs");
  await ensurePuzzleRegistry({ write: false });

  const { writeFile, unlink } = await import("node:fs/promises");
  const { join } = await import("node:path");
  const { spawnSync } = await import("node:child_process");
  const tempPath = join(process.cwd(), ".manifest-syntax-check.js");
  const { serializeManifest } = await import("../tools/build-puzzle-manifest.mjs");
  // Exercise the generator output directly — category keys like "Computer Science"
  // must stay quoted or the player bundle fails to parse.
  await writeFile(
    tempPath,
    serializeManifest(
      [{
        id: "syntax-fixture",
        module: "./science/energy-flow.js",
        browse: {
          id: "syntax-fixture",
          title: "Fixture",
          category: "Science",
          subcategories: { "Computer Science": "computing-and-society" }
        }
      }],
      []
    ),
    "utf8"
  );
  const check = spawnSync(process.execPath, ["--check", tempPath], { encoding: "utf8" });
  await unlink(tempPath);
  assert.equal(check.status, 0, check.stderr || "manifest output must be valid JS");

  await assertModulesMatchSources(built.entries);

  const loader = createPuzzleLoader(built.entries);
  assert.equal(loader.browsePuzzles.length, built.entries.length);
  const energy = await loader.loadPuzzleById("energy-flow");
  assert.equal(energy.id, "energy-flow");
  assert.ok(Array.isArray(energy.clusters) && energy.clusters.length > 0);

  const broken = createPuzzleLoader([
    {
      id: "missing",
      module: "./does-not-exist/missing.js",
      browse: { id: "missing", title: "Missing", category: "Science", _searchTerms: [] }
    }
  ]);
  await assert.rejects(
    () => broken.loadPuzzleById("missing"),
    error => error instanceof PuzzleLoadError
  );
}
