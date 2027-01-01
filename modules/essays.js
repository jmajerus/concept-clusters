// Essays: the IASP source of a catalogue's companion essay or a puzzle's
// extended lesson, kept here as the master copy. Ghost holds one rendering of
// it (others, such as a PDF or EPUB, can be made from the same source); the
// catalogue or puzzle holds only the link (`article`).
//
// An agent saves an essay with save_essay: Concept Clusters asks iasp-mcp to
// render it into a Ghost draft and records that rendering. A person publishes
// it in Ghost, the one gate: the webhook (ghostEssayLinks.js) then links the
// article and publishes the essay's working copy (publishEssayFromGhost).
// After a renderer change, rerenderEssays renders published essays again.
//
// Essays live only in Postgres, are not replicated to the play database, and
// are not part of Freeze. The iasp-mcp client is iaspClient.js (LAN only), so
// this module stays free of it for the hosted Worker, which only reports that
// essays aren't available there.
import { z } from "zod";
import { sameStoredDocument } from "./authoringDomains.js";
import { DraftConflictError, DraftNotFoundError } from "./draftRepository.js";
import { ContentDocumentNotFoundError } from "./contentDocumentRepository.js";

export const ESSAY_KIND = "essay";
export const ESSAY_TARGET_KINDS = Object.freeze(["catalogue", "puzzle"]);
const TARGET_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SHA256 = /^[0-9a-f]{64}$/;
export const ESSAY_SOURCE_MAX_LENGTH = 500_000;

export const EssayTargetSchema = z.object({
  kind: z.enum(ESSAY_TARGET_KINDS),
  id: z.string().regex(TARGET_ID)
}).strict();

export const EssayRenderOptionsSchema = z.object({
  stage: z.enum(["final", "draft"]).optional(),
  csl: z.string().min(1).optional(),
  bibtexContent: z.string().min(1).optional()
}).strict();

const HttpUrl = z.string().url().refine(value => /^https?:$/.test(new URL(value).protocol), "an http(s) URL");

const GhostRenderingSchema = z.object({
  target: z.literal("ghost"),
  postId: z.string().min(1),
  // Where it is (or will be) public, and the draft preview for review.
  url: HttpUrl.optional(),
  previewUrl: HttpUrl.optional(),
  // The body as last sent from this source; a different body in Ghost is a
  // person's edit there.
  renderedSha256: z.string().regex(SHA256),
  savedAt: z.string().min(1),
  // Set when a person published a body that isn't the one sent: the fix
  // belongs in the source, or the next save_essay overwrites it.
  editedInGhost: z.boolean().optional()
}).strict();

// Which IASP the source was last saved against (iasp-mcp's `iasp` result):
// the vocabulary's place in terminology-mcp's change log, the dialect a later
// renderer reads the source in, and the renderer's deployed commit.
export const IaspEditionSchema = z.object({
  vocabulary: z.object({
    log: z.string().min(1),
    through: z.number().int().nonnegative()
  }).strict().nullable(),
  renderer: z.string().min(1).nullable()
}).strict();

export const EssayDocumentSchema = z.object({
  id: z.string().regex(TARGET_ID),
  title: z.string().min(1).max(300),
  for: EssayTargetSchema,
  source: z.string().min(1).max(ESSAY_SOURCE_MAX_LENGTH),
  renderOptions: EssayRenderOptionsSchema.optional(),
  iasp: IaspEditionSchema.optional(),
  // Who wrote it, in provenance-mcp's shape (as on a puzzle): the agent
  // stamped by save_essay, the people added on the essay panel. Never read
  // from the source; it reaches the render as iasp-mcp's `credit`.
  provenance: z.record(z.string(), z.unknown()).optional(),
  renderings: z.array(GhostRenderingSchema).optional()
}).strict();

// Where the credit line goes: right after the title (the top of the body in Ghost).
export const ESSAY_CREDIT_PLACEMENT = "titlepage";

// The credit every render of an essay carries: the same on save, on the
// publish check, and on a re-render, or the body (and its fingerprint) differs.
function creditArgs(document) {
  return document?.provenance
    ? { credit: { provenance: document.provenance, placement: ESSAY_CREDIT_PLACEMENT } }
    : {};
}

export function essayIdFor(target) {
  const { kind, id } = EssayTargetSchema.parse(target);
  return `${kind}-${id}`;
}

export function ghostRendering(document) {
  return document?.renderings?.find(r => r.target === "ghost") || null;
}

function withGhostRendering(document, rendering) {
  return {
    ...document,
    renderings: [
      ...(document.renderings || []).filter(r => r.target !== "ghost"),
      rendering
    ]
  };
}

export class EssaysUnavailableError extends Error {
  constructor() {
    super(
      "Essays are not available on this server: it needs IASP_MCP_URL (iasp-mcp's /mcp endpoint) " +
      "and the Postgres authoring store. Essays are a LAN authoring-server feature."
    );
    this.name = "EssaysUnavailableError";
  }
}

function renderArgs(options = {}) {
  return {
    ...(options.stage ? { stage: options.stage } : {}),
    ...(options.csl ? { csl: options.csl } : {}),
    ...(options.bibtexContent ? { bibtex_content: options.bibtexContent } : {})
  };
}

// --- the service --------------------------------------------------------------
//
// Once ESSAY_PUBLISHER_URL is set, publisherEssays.js takes this one's place:
// the publishing app keeps the essays. What stays here then is what an essay is
// for and whether that can have one (createTargetCheck).

async function orNull(read, NotFound) {
  try {
    return await read();
  } catch (error) {
    if (error instanceof NotFound) return null;
    throw error;
  }
}

/**
 * Why a target can't have an essay, or null when it can. The catalogue or
 * puzzle must exist, and a puzzle needs the lesson an extended lesson
 * continues; otherwise publishing couldn't link it.
 */
export function createTargetCheck({ contentDocuments, puzzleDrafts = null }) {
  return async function targetProblem(target, actor) {
    const live = await orNull(
      () => contentDocuments.getPublished({ kind: target.kind, id: target.id }), ContentDocumentNotFoundError
    );
    let document = live && !live.withdrawnAt ? live.document : null;
    if (!document && target.kind === "catalogue") {
      document = (await orNull(
        () => contentDocuments.getDraft({ kind: "catalogue", id: target.id, actor }), DraftNotFoundError
      ))?.document || null;
    }
    if (!document && target.kind === "puzzle" && puzzleDrafts) {
      document = (await orNull(() => puzzleDrafts.get({ draftId: target.id, actor }), DraftNotFoundError))?.document || null;
    }
    if (!document) return `There is no ${target.kind} '${target.id}', published or as a working copy.`;
    if (target.kind === "puzzle" && !document.learningIntroduction) {
      return `Puzzle '${target.id}' has no learningIntroduction, and an extended lesson continues one. Add the lesson first.`;
    }
    return null;
  };
}

/**
 * @param {{ contentDocuments: object, puzzleDrafts?: object|null, iasp: object|null }} deps
 */
export function createEssayService({ contentDocuments, puzzleDrafts = null, iasp }) {
  const targetProblem = createTargetCheck({ contentDocuments, puzzleDrafts });
  const published = (kind, id) => orNull(() => contentDocuments.getPublished({ kind, id }), ContentDocumentNotFoundError);
  const workingCopy = (id, actor) => orNull(() => contentDocuments.getDraft({ kind: ESSAY_KIND, id, actor }), DraftNotFoundError);

  function requireAvailable() {
    if (!iasp || !contentDocuments) throw new EssaysUnavailableError();
  }

  // Reading needs only the store, not iasp-mcp.
  async function get({ for: target, actor }) {
    if (!contentDocuments) throw new EssaysUnavailableError();
    const id = essayIdFor(target);
    const [copy, live] = await Promise.all([workingCopy(id, actor), published(ESSAY_KIND, id)]);
    return { id, workingCopy: copy, published: live };
  }

  /**
   * Save the essay's source and render it to its Ghost draft (one call, so the
   * two can't drift). Ghost first: if Ghost refuses (a published post must be
   * unpublished before it is revised), nothing is saved here.
   */
  async function save({ for: rawTarget, markdown, title, excerpt, tags, renderOptions = {}, stamp = null, actor }) {
    requireAvailable();
    const target = EssayTargetSchema.parse(rawTarget);
    const options = EssayRenderOptionsSchema.parse(renderOptions);
    // Checked before Ghost is touched: a source that can't be kept here must
    // not reach Ghost either.
    EssayDocumentSchema.shape.source.parse(markdown);
    const id = essayIdFor(target);
    const problem = await targetProblem(target, actor);
    if (problem) throw new Error(problem);
    const [copy, live] = await Promise.all([workingCopy(id, actor), published(ESSAY_KIND, id)]);
    const prior = copy?.document || live?.document || null;
    // The caller stamps who made this save (save_essay: the agent, from the
    // MCP frame) onto the credits kept so far.
    const stamped = stamp
      ? await stamp(prior?.provenance || null, { drafted: !prior })
      : prior?.provenance || null;
    const provenance = EssayDocumentSchema.shape.provenance.parse(stamped || undefined);
    return renderAndKeep({
      id, target, copy, known: ghostRendering(prior),
      fields: { source: markdown, options, provenance },
      post: { title, excerpt, tags },
      actor
    });
  }

  // Render the essay to its Ghost post, then keep it as the working copy.
  // Ghost first: if Ghost refuses, nothing is saved here.
  async function renderAndKeep({ id, target, copy, known, fields: { source, options, provenance }, post, actor }) {
    const args = {
      markdown: source,
      for: target,
      ...(post.title ? { title: post.title } : {}),
      ...(post.excerpt ? { excerpt: post.excerpt } : {}),
      ...(post.tags ? { tags: post.tags } : {}),
      ...renderArgs(options),
      ...creditArgs({ provenance })
    };
    let ghost;
    try {
      ghost = await iasp.publishToGhost({ ...args, ...(known ? { post_id: known.postId } : {}) });
    } catch (error) {
      // The post was deleted in Ghost: its tag (or title) finds or makes another.
      if (!known || !/has no post with id/.test(error.message)) throw error;
      ghost = await iasp.publishToGhost(args);
    }
    if (!SHA256.test(ghost?.rendered_sha256 || "")) {
      throw new Error("iasp-mcp didn't return rendered_sha256: it is older than this server expects. Deploy iasp-mcp first.");
    }

    const document = EssayDocumentSchema.parse(withGhostRendering({
      id,
      title: ghost.title,
      for: target,
      source,
      ...(Object.keys(options).length ? { renderOptions: options } : {}),
      // An older iasp-mcp returns none; the essay is saved without it.
      ...(IaspEditionSchema.safeParse(ghost.iasp).success ? { iasp: ghost.iasp } : {}),
      ...(provenance ? { provenance } : {})
    }, {
      target: "ghost",
      postId: ghost.id,
      url: ghost.url_when_published,
      ...(HttpUrl.safeParse(ghost.preview_url).success ? { previewUrl: ghost.preview_url } : {}),
      renderedSha256: ghost.rendered_sha256,
      savedAt: new Date().toISOString()
    }));
    const record = copy
      ? await contentDocuments.saveDraft({ kind: ESSAY_KIND, id, document, actor, expectedRevision: copy.revision })
      : await contentDocuments.createDraft({ kind: ESSAY_KIND, id, document, actor });
    return { essay: { id, revision: record.revision, title: document.title, for: target }, ghost, document };
  }

  /**
   * Change an essay's credits (the essay panel) and render it again to its
   * Ghost draft, since the credit line is part of the body. Like any change to
   * what readers see, a published post is refused: a person unpublishes it in
   * Ghost first, then publishes it again. Nothing is stamped: the editor's
   * credits are the editor's.
   *
   * `expectedRevision` (the working copy's revision, or null for none) makes
   * the write conditional on what the caller read: a sweep's replay computed
   * from an older read must not overwrite credits an editor saved since.
   */
  async function setProvenance({ for: rawTarget, provenance, actor, expectedRevision }) {
    requireAvailable();
    const target = EssayTargetSchema.parse(rawTarget);
    const id = essayIdFor(target);
    const [copy, live] = await Promise.all([workingCopy(id, actor), published(ESSAY_KIND, id)]);
    if (expectedRevision !== undefined && (copy?.revision ?? null) !== expectedRevision) {
      throw new DraftConflictError(`Essay '${id}' changed since it was read.`, copy?.revision ?? null);
    }
    const latest = copy?.document || live?.document;
    if (!latest) throw new Error(`There is no essay for ${target.kind} '${target.id}'.`);
    return renderAndKeep({
      id, target, copy, known: ghostRendering(latest),
      fields: {
        source: latest.source,
        options: latest.renderOptions || {},
        provenance: EssayDocumentSchema.shape.provenance.parse(provenance || undefined)
      },
      post: { title: latest.title },
      actor
    });
  }

  /**
   * A person published the essay's post in Ghost: publish the working copy
   * whose rendering is that post. Marks the rendering editedInGhost when the
   * published body isn't the one sent. Returns what happened.
   */
  async function publishFromGhost({ target, post, actor }) {
    if (!contentDocuments) return { essay: "unavailable" };
    const id = essayIdFor(target);
    const copy = await workingCopy(id, actor);
    const rendering = ghostRendering(copy?.document);
    if (!copy) return { essay: "no source" };
    if (!rendering || rendering.postId !== post.id) return { essay: "a different post" };

    let editedInGhost = rendering.editedInGhost ?? false;
    let checked = false;
    if (iasp) {
      try {
        const check = await iasp.rerenderGhostPost({
          post_id: post.id,
          markdown: copy.document.source,
          rendered_sha256: rendering.renderedSha256,
          apply: false,
          ...renderArgs(copy.document.renderOptions),
          ...creditArgs(copy.document)
        });
        editedInGhost = check.outcome === "edited in Ghost";
        checked = true;
      } catch (error) {
        console.error(`[essay] ${id}: couldn't check the Ghost body: ${error.message}`);
      }
    }
    const document = EssayDocumentSchema.parse(withGhostRendering(copy.document, {
      ...rendering,
      ...(post.url ? { url: post.url } : {}),
      ...(editedInGhost ? { editedInGhost: true } : {})
    }));
    if (!editedInGhost) delete ghostRendering(document).editedInGhost;
    const live = await published(ESSAY_KIND, id);
    await contentDocuments.publish({
      kind: ESSAY_KIND,
      id,
      document,
      actor,
      expectedRevision: live ? live.revision : null,
      markRevised: false
    });
    if (!sameStoredDocument(copy.document, document)) {
      await contentDocuments.saveDraft({ kind: ESSAY_KIND, id, document, actor, expectedRevision: copy.revision });
    }
    return { essay: "published", editedInGhost, checked };
  }

  /**
   * Render published essays again into Ghost (after a renderer change). Only
   * an essay whose working copy is what was published: one with a pending
   * revision is mid-review in Ghost, and is left for that review.
   */
  async function rerender({ ids = null, apply = false, actor }) {
    requireAvailable();
    const rows = ids?.length
      ? (await Promise.all(ids.map(id => published(ESSAY_KIND, id)))).filter(Boolean)
      : await contentDocuments.listPublished({ kind: ESSAY_KIND });
    const results = [];
    for (const row of rows) {
      const essay = row.document;
      const rendering = ghostRendering(essay);
      if (!rendering) {
        results.push({ id: row.id, outcome: "no Ghost rendering" });
        continue;
      }
      // Publishing from Ghost and re-rendering keep the working copy equal to
      // the published one, so any difference is a newer save (source, options,
      // or render) awaiting review.
      const copy = await workingCopy(row.id, actor);
      if (copy && !sameStoredDocument(copy.document, essay)) {
        results.push({ id: row.id, outcome: "revision pending", note: "Its working copy has a newer save awaiting review in Ghost." });
        continue;
      }
      const answer = await iasp.rerenderGhostPost({
        post_id: rendering.postId,
        markdown: essay.source,
        rendered_sha256: rendering.renderedSha256,
        apply,
        ...renderArgs(essay.renderOptions),
        ...creditArgs(essay)
      });
      results.push({ id: row.id, ...answer });
      if (answer.outcome !== "updated") continue;
      // The new body is what Ghost now holds: record it on both copies.
      const next = EssayDocumentSchema.parse(withGhostRendering(essay, {
        ...rendering,
        renderedSha256: answer.rendered_sha256,
        savedAt: new Date().toISOString()
      }));
      await contentDocuments.publish({
        kind: ESSAY_KIND, id: row.id, document: next, actor, expectedRevision: row.revision, markRevised: false
      });
      if (copy) {
        await contentDocuments.saveDraft({ kind: ESSAY_KIND, id: row.id, document: next, actor, expectedRevision: copy.revision });
      }
    }
    return results;
  }

  /**
   * The essay's Ghost post as Ghost has it now (iasp-mcp's get_ghost_post), or
   * null when no rendering is recorded. For Sync from Ghost.
   */
  async function ghostPost({ for: target, actor }) {
    requireAvailable();
    if (typeof iasp.getGhostPost !== "function") throw new EssaysUnavailableError();
    const id = essayIdFor(target);
    const [copy, live] = await Promise.all([workingCopy(id, actor), published(ESSAY_KIND, id)]);
    const rendering = ghostRendering(copy?.document) || ghostRendering(live?.document);
    if (!rendering) return null;
    return iasp.getGhostPost({ post_id: rendering.postId });
  }

  return { get, save, setProvenance, publishFromGhost, rerender, ghostPost };
}
