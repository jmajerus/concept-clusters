// Published-vs-draft marks for /admin/drafts. The review page still shows
// the draft as the document; this only says where it diverges from the
// published simplified puzzle. Authoring metadata (dates, generative
// assistance) is ignored so a review pass is not a changelog of tooling.
// Link-field folds (`link` vs `links`) are compared as the same destination
// list so a draft migration does not look like a wording change.

import { citationsMatch, partitionAuthoredDocument } from "./authoringDomains.js";
import { ADMINISTRATION_ROOT_FIELDS } from "./authoringFieldOwnership.js";
import { PEDAGOGY_BRIDGE_FIELDS } from "./authoringFieldOwnership.js";
import { liftLegacyBoard } from "./layoutDocument.js";

import { authoredLinks, authoredLearningLinks, hoistDocumentCitations } from "./termInfo.js";

const INFO_LINK_KEYS = ["links", "link", "linkLabel", "extraLink", "seeAlso"];

const SKIP_KEYS = new Set([
  "provenance",
  "dateCreated",
  "dateModified",
  "creator",
  "license",
  "derivedFrom",
  "language",
  "version"
]);

function foldInfoLinkKeys(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return value;
  if (!INFO_LINK_KEYS.some(key => Object.prototype.hasOwnProperty.call(value, key))) {
    return value;
  }
  const next = { ...value };
  for (const key of INFO_LINK_KEYS) delete next[key];
  const links = authoredLinks(value);
  if (links.length) next.links = links;
  return next;
}

function foldLearningLinkKeys(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return value;
  if (!Object.prototype.hasOwnProperty.call(value, "sources")) return value;
  const next = { ...value };
  delete next.sources;
  const links = authoredLearningLinks(value);
  if (links.length) next.links = links;
  else delete next.links;
  return next;
}

function canon(value) {
  if (value === undefined || value === null) return null;
  if (Array.isArray(value)) return value.map(canon);
  if (typeof value === "object") {
    const source = foldLearningLinkKeys(foldInfoLinkKeys(value));
    const out = {};
    for (const key of Object.keys(source).sort()) {
      if (SKIP_KEYS.has(key)) continue;
      const next = canon(source[key]);
      if (next === null) continue;
      out[key] = next;
    }
    return out;
  }
  return value;
}

export function valuesEqual(left, right) {
  return JSON.stringify(canon(left)) === JSON.stringify(canon(right));
}

const termSet = values => [...new Set((values || []).map(String))].sort();

/**
 * The published document and a working copy with differences of storage form
 * taken out, so they are compared on what an author wrote. A published row
 * lists each cluster's terms beside its seeds and floating terms, and gives
 * bridges ids; a working copy may keep only the seeds and floating terms, and
 * no bridge ids. A cluster's terms list that only repeats its seeds and
 * floating terms is dropped, and a bridge's id when the same bridge on the
 * other side has none. A real change to either still shows.
 */
export function alignStorageForm(published, draft) {
  if (!published || !draft) return [published, draft];
  const align = (document, peer) => {
    const aligned = { ...document };
    if (Array.isArray(document.clusters)) {
      aligned.clusters = document.clusters.map(cluster => {
        if (!Array.isArray(cluster?.terms)) return cluster;
        // Working copies may hold invalid intermediates; anything but lists
        // leaves the terms as they are.
        if ((cluster.seeds != null && !Array.isArray(cluster.seeds)) ||
            (cluster.floatingTerms != null && !Array.isArray(cluster.floatingTerms))) return cluster;
        const placed = termSet([...(cluster.seeds || []), ...(cluster.floatingTerms || [])]);
        if (!placed.length || JSON.stringify(termSet(cluster.terms)) !== JSON.stringify(placed)) return cluster;
        const { terms: _terms, ...rest } = cluster;
        return rest;
      });
    }
    if (Array.isArray(document.bridges)) {
      const peerBridges = Array.isArray(peer.bridges) ? peer.bridges : [];
      aligned.bridges = document.bridges.map(bridge => {
        if (bridge?.id == null) return bridge;
        const match = peerBridges.find(other => other?.term === bridge.term);
        if (!match || match.id != null) return bridge;
        const { id: _id, ...rest } = bridge;
        return rest;
      });
    }
    return aligned;
  };
  return [align(published, draft), align(draft, published)];
}

/** Changed publication domains, using the same ownership as focused writes. */
// Removes and returns content.info.citations, dropping an info left empty.
function takeInfoCitations(content) {
  const info = content?.info;
  if (!info || typeof info !== "object" || Array.isArray(info)) return [];
  const { citations = [], ...rest } = info;
  if (Object.keys(rest).length) content.info = rest;
  else delete content.info;
  return Array.isArray(citations) ? citations : [];
}

// Which domains a citation list change belongs to. A new or edited
// citation (matched by URL, else author, title and year, as citation merges
// match) that the working copy's lesson list holds is a lesson change; any
// other new or edited one, a removal, or a reordering is a content change.
function changedCitationDomains(publishedCitations, draftCitations, domainCitations) {
  const domains = new Set();
  if (valuesEqual(publishedCitations, draftCitations)) return domains;
  const lessonCitations = Array.isArray(domainCitations?.lesson) ? domainCitations.lesson : [];
  const holdsExactly = (list, citation) => list.some(entry => valuesEqual(entry, citation));
  const changed = draftCitations.filter(citation => !holdsExactly(publishedCitations, citation));
  const removed = publishedCitations.filter(citation =>
    !draftCitations.some(entry => citationsMatch(entry, citation))
  );
  for (const citation of changed) {
    domains.add(holdsExactly(lessonCitations, citation) ? "lesson" : "content");
  }
  if (removed.length || !changed.length) domains.add("content");
  return domains;
}

export function unpublishedChangeDomains(published, draft, {
  publishedLayout = null, draftLayout = null, draftDomainCitations = null
} = {}) {
  if (!published || !draft) return [];
  // Board settings an older document carries are compared where play reads
  // them, in the layout, so a lifted published row matches a draft that
  // still carries the same values in `board`.
  const publishedLift = liftLegacyBoard(published, publishedLayout);
  // A working copy with no layout of its own inherits the published one, as
  // play and publishing treat it; clearing a layout saves an empty document.
  const draftLift = liftLegacyBoard(draft, draftLayout ?? publishedLayout);
  const [publishedDocument, draftDocument] = alignStorageForm(publishedLift.document, draftLift.document);
  // Both sides are partitioned from their documents alone. A working copy's
  // domainCitations is a stored per-domain copy the published row never
  // has, so splitting only one side by it made identical citations read as
  // a content and a lesson change. Citations are compared on their own
  // below, and domainCitations only says which domain an added one was
  // written by.
  const before = partitionAuthoredDocument(hoistDocumentCitations(publishedDocument));
  const after = partitionAuthoredDocument(hoistDocumentCitations(draftDocument));
  const citationDomains = changedCitationDomains(
    takeInfoCitations(before.content),
    takeInfoCitations(after.content),
    draftDomainCitations
  );
  // Annotation-free bridge identities are context for pedagogy, not edits to it.
  for (const parts of [before, after]) {
    const annotations = (parts.pedagogy.bridges || []).filter(bridge =>
      [...PEDAGOGY_BRIDGE_FIELDS].some(key => bridge[key] != null)
    );
    if (annotations.length) parts.pedagogy.bridges = annotations;
    else delete parts.pedagogy.bridges;
  }
  const changed = ["content", "classification", "pedagogy", "lesson", "administration"]
    .filter(domain => {
      const left = before[domain] || {};
      const right = after[domain] || {};
      // Compare each root value so authored language and protected attribution
      // are included, while nested system metadata still follows review policy.
      return [...new Set([...Object.keys(left), ...Object.keys(right)])]
        .some(key => !valuesEqual(left[key], right[key]))
        || citationDomains.has(domain);
    });
  if (provenanceDiffersFromPublished(published, draft)) changed.push("provenance");
  if (!valuesEqual(publishedLift.layout ?? null, draftLift.layout ?? null)) changed.push("layout");
  return changed;
}

// What a layout is laid out from: each cluster's name and the set of its
// terms, and the bridges between them. Facts, info, colors, lenses and the
// rest can change without moving a pill, so an edit to those leaves the
// board as it was. So can storage form: a published document lists a
// cluster's terms, a working copy may keep only seeds and floating terms,
// and which terms start placed, the order they are listed in, and bridge
// ids do not change the solved board either.
const sortedUnique = values => [...new Set((values || []).map(String))].sort();
function boardShape(document) {
  return {
    clusters: (document?.clusters || []).map(({ id, name, terms, seeds, floatingTerms }) => ({
      id,
      name,
      terms: sortedUnique([...(terms || []), ...(seeds || []), ...(floatingTerms || [])])
    })),
    bridges: (document?.bridges || [])
      .map(({ term, clusters, idealTerms, direction }) => ({
        term,
        clusters: sortedUnique(clusters),
        idealTerms,
        direction
      }))
      .sort((a, b) => String(a.term).localeCompare(String(b.term)))
  };
}

/** A key that changes exactly when the board a layout is laid out from does. */
export function boardKey(document) {
  return JSON.stringify(canon(boardShape(document)));
}

function fieldChange(before, after) {
  if (valuesEqual(before, after)) return null;
  return { before: before ?? null, after: after ?? null };
}

function infoTextValue(info) {
  if (info == null) return null;
  if (typeof info === "string") return info;
  return info.text ?? null;
}

function infoCitationsValue(info) {
  if (!info || typeof info !== "object" || Array.isArray(info)) return null;
  return Array.isArray(info.citations) ? info.citations : null;
}

/** Per-slot diff marks for info.text, info.links, and info.citations. */
export function infoSubfieldChanges(publishedInfo, draftInfo) {
  const changes = {};
  const text = fieldChange(infoTextValue(publishedInfo), infoTextValue(draftInfo));
  if (text) changes["info.text"] = text;
  const links = fieldChange(authoredLinks(publishedInfo), authoredLinks(draftInfo));
  if (links) changes["info.links"] = links;
  const citations = fieldChange(
    infoCitationsValue(publishedInfo),
    infoCitationsValue(draftInfo)
  );
  if (citations) changes["info.citations"] = citations;
  return changes;
}

function applyInfoSubfieldChanges(fields, counts, publishedInfo, draftInfo) {
  for (const [name, change] of Object.entries(
    infoSubfieldChanges(publishedInfo, draftInfo)
  )) {
    fields[name] = change;
    bump(counts, "changed");
  }
}

function keyFor(item, ...fields) {
  if (!item || typeof item !== "object") return null;
  for (const field of fields) {
    const value = item[field];
    if (typeof value === "string" && value.trim()) return value;
  }
  return null;
}

function indexItems(items, ...fields) {
  const map = new Map();
  for (const item of items || []) {
    const key = keyFor(item, ...fields);
    if (key) map.set(key, item);
  }
  return map;
}

function collectKeys(publishedMap, draftMap) {
  return [...new Set([...publishedMap.keys(), ...draftMap.keys()])];
}

function bump(counts, kind) {
  counts[kind] += 1;
}

// Working copies may hold invalid intermediates: a field that is not a
// list reads as empty rather than throwing.
const listOf = value => (Array.isArray(value) ? value : []);

function clusterTermMark(published, draft) {
  const publishedTerms = Array.isArray(published?.terms) ? published.terms : [
    ...listOf(published?.seeds),
    ...listOf(published?.floatingTerms)
  ];
  const draftTerms = Array.isArray(draft?.terms) ? draft.terms : [
    ...listOf(draft?.seeds),
    ...listOf(draft?.floatingTerms)
  ];
  const publishedSet = new Set(publishedTerms);
  const draftSet = new Set(draftTerms);
  const added = draftTerms.filter(term => !publishedSet.has(term));
  const removed = publishedTerms.filter(term => !draftSet.has(term));
  const publishedSeeds = new Set(listOf(published?.seeds));
  const draftSeeds = new Set(listOf(draft?.seeds));
  const seedChanged = [...new Set([...publishedSeeds, ...draftSeeds])]
    .filter(term => publishedSeeds.has(term) !== draftSeeds.has(term));
  const info = {};
  for (const term of draftTerms) {
    const sub = infoSubfieldChanges(
      published?.termInfo?.[term],
      draft?.termInfo?.[term]
    );
    if (Object.keys(sub).length) info[term] = sub;
  }
  const fields = {};
  for (const name of ["name", "color", "fact"]) {
    const change = fieldChange(published?.[name], draft?.[name]);
    if (change) fields[name] = change;
  }
  Object.assign(fields, infoSubfieldChanges(published?.info, draft?.info));
  const empty = !added.length && !removed.length && !seedChanged.length
    && !Object.keys(info).length && !Object.keys(fields).length;
  if (empty) return null;
  return { fields, terms: { added, removed, seedChanged, info } };
}

function bridgeMark(published, draft) {
  const fields = {};
  for (const name of [
    "term", "clusters", "fact", "relationKind",
    "conceptId", "direction", "idealTerms"
  ]) {
    const change = fieldChange(published?.[name], draft?.[name]);
    if (change) fields[name] = change;
  }
  Object.assign(fields, infoSubfieldChanges(published?.info, draft?.info));
  return Object.keys(fields).length ? { fields } : null;
}

function lensMark(published, draft) {
  const fields = {};
  for (const name of ["id", "prompt", "explanation", "targets", "reasons", "options", "color"]) {
    const change = fieldChange(published?.[name], draft?.[name]);
    if (change) fields[name] = change;
  }
  return Object.keys(fields).length ? { fields } : null;
}

function collectionDiff(publishedItems, draftItems, keyFields, markPair, counts) {
  const publishedMap = indexItems(publishedItems, ...keyFields);
  const draftMap = indexItems(draftItems, ...keyFields);
  const added = [];
  const removed = [];
  const changed = {};
  for (const key of collectKeys(publishedMap, draftMap)) {
    const published = publishedMap.get(key);
    const draft = draftMap.get(key);
    if (published && !draft) {
      removed.push(published);
      bump(counts, "removed");
      continue;
    }
    if (!published && draft) {
      added.push(key);
      bump(counts, "added");
      continue;
    }
    const mark = markPair(published, draft);
    if (mark) {
      changed[key] = mark;
      bump(counts, "changed");
    }
  }
  return { added, removed, changed };
}

export function diffPublishedDraft(published, draft) {
  if (!published || !draft) return null;
  [published, draft] = alignStorageForm(published, draft);
  published = hoistDocumentCitations(published);
  draft = hoistDocumentCitations(draft);
  const counts = { changed: 0, added: 0, removed: 0 };
  const fields = {};
  // Administration fields (limit waivers) are publishable changes on their
  // own, e.g. revoking an unused waiver. `board` is not compared here: its
  // settings belong to the layout (see unpublishedChangeDomains).
  for (const name of new Set([
    "title", "puzzleKind", "category", "categories", "subcategories", "tags",
    "level", "lensMode", "preSolve", "relatedPuzzles", "language",
    "learningIntroduction", ...[...ADMINISTRATION_ROOT_FIELDS].filter(field => field !== "board")
  ])) {
    const change = fieldChange(published[name], draft[name]);
    if (change) {
      fields[name] = change;
      bump(counts, "changed");
    }
  }
  applyInfoSubfieldChanges(fields, counts, published.info, draft.info);
  const clusters = collectionDiff(
    published.clusters,
    draft.clusters,
    ["id", "name"],
    clusterTermMark,
    counts
  );
  const bridges = collectionDiff(
    published.bridges,
    draft.bridges,
    ["id", "term"],
    bridgeMark,
    counts
  );
  const lenses = collectionDiff(
    published.lenses,
    draft.lenses,
    ["id", "prompt"],
    lensMark,
    counts
  );
  const total = counts.changed + counts.added + counts.removed;
  return { counts, total, fields, clusters, bridges, lenses };
}

/** Authored content. Provenance and layout settings are outside the review identity. */
export function samePlayablePuzzle(left, right) {
  const diff = diffPublishedDraft(left, right);
  return Boolean(diff && diff.total === 0);
}

const PLAYABLE_FIELDS = [
  "title", "puzzleKind", "category", "categories", "subcategories", "tags",
  "level", "lensMode", "preSolve", "relatedPuzzles", "learningIntroduction", "board", "language"
];

function copyValue(value) {
  return value === undefined ? undefined : JSON.parse(JSON.stringify(value));
}

function restoreField(target, name, baselineValue) {
  if (baselineValue === undefined) delete target[name];
  else target[name] = copyValue(baselineValue);
}

function itemFieldNames(baseItem, proposalItem, documentItem) {
  return new Set([
    ...Object.keys(baseItem || {}),
    ...Object.keys(proposalItem || {}),
    ...Object.keys(documentItem || {})
  ]);
}

/** Fields the proposal copied in, and the document left untouched, go back to the baseline. */
function revertMatchingFields(baseItem, proposalItem, documentItem) {
  const next = copyValue(documentItem);
  for (const name of itemFieldNames(baseItem, proposalItem, documentItem)) {
    const baseValue = fieldValue(baseItem, name);
    const proposalValue = fieldValue(proposalItem, name);
    const documentValue = fieldValue(documentItem, name);
    if (valuesEqual(baseValue, proposalValue) || !valuesEqual(proposalValue, documentValue)) continue;
    restoreField(next, name, baseValue);
  }
  return next;
}

/** The document's own field edits, laid onto the preceding item. */
function overlayItemFields(baseItem, precedingItem, documentItem) {
  const next = copyValue(precedingItem || documentItem);
  for (const name of itemFieldNames(baseItem, precedingItem, documentItem)) {
    const baseValue = fieldValue(baseItem, name);
    const documentValue = fieldValue(documentItem, name);
    if (valuesEqual(baseValue, documentValue)) continue;
    restoreField(next, name, documentValue);
  }
  return next;
}

function revertCollection(baseItems = [], proposalItems = [], documentItems = [], keyFields) {
  const baseMap = indexItems(baseItems, ...keyFields);
  const proposalMap = indexItems(proposalItems, ...keyFields);
  const result = [];
  const seen = new Set();
  for (const item of documentItems || []) {
    const key = keyFor(item, ...keyFields);
    if (!key) {
      result.push(copyValue(item));
      continue;
    }
    seen.add(key);
    const proposed = proposalMap.get(key);
    const base = baseMap.get(key);
    if (proposed && valuesEqual(item, proposed) && !valuesEqual(item, base)) {
      if (base) result.push(copyValue(base));
      continue;
    }
    if (proposed && base) {
      result.push(revertMatchingFields(base, proposed, item));
      continue;
    }
    result.push(copyValue(item));
  }
  for (const item of baseItems || []) {
    const key = keyFor(item, ...keyFields);
    if (!key || seen.has(key) || proposalMap.has(key)) continue;
    result.push(copyValue(item));
    seen.add(key);
  }
  return result;
}

function revertProposalChanges(baseline, proposal, document) {
  const next = copyValue(document);
  for (const name of PLAYABLE_FIELDS) {
    const baseValue = Object.prototype.hasOwnProperty.call(baseline, name) ? baseline[name] : undefined;
    const proposalValue = Object.prototype.hasOwnProperty.call(proposal, name) ? proposal[name] : undefined;
    const documentValue = Object.prototype.hasOwnProperty.call(document, name) ? document[name] : undefined;
    if (valuesEqual(baseValue, proposalValue) || !valuesEqual(proposalValue, documentValue)) continue;
    restoreField(next, name, baseValue);
  }
  if (!valuesEqual(baseline?.info, proposal?.info) && valuesEqual(proposal?.info, document?.info)) {
    restoreField(next, "info", baseline?.info);
  }
  next.clusters = revertCollection(baseline?.clusters, proposal?.clusters, document?.clusters, ["id", "name"]);
  next.bridges = revertCollection(baseline?.bridges, proposal?.bridges, document?.bridges, ["id", "term"]);
  next.lenses = revertCollection(baseline?.lenses, proposal?.lenses, document?.lenses, ["id", "prompt"]);
  return next;
}

/**
 * A later review often edits a working copy that already contains an open
 * proposal. Drop those copied changes so the new candidate stands on the
 * baseline. An exact further edit of a proposed item is kept.
 */
export function independentReviewDocument(baseline, proposals, document) {
  let next = copyValue(document);
  for (const entry of proposals || []) {
    const proposal = entry?.proposal || entry;
    if (!proposal || samePlayablePuzzle(baseline, proposal)) continue;
    next = revertProposalChanges(baseline, proposal, next);
  }
  return next;
}

function fieldValue(source, name) {
  return source && Object.prototype.hasOwnProperty.call(source, name) ? source[name] : undefined;
}

function applyCollectionDelta(baseItems = [], precedingItems = [], documentItems = [], keyFields) {
  const baseMap = indexItems(baseItems, ...keyFields);
  const result = (precedingItems || []).map(item => copyValue(item));
  const indexInResult = new Map();
  result.forEach((item, index) => {
    const key = keyFor(item, ...keyFields);
    if (key) indexInResult.set(key, index);
  });
  const documentKeys = new Set();
  for (const item of documentItems || []) {
    const key = keyFor(item, ...keyFields);
    if (!key) {
      result.push(copyValue(item));
      continue;
    }
    documentKeys.add(key);
    if (valuesEqual(item, baseMap.get(key))) continue;
    if (indexInResult.has(key)) {
      result[indexInResult.get(key)] = overlayItemFields(
        baseMap.get(key),
        result[indexInResult.get(key)],
        item
      );
    } else {
      indexInResult.set(key, result.length);
      result.push(copyValue(item));
    }
  }
  for (const item of baseItems || []) {
    const key = keyFor(item, ...keyFields);
    if (!key || documentKeys.has(key) || !indexInResult.has(key)) continue;
    result[indexInResult.get(key)] = null;
  }
  return result.filter(Boolean);
}

/**
 * Put this review on the preceding one. `loaded` means begin already put
 * that proposal in the working copy, so deletions of its additions stand.
 * Otherwise a working copy that still contains the proposal is filed as it
 * stands, and one edited from the baseline keeps the preceding review and
 * adds only its own changes.
 */
export function stackedReviewDocument(baseline, preceding, document, { loaded = false } = {}) {
  const proposal = preceding?.proposal || preceding;
  if (!proposal) return copyValue(document);
  if (loaded) return copyValue(document);
  const alreadyStacked = !samePlayablePuzzle(
    independentReviewDocument(baseline, [proposal], document),
    document
  );
  if (alreadyStacked) return copyValue(document);
  const next = copyValue(proposal);
  for (const name of PLAYABLE_FIELDS) {
    const baseValue = fieldValue(baseline, name);
    const documentValue = fieldValue(document, name);
    if (valuesEqual(baseValue, documentValue)) continue;
    restoreField(next, name, documentValue);
  }
  if (!valuesEqual(fieldValue(baseline, "info"), fieldValue(document, "info"))) {
    restoreField(next, "info", fieldValue(document, "info"));
  }
  next.clusters = applyCollectionDelta(baseline?.clusters, proposal?.clusters, document?.clusters, ["id", "name"]);
  next.bridges = applyCollectionDelta(baseline?.bridges, proposal?.bridges, document?.bridges, ["id", "term"]);
  next.lenses = applyCollectionDelta(baseline?.lenses, proposal?.lenses, document?.lenses, ["id", "prompt"]);
  return next;
}

export function lessonContentText(document) {
  const text = document?.learningIntroduction?.content?.text;
  return typeof text === "string" ? text.trim() : "";
}

/**
 * The chosen board, with another review's lesson in place of its own.
 * Credit and revision stay with the chosen document.
 */
export function documentWithLesson(document, donor) {
  const next = JSON.parse(JSON.stringify(document));
  const lesson = donor?.learningIntroduction;
  if (!lesson || typeof lesson !== "object" || Array.isArray(lesson)) {
    delete next.learningIntroduction;
    return next;
  }
  const copied = JSON.parse(JSON.stringify(lesson));
  delete copied.credit;
  delete copied.revision;
  const keptCredit = document?.learningIntroduction?.credit;
  if (typeof keptCredit === "string" && keptCredit.trim()) copied.credit = keptCredit;
  if (document?.learningIntroduction && Object.prototype.hasOwnProperty.call(document.learningIntroduction, "revision")) {
    copied.revision = document.learningIntroduction.revision;
  }
  next.learningIntroduction = copied;
  return next;
}

/** Baseline content and pedagogy, with provenance left as it stands on the draft. */
export function documentKeepingProvenance(document, provenanceSource) {
  const next = JSON.parse(JSON.stringify(document));
  if (provenanceSource && Object.prototype.hasOwnProperty.call(provenanceSource, "provenance")) {
    next.provenance = JSON.parse(JSON.stringify(provenanceSource.provenance));
  } else {
    delete next.provenance;
  }
  return next;
}

/**
 * The chosen proposal is published as stored, including its provenance.
 * A byline edit made after the candidates were filed is no agent's stamp,
 * so that working-copy provenance replaces the proposal's.
 */
export function documentForChosenProposal(proposal, workingCopy, proposals = []) {
  const workingProvenance = workingCopy?.provenance ?? null;
  const matchesFiledProposal = proposals.some(event =>
    valuesEqual(event?.proposal?.provenance ?? null, workingProvenance)
  );
  if (matchesFiledProposal) return JSON.parse(JSON.stringify(proposal));
  return documentKeepingProvenance(proposal, workingCopy);
}

/**
 * Provenance is kept out of the field-level marks (see SKIP_KEYS) so a review
 * pass is not a changelog of tooling: an MCP stamp lands on its own and should
 * not litter a copy review. But provenance is authored now -- an editor names
 * the drafting client by hand -- so a provenance-only edit must still register
 * as a difference, or the page reports "No changes" over a real edit and
 * Publish treats the draft as already live.
 *
 * Reported as its own flag beside layoutDiffersFromPublished rather than as a
 * field mark, which keeps both properties.
 *
 * @param {{ provenance?: unknown } | null | undefined} published
 * @param {{ provenance?: unknown } | null | undefined} draft
 * @returns {boolean}
 */
export function provenanceDiffersFromPublished(published, draft) {
  if (!published || !draft) return false;
  return !valuesEqual(published.provenance ?? null, draft.provenance ?? null);
}

/**
 * Does this working copy descend from the published board, or is it a
 * different document filed under the same id?
 *
 * Measured as how much of the published board's identity survives into the
 * draft: clusters, bridges and lenses that are still there under the same
 * key. An edit keeps nearly all of them and changes their contents -- even a
 * heavy edit is recognizably the same board. A document written from scratch
 * under a live id keeps almost none, because its nodes were never derived
 * from the published ones. That is the shadow case in
 * docs/dev-briefs/shadow-draft-incident-postmortem.md, where a fresh board
 * kept 1 of the published board's 9 nodes.
 *
 * Deliberately expressed through the same diff the review page already
 * renders rather than a second notion of "different", and deliberately
 * structural rather than "revision 1 and differs at all": a second working
 * copy of a published puzzle can legitimately sit at revision 1 with a field
 * or two changed, and must not be accused of shadowing it.
 *
 * Evidence, not proof. It answers "does this still look like that board?",
 * so a rewrite so total that it replaces every node will read as a shadow
 * whether it was one or not.
 *
 * @param {{
 *   published?: object|null,
 *   draft?: object|null,
 *   publishedDiff?: object|null,
 *   threshold?: number
 * }} [options]
 * @returns {boolean}
 */
export function draftShadowsPublished({
  published = null,
  draft = null,
  publishedDiff = undefined,
  threshold = 0.5
} = {}) {
  if (!published) return false;
  const diff = publishedDiff === undefined
    ? diffPublishedDraft(published, draft)
    : publishedDiff;
  if (!diff) return false;
  const nodes = ["clusters", "bridges", "lenses"];
  const total = nodes.reduce(
    (sum, name) => sum + (Array.isArray(published[name]) ? published[name].length : 0),
    0
  );
  if (!total) return false;
  const removed = nodes.reduce(
    (sum, name) => sum + (diff[name]?.removed?.length || 0),
    0
  );
  return (total - removed) / total < threshold;
}

export function publishedDocumentFromService(contentService, puzzleId) {
  if (!contentService || typeof puzzleId !== "string") return null;
  if (typeof contentService.getPuzzleDocument !== "function") return null;
  try {
    return contentService.getPuzzleDocument(puzzleId);
  } catch {
    return null;
  }
}

export default diffPublishedDraft;
