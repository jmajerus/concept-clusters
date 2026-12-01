// `npm run authoring:deploy -- --env`: make the LAN authoring server's
// checkout .env a copy of this machine's, so the two never drift apart by
// hand. Only names are ever shown; values are compared by digest.

import { createHash } from "node:crypto";

import { AUTHORING_CHECKOUT, AUTHORING_RESTART_COMMAND } from "./authoringDeployPlan.js";

// Settings this machine uses to reach the server, which the server itself
// never reads. AUTHORING_DEPLOY_PASSWORD is the server's own login.
export const ENV_SYNC_EXCLUDED = Object.freeze(["AUTHORING_DEPLOY_PASSWORD"]);

// One assignment per line, as process.loadEnvFile reads them. Comments and
// blank lines carry no name.
const ASSIGNMENT = /^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=(.*)$/;

function quote(value) {
  return `'${String(value).replace(/'/g, "'\\''")}'`;
}

/** The file to send: this machine's .env without the excluded lines. */
export function envForHost(text, excluded = ENV_SYNC_EXCLUDED) {
  const skip = new Set(excluded);
  const kept = String(text).split("\n").filter(line => {
    const match = ASSIGNMENT.exec(line);
    return !match || !skip.has(match[1]);
  });
  return kept.join("\n");
}

/** name -> sha256 of the raw text after `=`. The last assignment wins. */
export function envDigests(text) {
  const digests = {};
  for (const line of String(text).split("\n")) {
    const match = ASSIGNMENT.exec(line);
    if (match) digests[match[1]] = createHash("sha256").update(match[2]).digest("hex");
  }
  return digests;
}

/** Names only: what writing `local` over `host` adds, removes, and changes. */
export function compareEnvDigests(local, host) {
  const names = [...new Set([...Object.keys(local), ...Object.keys(host)])].sort();
  const result = { added: [], removed: [], changed: [], unchanged: 0 };
  for (const name of names) {
    if (!(name in host)) result.added.push(name);
    else if (!(name in local)) result.removed.push(name);
    else if (local[name] !== host[name]) result.changed.push(name);
    else result.unchanged += 1;
  }
  return result;
}

export function envComparisonSame(comparison) {
  return !comparison.added.length && !comparison.removed.length && !comparison.changed.length;
}

export function formatEnvComparison(comparison) {
  if (envComparisonSame(comparison)) {
    return `The server's .env already matches (${comparison.unchanged} settings).`;
  }
  const lines = [];
  for (const [label, names] of [
    ["New on the server", comparison.added],
    ["Removed from the server", comparison.removed],
    ["Changed value", comparison.changed]
  ]) {
    if (names.length) lines.push(`${label}: ${names.join(", ")}`);
  }
  lines.push(`Unchanged: ${comparison.unchanged}`);
  return lines.join("\n");
}

// Runs on the server with its own node. Mirrors envDigests so the two sides
// hash the same text; a missing .env reads as empty.
const REMOTE_DIGEST_PROGRAM = `
const { createHash } = require("node:crypto");
const { existsSync, readFileSync } = require("node:fs");
const text = existsSync(".env") ? readFileSync(".env", "utf8") : "";
const pattern = ${ASSIGNMENT.toString()};
const digests = {};
for (const line of text.split("\\n")) {
  const match = pattern.exec(line);
  if (match) digests[match[1]] = createHash("sha256").update(match[2]).digest("hex");
}
process.stdout.write(JSON.stringify(digests));
`;

/** Prints the server .env's name -> digest map as JSON. Needs no sudo. */
export function buildEnvDigestScript({ checkout = AUTHORING_CHECKOUT } = {}) {
  const program = Buffer.from(REMOTE_DIGEST_PROGRAM).toString("base64");
  return [
    "set -e",
    `cd ${quote(checkout)}`,
    `node -e "$(printf %s '${program}' | base64 -d)"`
  ].join("\n");
}

/**
 * Overwrites the server's .env in place (its owner and mode stay; a new one
 * is private), then restarts the service. The content travels base64-encoded
 * inside the script, never as a value on a command line of its own.
 */
export function buildEnvWriteScript(content, {
  checkout = AUTHORING_CHECKOUT,
  restartCommand = AUTHORING_RESTART_COMMAND
} = {}) {
  const encoded = Buffer.from(String(content)).toString("base64");
  return [
    "set -e",
    `cd ${quote(checkout)}`,
    "umask 077",
    "tmp=$(mktemp)",
    "trap 'rm -f \"$tmp\"' EXIT",
    `printf %s '${encoded}' | base64 -d > "$tmp"`,
    "cat \"$tmp\" > .env",
    "echo \"Wrote .env; restarting.\"",
    restartCommand
  ].join("\n");
}
