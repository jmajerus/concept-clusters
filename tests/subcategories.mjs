import assert from "node:assert/strict";
import {
  puzzleBelongsToSubcategory,
  puzzlesForSubcategory,
  resolveSubcategory,
  subcategoriesForPuzzleSet,
  subcategoryForPuzzle,
  subcategoryIdForPuzzle
} from "../puzzles/categories.js";
import { puzzlesForCatalogueSubcategory } from "../modules/catalogueRegistry.js";
import { validateSubcategoryAssignments } from "../modules/categoryValidation.js";
import { CATEGORIES, PUZZLES, useFixtureLibrary } from "./lib/fixture-library.mjs";

export const name = "subcategories: progressive subject navigation and category-relative context";

async function waitForOverview(page, title) {
  await page.waitForFunction(expected =>
    document.querySelector("#puzzle-overview")?.classList.contains("shown") &&
    document.getElementById("overview-title")?.textContent === expected,
  title);
}

async function waitForPuzzle(page, id) {
  await page.waitForFunction(expected =>
    window.CC?.state?.puzzle?.id === expected &&
    !document.querySelector("#puzzle-view")?.classList.contains("hidden"),
  id);
}

const puzzleIds = page => page.evaluate(() =>
  Array.from(document.querySelectorAll("#overview-list [data-puzzle-id]"))
    .map(card => card.dataset.puzzleId)
);

const ids = puzzles => puzzles.map(puzzle => puzzle.id);
const LOOMS = ["loom-a", "loom-b"];
const PATTERNS = ["pattern-a", "pattern-recall", "pattern-pie"];

export async function run(page, baseURL) {
  // Only subcategories the set has puzzles in, in registry order: "Dyes" is
  // registered but unused.
  assert.deepEqual(
    subcategoriesForPuzzleSet(PUZZLES, "Weaving", CATEGORIES).map(({ id, count }) => [id, count]),
    [["looms-and-frames", 2], ["patterns", 3]]
  );
  const inWeaving = subcategory => ids(puzzlesForSubcategory(PUZZLES, "Weaving", subcategory, CATEGORIES));
  assert.deepEqual(inWeaving("looms-and-frames"), LOOMS);
  assert.deepEqual(inWeaving("patterns"), PATTERNS, "puzzles filed first elsewhere are included");
  assert.deepEqual(inWeaving("other"), []);
  assert.deepEqual(
    ids(puzzlesForSubcategory(PUZZLES, "Sleep", "other", CATEGORIES)),
    ["memory-1", "sleep-1"]
  );
  const loom = PUZZLES.find(puzzle => puzzle.id === "loom-a");
  assert.equal(subcategoryIdForPuzzle(loom, "Weaving", CATEGORIES), "looms-and-frames");
  assert.equal(subcategoryForPuzzle(loom, "Weaving", CATEGORIES).title, "Looms & Frames");
  assert.equal(
    resolveSubcategory("patterns", [loom], "Weaving", CATEGORIES),
    null,
    "an unrepresented registered subcategory should stay hidden in a filtered set"
  );
  assert.deepEqual(
    ids(puzzlesForCatalogueSubcategory(
      { id: "tiny", entries: [{ id: "loom-a" }, { id: "pattern-a" }] },
      "weaving",
      "looms-and-frames",
      PUZZLES
    )),
    ["loom-a"]
  );

  const multidisciplinary = {
    category: "First",
    categories: ["First", "Second"],
    subcategories: { First: "one", Second: "two" }
  };
  assert.equal(subcategoryIdForPuzzle(multidisciplinary, "First"), "one");
  assert.equal(subcategoryIdForPuzzle(multidisciplinary, "Second"), "two");
  assert.equal(puzzleBelongsToSubcategory(multidisciplinary, "First", "two"), false);

  const validationMessages = validateSubcategoryAssignments([
    {
      id: "bad-assignment",
      category: "Subject",
      subcategories: { "Not a membership": "missing" }
    }
  ], {
    Subject: {
      subcategories: {
        all: { title: "Reserved" },
        "Not URL Safe": { title: "" }
      }
    }
  }).map(error => error.message).join("\n");
  assert.match(validationMessages, /reserved/);
  assert.match(validationMessages, /URL-safe/);
  assert.match(validationMessages, /title must be a non-empty string/);
  assert.match(validationMessages, /not one of this puzzle's categories/);

  // An unregistered subcategory id is a common typo-vs-genuinely-new
  // question -- the message must show what's actually registered so an
  // agent (or human) can tell the two apart without a separate lookup, and
  // point at how to register a real new one rather than inviting a silent
  // auto-create.
  const unregisteredMessages = validateSubcategoryAssignments([
    { id: "solar-system-inner", category: "Astronomy", subcategories: { Astronomy: "solar-system" } }
  ], {
    Astronomy: {
      subcategories: {
        "outer-planets": { title: "Outer Planets" },
        "inner-planets": { title: "Inner Planets" }
      }
    }
  }).map(error => error.message).join("\n");
  assert.match(unregisteredMessages, /"solar-system" is not registered under "Astronomy"/);
  assert.match(unregisteredMessages, /registered: inner-planets, outer-planets/);
  assert.match(unregisteredMessages, /propose_term/);

  const noSubcategoriesYetMessages = validateSubcategoryAssignments([
    { id: "p", category: "Empty", subcategories: { Empty: "x" } }
  ], { Empty: { subcategories: {} } }).map(error => error.message).join("\n");
  assert.match(noSubcategoriesYetMessages, /"Empty" has no subcategories registered yet/);

  const errors = [];
  page.on("pageerror", error => errors.push(String(error)));
  page.on("console", message => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await useFixtureLibrary(page);

  // Categories without represented subcategories retain their direct list.
  await page.goto(`${baseURL}/index.html?category=baking`);
  await waitForOverview(page, "Baking");
  assert.equal(await page.locator(".subcategory-card").count(), 0);
  assert.equal((await puzzleIds(page)).length, 8);

  // Weaving reveals one intermediate level, including a generated All
  // partition, but no duplicate puzzle cards on the parent screen.
  await page.goto(`${baseURL}/index.html?category=weaving`);
  await waitForOverview(page, "Weaving");
  assert.deepEqual(await puzzleIds(page), []);
  assert.deepEqual(await page.evaluate(() =>
    Array.from(document.querySelectorAll(".subcategory-card")).map(card => [
      card.dataset.subcategory,
      card.querySelector("strong").textContent,
      Number(card.querySelector(".card-count").textContent.match(/\d+/)[0])
    ])
  ), [
    ["all", "All Weaving puzzles", 5],
    ["looms-and-frames", "Looms & Frames", 2],
    ["patterns", "Patterns", 3]
  ]);

  await page.locator('[data-subcategory="looms-and-frames"]').click();
  await waitForOverview(page, "Looms & Frames");
  assert.equal(new URL(page.url()).searchParams.get("category"), "weaving");
  assert.equal(new URL(page.url()).searchParams.get("subcategory"), "looms-and-frames");
  assert.deepEqual(await puzzleIds(page), LOOMS);
  assert.match(
    (await page.textContent("#context-nav")).replace(/\s+/g, " "),
    /Library.*All Puzzles.*Weaving.*Looms & Frames/
  );

  await page.click("#overview-share-btn");
  await page.waitForFunction(() =>
    document.getElementById("overview-share-status").textContent.length > 0
  );
  const overviewShare = new URL(await page.evaluate(() => navigator.clipboard.readText()));
  assert.equal(overviewShare.searchParams.get("category"), "weaving");
  assert.equal(overviewShare.searchParams.get("subcategory"), "looms-and-frames");

  await page.locator('[data-puzzle-id="loom-a"]').click();
  await waitForPuzzle(page, "loom-a");
  assert.equal(new URL(page.url()).searchParams.get("subcategory"), "looms-and-frames");
  assert.match(await page.textContent("#back-to-catalogue"), /Back to Looms & Frames/);
  assert.match(
    (await page.textContent("#context-nav")).replace(/\s+/g, " "),
    /Weaving.*Looms & Frames/
  );

  await page.click("#share-puzzle");
  await page.waitForFunction(() =>
    document.getElementById("share-status").textContent.length > 0
  );
  const puzzleShare = new URL(await page.evaluate(() => navigator.clipboard.readText()));
  assert.equal(puzzleShare.searchParams.has("catalogue"), false);
  assert.equal(puzzleShare.searchParams.get("category"), "weaving");
  assert.equal(puzzleShare.searchParams.get("subcategory"), "looms-and-frames");

  // A link with only the subject stays at the subject.
  await page.goto(`${baseURL}/index.html?puzzle=pattern-a&category=weaving`);
  await waitForPuzzle(page, "pattern-a");
  assert.equal(new URL(page.url()).searchParams.get("category"), "weaving");
  assert.equal(new URL(page.url()).searchParams.has("subcategory"), false);

  // Invalid routes fall back to the nearest valid parent rather than leaving
  // the subject or selecting an arbitrary puzzle: an unknown subcategory,
  // then one that does not hold the puzzle.
  await page.goto(`${baseURL}/index.html?category=weaving&subcategory=not-real`);
  await waitForOverview(page, "Weaving");
  await page.goto(`${baseURL}/index.html?puzzle=loom-a&category=weaving&subcategory=patterns`);
  await waitForPuzzle(page, "loom-a");
  assert.match(await page.textContent("#context-nav"), /Weaving/);
  assert.doesNotMatch(await page.textContent("#context-nav"), /Patterns/);

  // All is a generated route, and browser history retains every level.
  await page.goto(`${baseURL}/index.html?category=weaving`);
  await waitForOverview(page, "Weaving");
  await page.locator('[data-subcategory="all"]').click();
  await waitForOverview(page, "All Weaving puzzles");
  assert.equal((await puzzleIds(page)).length, 5);
  await page.locator('[data-puzzle-id="loom-a"]').click();
  await waitForPuzzle(page, "loom-a");
  await page.goBack();
  await waitForOverview(page, "All Weaving puzzles");
  await page.goBack();
  await waitForOverview(page, "Weaving");
  await page.goForward();
  await waitForOverview(page, "All Weaving puzzles");

  await page.setViewportSize({ width: 320, height: 700 });
  await page.locator('[data-puzzle-id="loom-a"]').click();
  await waitForPuzzle(page, "loom-a");
  assert.ok(
    await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    "subcategory puzzle breadcrumbs should not overflow a 320px viewport"
  );

  // The Other partition is generated only for a set with an unassigned
  // puzzle, which Sleep has two of.
  await page.goto(`${baseURL}/index.html?category=sleep`);
  await waitForOverview(page, "Sleep");
  assert.match(
    await page.locator('[data-subcategory="other"]').textContent(),
    /Other Sleep puzzles.*2 puzzles/s
  );
  await page.locator('[data-subcategory="other"]').click();
  await waitForOverview(page, "Other Sleep puzzles");
  assert.deepEqual((await puzzleIds(page)).sort(), ["memory-1", "sleep-1"]);

  // Subcategories that offer no choice are skipped for the puzzle list
  // (subcategoryGroups in overviewRenderer.js): one shared by every puzzle
  // here, and one with a single puzzle.
  await page.goto(`${baseURL}/index.html?catalogue=hidden-threads&category=weaving`);
  await waitForOverview(page, "Weaving");
  assert.equal(await page.locator("[data-subcategory]").count(), 0);
  assert.deepEqual(await puzzleIds(page), PATTERNS);
  await page.goto(`${baseURL}/index.html?catalogue=first-steps&category=weaving`);
  await waitForOverview(page, "Weaving");
  assert.equal(await page.locator("[data-subcategory]").count(), 0);
  assert.deepEqual(await puzzleIds(page), ["loom-a"]);

  assert.deepEqual(errors, [], `page errors: ${errors.join("\n")}`);
}
