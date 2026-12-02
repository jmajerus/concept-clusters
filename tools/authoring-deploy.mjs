import { spawn, spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { createInterface } from "node:readline/promises";
import { fileURLToPath } from "node:url";

import {
  branchFromPullRequest,
  buildAuthoringDeployScript,
  parseAuthoringDeployArgs
} from "../modules/authoringDeployPlan.js";
import {
  buildEnvDigestScript,
  buildEnvWriteScript,
  compareEnvDigests,
  envComparisonSame,
  envDigests,
  envForHost,
  formatEnvComparison
} from "../modules/authoringEnvSync.js";
import { baseBranchName } from "../modules/authoringServerRevision.js";
import { loadProjectEnv } from "../modules/loadProjectEnv.js";

const toolsDirectory = dirname(fileURLToPath(import.meta.url));
const repositoryRoot = join(toolsDirectory, "..");

loadProjectEnv({ repositoryRoot });

let args;
try {
  args = parseAuthoringDeployArgs(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
if (args.help) {
  console.log(args.usage);
  process.exit(0);
}

if (!process.env.AUTHORING_DEPLOY_PASSWORD) {
  console.error("AUTHORING_DEPLOY_PASSWORD is required in .env.");
  process.exit(1);
}

// Runs a script on the server over ssh. The password answers both the ssh
// login (through askpass) and sudo -S (on stdin). Resolves with the exit code,
// and with stdout when `capture` is set.
function runRemote(script, { capture = false } = {}) {
  return new Promise(resolve => {
    const ssh = spawn(
      "ssh",
      ["-o", "StrictHostKeyChecking=yes", "authoring@cc-authoring.localdomain", script],
      {
        env: {
          ...process.env,
          SSH_ASKPASS: join(toolsDirectory, "authoring-ssh-askpass.mjs"),
          SSH_ASKPASS_REQUIRE: "force",
          DISPLAY: process.env.DISPLAY || "authoring-deploy"
        },
        stdio: ["pipe", capture ? "pipe" : "inherit", "inherit"]
      }
    );
    let stdout = "";
    ssh.stdout?.on("data", chunk => { stdout += chunk; });
    ssh.stdin.end(`${process.env.AUTHORING_DEPLOY_PASSWORD}\n`);
    ssh.on("error", error => {
      console.error(`Unable to start ssh: ${error.message}`);
      resolve(capture ? { code: 1, stdout } : 1);
    });
    ssh.on("exit", (code, signal) => {
      if (signal) console.error(`SSH terminated by ${signal}.`);
      const exit = signal ? 1 : code ?? 1;
      resolve(capture ? { code: exit, stdout } : exit);
    });
  });
}

async function syncEnv() {
  const localPath = join(repositoryRoot, ".env");
  if (!existsSync(localPath)) {
    console.error("There is no local .env to copy.");
    return 1;
  }
  const content = envForHost(readFileSync(localPath, "utf8"));
  const read = await runRemote(buildEnvDigestScript(), { capture: true });
  if (read.code !== 0) {
    console.error("Could not read the server's .env.");
    return read.code;
  }
  let hostDigests;
  try {
    hostDigests = JSON.parse(read.stdout);
  } catch {
    console.error("The server's .env digests were not JSON.");
    return 1;
  }
  const comparison = compareEnvDigests(envDigests(content), hostDigests);
  console.log(formatEnvComparison(comparison));
  if (envComparisonSame(comparison)) return 0;
  if (!args.yes) {
    if (!process.stdin.isTTY) {
      console.error("Not writing without a terminal to confirm in. Rerun with --yes.");
      return 1;
    }
    const prompt = createInterface({ input: process.stdin, output: process.stdout });
    const answer = await prompt.question("Merge these settings into the server's .env and restart? [y/N] ");
    prompt.close();
    if (!/^y(es)?$/i.test(answer.trim())) {
      console.log("Left the server's .env as it was.");
      return 0;
    }
  }
  return runRemote(buildEnvWriteScript(content));
}

if (args.env) {
  process.exitCode = await syncEnv();
  process.exit();
}

const baseBranch = baseBranchName();
// null: the remote script redeploys whatever branch the server is on.
let branch = args.main ? baseBranch : null;
if (args.pr) {
  const view = spawnSync(
    "gh",
    ["pr", "view", String(args.pr), "--json", "state,headRefName,isCrossRepository"],
    { cwd: repositoryRoot, encoding: "utf8" }
  );
  if (view.status !== 0) {
    console.error(`Could not look up PR #${args.pr} with gh: ${(view.stderr || view.error?.message || "").trim()}`);
    process.exit(1);
  }
  try {
    branch = branchFromPullRequest(args.pr, JSON.parse(view.stdout));
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

console.log(branch
  ? `Switching the authoring server to ${branch}${args.pr ? ` (PR #${args.pr})` : ""}.`
  : "Redeploying the authoring server's current branch.");

const remoteCommand = buildAuthoringDeployScript({ branch, baseBranch });

process.exitCode = await runRemote(remoteCommand);
