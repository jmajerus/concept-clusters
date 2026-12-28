import assert from "node:assert/strict";
import { CATALOGUES, CATEGORIES, NEWEST_IDS, PUZZLES, useFixtureLibrary } from "./lib/fixture-library.mjs";

export const name = "catalogues: Library hierarchy, context, history, sharing, and progress";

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

const texts = (page, selector) => page.locator(`#overview-list ${selector}`).allTextContents();
const activeCatalogue = page => page.evaluate(() => CC.activeCatalogue.id);
const param = (page, key) => new URL(page.url()).searchParams.get(key);
const fitsViewport = page =>
  page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);

// A catalogue's "By subject" index: each category with its rows of titles.
const subjectRows = page => page.evaluate(() =>
  Object.fromEntries(
    Array.from(document.querySelectorAll("#overview-list .category-group-heading")).map(heading => {
      const rows = [];
      for (let row = heading.nextElementSibling;
        row && row.classList.contains("subject-summary-row");
        row = row.nextElementSibling) rows.push(row.textContent);
      return [heading.textContent, rows];
    })
  )
);

async function completeCurrentPuzzle(page) {
  await page.click("#show-solution");
  await page.waitForFunction(() => ["complete", "lens-selecting"].includes(CC.state.phase));
  while (await page.evaluate(() => CC.state.phase !== "complete")) {
    await page.evaluate(() => {
      const lens = CC.state.puzzle.lenses[CC.state.lensIndex];
      for (const word of lens.targets) {
        if (!CC.state.lensSelections.has(word)) {
          CC.handleTap(CC.state.nodes.find(node => node.word === word));
        }
      }
    });
    await page.click("#lens-check");
    // Checking the last lens completes the puzzle; the others need "Next".
    if (await page.evaluate(() => CC.state.phase === "lens-revealed")) await page.click("#lens-next");
  }
}

async function sharedUrl(page, button, status) {
  await page.click(button);
  await page.waitForFunction(selector =>
    document.querySelector(selector)?.textContent.length > 0,
  status);
  return new URL(await page.evaluate(() => navigator.clipboard.readText()));
}

export async function run(page, baseURL) {
  const errors = [];
  page.on("pageerror", error => errors.push(String(error)));
  page.on("console", message => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await useFixtureLibrary(page);
  const open = async (query, title) => {
    await page.goto(`${baseURL}/index.html${query}`);
    await waitForOverview(page, title);
  };

  // The parameter-free root is the main Library landing page.
  await open("", "Library");
  assert.equal(await page.locator("#puzzle-view").isVisible(), false);
  assert.equal(await page.textContent("#browse-puzzles"), "Library");

  // The Library control lists All, New, the derived level and domain
  // catalogues, then every curated one that isn't suppressed for being
  // nested under a meta catalogue.
  await page.goto(`${baseURL}/index.html?puzzle=bake-1`);
  await waitForPuzzle(page, "bake-1");
  await page.click("#browse-puzzles");
  await waitForOverview(page, "Library");
  assert.equal(new URL(page.url()).searchParams.has("library"), true);
  assert.equal(await page.locator(".overview-share").isHidden(), true);
  const cards = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".catalogue-card")).map(card => [
      card.dataset.catalogueId,
      card.textContent.match(/\b(\d+) puzzles?\b/)[1],
      ...(card.querySelector(".badge-new") ? ["New"] : [])
    ].join(" "))
  );
  // A card is "New" when it holds one of the newest puzzles or is one of
  // the last-added catalogues itself (here two of twelve). All, New and the
  // domains never are, though each holds new puzzles.
  assert.deepEqual(cards, [
    "all 28",
    "new 5",
    "level-introductory 2",
    "level-advanced 1 New",
    "domain-crafts 13",
    "domain-mind 5",
    "domain-water 8",
    "first-steps 6 New",
    "eight-stops 8",
    "hidden-threads 3",
    "opposites 3 New",
    "mixed-bag 4 New",
    "with-essay 2",
    "both-halves 4",
    "stays-visible 2",
    "see-further 2 New",
    "late-arrival 2 New"
  ]);

  // New Puzzles opens like any other card, newest first.
  await page.locator('[data-catalogue-id="new"]').click();
  await waitForOverview(page, "New Puzzles");
  assert.equal(param(page, "catalogue"), "new");
  await page.locator('[data-catalogue-view="all"]').click();
  await waitForOverview(page, "All puzzles in New Puzzles");
  assert.deepEqual(await puzzleIds(page), NEWEST_IDS);

  // An ordered catalogue (the default) lists all its puzzles in sequence,
  // however many: no "All puzzles" card, and the subjects are a plain-text
  // index rather than cards.
  await open("?library", "Library");
  await page.locator('[data-catalogue-id="eight-stops"]').click();
  await waitForOverview(page, "Eight Stops");
  assert.equal(param(page, "catalogue"), "eight-stops");
  assert.deepEqual(
    await puzzleIds(page),
    CATALOGUES.find(({ id }) => id === "eight-stops").entries.map(({ id }) => id)
  );
  assert.equal(await page.locator(".catalogue-all-card").count(), 0);
  assert.deepEqual(await texts(page, "h3.overview-section-heading"), ["By subject"]);
  assert.equal(await page.locator("#overview-list .category-card").count(), 0);

  // Unordered, the same catalogue lists its puzzles under their subjects
  // instead, and still has no "All puzzles" card: every one is on screen.
  // Changing the page's own copy and staying in the page keeps the change.
  await page.evaluate(() => {
    CC.CATALOGUES.find(catalogue => catalogue.id === "eight-stops").ordered = false;
  });
  await page.click("#browse-puzzles");
  await waitForOverview(page, "Library");
  await page.locator('[data-catalogue-id="eight-stops"]').click();
  await waitForOverview(page, "Eight Stops");
  assert.deepEqual(await texts(page, "h3.overview-section-heading"), ["Browse by subject"]);
  assert.equal(await page.locator(".catalogue-all-card").count(), 0);
  assert.equal(await page.locator("#overview-list .category-card").count(), 0);
  assert.deepEqual(await page.evaluate(() =>
    Object.fromEntries(Array.from(document.querySelectorAll("#overview-list .category-group-heading"))
      .map(heading => [
        heading.textContent,
        heading.nextElementSibling.querySelectorAll("[data-puzzle-id]").length
      ]))
  ), { Memory: 2, Sleep: 1, "Streams & Floods": 6 });

  // A category within a catalogue is a route of its own.
  await open("?catalogue=eight-stops&category=running-water", "Streams & Floods");
  assert.equal(param(page, "catalogue"), "eight-stops");
  assert.equal(param(page, "category"), "running-water");
  assert.deepEqual(
    await puzzleIds(page),
    ["river-1", "river-2", "river-3", "river-4", "river-5", "river-6"]
  );
  assert.equal(
    await page.evaluate(() => document.getElementById("term-info").parentElement.id),
    "puzzle-overview"
  );

  await page.locator('[data-puzzle-id="river-3"]').click();
  await waitForPuzzle(page, "river-3");
  assert.equal(param(page, "catalogue"), "eight-stops");
  assert.equal(await activeCatalogue(page), "eight-stops");
  assert.match(
    await page.textContent("#context-nav"),
    /Library.*Eight Stops.*Streams & Floods/s
  );
  assert.equal(
    await page.evaluate(() => document.getElementById("term-info").parentElement.id),
    "puzzle-view"
  );
  assert.equal(
    await page.evaluate(() => {
      const board = document.querySelector("#board-stage");
      const info = document.querySelector("#term-info");
      const message = document.querySelector("#message");
      const facts = document.querySelector("#facts");
      const related = document.querySelector("#related-puzzles");
      const following = Node.DOCUMENT_POSITION_FOLLOWING;
      return !!board && !!info && !!message && !!facts && !!related &&
        board.nextElementSibling === info &&
        Boolean(info.compareDocumentPosition(message) & following) &&
        Boolean(message.compareDocumentPosition(facts) & following) &&
        Boolean(facts.compareDocumentPosition(related) & following);
    }),
    true,
    "hover text sits under the board, then the selected-node message, then fact cards, then related puzzles"
  );

  // The subject index has a row for puzzles without a subcategory, then one
  // for each subcategory, labelled once however many puzzles it has. Titles
  // are separated by bullets, since a title can hold a comma.
  await open("?catalogue=opposites", "Opposites");
  assert.deepEqual(await subjectRows(page), {
    Memory: ["Learned by Heart"],
    Sleep: ["Drifting Off, Drifting Back• Learned by Heart", "Dreams: The Falling Dream"]
  });
  await page.locator('[data-puzzle-id="sleep-1"]').click();
  await waitForPuzzle(page, "sleep-1");
  assert.equal(await activeCatalogue(page), "opposites");
  await open("?catalogue=hidden-threads", "Hidden Threads");
  assert.deepEqual(await subjectRows(page), {
    Baking: ["The Lattice Crust"],
    Memory: ["Knots That Remember"],
    Weaving: ["Patterns: Stripes and Checks• Knots That Remember• The Lattice Crust"]
  });

  // Direct routes resolve, and a puzzle is never attributed to a catalogue
  // that does not hold it.
  await open("?catalogue=first-steps&category=baking", "Baking");
  assert.deepEqual(await puzzleIds(page), ["bake-1", "bake-2"]);
  await page.goto(`${baseURL}/index.html?puzzle=bake-1&catalogue=first-steps&category=baking`);
  await waitForPuzzle(page, "bake-1");
  assert.equal(await activeCatalogue(page), "first-steps");
  await page.goto(`${baseURL}/index.html?puzzle=bake-1&catalogue=opposites`);
  await waitForPuzzle(page, "bake-1");
  assert.equal(await activeCatalogue(page), "all");
  assert.match(await page.textContent("#context-nav"), /All Puzzles/);
  await open("?catalogue=not-a-catalogue", "Library");
  assert.match(await page.textContent("#overview-subtitle"), /unavailable/i);

  // Legacy category and related-set URLs retain their original meaning.
  await open("?category=baking", "Baking");
  assert.equal(await page.locator('[data-puzzle-id="bake-1"]').isVisible(), true);
  await open("?puzzles=bake-1,river-2", "Related puzzles");
  assert.deepEqual(await puzzleIds(page), ["bake-1", "river-2"]);

  // Same-document navigation creates meaningful Back/Forward layers. Crafts
  // is unordered and Baking too big to list in place, so its card is a
  // screen in between.
  await open("?library", "Library");
  await page.locator('[data-catalogue-id="domain-crafts"]').click();
  await waitForOverview(page, "Crafts");
  await page.locator('[data-category="baking"]').click();
  await waitForOverview(page, "Baking");
  await page.locator('[data-puzzle-id="bake-2"]').click();
  await waitForPuzzle(page, "bake-2");
  await page.goBack();
  await waitForOverview(page, "Baking");
  await page.goBack();
  await waitForOverview(page, "Crafts");
  await page.goBack();
  await waitForOverview(page, "Library");
  await page.goForward();
  await waitForOverview(page, "Crafts");

  // The header picker lists categories, represented subcategories and real
  // catalogues, but never individual puzzles, All or New.
  const picker = await page.evaluate(() =>
    Object.fromEntries(Array.from(document.querySelectorAll("#puzzle-picker optgroup")).map(group => [
      group.label,
      Array.from(group.children).map(option => option.value).sort()
    ]))
  );
  const catalogueValues = kind => CATALOGUES
    .filter(catalogue => (catalogue.kind === "meta") === kind)
    .map(catalogue => `catalogue:${catalogue.id}`).sort();
  assert.deepEqual(picker.Categories, Object.values(CATEGORIES).map(({ slug }) => `category:${slug}`).sort());
  assert.deepEqual(picker.Subcategories, [
    "subcategory:sleep:dreams",
    "subcategory:weaving:looms-and-frames",
    "subcategory:weaving:patterns"
  ]);
  assert.deepEqual(picker["Catalogue collections"], catalogueValues(true));
  assert.deepEqual(picker.Catalogues, catalogueValues(false));
  assert.equal(await page.evaluate(() =>
    Array.from(document.querySelectorAll("#puzzle-picker option"))
      .filter(option => /^\d+$/.test(option.value)).length
  ), 0);
  assert.ok(
    (await page.locator('#puzzle-picker optgroup[label="Catalogue collections"] option').allTextContents())
      .every(text => text.startsWith("◈ ")),
    "meta-catalogue labels should carry the collection marker"
  );

  // Its choices open the standard pages and it follows those routes.
  const pickerValue = () => page.locator("#puzzle-picker").inputValue();
  await page.selectOption("#puzzle-picker", "category:baking");
  await waitForOverview(page, "Baking");
  assert.equal(param(page, "category"), "baking");
  assert.equal(param(page, "catalogue"), null);
  assert.equal(await pickerValue(), "category:baking");
  await page.selectOption("#puzzle-picker", "subcategory:weaving:patterns");
  await waitForOverview(page, "Patterns");
  assert.equal(param(page, "category"), "weaving");
  assert.equal(param(page, "subcategory"), "patterns");
  assert.equal(await pickerValue(), "subcategory:weaving:patterns");

  // A catalogue stays selected while browsing within it.
  await page.selectOption("#puzzle-picker", "catalogue:domain-crafts");
  await waitForOverview(page, "Crafts");
  assert.equal(param(page, "catalogue"), "domain-crafts");
  assert.equal(await pickerValue(), "catalogue:domain-crafts");
  await page.locator('[data-category="baking"]').click();
  await waitForOverview(page, "Baking");
  assert.equal(await pickerValue(), "catalogue:domain-crafts");
  await open("?catalogue=first-steps&view=all", "All puzzles in First Steps");
  assert.equal(await pickerValue(), "catalogue:first-steps");

  // A puzzle, or a screen with no single catalogue, returns it to its
  // neutral prompt.
  await page.locator('[data-puzzle-id="bake-1"]').click();
  await waitForPuzzle(page, "bake-1");
  assert.equal(await pickerValue(), "");
  await open("?library", "Library");
  assert.equal(await pickerValue(), "");

  // Legacy and explicit All Puzzles category links both select the category:
  // there is no catalogue:all option.
  await open("?category=baking", "Baking");
  assert.equal(await pickerValue(), "category:baking");
  await open("?catalogue=all&category=baking", "Baking");
  assert.equal(await pickerValue(), "category:baking");

  // Related navigation retains curated context only for another member.
  for (const [related, expected] of [["river-5", "eight-stops"], ["riddle-2", "all"]]) {
    await page.goto(`${baseURL}/index.html?puzzle=river-4&catalogue=eight-stops`);
    await waitForPuzzle(page, "river-4");
    if (await page.evaluate(() => CC.state.phase !== "complete")) await completeCurrentPuzzle(page);
    await page.locator(`#related-puzzles [data-puzzle-id="${related}"]`).click();
    await waitForPuzzle(page, related);
    assert.equal(await activeCatalogue(page), expected);
  }

  // Puzzle sharing carries curated context, but direct/All Puzzles links
  // stay compact and backwards-compatible.
  await page.goto(`${baseURL}/index.html?puzzle=bake-1&catalogue=first-steps&category=baking`);
  await waitForPuzzle(page, "bake-1");
  const curatedShare = await sharedUrl(page, "#share-puzzle", "#share-status");
  assert.equal(curatedShare.searchParams.get("catalogue"), "first-steps");
  assert.equal(curatedShare.searchParams.get("category"), "baking");
  await page.goto(`${baseURL}/index.html?puzzle=bake-1`);
  await waitForPuzzle(page, "bake-1");
  const directShare = await sharedUrl(page, "#share-puzzle", "#share-status");
  assert.equal(directShare.searchParams.has("catalogue"), false);
  await open("?catalogue=mixed-bag&category=memory", "Memory");
  const overviewShare = await sharedUrl(page, "#overview-share-btn", "#overview-share-status");
  assert.equal(overviewShare.searchParams.get("catalogue"), "mixed-bag");
  assert.equal(overviewShare.searchParams.get("category"), "memory");

  // Reached from the flat All Puzzles list, a puzzle in a curated catalogue
  // suggests playing it there, in sequence only if the catalogue has one.
  const suggestion = page.locator("#puzzle-catalogue-suggestion");
  for (const [id, text] of [
    ["riddle-1", "Part of the First Steps catalogue — play it in sequence."],
    ["carve-1", "Part of the Mixed Bag catalogue."]
  ]) {
    await open("?catalogue=all&view=all", "All puzzles in All Puzzles");
    assert.equal((await puzzleIds(page)).length, PUZZLES.length);
    await page.locator(`[data-puzzle-id="${id}"]`).click();
    await waitForPuzzle(page, id);
    assert.equal(await suggestion.isHidden(), false);
    assert.equal(await suggestion.textContent(), text);
  }
  // Reached through the catalogue itself, it has nothing to add.
  await page.goto(`${baseURL}/index.html?puzzle=riddle-1&catalogue=first-steps`);
  await waitForPuzzle(page, "riddle-1");
  assert.equal(await suggestion.isHidden(), true);

  // A catalogue's companion essay is a card at the top of its overview; the
  // short info blurb stays in the subtitle.
  await open("?catalogue=with-essay", "With an Essay");
  const essay = await page.evaluate(() => {
    const list = document.getElementById("overview-list");
    const card = list.querySelector(".companion-article-card");
    return {
      first: !!card && list.firstElementChild === card,
      href: card?.getAttribute("href"),
      text: card?.textContent || "",
      subtitle: document.getElementById("overview-subtitle").textContent
    };
  });
  assert.ok(essay.first, "catalogue essay card should lead the overview list");
  assert.equal(essay.href, "https://lesson.example.org/essay/");
  assert.match(essay.text, /The made-up essay/);
  assert.match(essay.text, /Essay · 15 min/);
  assert.match(essay.text, /How the two puzzles fit together\./);
  assert.match(essay.subtitle, /The short description/,
    "the info blurb should remain beside the essay card");

  // Catalogue navigation remains inside a narrow viewport.
  const viewport = page.viewportSize();
  await page.setViewportSize({ width: 360, height: 700 });
  await open("?library", "Library");
  assert.ok(await fitsViewport(page), "Library should not overflow a 360px viewport");
  await open("?catalogue=first-steps", "First Steps");
  assert.ok(await fitsViewport(page), "catalogue overview should not overflow a 360px viewport");
  await page.setViewportSize(viewport);

  // Completion is canonical: one solved record, lenses included, counts in
  // every catalogue containing that puzzle.
  await page.evaluate(() => localStorage.clear());
  await page.goto(`${baseURL}/index.html?puzzle=river-1&catalogue=first-steps`);
  await waitForPuzzle(page, "river-1");
  await completeCurrentPuzzle(page);
  await page.click("#browse-puzzles");
  await waitForOverview(page, "Library");
  for (const [id, total] of [["first-steps", 6], ["eight-stops", 8], ["domain-water", 8]]) {
    assert.match(
      await page.textContent(`[data-catalogue-id="${id}"]`),
      new RegExp(`\\b1 of ${total} completed`)
    );
  }
  await open("?catalogue=all&view=all", "All puzzles in All Puzzles");
  const completedCard = page.locator('[data-puzzle-id="river-1"]');
  assert.equal(await completedCard.getAttribute("data-completed"), "true");
  assert.match(await completedCard.textContent(), /✓ Completed/);
  assert.equal(
    await page.locator('[data-puzzle-id="river-2"]').getAttribute("data-completed"),
    "false"
  );

  assert.deepEqual(errors, [], `page errors: ${errors.join("\n")}`);
}
