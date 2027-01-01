#!/usr/bin/env node
// Renders published essays again into Ghost from the IASP source Concept
// Clusters keeps (modules/essays.js), after an iasp-mcp renderer change that
// the site stylesheet can't carry. A change of colours or spacing needs only
// an iasp-mcp deploy.
//
//   npm run essays:rerender                  report what would change
//   npm run essays:rerender -- --apply       save the new renders
//   npm run essays:rerender -- <essay-id>…   only these (e.g. catalogue-the-uses-of-attention)
//
// iasp-mcp leaves alone a post edited in Ghost, and refuses a published post
// whose words or links would change. An essay with a newer save awaiting
// review in Ghost is skipped.
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { essayServiceFor } from "../modules/iaspClient.js";
import { loadProjectEnv } from "../modules/loadProjectEnv.js";
import { resolveLocalAuthoringWorkspace } from "../modules/localAuthoringWorkspace.js";

const repositoryRoot = join(dirname(fileURLToPath(import.meta.url)), "..");

async function main(argv) {
  if (argv.includes("--help") || argv.includes("-h")) {
    console.log("Usage: npm run essays:rerender -- [--apply] [essay-id ...]");
    return;
  }
  const apply = argv.includes("--apply");
  const ids = argv.filter(arg => !arg.startsWith("--"));
  loadProjectEnv({ repositoryRoot });
  const workspace = await resolveLocalAuthoringWorkspace({ repositoryRoot });
  const essays = essayServiceFor(workspace);
  if (!essays) throw new Error("No Postgres content store: essays live there (AUTHORING_DATABASE_URL).");
  if (essays.inPublisher) throw new Error("Essays are in the publishing app now (ESSAY_PUBLISHER_URL), so there is nothing to render from here.");
  const results = await essays.rerender({ ids, apply, actor: workspace.actor });
  if (!results.length) console.log("No published essays with a Ghost rendering.");
  for (const r of results) {
    console.log(`${r.id}: ${r.outcome}${r.note ? ` (${r.note})` : ""}`);
    if (r.difference) console.log(`  was: …${r.difference.before}…\n  now: …${r.difference.after}…`);
  }
  if (!apply && results.some(r => r.outcome === "would update")) {
    console.log("\nNothing was saved. Run again with --apply to save the posts marked 'would update'.");
  }
}

main(process.argv.slice(2)).then(
  () => process.exit(0),
  error => {
    console.error(error.message);
    process.exit(1);
  }
);
