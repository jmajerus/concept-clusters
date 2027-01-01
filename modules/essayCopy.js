// Moving the essays into the publishing app (publisherEssays.js): what Concept
// Clusters keeps, in the form the app's import reads (iasp-publisher's
// docs/operations.md), and whether each copy there is the same. Nothing here
// writes to either. tools/essays-copy.mjs is the command.
import { isDeepStrictEqual } from "node:util";
import { sameStoredDocument } from "./authoringDomains.js";
import { ESSAY_KIND, ghostRendering } from "./essays.js";
import { isEssayStamp } from "./provenancePending.js";

/**
 * Every essay kept here, by id: its newest document (the working copy, if it
 * has one), and the address where readers have it, or null. A working copy
 * that differs from the published essay is a revision, which Ghost takes only
 * once the essay is unpublished there.
 */
export async function keptEssays({ contentDocuments, actor }) {
  const [copies, published] = await Promise.all([
    contentDocuments.listDrafts({ kind: ESSAY_KIND, actor, includeDocument: true }),
    contentDocuments.listPublished({ kind: ESSAY_KIND })
  ]);
  const live = new Map(published.map(row => [row.id, row.document]));
  const newest = new Map([...live, ...copies.map(row => [row.id, row.document])]);
  return [...newest].sort(([a], [b]) => a < b ? -1 : 1).map(([id, document]) => ({
    id,
    document,
    publicUrl: live.has(id) && sameStoredDocument(live.get(id), document) ? ghostRendering(document)?.url ?? null : null
  }));
}

/** An essay as the app names its parts. */
function asPiece({ id, document }) {
  const { stage = null, csl = null, bibtexContent = null } = document.renderOptions || {};
  const ghost = ghostRendering(document);
  return {
    name: id,
    source: document.source,
    for: document.for,
    stage,
    csl,
    bibtex_content: bibtexContent,
    credit: document.provenance ?? null,
    ghost: ghost
      ? { post_id: ghost.postId, rendered_sha256: ghost.renderedSha256, ...(document.iasp ? { iasp: document.iasp } : {}) }
      : null
  };
}

/** The file for the app's import. */
export const piecesFile = essays => ({ from: "Concept Clusters", pieces: essays.map(asPiece) });

/** The essays whose credit still waits for provenance-mcp. That isn't copied, so a person completes it in the app. */
export async function withPendingCredit({ draftRepository, essays }) {
  const waiting = new Set((await draftRepository.listPendingDeferredStamps()).filter(isEssayStamp).map(stamp => stamp.draftId));
  return essays.map(essay => essay.id).filter(id => waiting.has(id));
}

/**
 * How the app's current version of each essay differs from the one kept here.
 * `missing` is true when the app doesn't have it. `others` are the app's
 * pieces that aren't from here.
 */
export async function compareCopies({ essays, publisher }) {
  const there = new Set((await publisher.listAll()).map(piece => piece.name));
  const compared = [];
  for (const essay of essays) {
    if (!there.delete(essay.id)) {
      compared.push({ id: essay.id, missing: true, differences: [] });
      continue;
    }
    const { name: _name, ghost, ...here } = asPiece(essay);
    const copy = await publisher.read(essay.id);
    const post = copy.published.find(place => place.destination === "Ghost");
    const isPublic = copy.review.state === "approved" && post?.version === copy.current_version;
    compared.push({
      id: essay.id,
      missing: false,
      differences: [
        ...Object.keys(here).filter(key => !isDeepStrictEqual(here[key], copy[key])),
        ...((post?.post_id ?? null) === (ghost?.post_id ?? null) ? [] : ["Ghost post"]),
        ...((isPublic ? post.url : null) === essay.publicUrl ? [] : ["whether and where it is published"])
      ]
    });
  }
  return { compared, others: [...there] };
}
