import assert from "node:assert/strict";
import { categoriesForPuzzle } from "../puzzles/categories.js";
import { CATEGORIES, PUZZLES, useFixtureLibrary } from "./lib/fixture-library.mjs";

export const name = "categories: multiple membership and catalogue intersections";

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

export async function run(page, baseURL) {
  const titlesFor = id => categoriesForPuzzle(PUZZLES.find(puzzle => puzzle.id === id), CATEGORIES);
  // The primary category comes first, whatever the alphabet says.
  assert.deepEqual(titlesFor("pattern-recall"), ["Memory", "Weaving"]);
  assert.deepEqual(titlesFor("pattern-pie"), ["Baking", "Weaving"]);
  assert.deepEqual(titlesFor("carve-1"), ["Carving"], "a puzzle with no `categories` has its one category");

  const errors = [];
  page.on("pageerror", error => errors.push(String(error)));
  page.on("console", message => {
    if (message.type() === "error") errors.push(message.text());
  });
  await useFixtureLibrary(page);

  // A secondary category includes the puzzle exactly once and exposes both
  // its other disciplinary home and its curated catalogue membership.
  // Weaving has subcategories, so its top level shows their cards rather
  // than puzzles; the catalogue-intersection section is there too.
  const intersection = page.locator(
    '.catalogue-intersection-card[data-catalogue-id="hidden-threads"]'
  );
  await page.goto(`${baseURL}/index.html?category=weaving`);
  await waitForOverview(page, "Weaving");
  assert.deepEqual(await puzzleIds(page), []);
  assert.equal(await intersection.isVisible(), true);
  assert.match(await intersection.textContent(), /3 puzzles here/);

  await page.locator('[data-subcategory="all"]').click();
  await waitForOverview(page, "All Weaving puzzles");
  assert.deepEqual(
    (await puzzleIds(page)).sort(),
    ["loom-a", "loom-b", "pattern-a", "pattern-pie", "pattern-recall"]
  );
  const recallCard = page.locator('[data-puzzle-id="pattern-recall"]');
  assert.match(await recallCard.textContent(), /Memory/);
  assert.match(await recallCard.textContent(), /Hidden Threads/);
  assert.equal(await recallCard.locator(".badge-category-membership").count(), 1);
  assert.equal(await recallCard.locator(".badge-catalogue-membership").count(), 1);

  // Following the intersection keeps both the catalogue and secondary
  // category in the URL and filters the catalogue through that category.
  await page.goto(`${baseURL}/index.html?category=weaving`);
  await waitForOverview(page, "Weaving");
  await intersection.click();
  await page.waitForFunction(() => new URLSearchParams(location.search).has("catalogue"));
  await waitForOverview(page, "Weaving");
  assert.equal(new URL(page.url()).searchParams.get("catalogue"), "hidden-threads");
  assert.equal(new URL(page.url()).searchParams.get("category"), "weaving");

  // The catalogue being browsed stays visible as an explicit intersection
  // rather than causing the section to disappear.
  assert.equal(await intersection.getAttribute("data-current"), "true");
  assert.match(await intersection.textContent(), /3 puzzles here.*Full catalogue/s);
  assert.match(await page.locator("#overview-list").textContent(), /Catalogue intersections/);

  // Every Weaving puzzle in this catalogue has the same subcategory, so the
  // split offers no choice and the list shows directly (subcategoryGroups
  // in overviewRenderer.js).
  assert.equal(await page.locator('[data-subcategory="all"]').count(), 0);
  assert.deepEqual(await puzzleIds(page), ["pattern-a", "pattern-recall", "pattern-pie"]);

  await recallCard.click();
  await waitForPuzzle(page, "pattern-recall");
  assert.match(
    (await page.textContent("#context-nav")).replace(/\s+/g, " "),
    /Hidden Threads.*Weaving/
  );

  // The primary category shows the puzzle's other homes as well.
  await page.goto(`${baseURL}/index.html?category=baking`);
  await waitForOverview(page, "Baking");
  const pieCard = page.locator('[data-puzzle-id="pattern-pie"]');
  assert.equal(await pieCard.count(), 1);
  assert.match(await pieCard.textContent(), /Weaving/);
  assert.match(await pieCard.textContent(), /Hidden Threads/);
  assert.match(await intersection.textContent(), /1 puzzle here/);

  // A category with one intersection still shows the section when entered
  // through that catalogue, marked as current.
  await page.goto(`${baseURL}/index.html?catalogue=hidden-threads&category=baking`);
  await waitForOverview(page, "Baking");
  assert.equal(await intersection.isVisible(), true);
  assert.equal(await intersection.getAttribute("data-current"), "true");
  assert.match(await intersection.textContent(), /1 puzzle here.*Full catalogue/s);

  await page.goto(`${baseURL}/index.html?category=memory`);
  await waitForOverview(page, "Memory");
  assert.equal(await page.locator('[data-puzzle-id="pattern-recall"]').count(), 1);

  assert.deepEqual(errors, [], `page errors: ${errors.join("\n")}`);
}
