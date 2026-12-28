import assert from "node:assert/strict";
import { useFixtureLibrary } from "./lib/fixture-library.mjs";

export const name = "library search: filters by title/category/tag/subcategory/terms, catalogues, navigates, resets";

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

async function resultCatalogueIds(page) {
  return page.evaluate(() =>
    Array.from(document.querySelectorAll("#overview-list [data-catalogue-id]"))
      .map(card => card.dataset.catalogueId)
  );
}

async function fillSearch(page, query, libraryCount) {
  await page.fill("#overview-search-input", query);
  await page.waitForFunction(({ q, count }) => {
    const input = document.getElementById("overview-search-input");
    if (input?.value !== q) return false;
    if (!q) {
      return document.querySelectorAll("#overview-list .catalogue-card").length === count &&
        document.querySelectorAll("#overview-list [data-puzzle-id]").length === 0;
    }
    return !!document.querySelector("#overview-list .overview-empty-state") ||
      document.querySelectorAll("#overview-list [data-puzzle-id]").length > 0 ||
      !!document.querySelector(".search-result-heading") ||
      document.querySelectorAll("#overview-list .catalogue-card").length !== count;
  }, { q: query, count: libraryCount });
}

export async function run(page, baseURL) {
  const errors = [];
  page.on("pageerror", error => errors.push(String(error)));
  page.on("console", message => {
    if (message.type() === "error") errors.push(message.text());
  });
  await useFixtureLibrary(page);

  await page.goto(`${baseURL}/index.html?library`);
  await waitForOverview(page, "Library");

  // The search box starts empty over the normal catalogue-card list.
  assert.equal(await page.locator("#overview-search").isVisible(), true);
  assert.equal(await page.inputValue("#overview-search-input"), "");
  const libraryCount = await page.locator("#overview-list .catalogue-card").count();
  assert.ok(libraryCount > 0);
  const search = async query => {
    await fillSearch(page, query, libraryCount);
    return { catalogues: await resultCatalogueIds(page), puzzles: await puzzleIds(page) };
  };

  // Titles match in any case. "loaf" is also a term on bake-1's board,
  // which ranks after the titles though that puzzle was added first.
  assert.deepEqual(await search("LOAF"), {
    catalogues: [],
    puzzles: ["bake-2", "bake-3", "bake-4", "bake-5", "bake-6", "bake-7", "bake-1"]
  });

  // A category's name finds its puzzles though no title has the word.
  assert.deepEqual((await search("carving")).puzzles, ["carve-1"]);

  // A result opens in the "All Puzzles" context: it has no single owning
  // catalogue or category.
  await page.locator('[data-puzzle-id="carve-1"]').click();
  await waitForPuzzle(page, "carve-1");
  assert.equal(await page.evaluate(() => CC.activeCatalogue.id), "all");

  // Coming back resets the search.
  await page.goBack();
  await waitForOverview(page, "Library");
  assert.equal(await page.inputValue("#overview-search-input"), "");
  assert.equal(await page.locator("#overview-list .catalogue-card").count(), libraryCount);

  // Tags, citation authors (stored "Last, First", alone or among several),
  // book titles, a subcategory's id read as words, and board terms all go
  // through the same box, with no special syntax.
  assert.deepEqual((await search("textile")).puzzles, ["pattern-a"]);
  assert.deepEqual((await search("Ada Fennimore")).puzzles, ["memory-2"]);
  assert.deepEqual((await search("Mara Lindqvist")).puzzles, ["memory-2"]);
  assert.deepEqual((await search("attic of the mind")).puzzles, ["memory-2"]);
  assert.deepEqual((await search("looms and frames")).puzzles, ["loom-a", "loom-b"]);
  assert.deepEqual((await search("heddle")).puzzles, ["loom-b"]);

  // Catalogues match by description too, under a heading of their own when
  // puzzles match as well.
  assert.deepEqual(await search("patterns"), {
    catalogues: ["hidden-threads"],
    puzzles: ["pattern-a", "pattern-recall", "pattern-pie"]
  });
  assert.deepEqual(
    await page.locator(".search-result-heading").allTextContents(),
    ["Catalogues", "Puzzles"]
  );

  // A nested catalogue has no Library card but is still found here.
  await search("");
  assert.equal(await page.locator('#overview-list [data-catalogue-id="kept-apart"]').count(), 0);
  assert.deepEqual(await search("kept apart"), { catalogues: ["kept-apart"], puzzles: [] });
  await page.locator('#overview-list [data-catalogue-id="kept-apart"]').click();
  await waitForOverview(page, "Kept Apart");

  // The header button resets a query left over from before too.
  await page.click("#browse-puzzles");
  await waitForOverview(page, "Library");
  assert.equal(await page.inputValue("#overview-search-input"), "");
  assert.equal(await page.locator("#overview-list .catalogue-card").count(), libraryCount);

  await search("zzzznonexistentzzzz");
  assert.match(
    await page.textContent("#overview-list .overview-empty-state"),
    /no puzzles or catalogues match/i
  );
  await search("");

  // `text:` is admin-only: without ?admin it is not an operator, the hint
  // stays hidden, and a phrase found only in prose does not match. (The
  // prose is what the page has loaded: a puzzle's info, not its facts.)
  assert.equal(await page.locator("#overview-search-admin-hint").isVisible(), false);
  await search("text:made-up books");
  assert.equal(await page.locator("#overview-list .overview-empty-state").count(), 1);

  await page.goto(`${baseURL}/index.html?library&admin`);
  await waitForOverview(page, "Library");
  assert.equal(await page.locator("#overview-search-admin-hint").isVisible(), true);
  assert.deepEqual((await search("text:made-up books")).puzzles, ["memory-2"]);
  const match = page.locator('[data-puzzle-id="memory-2"] .search-match-fields');
  assert.deepEqual(await match.locator("code").allTextContents(), ["info.text"]);
  assert.match(await match.textContent(), /made-up books/i);

  assert.deepEqual(errors, [], `page errors: ${errors.join("\n")}`);
}
