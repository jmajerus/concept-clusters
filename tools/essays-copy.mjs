#!/usr/bin/env node
// For moving the essays into the publishing app (docs/DEVELOPMENT.md, "Essays
// in the publishing app"). It only reads, from Concept Clusters and the app.
//
//   npm run essays:copy -- write <file>       the essays, for the app's import
//   npm run essays:copy -- compare <address>  each copy with its original
//
// Comparing needs ESSAY_PUBLISHER_KEY. The app's address is an argument, so
// that it can be done before ESSAY_PUBLISHER_URL moves the essays there.
import { writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { compareCopies, keptEssays, piecesFile, withPendingCredit } from "../modules/essayCopy.js";
import { loadProjectEnv } from "../modules/loadProjectEnv.js";
import { resolveLocalAuthoringWorkspace } from "../modules/localAuthoringWorkspace.js";
import { authoringDatabaseUrl } from "../modules/postgresPool.js";
import { createPublisherClient } from "../modules/publisherClient.js";

const repositoryRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const count = n => `${n} essay${n === 1 ? "" : "s"}`;

async function main([what, where, ...rest]) {
  if (!["write", "compare"].includes(what) || !where || rest.length) {
    console.error("Usage: npm run essays:copy -- write <file> | compare <the app's address>");
    return 2;
  }
  loadProjectEnv({ repositoryRoot });
  if (!authoringDatabaseUrl(process.env)) throw new Error("The essays are in the Postgres store: set AUTHORING_DATABASE_URL.");
  const { contentDocuments, draftRepository, actor } = await resolveLocalAuthoringWorkspace({ repositoryRoot });
  const essays = await keptEssays({ contentDocuments, actor });

  if (what === "write") {
    await writeFile(where, `${JSON.stringify(piecesFile(essays), null, 1)}\n`);
    console.log(`${count(essays.length)} written to ${where}, ${essays.filter(essay => essay.publicUrl).length} of them published.`);
    for (const id of await withPendingCredit({ draftRepository, essays })) {
      console.log(`${id}: its credit doesn't name every agent yet. Complete it in the app, on the essay's credit page.`);
    }
    return 0;
  }

  const publisher = createPublisherClient({ url: where, key: process.env.ESSAY_PUBLISHER_KEY?.trim() || null });
  const { compared, others } = await compareCopies({ essays, publisher });
  const unlike = compared.filter(({ missing, differences }) => missing || differences.length);
  for (const { id, missing, differences } of unlike) console.log(`${id}: ${missing ? "not in the app" : `differs in ${differences.join(", ")}`}`);
  if (others.length) console.log(`In the app, and not from here: ${others.join(", ")}`);
  console.log(`${compared.length - unlike.length} of ${count(compared.length)} are the same in the app.`);
  return unlike.length ? 1 : 0;
}

main(process.argv.slice(2)).then(
  code => process.exit(code),
  error => {
    console.error(error.message);
    process.exit(1);
  }
);
