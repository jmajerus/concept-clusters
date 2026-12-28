import assert from "node:assert/strict";
import { useFixtureLibrary } from "./lib/fixture-library.mjs";

export const name = "meta catalogues: nested Library screen, suppression, breadcrumb, progress rollup";

async function waitForOverview(page, title) {
  await page.waitForFunction(expected =>
    document.querySelector("#puzzle-overview")?.classList.contains("shown") &&
    document.getElementById("overview-title")?.textContent === expected,
  title);
}

const catalogueIds = (page, container) => page.evaluate(selector =>
  Array.from(document.querySelectorAll(`${selector} .catalogue-card`)).map(card => card.dataset.catalogueId),
container);

export async function run(page, baseURL) {
  const errors = [];
  page.on("pageerror", error => errors.push(String(error)));
  page.on("console", message => {
    if (message.type() === "error") errors.push(message.text());
  });
  await useFixtureLibrary(page);

  // The meta catalogue appears as one ordinary card on the Library screen;
  // its children don't get their own, unless one asks to (showInLibrary).
  await page.goto(`${baseURL}/index.html?library`);
  await waitForOverview(page, "Library");
  const libraryIds = await catalogueIds(page, "#overview-list");
  assert.ok(libraryIds.includes("both-halves"));
  assert.ok(!libraryIds.includes("kept-close") && !libraryIds.includes("kept-apart"), "children are suppressed");
  assert.ok(libraryIds.includes("see-further") && libraryIds.includes("stays-visible"), "showInLibrary keeps a child's card");

  // Its count is the union of its children's puzzles: 3 and 2, one shared.
  const metaCard = page.locator('[data-catalogue-id="both-halves"]');
  assert.match(await metaCard.textContent(), /\b4 puzzles\b/);

  // Its own screen is the Library's card list, scoped to its children, not
  // the category partition of an ordinary catalogue.
  await metaCard.click();
  await waitForOverview(page, "Both Halves");
  assert.equal(new URL(page.url()).searchParams.get("catalogue"), "both-halves");
  assert.deepEqual(await catalogueIds(page, "#overview-list"), ["kept-close", "kept-apart"]);
  assert.equal(await page.locator(".catalogue-all-card").count(), 0);
  assert.equal(await page.locator("#overview-list .overview-section-heading").count(), 0);

  // A child opens its ordinary screen, with the meta catalogue as a
  // breadcrumb segment in between.
  await page.locator('[data-catalogue-id="kept-apart"]').click();
  await waitForOverview(page, "Kept Apart");
  assert.equal(new URL(page.url()).searchParams.get("catalogue"), "kept-apart");
  assert.equal(await page.locator(".catalogue-all-card").count(), 0);
  assert.equal(await page.locator("#overview-list [data-puzzle-id]").count(), 2);
  assert.match(await page.textContent("#context-nav"), /Library.*Both Halves.*Kept Apart/s);

  // The segment comes from the registry, not from the clicks: a direct link
  // shows it too.
  await page.goto(`${baseURL}/index.html?catalogue=kept-apart`);
  await waitForOverview(page, "Kept Apart");
  assert.match(await page.textContent("#context-nav"), /Library.*Both Halves.*Kept Apart/s);
  await page.goto(`${baseURL}/index.html?catalogue=first-steps`);
  await waitForOverview(page, "First Steps");
  assert.doesNotMatch(await page.textContent("#context-nav"), /Both Halves|See Further/);

  // relatedCatalogues is a "See also" section of real catalogue cards below
  // the primary list, and apart from it.
  await page.goto(`${baseURL}/index.html?catalogue=see-further`);
  await waitForOverview(page, "See Further");
  assert.deepEqual(await catalogueIds(page, "#overview-list"), ["stays-visible"]);
  assert.equal(
    await page.textContent("#overview-related-catalogues .related-heading"),
    "See also"
  );
  assert.deepEqual(await catalogueIds(page, "#overview-related-catalogues"), ["opposites"]);
  await page.locator('#overview-related-catalogues [data-catalogue-id="opposites"]').click();
  await waitForOverview(page, "Opposites");
  assert.equal(new URL(page.url()).searchParams.get("catalogue"), "opposites");

  // Leaving clears the section, and a meta catalogue that names no related
  // catalogues shows none.
  assert.equal(await page.locator("#overview-related-catalogues").innerHTML(), "");
  await page.goto(`${baseURL}/index.html?catalogue=both-halves`);
  await waitForOverview(page, "Both Halves");
  assert.equal(await page.locator("#overview-related-catalogues").innerHTML(), "");

  // Completing a puzzle both children hold counts once in the rollup.
  await page.goto(`${baseURL}/index.html?catalogue=kept-apart`);
  await waitForOverview(page, "Kept Apart");
  await page.locator('[data-puzzle-id="loom-b"]').click();
  await page.waitForFunction(() => window.CC?.state?.puzzle?.id === "loom-b");
  await page.click("#show-solution");
  await page.waitForFunction(() => CC.state.phase === "complete");
  await page.goto(`${baseURL}/index.html?library`);
  await waitForOverview(page, "Library");
  assert.match(await metaCard.textContent(), /1 of 4 completed/);

  assert.deepEqual(errors, [], `page errors: ${errors.join("\n")}`);
}
