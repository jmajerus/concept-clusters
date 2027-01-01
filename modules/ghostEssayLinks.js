// POST /hooks/ghost: Ghost's post webhooks for the LAN authoring server.
//
// An essay drafted by an agent (iasp-mcp's publish_to_ghost) names the
// catalogue or puzzle it was written for with a Ghost internal tag:
// #cc-catalogue-<id> or #cc-puzzle-<id>. Publishing the post in Ghost is the
// human review step; this route turns that publish into the link:
// catalogue.article, or a puzzle's learningIntroduction.article (its
// "Extended lesson").
//
// The write is narrow. It changes only the article field, on the published
// document (so the player sees it) and on the owner's working copy (so a
// later publish of an older working copy cannot drop it). Nothing else in a
// working copy goes live.
//
// When the essay was saved with save_essay, Concept Clusters keeps its IASP
// source (modules/essays.js), and the same publish puts that source live:
// the essay's working copy is published when its Ghost post is.
//
// Ghost's payload names no event and only lists the fields that changed, so
// nothing here depends on which event fired: a published post is linked to
// the targets its tags name, and every link to the essay's URL that those
// tags no longer name is removed. Unpublishing, retagging, and changing the
// slug all come out right from that one rule.
//
// Like /hooks/github, the route sits outside /admin and exists only when its
// shared secret is set (AUTHORING_GHOST_WEBHOOK_SECRET). Every delivery must
// carry a valid X-Ghost-Signature.
import { createHmac, timingSafeEqual } from "node:crypto";
import { documentForEditor } from "./authoredPuzzleDocument.js";
import { projectAuthoredDocument } from "./authoringDomains.js";
import { ContentDocumentNotFoundError } from "./contentDocumentRepository.js";
import { DraftNotFoundError } from "./draftRepository.js";
import { MAX_LEARNING_ARTICLE_MINUTES } from "./learningIntroduction.js";
import { LearningArticleSchema } from "./simplifiedPuzzleSchema.js";

export const GHOST_WEBHOOK_PATH = "/hooks/ghost";
const MAX_BODY_BYTES = 5 * 1024 * 1024;
// Ghost signs body + timestamp; a delivery older than this is refused.
const MAX_SIGNATURE_AGE_MS = 10 * 60 * 1000;
const TARGET_TAG = /^#cc-(catalogue|puzzle)-([a-z0-9][a-z0-9-]*)$/;

export function ghostSignature(secret, body, timestamp) {
  return createHmac("sha256", secret).update(`${body}${timestamp}`).digest("hex");
}

/** Ghost's header: "sha256=<hex>, t=<ms>". */
export function verifyGhostSignature(secret, body, header, { now = Date.now() } = {}) {
  if (!secret || typeof header !== "string") return false;
  const match = /^sha256=([0-9a-f]+),\s*t=(\d+)$/.exec(header.trim());
  if (!match) return false;
  const timestamp = Number(match[2]);
  if (!Number.isFinite(timestamp) || Math.abs(now - timestamp) > MAX_SIGNATURE_AGE_MS) return false;
  const expected = Buffer.from(ghostSignature(secret, body, match[2]));
  const actual = Buffer.from(match[1]);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

/** The catalogues and puzzles a post's internal tags name. */
export function essayTargets(tags = []) {
  const targets = [];
  for (const tag of Array.isArray(tags) ? tags : []) {
    const match = TARGET_TAG.exec(String(tag?.name ?? "").trim().toLowerCase());
    if (!match) continue;
    if (!targets.some(t => t.kind === match[1] && t.id === match[2])) {
      targets.push({ kind: match[1], id: match[2] });
    }
  }
  return targets;
}

function siteOrigin(url) {
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
}

/**
 * The URLs this post is, or was, published at. A draft's url is its preview
 * (/p/<uuid>/), so the public URL is rebuilt from the slug.
 */
export function essayUrls(current = {}, previous = {}) {
  const origin = siteOrigin(current.url) || siteOrigin(previous.url);
  const urls = new Set();
  if (current.status === "published" && current.url) urls.add(current.url);
  for (const slug of [current.slug, previous.slug]) {
    if (origin && slug) urls.add(`${origin}/${slug}/`);
  }
  if (previous.url && !/\/p\/[0-9a-f-]+\/?$/.test(previous.url)) urls.add(previous.url);
  return [...urls];
}

/** The article object a published post links as. */
export function articleFromPost(post) {
  const minutes = Number(post.reading_time);
  const summary = typeof post.custom_excerpt === "string" ? post.custom_excerpt.trim() : "";
  return LearningArticleSchema.parse({
    url: post.url,
    ...(post.title ? { title: String(post.title).trim() } : {}),
    ...(summary ? { summary } : {}),
    ...(Number.isInteger(minutes) && minutes >= 1
      ? { estimatedMinutes: Math.min(minutes, MAX_LEARNING_ARTICLE_MINUTES) }
      : {})
  });
}

/**
 * What the post's current state asks for: { justPublished, link:
 * [{kind,id}], article, urls }. justPublished is true only for the act of
 * publishing, which also publishes a kept essay source. Ghost's payload is
 * { post: { current, previous } }.
 */
export function planEssayLinks(payload) {
  const current = payload?.post?.current || {};
  const previous = payload?.post?.previous || {};
  const published = current.status === "published" && Boolean(current.url);
  return {
    // Ghost's `previous` holds only the fields that changed, so a status in it
    // means this delivery is the act of publishing, not an edit to a live post.
    justPublished: published && typeof previous.status === "string" && previous.status !== "published",
    link: published ? essayTargets(current.tags) : [],
    article: published ? articleFromPost(current) : null,
    urls: essayUrls(current, previous)
  };
}

function readArticle(kind, document) {
  return kind === "catalogue" ? document?.article : document?.learningIntroduction?.article;
}

function withArticle(kind, document, article) {
  const next = structuredClone(document);
  if (kind === "catalogue") {
    if (article) next.article = article;
    else delete next.article;
    return next;
  }
  if (!next.learningIntroduction) {
    throw new Error(
      "An extended lesson continues a puzzle's lesson, and this puzzle has no learningIntroduction yet."
    );
  }
  if (article) next.learningIntroduction.article = article;
  else delete next.learningIntroduction.article;
  return next;
}

function sameArticle(a, b) {
  return JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
}

async function publishedOrNull(contentDocuments, kind, id) {
  try {
    return await contentDocuments.getPublished({ kind, id });
  } catch (error) {
    if (error instanceof ContentDocumentNotFoundError) return null;
    throw error;
  }
}

async function catalogueDraftOrNull(contentDocuments, id, actor) {
  try {
    return await contentDocuments.getDraft({ kind: "catalogue", id, actor }) || null;
  } catch (error) {
    if (error instanceof DraftNotFoundError) return null;
    throw error;
  }
}

async function puzzleDraftOrNull(puzzleDrafts, id, actor) {
  try {
    return await puzzleDrafts.get({ draftId: id, actor }) || null;
  } catch (error) {
    if (error instanceof DraftNotFoundError) return null;
    throw error;
  }
}

/**
 * Set (article) or clear (null) one target's article on its published
 * document and its working copy. Returns what changed. When clearing,
 * `clearUrls` limits it to a copy whose article still points at one of
 * those URLs, so a different essay on either copy is left alone.
 */
export async function writeEssayLink(
  { contentDocuments, puzzleDrafts, actor },
  { kind, id },
  article,
  { clearUrls = null } = {}
) {
  const wanted = document => {
    if (sameArticle(readArticle(kind, document), article)) return false;
    if (article || !clearUrls) return true;
    return clearUrls.includes(readArticle(kind, document)?.url);
  };
  const found = await publishedOrNull(contentDocuments, kind, id);
  // Not yet published: the link goes on the working copy only, and goes live
  // when a person publishes that working copy.
  const row = found && !found.withdrawnAt ? found : null;
  const changed = { kind, id, published: false, workingCopy: false };
  let draftFound = false;
  if (row && wanted(row.document)) {
    await contentDocuments.publish({
      kind,
      id,
      document: withArticle(kind, row.document, article),
      actor,
      ...(kind === "puzzle" ? { layout: row.layout } : {}),
      expectedRevision: row.revision,
      markRevised: false
    });
    changed.published = true;
  }
  if (kind === "catalogue") {
    const draft = await catalogueDraftOrNull(contentDocuments, id, actor);
    draftFound = Boolean(draft);
    if (draft && wanted(draft.document)) {
      await contentDocuments.saveDraft({
        kind,
        id,
        document: withArticle(kind, draft.document, article),
        actor,
        expectedRevision: draft.revision
      });
      changed.workingCopy = true;
    }
  } else if (puzzleDrafts) {
    const draft = await puzzleDraftOrNull(puzzleDrafts, id, actor);
    draftFound = Boolean(draft);
    const editor = draft ? documentForEditor(draft.document) : null;
    // A working copy that has dropped its lesson is an editorial choice; leave it.
    if (editor?.learningIntroduction && wanted(editor)) {
      const lesson = projectAuthoredDocument(withArticle(kind, editor, article), "lesson").document;
      await puzzleDrafts.saveDomain({
        draftId: draft.draftId || id,
        domain: "lesson",
        projection: lesson,
        expectedRevision: draft.revision,
        actor
      });
      changed.workingCopy = true;
    }
  }
  if (!row && !draftFound) {
    throw new Error(`No ${kind} "${id}" (published or working copy) to link the essay to.`);
  }
  return changed;
}

/**
 * Catalogues and puzzles whose article points at one of these URLs, on the
 * published document or on the owner's working copy.
 */
async function linkedTo({ contentDocuments, puzzleDrafts, actor }, urls) {
  const wanted = new Set(urls);
  const found = new Map();
  const note = (kind, id, document) => {
    const url = readArticle(kind, document)?.url;
    if (url && wanted.has(url)) found.set(`${kind}:${id}`, { kind, id });
  };
  for (const kind of ["catalogue", "puzzle"]) {
    for (const row of await contentDocuments.listPublished({ kind })) note(kind, row.id, row.document);
  }
  for (const draft of await contentDocuments.listDrafts({ kind: "catalogue", actor, includeDocument: true })) {
    note("catalogue", draft.id, draft.document);
  }
  if (typeof puzzleDrafts?.list === "function") {
    for (const draft of await puzzleDrafts.list({ actor, includeDocument: true })) {
      note("puzzle", draft.draftId || draft.id, draft.document);
    }
  }
  return [...found.values()];
}

/**
 * Sync from Ghost (the essay panel's button): do what the publish delivery
 * would have done, for when it was missed (say, the server was restarting).
 * Only when Ghost has the post published: a draft is still awaiting its review
 * there, and syncing must not publish around it. Returns { sync, ... }.
 */
export async function syncEssayFromGhost(deps, target) {
  const post = await deps.essays.ghostPost({ for: target, actor: deps.actor });
  if (!post) return { sync: "no Ghost post", note: "No Ghost rendering is recorded for this essay." };
  if (post.outcome === "not in Ghost") return { sync: "not in Ghost", note: "The post was deleted in Ghost." };
  if (post.status !== "published") {
    return { sync: "awaiting review", status: post.status, note: "The post isn't published in Ghost yet; publishing it there links it." };
  }
  // The publish delivery, replayed: Ghost's payload names the status it left.
  const results = await applyEssayLinks(deps, { post: { current: post, previous: { status: "draft" } } });
  const failed = results.filter(r => r.error);
  return { sync: failed.length ? "failed" : "synced", results };
}

/** Apply one webhook payload. Returns one result per target touched. */
export async function applyEssayLinks(deps, payload) {
  const plan = planEssayLinks(payload);
  const results = [];
  const keep = new Set(plan.link.map(t => `${t.kind}:${t.id}`));
  for (const target of plan.link) {
    try {
      results.push({ ...(await writeEssayLink(deps, target, plan.article)), action: "link" });
    } catch (error) {
      results.push({ ...target, action: "link", error: error?.message || String(error) });
    }
    // The essay's source, when Concept Clusters keeps it (modules/essays.js) and
    // not the publishing app, is published by the same act: one review covers the link and the source.
    // Only the act of publishing: an edit to a live post (a re-render saving a
    // new body, or a person's fix in Ghost) doesn't publish the source again,
    // and a re-render records its own new body.
    if (deps.essays?.publishFromGhost && plan.justPublished) {
      try {
        const done = await deps.essays.publishFromGhost({ target, post: payload.post.current, actor: deps.actor });
        results.push({ ...target, action: "essay", ...done });
      } catch (error) {
        results.push({ ...target, action: "essay", error: error?.message || String(error) });
      }
    }
  }
  for (const target of await linkedTo(deps, plan.urls)) {
    if (keep.has(`${target.kind}:${target.id}`)) continue;
    try {
      results.push({ ...(await writeEssayLink(deps, target, null, { clearUrls: plan.urls })), action: "unlink" });
    } catch (error) {
      results.push({ ...target, action: "unlink", error: error?.message || String(error) });
    }
  }
  return results;
}

function reply(res, status, text = "") {
  res.writeHead(status, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
  res.end(text);
}

async function readBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) return null;
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

/**
 * Returns true when it answered the request. `onPayload` runs after the
 * reply (Ghost gives a delivery 2 s), one payload at a time; a failure goes
 * to `onError` with the payload, since Ghost has already been told 202.
 */
export function createGhostWebhookHandler({ secret, onPayload, onError = () => {}, now = () => Date.now() }) {
  let queue = Promise.resolve();
  return async function handleGhostWebhook(req, res) {
    if ((req.url || "").split("?")[0] !== GHOST_WEBHOOK_PATH || !secret) return false;
    if (req.method !== "POST") {
      res.writeHead(405, { Allow: "POST", "Content-Type": "text/plain; charset=utf-8" });
      res.end("Method Not Allowed");
      return true;
    }
    const body = await readBody(req);
    if (!body) {
      reply(res, 413, "Payload too large");
      return true;
    }
    if (!verifyGhostSignature(secret, body.toString("utf8"), req.headers["x-ghost-signature"], { now: now() })) {
      reply(res, 401, "Bad signature");
      return true;
    }
    let payload;
    try {
      payload = JSON.parse(body.toString("utf8"));
    } catch {
      reply(res, 400, "Body is not JSON");
      return true;
    }
    if (!payload?.post) {
      reply(res, 202, "Ignored: not a post event");
      return true;
    }
    reply(res, 202, "Accepted");
    queue = queue
      .then(() => onPayload(payload))
      .catch(error => {
        try {
          onError(error, payload);
        } catch {
          // A failing logger must not stop later deliveries.
        }
      });
    return true;
  };
}
