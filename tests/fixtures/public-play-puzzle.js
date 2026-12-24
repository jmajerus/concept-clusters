// A made-up puzzle for public-play.mjs, so no edit to a real one can break
// it. `document` is what gets published; the default export is the frozen
// module, compiled here so the two can only differ if a test makes them.
import { compilePublishedPuzzle } from "../../modules/playCorpus.js";

export const document = {
  id: "fixture-kitchen",
  title: "Fixture kitchen",
  category: "science",
  info: "A made-up board for tests.",
  clusters: [
    { id: "heat", name: "Heat", color: "amber", fact: "Ways to cook.", seeds: ["boil", "bake"], floatingTerms: ["fry"] },
    { id: "tools", name: "Tools", color: "teal", fact: "Things to cook with.", seeds: ["pot", "tray"], floatingTerms: ["pan"] }
  ],
  bridges: [
    { id: "oven", term: "oven", clusters: ["heat", "tools"], fact: "An oven is a tool that supplies heat." }
  ]
};

export const layout = { schemaVersion: 1, modes: {}, board: { sizeFactor: 1.1 } };

const { puzzle, errors } = compilePublishedPuzzle(document);
if (!puzzle) throw new Error(`Fixture puzzle does not compile: ${errors.join("; ")}`);
export default { ...puzzle, layout };
