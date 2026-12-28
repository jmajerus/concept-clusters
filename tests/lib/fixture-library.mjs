// A small made-up library for browser tests of browsing: its own domains,
// categories, puzzles and catalogues, so that publishing, filing or renaming
// a real one can never break them. Each entry below says which rule it is
// there for. The numbers matter: a category of more than 7 puzzles gets a
// card on an unordered page, a smaller one is listed in place.
import { board, serveCatalog } from "./fixture-catalog.mjs";

// Declared out of title order: every screen sorts them by title.
export const DOMAINS = {
  water: { title: "Rivers & Weather", info: { text: "Whatever falls and flows." } },
  crafts: { title: "Crafts", info: { text: "Things made by hand." } },
  unused: { title: "Abandoned Subjects", info: { text: "No category belongs here." } },
  mind: { title: "Mind & Rest", info: { text: "What heads do." } }
};

export const CATEGORIES = {
  // 8 puzzles: one over the limit for listing in place.
  Baking: { slug: "baking", domain: "crafts", info: { text: "Flour, water, heat and patience." } },
  Carving: { slug: "carving", domain: "crafts", info: { text: "Taking away what is not the spoon." } },
  Weaving: {
    slug: "weaving",
    domain: "crafts",
    info: { text: "Threads that hold each other." },
    subcategories: {
      "looms-and-frames": { title: "Looms & Frames", info: { text: "What holds the threads." } },
      patterns: { title: "Patterns", info: { text: "What the threads show." } },
      dyes: { title: "Dyes", info: { text: "Registered, but no puzzle uses it." } }
    }
  },
  // The slug is not the one its title would give, and it is the only
  // category in its domain.
  "Streams & Floods": { slug: "running-water", domain: "water", info: { text: "Water on the move." } },
  Memory: { slug: "memory", domain: "mind", info: { text: "What stays." } },
  Sleep: {
    slug: "sleep",
    domain: "mind",
    info: { text: "What goes." },
    subcategories: { dreams: { title: "Dreams", info: { text: "What comes back." } } }
  },
  // No domain: these come under "Other subjects".
  Riddles: { slug: "riddles", info: { text: "Questions in disguise." } },
  Anagrams: { slug: "anagrams", info: { text: "Letters in disguise." } }
};

const puzzle = (id, title, category, rest = {}) => ({ id, title, category, ...board(), ...rest });
// The usual board, with one term of its own to search for.
function boardWith(term) {
  const made = board();
  made.clusters[1].floatingTerms[1] = term;
  return made;
}
const series = (prefix, title, category, from, to, rest = {}) =>
  Array.from({ length: to - from + 1 }, (_, i) =>
    puzzle(`${prefix}-${from + i}`, `${title} ${from + i}`, category, rest));

// In the order they were added: the last five are the "new" ones.
export const PUZZLES = [
  puzzle("bake-1", "Bread Rising", "baking", {
    // "loaf" is in the titles of the puzzles after this one.
    ...boardWith("loaf tin"), level: "introductory"
  }),
  ...series("bake", "Loaf", "baking", 2, 7),
  puzzle("river-1", "Where Rivers Start", "running-water", { ...board({ lenses: 2 }), level: "introductory" }),
  ...series("river", "Bend", "running-water", 2, 3),
  puzzle("river-4", "Bend 4", "running-water", {
    relatedPuzzles: { entries: [
      { id: "river-5", reason: "The next bend." },
      { id: "riddle-2", reason: "Something else entirely." }
    ] }
  }),
  ...series("river", "Bend", "running-water", 5, 8),
  puzzle("loom-a", "Standing Frames", "weaving", { subcategories: { weaving: "looms-and-frames" } }),
  puzzle("loom-b", "Lap Frames", "weaving", {
    ...boardWith("heddle"), subcategories: { weaving: "looms-and-frames" }
  }),
  puzzle("pattern-a", "Stripes and Checks", "weaving", { subcategories: { weaving: "patterns" }, tags: ["textile"] }),
  // Filed first in one domain and second in another.
  puzzle("pattern-recall", "Knots That Remember", "memory", {
    categories: ["memory", "weaving"], subcategories: { weaving: "patterns" }
  }),
  // Two categories in one domain; its Baking makes 8.
  puzzle("pattern-pie", "The Lattice Crust", "baking", {
    categories: ["baking", "weaving"], subcategories: { weaving: "patterns" }
  }),
  puzzle("carve-1", "Along the Grain", "carving"),
  puzzle("memory-1", "Learned by Heart", "memory", { categories: ["memory", "sleep"] }),
  puzzle("memory-2", "Lost and Found", "memory", {
    info: {
      text: "Two made-up books.",
      citations: [
        { title: "The Attic of the Mind", author: "Fennimore, Ada", publisher: "Example Press", year: "1994" },
        { title: "Forgetting Together", author: "Okoro, Benno S., and Lindqvist, Mara", publisher: "Example Press", year: "1988" }
      ]
    }
  }),
  // A comma in the title: lists of titles can't be joined with one.
  puzzle("sleep-1", "Drifting Off, Drifting Back", "sleep"),
  puzzle("sleep-2", "The Falling Dream", "sleep", { subcategories: { sleep: "dreams" }, level: "advanced" }),
  puzzle("riddle-1", "What Has Hands", "riddles"),
  puzzle("riddle-2", "What Has Teeth", "riddles"),
  puzzle("anagram-1", "Listen, Silent", "anagrams")
];

export const NEWEST_IDS = ["anagram-1", "riddle-2", "riddle-1", "sleep-2", "sleep-1"];

const entries = (...ids) => ids.map(id => ({ id, reason: `Why ${id} comes here.` }));

export const CATALOGUES = [
  {
    id: "first-steps",
    title: "First Steps",
    info: { text: "One of each." },
    entries: entries("bake-1", "river-1", "loom-a", "bake-2", "riddle-1", "memory-1")
  },
  // Ordered, and longer than a category that would be listed in place.
  {
    id: "eight-stops",
    title: "Eight Stops",
    info: { text: "Down the river and back." },
    entries: entries("river-1", "river-2", "memory-1", "river-3", "river-4", "river-5", "memory-2", "river-6")
  },
  // All its Weaving is Patterns, so that category offers nothing to choose.
  {
    id: "hidden-threads",
    title: "Hidden Threads",
    info: { text: "Patterns, and where they turn up." },
    entries: entries("pattern-a", "pattern-recall", "pattern-pie")
  },
  // Sleep has puzzles with and without a subcategory here.
  {
    id: "opposites",
    title: "Opposites",
    info: { text: "Three pairs." },
    entries: entries("sleep-1", "sleep-2", "memory-1")
  },
  // Unordered, over all three domains, every category small.
  {
    id: "mixed-bag",
    title: "Mixed Bag",
    ordered: false,
    info: { text: "In no order." },
    entries: entries("river-2", "sleep-1", "carve-1", "memory-2")
  },
  {
    id: "with-essay",
    title: "With an Essay",
    info: { text: "The short description." },
    article: {
      url: "https://lesson.example.org/essay/",
      title: "The made-up essay",
      summary: "How the two puzzles fit together.",
      estimatedMinutes: 15
    },
    entries: entries("bake-3", "bake-4")
  },
  // The next two share a puzzle, which their collection counts once.
  { id: "kept-close", title: "Kept Close", info: { text: "First half." }, entries: entries("bake-5", "bake-6", "loom-b") },
  { id: "kept-apart", title: "Kept Apart", info: { text: "Second half." }, entries: entries("loom-b", "bake-7") },
  { id: "both-halves", title: "Both Halves", kind: "meta", info: { text: "Two catalogues." }, entries: entries("kept-close", "kept-apart") },
  // Nested, but it keeps its own place in the Library.
  { id: "stays-visible", title: "Stays Visible", showInLibrary: true, info: { text: "Nested, not hidden." }, entries: entries("river-7", "river-8") },
  {
    id: "see-further",
    title: "See Further",
    kind: "meta",
    info: { text: "One catalogue and a pointer." },
    entries: entries("stays-visible"),
    relatedCatalogues: { info: { text: "Not part of the sequence." }, entries: entries("opposites") }
  },
  // Old puzzles only: it is new because it was added last.
  { id: "late-arrival", title: "Late Arrival", info: { text: "Old puzzles, new list." }, entries: entries("bake-1", "bake-2") }
];

export async function useFixtureLibrary(page) {
  await serveCatalog(page, PUZZLES, { catalogues: CATALOGUES, categoryRegistry: CATEGORIES, domains: DOMAINS });
}
