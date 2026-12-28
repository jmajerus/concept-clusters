// A small made-up puzzle catalog for browser tests of how the game behaves,
// so that editing a real puzzle can never break them. Call it before the
// first page.goto: the page then boots, reloads, and follows links against
// these puzzles alone, through the same loader as the real ones.
import { readFileSync } from "node:fs";
import { compilePublishedPuzzle } from "../../modules/playCorpus.js";
import { puzzleBrowseFromFull } from "../../modules/puzzleBrowse.js";
import { puzzleContentFingerprint, puzzleLayoutFingerprint } from "../../modules/publicPlayVersion.js";

const COLORS = ["teal", "amber", "blue"];

// Three clusters of six make a large board; two of four make a small one.
export function board({ large = false, lenses = 0 } = {}) {
  const [clusterCount, termCount] = large ? [3, 6] : [2, 4];
  const clusters = Array.from({ length: clusterCount }, (_, c) => {
    const letter = "ABC"[c];
    const terms = Array.from({ length: termCount }, (_, t) => `${letter} term ${t + 1}`);
    return {
      id: `cluster-${letter.toLowerCase()}`,
      name: `Cluster ${letter}`,
      color: COLORS[c],
      fact: `What the ${letter} terms share.`,
      seeds: terms.slice(0, 2),
      floatingTerms: terms.slice(2)
    };
  });
  return {
    clusters,
    bridges: [{ id: "link", term: "link", clusters: ["cluster-a", "cluster-b"], fact: "It joins A and B." }],
    ...(lenses ? {
      lenses: Array.from({ length: lenses }, (_, index) => ({
        id: `lens-${index + 1}`,
        prompt: `Which are A terms ${index + 1} and ${index + 2}?`,
        explanation: "Their names say so.",
        targets: [`A term ${index + 1}`, `A term ${index + 2}`]
      }))
    } : {})
  };
}

const LESSON = {
  requirement: "recommended",
  title: "Fixture lesson",
  summary: "What to know before the board.",
  estimatedMinutes: 2,
  content: { text: "# Before the board\n\nA fixture is not a puzzle.\n\n> What would a real one teach?" }
};

export const FIXTURES = {
  // Opens straight onto its board; has related puzzles; no lenses.
  plain: {
    id: "fixture-plain",
    title: "Plain fixture",
    category: "science",
    ...board(),
    relatedPuzzles: { entries: [
      { id: "fixture-lesson", reason: "It has a lesson." },
      { id: "fixture-large", reason: "It is larger." }
    ] }
  },
  // Its recommended lesson puts a prompt in front of the board.
  lesson: {
    id: "fixture-lesson",
    title: "Lesson fixture",
    category: "science",
    ...board({ large: true, lenses: 4 }),
    learningIntroduction: LESSON,
    provenance: { collaboration: "ai", contributors: [{ name: "Claude" }] }
  },
  essay: {
    id: "fixture-essay",
    title: "Essay fixture",
    category: "science",
    ...board(),
    learningIntroduction: { ...LESSON, article: { url: "https://example.org/essay/", title: "Fixture essay" } }
  },
  large: { id: "fixture-large", title: "Large fixture", category: "science", ...board({ large: true }) },
  // No lesson, but an info.text: the "About" card.
  lens: {
    id: "fixture-lens",
    title: "Lens fixture",
    category: "science",
    info: "A made-up board with one lens.",
    ...board({ lenses: 1 })
  },
  // The only showcase puzzle, and the only one outside Science.
  showcase: { id: "fixture-showcase", title: "Showcase fixture", category: "mathematics", ...board() }
};

// Boards copied from real puzzles for tests of the layout code, whose hard
// cases are these particular shapes. They are copies so that editing the
// puzzle can't change the test; they carry no lesson and no saved layout.
const LAYOUT_BOARDS = JSON.parse(readFileSync(new URL("../fixtures/layout-boards.json", import.meta.url), "utf8"));

export function layoutBoards(...ids) {
  return ids.map(id => {
    if (!LAYOUT_BOARDS[id]) throw new Error(`No layout board "${id}" in tests/fixtures/layout-boards.json`);
    return LAYOUT_BOARDS[id];
  });
}

const script = body => ({ contentType: "text/javascript; charset=utf-8", body });

/** The puzzle the game plays, from the document an author writes. */
export function compileFixture(document) {
  const { puzzle, errors } = compilePublishedPuzzle(document);
  if (!puzzle) throw new Error(`Fixture "${document.id}" does not compile: ${errors.join("; ")}`);
  return puzzle;
}

// Those modules hold helpers as well as data: swap only the data.
async function swapLiteral(page, file, constant, value) {
  const source = readFileSync(new URL(`../../puzzles/${file}`, import.meta.url), "utf8");
  const literal = new RegExp(`^export const ${constant} = \\{$[\\s\\S]*?^\\};$`, "m");
  if (!literal.test(source)) throw new Error(`puzzles/${file} no longer holds ${constant} as one literal`);
  const swapped = source.replace(literal, () => `export const ${constant} = ${JSON.stringify(value)};`);
  await page.route(`**/puzzles/${file}`, route => route.fulfill(script(swapped)));
}

/**
 * Serves these documents to the page as its whole collection, through the
 * same loader as the real one. `categoryRegistry` and `domains` replace the
 * real subjects; without them the puzzles use those.
 */
export async function serveCatalog(page, documents, {
  catalogues = [], showcaseIds = [], categoryRegistry, domains
} = {}) {
  const puzzles = documents.map(compileFixture);
  const manifest = puzzles.map(puzzle => ({
    id: puzzle.id,
    module: `./fixtures/${puzzle.id}.js`,
    contentFingerprint: puzzleContentFingerprint(puzzle),
    layoutFingerprint: puzzleLayoutFingerprint(puzzle.layout),
    browse: puzzleBrowseFromFull(puzzle, categoryRegistry ? { categoryRegistry } : {})
  }));
  await page.route("**/puzzles/manifest.js", route => route.fulfill(script(
    `export const PUZZLE_MANIFEST = ${JSON.stringify(manifest)};\nexport const PUZZLE_MANIFEST_FAILURES = [];\n`
  )));
  await page.route("**/puzzles/showcase.js", route => route.fulfill(script(
    `export const SHOWCASE_PUZZLE_IDS = new Set(${JSON.stringify(showcaseIds)});\nexport default SHOWCASE_PUZZLE_IDS;\n`
  )));
  await page.route("**/catalogues/index.js", route => route.fulfill(script(
    `export const CATALOGUES = ${JSON.stringify(catalogues)};\nexport default CATALOGUES;\n`
  )));
  if (categoryRegistry) await swapLiteral(page, "categories.js", "CATEGORIES", categoryRegistry);
  if (domains) await swapLiteral(page, "domains.js", "DOMAINS", domains);
  for (const puzzle of puzzles) {
    await page.route(`**/puzzles/fixtures/${puzzle.id}.js`, route => route.fulfill(script(
      `export default ${JSON.stringify(puzzle)};\n`
    )));
  }
}

/** `extra` adds a test's own documents, for a board only it needs. */
export async function useFixtureCatalog(page, extra = []) {
  await serveCatalog(page, [...Object.values(FIXTURES), ...extra], { showcaseIds: [FIXTURES.showcase.id] });
}
