import assert from "node:assert/strict";
import { domainForCategory } from "../puzzles/categories.js";
import { CATEGORIES, PUZZLES, useFixtureLibrary } from "./lib/fixture-library.mjs";

export const name = "domains: category-browse cards grouped under domain headings, and domain catalogues";

async function waitForOverview(page, title) {
  await page.waitForFunction(expected =>
    document.querySelector("#puzzle-overview")?.classList.contains("shown") &&
    document.getElementById("overview-title")?.textContent === expected,
  title);
}

const puzzleIds = page => page.evaluate(() =>
  Array.from(document.querySelectorAll("#overview-list [data-puzzle-id]"))
    .map(card => card.dataset.puzzleId)
);

const texts = (page, selector) => page.locator(`#overview-list ${selector}`).allTextContents();
const categoryCards = page => page.evaluate(() =>
  Array.from(document.querySelectorAll("#overview-list .category-card[data-category]"))
    .map(card => card.dataset.category)
);

export async function run(page, baseURL) {
  assert.equal(domainForCategory("Baking", CATEGORIES), "crafts");
  assert.equal(domainForCategory("running-water", CATEGORIES), "water", "by slug as well as title");
  assert.equal(domainForCategory("Riddles", CATEGORIES), null, "registered without a domain");
  assert.equal(domainForCategory("not-a-category", CATEGORIES), null);

  const errors = [];
  page.on("pageerror", error => errors.push(String(error)));
  page.on("console", message => {
    if (message.type() === "error") errors.push(message.text());
  });
  await useFixtureLibrary(page);

  // An unordered catalogue across several domains shows a heading for each,
  // alphabetical by title so the list carries no ranking, followed only by
  // its own categories. These are all small enough to be listed in place.
  await page.goto(`${baseURL}/index.html?catalogue=mixed-bag`);
  await waitForOverview(page, "Mixed Bag");
  assert.deepEqual(await page.evaluate(() =>
    Array.from(document.querySelectorAll(
      "#overview-list .domain-group-heading, #overview-list .category-group-heading"
    )).map(element => [
      element.classList.contains("domain-group-heading") ? "domain" : "category",
      element.textContent
    ])
  ), [
    ["domain", "Crafts"],
    ["category", "Carving"],
    ["domain", "Mind & Rest"],
    ["category", "Memory"],
    ["category", "Sleep"],
    ["domain", "Rivers & Weather"],
    ["category", "Streams & Floods"]
  ]);

  // Grouping is visual, not a navigation level: a category's own overview
  // has no domain headings.
  await page.goto(`${baseURL}/index.html?catalogue=mixed-bag&category=memory`);
  await waitForOverview(page, "Memory");
  assert.equal(new URL(page.url()).searchParams.get("category"), "memory");
  assert.equal(new URL(page.url()).searchParams.get("catalogue"), "mixed-bag");
  assert.deepEqual(await texts(page, ".domain-group-heading"), []);

  // Categories without a domain come last, under "Other subjects". A domain
  // no category uses has no heading at all.
  await page.goto(`${baseURL}/index.html?catalogue=all`);
  await waitForOverview(page, "All Puzzles");
  assert.deepEqual(
    await texts(page, ".domain-group-heading"),
    ["Crafts", "Mind & Rest", "Rivers & Weather", "Other subjects"]
  );
  // All Puzzles counts as ordered, so its categories stay cards.
  assert.deepEqual(await page.evaluate(() => {
    const other = Array.from(document.querySelectorAll(".domain-group-heading"))
      .find(heading => heading.textContent === "Other subjects");
    return Array.from(other.nextElementSibling.querySelectorAll(".category-card"))
      .map(card => card.dataset.category);
  }), ["anagrams", "riddles"]);

  // --- domain catalogues on the Library --------------------------------
  // The Library is sectioned: the whole-collection entry points unheaded,
  // then every represented domain under "Subject areas", then the curated
  // catalogues.
  await page.click("#browse-puzzles");
  await waitForOverview(page, "Library");
  const sections = await page.evaluate(() =>
    Array.from(document.querySelectorAll("#overview-list > *")).map(element =>
      element.classList.contains("overview-section-heading")
        ? element.textContent
        : Array.from(element.querySelectorAll(".catalogue-card")).map(card => card.dataset.catalogueId)
    )
  );
  assert.deepEqual(sections.slice(0, 4), [
    ["all", "new", "level-introductory", "level-advanced"],
    "Subject areas",
    ["domain-crafts", "domain-mind", "domain-water"],
    "Catalogues"
  ]);
  assert.ok(sections[4].includes("first-steps"));
  assert.ok(!sections[4].some(id => id.startsWith("domain-")));
  assert.equal(
    await page.locator('.catalogue-card[data-catalogue-id^="domain-"] .badge-new').count(),
    0
  );

  // A domain's overview lists its own subjects, without a heading that
  // would repeat its title. Memory only comes along with a cross-listed
  // puzzle, so it stays out. Baking is over the limit for listing in place.
  await page.locator('[data-catalogue-id="domain-crafts"]').click();
  await waitForOverview(page, "Crafts");
  assert.equal(new URL(page.url()).searchParams.get("catalogue"), "domain-crafts");
  assert.deepEqual(await texts(page, ".domain-group-heading"), []);
  assert.deepEqual(await categoryCards(page), ["baking"]);
  assert.deepEqual(await texts(page, ".category-group-heading"), ["Carving", "Weaving"]);
  await page.locator('[data-category="baking"]').focus();
  assert.equal(
    await page.evaluate(() => document.getElementById("term-info").parentElement.id),
    "puzzle-overview"
  );
  assert.match(await page.textContent("#term-info"), /Flour, water, heat and patience/);
  // One category is still behind a card, so the "All puzzles" card stays.
  assert.equal(await page.locator(".catalogue-all-card").count(), 1);

  // A domain with a single category lists it whatever its size: a lone card
  // could only go one place. With every puzzle on screen there is no
  // "All puzzles" card, though its route still resolves.
  await page.goto(`${baseURL}/index.html?catalogue=domain-water`);
  await waitForOverview(page, "Rivers & Weather");
  assert.deepEqual(await categoryCards(page), []);
  assert.deepEqual(await texts(page, ".category-group-heading"), ["Streams & Floods"]);
  assert.equal((await puzzleIds(page)).length, 8);
  assert.equal(await page.locator(".catalogue-all-card").count(), 0);
  await page.goto(`${baseURL}/index.html?catalogue=domain-water&view=all`);
  await waitForOverview(page, "All puzzles in Rivers & Weather");

  // The flat list groups by category, every member exactly once: a puzzle
  // in two of the domain's categories goes under its first, and one whose
  // primary category is elsewhere goes under its category here.
  await page.goto(`${baseURL}/index.html?catalogue=domain-crafts`);
  await waitForOverview(page, "Crafts");
  await page.locator(".catalogue-all-card").click();
  await waitForOverview(page, "All puzzles in Crafts");
  assert.equal(new URL(page.url()).searchParams.get("view"), "all");
  assert.deepEqual(await texts(page, ".domain-group-heading"), []);
  assert.deepEqual(await page.evaluate(() =>
    Object.fromEntries(Array.from(document.querySelectorAll("#overview-list .category-group-heading"))
      .map(heading => [
        heading.textContent,
        Array.from(heading.nextElementSibling.querySelectorAll("[data-puzzle-id]"))
          .map(card => card.dataset.puzzleId).sort()
      ]))
  ), {
    Baking: [...PUZZLES.filter(({ category }) => category === "baking").map(({ id }) => id)].sort(),
    Carving: ["carve-1"],
    Weaving: ["loom-a", "loom-b", "pattern-a", "pattern-recall"]
  });

  // The header picker lists domain catalogues under "Subject areas" and
  // tracks the one being browsed.
  assert.equal(await page.locator("#puzzle-picker").inputValue(), "catalogue:domain-crafts");
  assert.deepEqual(
    await page.evaluate(() =>
      Array.from(document.querySelectorAll('#puzzle-picker optgroup[label="Subject areas"] option'))
        .map(option => option.value)
    ),
    ["catalogue:domain-crafts", "catalogue:domain-mind", "catalogue:domain-water"]
  );

  assert.deepEqual(errors, [], `page errors: ${errors.join("\n")}`);
}
