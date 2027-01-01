// Essays kept in the publishing app (publisherClient.js), once this server's
// settings name it. Concept Clusters knows what an essay is for, so it checks
// that here; the app keeps that as a label and asks nothing. The app has the
// source, its versions, the credit, the review and the publishing.
//
// Concept Clusters still links a published essay by itself, from Ghost's
// webhook (ghostEssayLinks.js). Players never depend on the app.
import { z } from "zod";
import {
  ESSAY_KIND,
  ESSAY_SOURCE_MAX_LENGTH,
  EssayTargetSchema,
  EssaysUnavailableError,
  createTargetCheck,
  essayIdFor
} from "./essays.js";
import { essayWordCount } from "./essayPanel.js";
import { ContentDocumentNotFoundError } from "./contentDocumentRepository.js";
import { DraftNotFoundError } from "./draftRepository.js";
import { PublisherError } from "./publisherClient.js";
import { buildStampFrame, frameClientName } from "./provenanceStampService.js";

const GHOST = "Ghost";
const CODEX_TURN = "x-codex-turn-metadata";

/** Concept Clusters still has this essay and the app doesn't, so it has to be copied there before it can be changed. */
export class EssayNotCopiedError extends Error {
  constructor(target) {
    super(
      `The essay for ${target.kind} '${target.id}' is still in Concept Clusters' own store and hasn't been copied to the publishing app. ` +
      "A person has to copy it before it can be changed."
    );
    this.name = "EssayNotCopiedError";
  }
}

/** The client's description (buildStampFrame) within the limits the app sets, so that an odd client can't fail a save. */
export function clientForPublisher(frame = {}) {
  const texts = (from, names) => {
    const found = names.flatMap(name => typeof from?.[name] === "string" && from[name] ? [[name, from[name].slice(0, 500)]] : []);
    return found.length ? Object.fromEntries(found) : null;
  };
  const clientInfo = texts(frame.clientInfo, ["name", "title", "version", "model"]);
  const turn = texts(frame.meta?.[CODEX_TURN], ["model", "reasoning_effort"]);
  const oauth = texts(frame.oauth, ["redirectUri"]);
  const metaKeys = (frame.metaKeys || []).filter(key => key.length <= 100).slice(0, 50);
  return {
    ...(clientInfo ? { clientInfo } : {}),
    ...(typeof frame.userAgent === "string" ? { userAgent: frame.userAgent.slice(0, 500) } : {}),
    ...(metaKeys.length ? { metaKeys } : {}),
    ...(turn ? { meta: { [CODEX_TURN]: turn } } : {}),
    ...(oauth ? { oauth } : {})
  };
}

/**
 * @param {{ publisher: object, contentDocuments: object, puzzleDrafts?: object|null, iasp?: object|null }} deps
 */
export function createPublisherEssayService({ publisher, contentDocuments, puzzleDrafts = null, iasp = null }) {
  const targetProblem = createTargetCheck({ contentDocuments, puzzleDrafts });

  async function keptHere(target, actor) {
    const id = essayIdFor(target);
    const there = (read, NotFound) => read().then(Boolean, error => {
      if (error instanceof NotFound) return false;
      throw error;
    });
    return await there(() => contentDocuments.getDraft({ kind: ESSAY_KIND, id, actor }), DraftNotFoundError)
      || there(() => contentDocuments.getPublished({ kind: ESSAY_KIND, id }), ContentDocumentNotFoundError);
  }

  // Looked up by what it is for: the app may have it under any name.
  async function find(target, actor) {
    const piece = await publisher.pieceFor(target);
    if (!piece && await keptHere(target, actor)) throw new EssayNotCopiedError(target);
    return piece;
  }

  /** The essay for a catalogue or puzzle, with its source, or null. */
  async function get({ for: rawTarget, actor }) {
    const target = EssayTargetSchema.parse(rawTarget);
    const piece = await find(target, actor);
    return piece ? { ...await publisher.read(piece.name), title: piece.title, page_url: publisher.pageUrl(piece.name) } : null;
  }

  /**
   * Save a version in the app, then send it for review. `baseVersion` is the
   * one it was made from, null for a new essay. `settings` are the app's own
   * details (stage, csl, bibtex_content); one left out stays as it was.
   */
  async function save({ for: rawTarget, markdown, baseVersion = null, settings = {}, agent, client = {}, actor }) {
    const target = EssayTargetSchema.parse(rawTarget);
    z.string().min(1).max(ESSAY_SOURCE_MAX_LENGTH).parse(markdown);
    const problem = await targetProblem(target, actor);
    if (problem) throw new Error(problem);
    const piece = await find(target, actor);
    if (piece && baseVersion === null) {
      throw new Error(
        `There is an essay for ${target.kind} '${target.id}' already. Read it with get_essay, work your changes into its source, and pass its current_version as base_version.`
      );
    }
    if (!piece && baseVersion !== null) {
      throw new Error(`There is no essay for ${target.kind} '${target.id}' yet. To start one, leave out base_version.`);
    }
    const name = piece?.name || essayIdFor(target);
    const saved = await publisher.save(name, {
      base_version: baseVersion,
      source: markdown,
      ...(piece ? {} : { for: target }),
      ...settings,
      saved_by: agent,
      client
    });
    if (saved.result === "stale") {
      const other = saved.current?.for;
      if (!piece && saved.current && (other?.kind !== target.kind || other?.id !== target.id)) {
        throw new Error(`The publishing app has a piece named '${name}' that is for something else, so this essay can't be started. Tell the user: a person has to sort that out there.`);
      }
      return { name, result: "stale", current: saved.current };
    }
    const page = part => publisher.pageUrl(name, part);
    let review;
    try {
      review = await publisher.sendForReview(name, { version: saved.version, sent_by: agent });
    } catch (error) {
      // It is saved all the same, which the caller has to know.
      if (!(error instanceof PublisherError)) throw error;
      review = { result: "not-sent", reason: error.message };
    }
    const { site: _site, name: _name, ...sent } = review;
    return { name, result: saved.result, version: saved.version, review: sent, page_url: page(), review_url: page("review") };
  }

  /** What the essay panel shows (essayPanel.js). It never throws: the page around it must open without the app. */
  async function summary({ for: target, actor }) {
    const about = { target, inPublisher: true };
    try {
      const essay = await get({ for: target, actor });
      if (!essay) return { ...about, state: "none" };
      const ghost = essay.published.find(place => place.destination === GHOST);
      const live = essay.published.find(place => place.main) || null;
      return {
        ...about,
        state: essay.review.state,
        title: essay.title || essay.name,
        words: essayWordCount(essay.source),
        savedAt: essay.saved_at,
        savedBy: essay.saved_by,
        // What readers have: null, or whether it is the current version, an earlier approved one, or unapproved.
        readersHave: !live ? null : live.state === "not approved" ? "not approved" : live.version === essay.current_version ? "this" : "earlier",
        publicUrl: live?.url || null,
        pageUrl: essay.page_url,
        reviewUrl: publisher.pageUrl(essay.name, "review"),
        hasGhostPost: Boolean(iasp && ghost?.post_id)
      };
    } catch (error) {
      console.warn(`[essay] panel for ${target.kind} ${target.id}: ${error?.message || error}`);
      return { ...about, state: "unavailable", note: error?.message || String(error) };
    }
  }

  /**
   * The app's essays that match nothing here, each with why. One can be saved
   * through iasp-mcp, which doesn't check what it is for, and a catalogue can
   * be renamed or withdrawn after its essay was written.
   */
  async function unmatched({ actor }) {
    const pieces = await publisher.listAll();
    const found = [];
    for (const piece of pieces) {
      const target = EssayTargetSchema.safeParse(piece.for);
      const reason = !piece.for ? "It doesn't say what it is for."
        : !target.success ? `Concept Clusters links essays only to catalogues and puzzles, and this is for the ${piece.for.kind} '${piece.for.id}'.`
          : await targetProblem(target.data, actor);
      if (reason) found.push({ name: piece.name, title: piece.title || piece.name, savedAt: piece.saved_at, reason, pageUrl: publisher.pageUrl(piece.name) });
    }
    return { total: pieces.length, unmatched: found };
  }

  /** The essay's Ghost post as Ghost has it now, or null when the app knows of none. For Sync from Ghost. */
  async function ghostPost({ for: target, actor }) {
    if (!iasp) throw new EssaysUnavailableError();
    const essay = await get({ for: target, actor });
    const post = essay?.published.find(place => place.destination === GHOST)?.post_id;
    return post ? iasp.getGhostPost({ post_id: post }) : null;
  }

  return { inPublisher: true, get, save, summary, unmatched, ghostPost };
}

// --- the agents' tools ----------------------------------------------------------

const AFTER_SAVING = {
  sent: "A person decides now. Tell the user that it is ready, and give them review_url. Weigh review.issues, if there are any: to correct one, save a new version.",
  "in-review": "This version waits for a person already.",
  approved: "A person has approved this version already.",
  stale: "It is saved, but someone saved a newer version before it was sent for review. Read that one with get_essay.",
  "changes-requested": "A person asked for changes in this very version (review.changes_requested). Make them and save again.",
  errors: "It is saved, but it wasn't sent for review: the checks found errors, which review.issues has with their lines. Correct them and save again. If one isn't really an error, tell the user: a person can still send it.",
  "not-sent": "It is saved, but it wasn't sent for review, for the reason in review.reason. Saving the same text again tries once more. If it needs a person, tell the user."
};

/**
 * save_essay and get_essay for essays in the publishing app: their definitions
 * and handlers, which hostedMcpAuthoringServer.js registers in place of its
 * own. `success` is that server's answer helper.
 */
export function publisherEssayTools({ essays, essayTargetSchema, success, server, actor, annotations }) {
  return {
    save: {
      config: {
        title: "Save an essay (catalogue essay or extended lesson)",
        description:
          "Save the IASP Markdown source of a catalogue's companion essay or a puzzle's extended lesson, and send it for review. The publishing " +
          "app keeps it, with every version. A person reviews and publishes it there (the result has review_url), and publishing links it as the " +
          "catalogue's article or the puzzle's learningIntroduction.article. Don't set that article field yourself, and don't use iasp-mcp's " +
          "publish_to_ghost for it. To start an essay, leave out base_version. To revise one, read it with get_essay first and pass its " +
          "current_version as base_version: if someone saved in between, nothing is saved and you get the newer text. A published essay can be revised " +
          "the same way: readers keep the old version until a person publishes the new one. A puzzle needs a learningIntroduction before it can have an " +
          "extended lesson. Validate the Markdown with iasp-mcp's validate_markdown first. Title, summary and tags go in the front matter. Leave " +
          "provenance and ai-disclosure out of it: you are credited from your MCP client, and a person can change the credit in the app.",
        inputSchema: z.object({
          for: essayTargetSchema,
          markdown: z.string().min(1).max(ESSAY_SOURCE_MAX_LENGTH).describe("The essay's complete IASP Markdown source, front matter included"),
          base_version: z.string().min(1).optional().describe("The version you started from (get_essay's current_version). Leave it out only to start a new essay"),
          stage: z.enum(["final", "draft"]).nullable().optional().describe("IASP build stage. Leave out to keep what the essay has; null for the default, 'final'"),
          csl: z.string().min(1).nullable().optional().describe("The name of a citation style that iasp-mcp has. Leave out to keep what the essay has; null for the default"),
          bibtex_content: z.string().min(1).nullable().optional().describe("BibTeX for sources the library doesn't hold. Leave out to keep what the essay has; null to take it out")
        }).strict(),
        annotations: annotations.write
      },
      async handler({ for: target, markdown, base_version, ...settings }, ctx) {
        const frame = buildStampFrame({ ctx, server, actor });
        const saved = await essays.save({
          for: target,
          markdown,
          baseVersion: base_version ?? null,
          settings,
          agent: (frameClientName(frame) || "agent").slice(0, 200),
          client: clientForPublisher(frame),
          actor
        });
        if (saved.result === "stale") {
          return success(
            `Nothing was saved: the essay for ${target.kind} '${target.id}' has changed since base_version.`,
            { ...saved, next: "'current' has its newest version and source. Work your changes into that source, keep what others changed, and save with its version as base_version." }
          );
        }
        return success(
          `${saved.result === "unchanged" ? "Nothing differs from the current version of" : "Saved"} the essay for ${target.kind} '${target.id}' (version ${saved.version}).`,
          { ...saved, next: AFTER_SAVING[saved.review.result] || "" }
        );
      }
    },
    get: {
      config: {
        title: "Get an essay's source",
        description:
          "Read a catalogue's companion essay or a puzzle's extended lesson from the publishing app: its IASP Markdown source, its current_version, where " +
          "its review stands (review.changes_requested holds what a person last asked for), and where it is published. Use it before revising an essay with save_essay.",
        inputSchema: z.object({ for: essayTargetSchema }),
        annotations: annotations.read
      },
      async handler({ for: target }) {
        const essay = await essays.get({ for: target, actor });
        return success(
          essay ? `Essay for ${target.kind} '${target.id}', version ${essay.current_version}.` : `There is no essay for ${target.kind} '${target.id}' yet.`,
          { essay }
        );
      }
    }
  };
}
