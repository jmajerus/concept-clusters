// Shared local HTTP bootstrap for `npm run dev`, optional Worker mode,
// and `npm run local`. All three used to wire the draft-review handler,
// listen on 8787, and print the same EADDRINUSE copy. Wrangler stays off
// unless `--worker` or DEV_WORKER is set.
import { spawn, spawnSync } from "node:child_process";
import { createServer as createHttpServer, request as httpRequest } from "node:http";
import { createConnection } from "node:net";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { handleAuthoringAdminIndex, SERVER_SHUTDOWN_EVENT } from "./authoringAdminIndex.js";
import { handleGithubPushWebhook } from "./githubPushWebhook.js";
import { applyEssayLinks, createGhostWebhookHandler } from "./ghostEssayLinks.js";
import { essayServiceFor, handleEssayAdminRequest } from "./iaspClient.js";
import { createProvenanceEditorHandler } from "./provenanceEditService.js";
import { loadWikiLinkHealth } from "./wikiLinkCheck.js";
import { createServerRevisionMonitor, readGitRevision } from "./authoringServerRevision.js";
import {
  emptyContentFreezePlan,
  gitIdsFromContentService,
  gitCategoryRegistryFromContentService,
  isCuedForFreeze,
  loadContentFreezePlan
} from "./contentFreezePlan.js";
import { GitHubRepositoryClient } from "./githubRepositoryClient.js";
import { D1FreezePublicationRepository } from "./d1FreezePublicationRepository.js";
import { createFreezePublicationService } from "./freezePublicationService.js";
import { LocalGitHubConfigError, resolveLocalGitHubConfig } from "./localGitHubConfig.js";
import { refreshGithubProductionManifest, loadGithubProductionManifest } from "./githubProductionManifest.js";
import { createDefaultLocalPlayCorpusHandler, draftLayoutPassKey, layoutPassJobsFor } from "./localPlayCorpus.js";
import { autoLayoutSettleMs, createAutoLayoutWatcher } from "./autoLayoutWatcher.js";
import { authoringWorkspacePaths } from "./authoringWorkspacePaths.js";
import { localDraftReviewUrl } from "./authoringDesignGuidance.js";
import { ensureAuthoringWorkspace } from "./authoringWorkspacePaths.js";
import { createContentInterchangeService } from "./contentInterchangeService.js";
import { createDefaultLocalDraftReviewHandler } from "./localDraftReview.js";
import { createDefaultLocalCatalogueReviewHandler } from "./localCatalogueReview.js";
import { guardLocalAdmin } from "./localAdminAuth.js";
import { withD1Timing } from "./d1RequestTiming.js";
import { d1LargeColumnCacheEnabled } from "./d1LargeColumnCache.js";
import { resolveLocalAuthoringWorkspace } from "./localAuthoringWorkspace.js";
import { authoringMcpHealth } from "./authoringMcpHealth.js";
import { handleLocalMcpRequest } from "./localMcpHttp.js";
import { startWeeklyLinkHealth } from "./linkHealthSchedule.js";
import { startDeferredStampSweep } from "./deferredStampSweep.js";
import { loadPublishedReplicaStatus } from "./publishedReplica.js";
import {
  publishedReplicaDrainStatus,
  startPublishedReplicaDrain
} from "./publishedReplicaSchedule.js";
import { authoringDatabaseUrl, getAuthoringPool } from "./postgresPool.js";
import { loadMergedCategoryRegistry } from "./authoringMcpTaxonomy.js";
import { loadProjectEnv } from "./loadProjectEnv.js";
import {
  DEFAULT_DEV_PORT,
  reclaimLocalDevPort,
  readProcessSnapshot,
  removeLocalDevLease,
  writeLocalDevLease
} from "./localDevHousekeep.js";
import { startServer, serverURL } from "../tests/lib/server.mjs";
import { ContentDocumentNotFoundError } from "./contentDocumentRepository.js";
import { provenanceStampServiceStatus } from "./provenanceStampService.js";

const DEFAULT_ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
export const DEFAULT_HOST = "127.0.0.1";
export const DEFAULT_PORT = DEFAULT_DEV_PORT;
const SUGGESTED_PORT = 8788;

function envFlag(value) {
  if (value == null) return false;
  const normalized = String(value).trim().toLowerCase();
  return normalized === "1" || normalized === "true" || normalized === "yes" || normalized === "on";
}

export function parseListenPort(portArg, fallback = DEFAULT_PORT) {
  const raw = portArg ?? String(fallback);
  const port = Number(raw);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    const error = new Error(`Invalid port: ${raw}`);
    error.code = "ERR_INVALID_PORT";
    throw error;
  }
  return port;
}

export function parseListenHost(hostArg, fallback = DEFAULT_HOST) {
  const host = String(hostArg ?? fallback).trim();
  if (!host) {
    const error = new Error(`Invalid host: ${hostArg}`);
    error.code = "ERR_INVALID_HOST";
    throw error;
  }
  return host;
}

function takeFlagValue(argv, index, flag) {
  const arg = argv[index];
  if (arg.startsWith(`${flag}=`)) return { value: arg.slice(flag.length + 1), next: index };
  const value = argv[index + 1];
  if (value === undefined) {
    const error = new Error(`${flag} requires a value`);
    error.code = "ERR_INVALID_HOST";
    throw error;
  }
  return { value, next: index + 1 };
}

export function parseLocalDevOptions(argv = [], env = process.env) {
  let worker = envFlag(env.DEV_WORKER);
  let host = parseListenHost(env.AUTHORING_LISTEN_HOST, DEFAULT_HOST);
  const rest = [];
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--" || arg === "") continue;
    if (arg === "--worker") {
      worker = true;
      continue;
    }
    if (arg === "--host" || arg.startsWith("--host=")) {
      const taken = takeFlagValue(argv, i, "--host");
      host = parseListenHost(taken.value);
      i = taken.next;
      continue;
    }
    rest.push(arg);
  }
  let port = DEFAULT_PORT;
  let wranglerPassthrough = rest;
  if (rest[0] !== undefined) {
    if (/^\d+$/.test(rest[0])) {
      port = parseListenPort(rest[0]);
      wranglerPassthrough = rest.slice(1);
    } else if (!worker) {
      parseListenPort(rest[0]);
    }
  }
  const wranglerArgs = [];
  for (let i = 0; i < wranglerPassthrough.length; i += 1) {
    const arg = wranglerPassthrough[i];
    if (arg === "--port" || arg === "-p") {
      i += 1;
      continue;
    }
    wranglerArgs.push(arg);
  }
  return { worker, host, port, wranglerArgs };
}

export function portBusyMessage(port, tryCommand) {
  return `Port ${port} is already in use (not this repo's tools/dev-server.mjs). ` +
    `Stop that listener, or try: ${tryCommand}. ` +
    `To stop only this project's draft-review server: npm run dev:stop`;
}

export function suggestedBusyCommand({ worker = false, command = "npm run dev" } = {}) {
  if (command === "npm run local") return `npm run local -- ${SUGGESTED_PORT}`;
  if (worker) return `npm run dev -- --worker ${SUGGESTED_PORT}`;
  return `npm run dev -- ${SUGGESTED_PORT}`;
}

export function createLocalDevDraftHandler(repositoryRoot = DEFAULT_ROOT) {
  const contentService = createContentInterchangeService({ repositoryRoot });
  const drafts = createDefaultLocalDraftReviewHandler({
    repositoryRoot,
    contentService
  });
  const catalogues = createDefaultLocalCatalogueReviewHandler({
    repositoryRoot,
    contentService
  });
  const play = createDefaultLocalPlayCorpusHandler({
    repositoryRoot,
    contentService
  });
  // The revision this process loaded; a later checkout does not change it.
  const revisions = createServerRevisionMonitor({
    repositoryRoot,
    running: readGitRevision({ repositoryRoot })
  });
  // Ghost publishing an essay tagged #cc-catalogue-<id> or #cc-puzzle-<id>
  // links it as that document's article (modules/ghostEssayLinks.js).
  const ghostEssays = createGhostWebhookHandler({
    secret: process.env.AUTHORING_GHOST_WEBHOOK_SECRET,
    onPayload: async payload => {
      const workspace = await resolveLocalAuthoringWorkspace({ repositoryRoot });
      if (!workspace.contentDocuments) return;
      const results = await applyEssayLinks({
        contentDocuments: workspace.contentDocuments,
        puzzleDrafts: workspace.draftRepository,
        actor: workspace.actor,
        essays: essayServiceFor(workspace)
      }, payload);
      const slug = payload.post?.current?.slug || payload.post?.previous?.slug || "?";
      for (const r of results) {
        const what = r.error ? `failed: ${r.error}`
          : r.action === "essay" ? `${r.essay}${r.editedInGhost ? " (edited in Ghost)" : ""}`
            : `published ${r.published}, working copy ${r.workingCopy}`;
        console.log(`[ghost essay] ${r.action} ${slug} → ${r.kind} ${r.id}: ${what}`);
      }
    },
    onError: (error, payload) => {
      const slug = payload?.post?.current?.slug || payload?.post?.previous?.slug || "?";
      console.error(`[ghost essay] ${slug}: not applied: ${error?.stack || error}`);
    }
  });
  // provenance-mcp's editor element and its preview, proxied (keeps the
  // element's script cached across requests).
  const provenanceEditor = createProvenanceEditorHandler({
    loadWorkspace: () => resolveLocalAuthoringWorkspace({ repositoryRoot })
  });
  return async function handleLocalDevRequest(req, res) {
    if (await handleLocalMcpRequest(req, res, { repositoryRoot })) return true;
    if (await handleGithubPushWebhook(req, res, {
      secret: process.env.AUTHORING_GITHUB_WEBHOOK_SECRET,
      onPush: revisions.notifyPush
    })) return true;
    if (await ghostEssays(req, res)) return true;
    if (await handleEssayAdminRequest(req, res, {
      loadWorkspace: () => resolveLocalAuthoringWorkspace({ repositoryRoot })
    })) return true;
    if (await provenanceEditor(req, res)) return true;
    const admin = await handleAuthoringAdminIndex(req, res, {
      canApplyFreeze: true,
      loadServerRevision: () => revisions.refresh({ fetchRemote: true }),
      subscribeServerRevision: listener => revisions.subscribe(listener),
      loadMcpHealth: () => authoringMcpHealth(),
      loadProvenanceService: () => provenanceStampServiceStatus(process.env),
      loadReplicaStatus: async () => {
        const databaseUrl = authoringDatabaseUrl();
        if (!databaseUrl) return null;
        const queue = await loadPublishedReplicaStatus(getAuthoringPool(databaseUrl));
        return { ...queue, drain: publishedReplicaDrainStatus() };
      },
      loadLinkHealth: async () => {
        const resolved = await resolveLocalAuthoringWorkspace({ repositoryRoot });
        if (!resolved.contentDocuments || !resolved.wikiLinkStore) return null;
        return loadWikiLinkHealth({
          contentDocuments: resolved.contentDocuments,
          store: resolved.wikiLinkStore
        });
      },
      loadFreezePlan: async () => {
        try {
          const resolved = await resolveLocalAuthoringWorkspace({ repositoryRoot });
          if (!resolved.contentDocuments) return emptyContentFreezePlan();
          try {
            const github = new GitHubRepositoryClient(
              await resolveLocalGitHubConfig({ repositoryRoot })
            );
            await createFreezePublicationService({
              github,
              repository: resolved.freezeRepository
                || resolved.contentDocuments.freezeRepository
                || new D1FreezePublicationRepository(resolved.contentDocuments.database)
            }).reconcile({ contentDocuments: resolved.contentDocuments });
          } catch {
            // A release-status refresh must not hide the local D1 plan when
            // GitHub is temporarily unavailable or has not been configured.
          }
          const categoryRegistry = await loadMergedCategoryRegistry({
            contentDocuments: resolved.contentDocuments,
            contentService,
            actor: resolved.actor
          });
          return loadContentFreezePlan({
            contentDocuments: resolved.contentDocuments,
            gitIds: gitIdsFromContentService(contentService),
            categoryRegistry,
            gitCategoryRegistry: gitCategoryRegistryFromContentService(contentService)
          });
        } catch {
          return emptyContentFreezePlan();
        }
      },
      applyFreeze: async ({ additionalContext = "" } = {}) => {
        // Runs as its own process (tools/apply-freeze.mjs) rather than
        // inline here, so it can reconstruct puzzles/catalogues/content
        // from origin/<baseBranch> before importing anything that reads
        // them. That removes both the "forgot to git pull" failure mode
        // and a subtler one: this server's own module cache never
        // reflects a disk change to an already-imported file without a
        // restart, so even a manual pull wouldn't have been enough on
        // its own.
        const child = spawnSync(
          process.execPath,
          [join(repositoryRoot, "tools", "apply-freeze.mjs"), additionalContext],
          { cwd: repositoryRoot, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }
        );
        let parsed = null;
        try {
          parsed = JSON.parse(child.stdout);
        } catch {
          // fall through to the raw-output error below
        }
        // A clean exit with unparseable (or null) stdout is still a
        // failure, not a freeze that produced nothing -- e.g. a stray
        // console.log from a dependency ahead of the JSON, or truncated
        // output. Surface it rather than returning null and letting the
        // admin page render a false "Frozen" success.
        if (child.status !== 0 || parsed == null || parsed?.error) {
          const message = parsed?.error
            || child.stderr
            || child.stdout
            || `apply-freeze.mjs exited with status ${child.status}`;
          const error = new Error(message);
          if (parsed?.code) error.code = parsed.code;
          throw error;
        }
        return parsed;
      },
      loadGithubProduction: () => loadGithubProductionManifest({ repositoryRoot }),
      refreshGithubProduction: async () => {
        let github = null;
        try {
          github = new GitHubRepositoryClient(
            await resolveLocalGitHubConfig({ repositoryRoot })
          );
        } catch (error) {
          if (!(error instanceof LocalGitHubConfigError)) throw error;
        }
        return refreshGithubProductionManifest({
          repositoryRoot,
          fetchRemote: true,
          github
        });
      },
      // Bulk convenience for minor edits that don't need a per-puzzle
      // review before joining the next freeze: cue every published,
      // non-withdrawn puzzle that isn't cued yet. Held puzzles awaiting
      // review, and puzzles already cued (including automatically, as a
      // freeze dependency), are left alone.
      cueAllPublished: async () => {
        const resolved = await resolveLocalAuthoringWorkspace({ repositoryRoot });
        if (!resolved.contentDocuments) {
          throw new Error("D1 published documents are not configured.");
        }
        const rows = await resolved.contentDocuments.listPublished({ kind: "puzzle" });
        const pending = rows.filter(row =>
          row?.id && !row.withdrawnAt && !isCuedForFreeze(row)
        );
        for (const row of pending) {
          await resolved.contentDocuments.setFreezeCue({
            kind: "puzzle",
            id: row.id,
            actor: resolved.actor,
            cued: true
          });
        }
        return { cuedIds: pending.map(row => row.id) };
      }
    });
    if (admin) return true;
    if (await play(req, res)) return true;
    if (await catalogues(req, res)) return true;
    return drafts(req, res);
  };
}

export function localPortInUse(port, host = DEFAULT_HOST) {
  return new Promise(resolve => {
    const socket = createConnection({ host, port }, () => {
      socket.end();
      resolve(true);
    });
    socket.on("error", () => resolve(false));
  });
}

/** Local wall-clock stamp for correlating Dev restarts with module edits. */
export function formatDevTimestamp(when = new Date()) {
  const pad = value => String(value).padStart(2, "0");
  const offsetMin = -when.getTimezoneOffset();
  const sign = offsetMin >= 0 ? "+" : "-";
  const abs = Math.abs(offsetMin);
  return `${when.getFullYear()}-${pad(when.getMonth() + 1)}-${pad(when.getDate())} ` +
    `${pad(when.getHours())}:${pad(when.getMinutes())}:${pad(when.getSeconds())} ` +
    `${sign}${pad(Math.floor(abs / 60))}${pad(abs % 60)}`;
}

// The player's puzzles/manifest.js is generated, never committed: build it
// from the registry on disk before serving.
async function preparePuzzleManifest(repositoryRoot) {
  const { buildPuzzleManifest } = await import("../tools/build-puzzle-manifest.mjs");
  const { entries, failures } = await buildPuzzleManifest({ repositoryRoot });
  return { count: entries.length, skipped: failures.length };
}

function formatManifestCorpusLine({ count, skipped }) {
  const skippedNote = skipped
    ? `; ${skipped} omitted from manifest at build`
    : "";
  return `${count} puzzle${count === 1 ? "" : "s"} in manifest${skippedNote}`;
}

// Bound to every interface, not just loopback -- the LAN/tunnel deployment
// shape, as opposed to a solo developer's own `npm run dev`. Also the
// signal for gating /admin behind guardLocalAdmin (see startLocalStaticDev
// and startLocalWorkerDev below): a loopback-only server is never reachable
// off-box, so it stays frictionless.
function isAllInterfacesHost(host) {
  return host === "0.0.0.0" || host === "::" || host === "[::]";
}

function displayBaseUrl({ host, port, env = process.env, fallbackBase }) {
  const review = localDraftReviewUrl(env);
  if (env.AUTHORING_DRAFT_REVIEW_URL?.trim()) {
    return review.replace(/\/admin\/drafts$/, "");
  }
  if (isAllInterfacesHost(host)) {
    return `http://127.0.0.1:${port}`;
  }
  if (host !== DEFAULT_HOST) {
    const bracket = host.includes(":") && !host.startsWith("[") ? `[${host}]` : host;
    return `http://${bracket}:${port}`;
  }
  return fallbackBase || `http://${host}:${port}`;
}

function printReady(base, manifest, extras = []) {
  const lines = [
    `Started at ${formatDevTimestamp()}`,
    `Concept Clusters ready at ${base}`,
    `Play (D1 published documents): ${base}/`,
    formatManifestCorpusLine(manifest),
    `Admin: ${base}/admin`,
    `Draft review: ${base}/admin/drafts`,
    `Catalogue editor: ${base}/admin/catalogues`,
    `Categories: ${base}/admin/categories`,
    ...extras,
    "Press Ctrl+C to stop."
  ];
  console.log(lines.join("\n"));
}

function authoringReadyExtras({ host, port, repositoryRoot, env = process.env }) {
  const workspace = ensureAuthoringWorkspace({ repositoryRoot, env });
  const extras = [`Authoring data: ${workspace.root}`];
  if (isAllInterfacesHost(host)) {
    extras.push(env.ADMIN_KEY
      ? `Listening on ${host}:${port} (all interfaces; /admin requires ADMIN_KEY login)`
      : `Listening on ${host}:${port} (all interfaces; ADMIN_KEY unset -- /admin returns 503)`);
    if (!env.AUTHORING_DRAFT_REVIEW_URL?.trim()) {
      extras.push("Set AUTHORING_DRAFT_REVIEW_URL to the LAN drafts URL MCP should print.");
    }
    // Without it every MCP write is only deferred: no contributor lands until
    // the URL is set and the deferred-stamp sweep replays them.
    const stampUrl = env.PROVENANCE_MCP_URL?.trim();
    extras.push(!stampUrl
      ? "Provenance stamping disabled (PROVENANCE_MCP_URL unset): MCP writes are deferred. " +
        "Set it to http://provenance-mcp.localdomain:8000."
      : stampUrl === "off"
      ? "Provenance stamping off (PROVENANCE_MCP_URL=off): MCP writes are deferred."
      : `Provenance stamping: ${stampUrl}`);
  }
  return extras;
}

function installShutdown(stop) {
  process.on("SIGINT", stop);
  process.on("SIGTERM", stop);
}

function boundPort(server, requestedPort) {
  const address = server.address();
  return address && typeof address === "object" && Number.isInteger(address.port)
    ? address.port
    : requestedPort;
}

const SHUTDOWN_GRACE_MS = 3000;

function closeHttpServer(server) {
  return new Promise(resolve => {
    if (!server.listening) {
      resolve();
      return;
    }
    try {
      server.close(() => resolve());
      server.emit(SERVER_SHUTDOWN_EVENT);
      // Any request still open after a grace period (a long poll, a stream
      // opened some other way) must not hold the restart until systemd's
      // stop timeout kills the process.
      setTimeout(() => server.closeAllConnections?.(), SHUTDOWN_GRACE_MS).unref();
    } catch {
      resolve();
    }
  });
}

function childHasExited(child) {
  return child.exitCode !== null || child.signalCode !== null;
}

function signalChildProcess(child, signal) {
  if (process.platform !== "win32" &&
    Number.isInteger(child.pid) &&
    child.pid > 1 &&
    child.pid !== process.pid) {
    try {
      // Wrangler is spawned detached, so its PID is also the process-group
      // leader. This reaches the wrapper and the actual Wrangler child.
      process.kill(-child.pid, signal);
      return true;
    } catch {
      // Fall back to the direct child below if a platform rejects group kill.
    }
  }
  try {
    return child.kill(signal);
  } catch {
    return false;
  }
}

function waitForChildExit(child, timeoutMs) {
  if (childHasExited(child)) return Promise.resolve(true);
  return new Promise(resolve => {
    let settled = false;
    const finish = exited => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      child.off("exit", onExit);
      child.off("close", onExit);
      resolve(exited);
    };
    const onExit = () => finish(true);
    const timer = setTimeout(() => finish(childHasExited(child)), timeoutMs);
    child.once("exit", onExit);
    child.once("close", onExit);
  });
}

async function stopChildProcess(child, {
  termGraceMs = 2000,
  killGraceMs = 1000
} = {}) {
  if (childHasExited(child)) return { forced: false, remaining: false };
  if (!signalChildProcess(child, "SIGTERM")) {
    return { forced: false, remaining: !childHasExited(child) };
  }
  if (await waitForChildExit(child, termGraceMs)) {
    return { forced: false, remaining: false };
  }
  if (!signalChildProcess(child, "SIGKILL")) {
    return { forced: false, remaining: !childHasExited(child) };
  }
  const exited = await waitForChildExit(child, killGraceMs);
  return { forced: true, remaining: !exited && !childHasExited(child) };
}

async function listen(server, { host, port }) {
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, host, resolve);
  });
}

function rethrowBusy(error, { port, tryCommand }) {
  if (error.code === "EADDRINUSE") {
    console.error(portBusyMessage(port, tryCommand));
  }
  throw error;
}

// /admin only needs guardLocalAdmin in front of it when the server is
// reachable off-box (isAllInterfacesHost) -- see the comment there.
function withLocalAdminAuth(handler, { host, env }) {
  if (!isAllInterfacesHost(host)) return handler;
  return async (req, res) => (await guardLocalAdmin(req, res, { env })) || handler(req, res);
}

export async function startLocalStaticDev({
  repositoryRoot = DEFAULT_ROOT,
  host = DEFAULT_HOST,
  port = DEFAULT_PORT,
  handleRequest = null,
  tryCommand = suggestedBusyCommand(),
  loadEnv = true,
  installSignals = true,
  env = process.env
} = {}) {
  if (loadEnv) loadProjectEnv({ repositoryRoot });
  const manifest = await preparePuzzleManifest(repositoryRoot);
  const handler = withD1Timing(withLocalAdminAuth(
    handleRequest || createLocalDevDraftHandler(repositoryRoot),
    { host, env }
  ), { env });
  let server;
  try {
    server = await startServer(repositoryRoot, { host, port, handleRequest: handler });
  } catch (error) {
    rethrowBusy(error, { port, tryCommand });
  }
  const actualPort = boundPort(server, port);
  let lease;
  try {
    lease = writeLocalDevLease({
      repositoryRoot,
      host,
      port: actualPort,
      mode: "static",
      env
    });
  } catch (error) {
    await closeHttpServer(server);
    throw error;
  }

  const fallbackBase = serverURL(server);
  const base = displayBaseUrl({ host, port: actualPort, fallbackBase });
  const stopLinkHealth = startWeeklyLinkHealth({
    repositoryRoot,
    env,
    enabled: isAllInterfacesHost(host)
  });
  const stopReplicaDrain = startPublishedReplicaDrain({ repositoryRoot, env });
  // Same gate as link health: only the LAN authoring server, not a dev or
  // test server bound to a single interface.
  const stopStampSweep = startDeferredStampSweep({
    repositoryRoot,
    env,
    enabled: isAllInterfacesHost(host)
  });
  printReady(base, manifest, authoringReadyExtras({ host, port: actualPort, repositoryRoot, env }));

  let stopping = false;
  const stop = () => {
    if (stopping) return;
    stopping = true;
    stopLinkHealth();
    stopReplicaDrain();
    stopStampSweep();
    closeHttpServer(server).then(() => {
      removeLocalDevLease({
        repositoryRoot,
        port: actualPort,
        pid: process.pid,
        startTime: lease.lease.startTime,
        env
      });
      process.exit(0);
    });
  };
  if (installSignals) installShutdown(stop);
  return { server, base, handleRequest: handler, lease, stop };
}

function waitForWrangler(child, port) {
  return new Promise((resolve, reject) => {
    let settled = false;
    const timeout = setTimeout(() => {
      if (settled) return;
      settled = true;
      reject(new Error(`Wrangler did not become ready on port ${port}`));
    }, 30000);
    let buf = "";
    function finish(error) {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      if (error) reject(error);
      else resolve();
    }
    function onChunk(chunk) {
      buf += chunk.toString();
      if (buf.includes(`:${port}`) && /Ready on/i.test(buf)) finish();
    }
    child.stdout.on("data", chunk => {
      process.stdout.write(chunk);
      onChunk(chunk);
    });
    child.stderr.on("data", chunk => {
      process.stderr.write(chunk);
      onChunk(chunk);
    });
    child.once("error", error => finish(error));
    child.once("exit", code => {
      finish(new Error(`wrangler exited before becoming ready (code ${code})`));
    });
  });
}

function proxyHttp(req, res, wranglerPort) {
  const headers = { ...req.headers, host: `${DEFAULT_HOST}:${wranglerPort}` };
  const proxyReq = httpRequest({
    hostname: DEFAULT_HOST,
    port: wranglerPort,
    path: req.url,
    method: req.method,
    headers
  }, proxyRes => {
    res.writeHead(proxyRes.statusCode, proxyRes.headers);
    proxyRes.pipe(res);
  });
  proxyReq.on("error", error => {
    if (!res.headersSent) {
      res.writeHead(502, { "Content-Type": "text/plain; charset=utf-8" });
    }
    res.end(`Worker proxy error: ${error.message}`);
  });
  req.pipe(proxyReq);
}

function proxyUpgrade(req, socket, head, wranglerPort) {
  const proxy = createConnection(wranglerPort, DEFAULT_HOST, () => {
    let header = `${req.method} ${req.url} HTTP/${req.httpVersion}\r\n`;
    for (const [name, value] of Object.entries(req.headers)) {
      if (value === undefined) continue;
      header += `${name}: ${Array.isArray(value) ? value.join(", ") : value}\r\n`;
    }
    header += "\r\n";
    proxy.write(header);
    if (head.length) proxy.write(head);
    proxy.pipe(socket);
    socket.pipe(proxy);
  });
  proxy.on("error", () => socket.destroy());
  socket.on("error", () => proxy.destroy());
}

export async function startLocalWorkerDev({
  repositoryRoot = DEFAULT_ROOT,
  host = DEFAULT_HOST,
  port = DEFAULT_PORT,
  wranglerArgs = [],
  handleRequest = null,
  tryCommand = suggestedBusyCommand({ worker: true }),
  loadEnv = true,
  installSignals = true,
  env = process.env
} = {}) {
  if (loadEnv) loadProjectEnv({ repositoryRoot });
  const manifest = await preparePuzzleManifest(repositoryRoot);
  const handler = withD1Timing(withLocalAdminAuth(
    handleRequest || createLocalDevDraftHandler(repositoryRoot),
    { host, env }
  ), { env });
  const wranglerPort = port === 8791 ? 8792 : 8791;
  const wrangler = spawn(
    join(repositoryRoot, "node_modules", ".bin", "wrangler"),
    ["dev", "--ip", DEFAULT_HOST, "--port", String(wranglerPort), ...wranglerArgs],
    {
      cwd: repositoryRoot,
      stdio: ["ignore", "pipe", "pipe"],
      detached: process.platform !== "win32"
    }
  );

  try {
    await waitForWrangler(wrangler, wranglerPort);
  } catch (error) {
    console.error(error.message);
    await stopChildProcess(wrangler);
    process.exit(1);
  }

  const server = createHttpServer(async (req, res) => {
    try {
      if (await handler(req, res)) return;
    } catch {
      if (!res.headersSent) {
        res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Internal server error");
      }
      return;
    }
    proxyHttp(req, res, wranglerPort);
  });
  server.on("upgrade", (req, socket, head) => {
    proxyUpgrade(req, socket, head, wranglerPort);
  });

  try {
    await listen(server, { host, port });
  } catch (error) {
    await closeHttpServer(server);
    await stopChildProcess(wrangler);
    if (error.code === "EADDRINUSE") {
      console.error(portBusyMessage(port, tryCommand));
      process.exit(1);
    }
    console.error(error);
    process.exit(1);
  }

  const actualPort = boundPort(server, port);
  let lease;
  try {
    lease = writeLocalDevLease({
      repositoryRoot,
      host,
      port: actualPort,
      mode: "worker",
      children: [readProcessSnapshot(wrangler.pid)],
      env
    });
  } catch (error) {
    await closeHttpServer(server);
    await stopChildProcess(wrangler);
    throw error;
  }

  const base = displayBaseUrl({
    host,
    port: actualPort,
    fallbackBase: `http://${host}:${actualPort}`
  });
  const stopLinkHealth = startWeeklyLinkHealth({
    repositoryRoot,
    env,
    enabled: isAllInterfacesHost(host)
  });
  const stopReplicaDrain = startPublishedReplicaDrain({ repositoryRoot, env });
  // Same gate as link health: only the LAN authoring server, not a dev or
  // test server bound to a single interface.
  const stopStampSweep = startDeferredStampSweep({
    repositoryRoot,
    env,
    enabled: isAllInterfacesHost(host)
  });
  printReady(base, manifest, [
    `Worker mode: Wrangler on ${DEFAULT_HOST}:${wranglerPort}`,
    ...authoringReadyExtras({ host, port: actualPort, repositoryRoot, env })
  ]);

  let stopping = false;
  async function stop(exitCode = 0) {
    if (stopping) return;
    stopping = true;
    stopLinkHealth();
    stopReplicaDrain();
    stopStampSweep();
    await Promise.all([
      closeHttpServer(server),
      stopChildProcess(wrangler)
    ]);
    removeLocalDevLease({
      repositoryRoot,
      port: actualPort,
      pid: process.pid,
      startTime: lease.lease.startTime,
      env
    });
    process.exit(exitCode);
  }
  wrangler.on("exit", code => {
    if (!stopping) void stop(typeof code === "number" ? code : 0);
  });
  if (installSignals) installShutdown(() => void stop(0));
  return { server, base, wrangler, wranglerPort, handleRequest: handler, lease, stop };
}

export async function runLocalDev({
  argv = process.argv.slice(2),
  env = process.env,
  repositoryRoot = DEFAULT_ROOT
} = {}) {
  loadProjectEnv({ repositoryRoot });
  let options;
  try {
    options = parseLocalDevOptions(argv, env);
  } catch (error) {
    if (error.code === "ERR_INVALID_PORT" || error.code === "ERR_INVALID_HOST") {
      console.error(error.message);
      process.exit(1);
    }
    throw error;
  }
  const shared = {
    repositoryRoot,
    host: options.host,
    port: options.port,
    loadEnv: false,
    env
  };

  // Cursor "npm run dev" tasks often leave the previous listener up. Reclaim
  // only when ownership is verified through the lease or this repo's exact
  // tools/dev-server.mjs path/cwd — never a foreign process on the same port.
  const reclaim = await reclaimLocalDevPort(options.port, {
    host: options.host,
    repositoryRoot,
    env
  });
  if (reclaim.reclaimed) {
    console.log(
      `${formatDevTimestamp()} Stopped ${reclaim.stopped.length} previous ` +
      `tools/dev-server.mjs process(es) to free port ${options.port}.`
    );
    if (reclaim.forced?.length) {
      console.log(
        `${formatDevTimestamp()} Forced ${reclaim.forced.length} unresponsive ` +
        `tools/dev-server.mjs process(es) to exit.`
      );
    }
  }
  if (reclaim.remaining?.length || reclaim.remainingChildren?.length) {
    console.error(
      `Could not stop ${reclaim.remaining?.length || 0} verified ` +
      `dev-server process(es) and ${reclaim.remainingChildren?.length || 0} ` +
      `worker child process(es); refusing to start a second server.`
    );
    process.exit(1);
  }
  if (!reclaim.free) {
    console.error(
      portBusyMessage(options.port, suggestedBusyCommand({ worker: options.worker }))
    );
    process.exit(1);
  }

  let started;
  try {
    started = options.worker
      ? await startLocalWorkerDev({
        ...shared,
        wranglerArgs: options.wranglerArgs,
        tryCommand: suggestedBusyCommand({ worker: true })
      })
      : await startLocalStaticDev({
        ...shared,
        tryCommand: suggestedBusyCommand()
      });
  } catch (error) {
    if (error.code === "EADDRINUSE") process.exit(1);
    throw error;
  }
  await startAutoLayoutPass({ repositoryRoot, env, port: boundPort(started.server, options.port) });
  warmD1LargeColumnCache({ repositoryRoot, env });
  return started;
}

// Fills the large-column cache (d1LargeColumnCache.js) in the background with
// the lists the admin pages read, so the first load after a start does not
// download the whole corpus. Same calls as the pages, so the queries match.
async function warmD1LargeColumnCache({ repositoryRoot, env }) {
  // The LAN published corpus is Postgres. The cache only helps the D1 fallback.
  if (authoringDatabaseUrl(env) || !d1LargeColumnCacheEnabled(env)) return;
  const startedAt = performance.now();
  try {
    const { contentDocuments, draftRepository, actor } =
      await resolveLocalAuthoringWorkspace({ env, repositoryRoot });
    if (!contentDocuments) return;
    await Promise.all([
      ...["puzzle", "catalogue", "category"].map(kind => contentDocuments.listPublished({ kind })),
      draftRepository.list({ actor })
    ]);
    console.log(`${formatDevTimestamp()} D1 large-column cache warmed in ${Math.round(performance.now() - startedAt)}ms.`);
  } catch (error) {
    console.error(`${formatDevTimestamp()} D1 large-column cache not warmed: ${error instanceof Error ? error.message : String(error)}`);
  }
}

// AUTO_LAYOUT_PASS=1 runs the layout pass on working copies whose board has
// settled (autoLayoutWatcher.js). Only one server should: the authoring
// server. Two would lay out the same working copies twice.
async function startAutoLayoutPass({ repositoryRoot, env, port }) {
  if (env.AUTO_LAYOUT_PASS !== "1") return null;
  let workspace;
  try {
    workspace = await resolveLocalAuthoringWorkspace({ env, repositoryRoot });
  } catch (error) {
    console.error(`${formatDevTimestamp()} Automatic layout pass off: ${error instanceof Error ? error.message : String(error)}`);
    return null;
  }
  const drafts = workspace.draftStore;
  if (typeof drafts?.listChangedSince !== "function") {
    console.error(`${formatDevTimestamp()} Automatic layout pass off: working copies are not in D1.`);
    return null;
  }
  const settleMs = autoLayoutSettleMs(env);
  const watcher = createAutoLayoutWatcher({
    listChangedSince: options => drafts.listChangedSince(options),
    getDraft: draftId => drafts.getDraft(draftId),
    getPublished: async puzzleId => {
      if (!puzzleId || !workspace.contentDocuments) return null;
      try {
        return await workspace.contentDocuments.getPublished({ kind: "puzzle", id: puzzleId });
      } catch (error) {
        if (error instanceof ContentDocumentNotFoundError) return null;
        throw error;
      }
    },
    jobs: layoutPassJobsFor(repositoryRoot),
    jobKey: draftLayoutPassKey,
    base: `http://127.0.0.1:${port}`,
    statePath: authoringWorkspacePaths({ repositoryRoot, env }).autoLayoutPass,
    settleMs,
    log: line => console.log(`${formatDevTimestamp()} ${line}`)
  });
  console.log(`${formatDevTimestamp()} Automatic layout pass on: working copies are laid out ${settleMs / 60_000} min after their board last changed.`);
  return watcher.start();
}

export default runLocalDev;
