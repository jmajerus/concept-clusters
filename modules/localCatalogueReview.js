import { RESERVED_SUBCATEGORY_IDS, slugify } from "../puzzles/categories.js";
import { createCatalogueSkeleton } from "./catalogueAuthorEngine.js";
import {
  catalogueAdminPath,
  catalogueAuthorQuery,
  contentPublicationNoticePath,
  isMetaCatalogueDocument,
  PUBLISH_AND_CUE_CONFIRM,
  renderCatalogueListPage,
  renderCategoryEditPage,
  renderCategoryListPage,
  renderContentLifecycleResultPage,
  renderDomainCopyPage,
  renderContentPublishResultPage,
  renderMetaCatalogueEditPage
} from "./catalogueReviewPage.js";
import {
  ContentDocumentNotFoundError
} from "./contentDocumentRepository.js";
import {
  catalogueDocumentFromRegistry,
  categoryDocumentFromRegistry,
  isReservedCatalogueId,
  seedPublishedCatalogues,
  seedPublishedCategories,
  seedPublishedPuzzles
} from "./contentDocumentSeed.js";
import { DraftNotFoundError } from "./draftRepository.js";
import {
  assertCategoryUnused,
  assertSubcategoryUnused
} from "./contentDocumentCitations.js";
import {
  decorateFreezeAdd,
  freezeFlagsFromPublished,
  gitIdsFromContentService,
  isCuedForFreeze,
  isGitSeedFreezeCue,
  isPendingFreezeCue,
  parseFreezeCueConfirm
} from "./contentFreezePlan.js";
import { isSameOriginRequest } from "./draftReviewSubmit.js";
import { LocalD1ConfigError } from "./localD1Config.js";
import { sameStoredDocument } from "./authoringDomains.js";
import { HttpD1Error } from "./httpD1Database.js";
import { resolveLocalAuthoringWorkspace } from "./localAuthoringWorkspace.js";
import { refreshDomainsRegistry, validateDomainDocument } from "./domainRegistry.js";
import { articleIssues } from "./learningIntroduction.js";
import {
  applyCopy,
  copyDiffers,
  copyOf,
  hasBlurb,
  missingCopy,
  subjectIndex,
  terminologyTermHref
} from "./subjectCopy.js";
import { terminologyConfig } from "./terminologyClient.js";
import {
  CATEGORY_REGISTRATION_MODES,
  categorySummaries
} from "./categoryDiscovery.js";
import {
  loadMergedCategoryRegistry,
  listMergedCategoryRegistry,
  mergeCategoryRegistry
} from "./authoringMcpTaxonomy.js";

const CREATE_CATALOGUE_CONFIRM = "create-catalogue";
const CREATE_CATEGORY_CONFIRM = "create-category";
const PUBLISH_CONFIRM = "publish";
const REVERT_CONFIRM = "revert-published";
const UNPUBLISH_CONFIRM = "unpublish";
const DELETE_DRAFT_CONFIRM = "delete-draft";
const SAVE_CATEGORY_CONFIRM = "save-category";
const SAVE_CATALOGUE_CONFIRM = "save-catalogue";

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[char]);
}

function html(res, body, status = 200) {
  res.writeHead(status, {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(body);
}

function json(res, body, status = 200) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(JSON.stringify(body));
}

async function readRequestPayload(req) {
  const type = String(req.headers?.["content-type"] || req.headers?.["Content-Type"] || "")
    .toLowerCase();
  const chunks = [];
  if (req && typeof req[Symbol.asyncIterator] === "function") {
    for await (const chunk of req) chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString("utf8");
  if (type.includes("application/json")) {
    if (!raw.trim()) return { json: {}, params: new URLSearchParams() };
    try {
      return { json: JSON.parse(raw), params: new URLSearchParams() };
    } catch {
      const error = new Error("Request body must be JSON");
      error.status = 400;
      throw error;
    }
  }
  return { json: null, params: new URLSearchParams(raw) };
}

function wantsJson(req, jsonBody) {
  const accept = String(req.headers?.accept || req.headers?.Accept || "").toLowerCase();
  const type = String(req.headers?.["content-type"] || req.headers?.["Content-Type"] || "")
    .toLowerCase();
  return Boolean(jsonBody)
    || accept.includes("application/json")
    || type.includes("application/json");
}

function reply(req, res, jsonBody, status, { message, payload } = {}) {
  if (wantsJson(req, jsonBody)) {
    json(res, payload || { error: message }, status);
    return;
  }
  html(res, `<p>${escapeHtml(message)}</p>`, status);
}

function isUnknownDraft(error) {
  return error instanceof DraftNotFoundError
    || String(error?.message || "").startsWith("Unknown draft:");
}

function assertPublishableTitle(document, kind) {
  const title = typeof document?.title === "string" ? document.title.trim() : "";
  if (!title) {
    throw Object.assign(new Error(`${kind} needs a title before publish.`), { status: 400 });
  }
}

// Working copies keep a half-filled companion essay so the editor can finish
// it; publication requires a complete one.
function assertPublishableArticle(document) {
  if (document?.article === undefined) return;
  const issues = articleIssues(document.article, "article");
  if (issues.length) {
    throw Object.assign(new Error(`Companion essay: ${issues.join("; ")}`), { status: 400 });
  }
}

function cataloguePublicationState(record, published) {
  const withdrawn = Boolean(published?.withdrawnAt);
  const activePublished = Boolean(published && !withdrawn);
  // Key order is not an edit. Publish rewrites the stored object, so a
  // raw stringify would keep "unpublished changes" up after a successful publish.
  const documentsDiffer = record?.document && published?.document
    ? !sameStoredDocument(record.document, published.document)
    : record?.contentHash !== published?.contentHash;
  const differsFromPublished = activePublished
    && documentsDiffer;
  return {
    published: activePublished,
    withdrawn,
    differsFromPublished
  };
}

function unchangedCataloguePublishMessage(catalogueId) {
  return `Catalogue "${catalogueId}" is already published. Edit the working copy before publishing again.`;
}

function unavailableCatalogueRevertMessage(catalogueId, state) {
  if (state.withdrawn) {
    return `Catalogue "${catalogueId}" is withdrawn. Republish it instead of reverting to its withdrawn snapshot.`;
  }
  if (!state.published) {
    return `Catalogue "${catalogueId}" has no active published snapshot to revert to.`;
  }
  return `Catalogue "${catalogueId}" already matches its published snapshot.`;
}

function assertEditableCatalogueId(id) {
  if (!id || slugify(id) !== id) {
    throw Object.assign(new Error("Catalogue id must be a lowercase URL-safe slug."), { status: 400 });
  }
  if (isReservedCatalogueId(id)) {
    throw Object.assign(new Error("That id is reserved for a derived catalogue."), { status: 400 });
  }
}

function gitCatalogue(contentService, id) {
  const catalogues = contentService?.state?.catalogues || contentService?.catalogues || [];
  return catalogues.find(item => item.id === id) || null;
}

function gitCatalogueChoices(contentService) {
  const catalogues = contentService?.state?.catalogues || contentService?.catalogues || [];
  return catalogues
    .filter(item => item?.id && !isReservedCatalogueId(item.id))
    .map(item => ({
      id: item.id,
      title: item.title,
      kind: item.kind === "meta" ? "meta" : "leaf"
    }));
}

function mergeCatalogueChoices(gitChoices, published) {
  const byId = new Map(gitChoices.map(item => [item.id, item]));
  for (const row of published) {
    byId.set(row.id, {
      id: row.id,
      title: row.title || row.document?.title || row.id,
      kind: row.document?.kind === "meta" ? "meta" : "leaf"
    });
  }
  return [...byId.values()];
}

function entriesFromForm(params, { idKey, reasonKey, removeKey, addIdKey, addReasonKey }) {
  const remove = new Set((params.getAll(removeKey) || []).filter(Boolean));
  const ids = params.getAll(idKey) || [];
  const reasons = params.getAll(reasonKey) || [];
  const entries = [];
  ids.forEach((rawId, index) => {
    const id = String(rawId || "").trim();
    if (!id || remove.has(id)) return;
    const reason = String(reasons[index] || "").trim();
    entries.push(reason ? { id, reason } : { id });
  });
  const addId = String(params.get(addIdKey) || "").trim();
  if (addId) {
    if (entries.some(entry => entry.id === addId)) {
      throw Object.assign(new Error(`"${addId}" is already listed.`), { status: 400 });
    }
    const reason = String(params.get(addReasonKey) || "").trim();
    entries.push(reason ? { id: addId, reason } : { id: addId });
  }
  return entries;
}

function appendEntry(entries, added) {
  if (!added || typeof added !== "object") return entries;
  const id = String(added.id || "").trim();
  if (!id) return entries;
  if (entries.some(entry => entry.id === id)) {
    throw Object.assign(new Error(`"${id}" is already listed.`), { status: 400 });
  }
  const reason = typeof added.reason === "string" ? added.reason.trim() : "";
  return [...entries, reason ? { id, reason } : { id }];
}

function readBool(body, params, key, fallback) {
  if (body && Object.prototype.hasOwnProperty.call(body, key)) return Boolean(body[key]);
  if (params?.has?.(key)) {
    const value = params.get(key);
    return value === "true" || value === "on" || value === "1";
  }
  if (params?.has?.("confirm")) return false;
  return fallback;
}

function listCatalogueRows(published, working) {
  const seen = new Set();
  const rows = [];
  for (const item of published) {
    seen.add(item.id);
    const draft = working.find(row => row.id === item.id);
    rows.push({
      id: item.id,
      title: draft?.title || item.title,
      published: true,
      withdrawn: Boolean(item.withdrawnAt),
      kind: (draft?.document?.kind || item.document?.kind) === "meta" ? "meta" : "leaf",
      entryCount: draft?.document?.entries?.length ?? item.document?.entries?.length ?? 0,
      updatedAt: draft?.updatedAt || item.updatedAt || "",
      cuedForFreeze: isPendingFreezeCue(item),
      gitSeedCue: isGitSeedFreezeCue(item),
      replicaPending: item.replicaPending === true
    });
  }
  for (const draft of working) {
    if (seen.has(draft.id)) continue;
    rows.push({
      id: draft.id,
      title: draft.title || draft.id,
      published: false,
      kind: draft.document?.kind === "meta" ? "meta" : "leaf",
      entryCount: draft.document?.entries?.length ?? 0,
      updatedAt: draft.updatedAt || ""
    });
  }
  return rows.sort((left, right) =>
    String(right.updatedAt).localeCompare(String(left.updatedAt))
    || String(left.title).localeCompare(String(right.title))
  );
}

// Same order the category editor lists them in (subcategoryEntries in
// catalogueReviewPage.js): alphabetical by id, falling back to the id itself
// when a subcategory has no title yet. Puzzle counts are filled in
// separately (decorateCoverageCounts) -- this only knows the document, not
// the live puzzle corpus.
function subcategoryList(record) {
  const subs = record?.document?.subcategories;
  if (!subs || typeof subs !== "object" || Array.isArray(subs)) return [];
  return Object.entries(subs)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([id, definition]) => ({ id, title: definition?.title || id }));
}

// Merges live puzzle-count coverage (from categorySummaries, matched by
// category title -- the identity categorySummaries itself uses) onto rows
// already built by listCategoryRows. A category with no matching summary
// (title mismatch, or a draft that hasn't been given a title yet) gets
// puzzleCount: null, rendered as "--" rather than a misleading 0, since that
// means "no data", not "confirmed empty".
function decorateCoverageCounts(rows, summaries) {
  const byTitle = new Map(summaries.map(summary => [summary.name, summary]));
  return rows.map(row => {
    const summary = byTitle.get(row.title);
    const subPuzzleCounts = new Map(
      (summary?.subcategories || []).map(sub => [sub.id, sub.puzzleCount])
    );
    const withCounts = subs => (subs || []).map(sub => ({
      ...sub,
      puzzleCount: subPuzzleCounts.get(sub.id) ?? 0
    }));
    return {
      ...row,
      puzzleCount: summary ? summary.puzzleCount : null,
      subcategories: withCounts(row.subcategories),
      unpublishedSubcategories: withCounts(row.unpublishedSubcategories)
    };
  });
}

function readFormField(body, params, key, fallback = "") {
  if (body && Object.prototype.hasOwnProperty.call(body, key)) {
    return String(body[key] ?? "").trim();
  }
  if (params?.has?.(key)) return String(params.get(key) ?? "").trim();
  return fallback;
}

function infoTextOf(info) {
  return typeof info === "string" ? info : (info?.text || "");
}

function patchInfo(current, { text, link, extraLink }) {
  const info = {
    ...(typeof current === "object" && current && !Array.isArray(current) ? current : {})
  };
  if (text !== undefined) {
    if (text) info.text = text;
    else delete info.text;
  }
  if (link !== undefined) {
    if (link) info.link = link;
    else delete info.link;
  }
  if (extraLink !== undefined) {
    if (extraLink) info.extraLink = extraLink;
    else delete info.extraLink;
  }
  return info;
}

function editInfoFields(definition, edit) {
  const info = typeof edit?.info === "string"
    ? { text: edit.info.trim() }
    : (edit?.info && typeof edit.info === "object" ? edit.info : {});
  return patchInfo(definition?.info, {
    text: typeof info.text === "string"
      ? info.text.trim()
      : (typeof edit?.info === "string" ? edit.info.trim() : undefined),
    link: typeof info.link === "string"
      ? info.link.trim()
      : (typeof edit?.link === "string" ? edit.link.trim() : undefined),
    extraLink: typeof info.extraLink === "string"
      ? info.extraLink.trim()
      : (typeof edit?.extraLink === "string" ? edit.extraLink.trim() : undefined)
  });
}

function mergeSubcategoryEdits(currentDocument, submitted) {
  const existing = currentDocument?.subcategories;
  const next = (existing && typeof existing === "object" && !Array.isArray(existing))
    ? { ...existing }
    : {};
  if (!submitted || typeof submitted !== "object" || Array.isArray(submitted)) {
    return Object.keys(next).length ? next : undefined;
  }
  for (const [id, definition] of Object.entries(next)) {
    const edit = submitted[id];
    if (!edit || typeof edit !== "object") continue;
    const title = typeof edit.title === "string"
      ? edit.title.trim()
      : String(definition?.title || "").trim();
    if (!title) {
      throw Object.assign(new Error(`Subcategory ${id} needs a title.`), { status: 400 });
    }
    next[id] = {
      ...definition,
      title,
      info: editInfoFields(definition, edit)
    };
  }
  for (const [id, edit] of Object.entries(submitted)) {
    if (next[id] || !edit || typeof edit !== "object") continue;
    const title = typeof edit.title === "string" ? edit.title.trim() : "";
    if (!title) {
      throw Object.assign(new Error(`Subcategory ${id} needs a title.`), { status: 400 });
    }
    assertSubcategoryId(id, next);
    next[id] = {
      title,
      info: editInfoFields({}, edit)
    };
  }
  return Object.keys(next).length ? next : undefined;
}

function subcategoriesFromFormParams(currentDocument, params) {
  const existing = currentDocument?.subcategories;
  if (!existing || typeof existing !== "object") return null;
  const submitted = {};
  let found = false;
  for (const id of Object.keys(existing)) {
    const title = params.get(`subcategory.${id}.title`);
    const info = params.get(`subcategory.${id}.info`);
    const link = params.get(`subcategory.${id}.link`);
    const extraLink = params.get(`subcategory.${id}.extraLink`);
    if (title == null && info == null && link == null && extraLink == null) continue;
    found = true;
    submitted[id] = {
      ...(title != null ? { title } : {}),
      info: {
        ...(info != null ? { text: info } : {}),
        ...(link != null ? { link } : {}),
        ...(extraLink != null ? { extraLink } : {})
      }
    };
  }
  return found ? submitted : null;
}

function assertSubcategoryId(id, existing) {
  if (!id) {
    throw Object.assign(new Error("New subcategory needs an id."), { status: 400 });
  }
  if (slugify(id) !== id) {
    throw Object.assign(
      new Error(`Subcategory id must be a lowercase URL-safe slug (try "${slugify(id)}").`),
      { status: 400 }
    );
  }
  if (RESERVED_SUBCATEGORY_IDS.has(id)) {
    throw Object.assign(
      new Error(`"${id}" is reserved for a generated navigation partition.`),
      { status: 400 }
    );
  }
  if (existing?.[id]) {
    throw Object.assign(new Error(`Subcategory "${id}" already exists.`), { status: 400 });
  }
}

function newSubcategoryFromInput(body, params) {
  const source = body?.new_subcategory && typeof body.new_subcategory === "object"
    ? body.new_subcategory
    : null;
  const id = String(source?.id ?? body?.new_subcategory_id ?? params.get("new_subcategory_id") ?? "").trim();
  const title = String(source?.title ?? body?.new_subcategory_title ?? params.get("new_subcategory_title") ?? "").trim();
  const infoText = typeof source?.info === "string"
    ? source.info.trim()
    : String(source?.info?.text ?? body?.new_subcategory_info ?? params.get("new_subcategory_info") ?? "").trim();
  const link = String(
    source?.link ?? source?.info?.link ?? body?.new_subcategory_link ?? params.get("new_subcategory_link") ?? ""
  ).trim();
  const extraLink = String(
    source?.extraLink ?? source?.info?.extraLink ?? body?.new_subcategory_extra_link ?? params.get("new_subcategory_extra_link") ?? ""
  ).trim();
  if (!id && !title && !infoText && !link && !extraLink) return null;
  if (!title) {
    throw Object.assign(new Error("New subcategory needs a title."), { status: 400 });
  }
  return {
    id,
    title,
    info: patchInfo({}, { text: infoText, link, extraLink })
  };
}

// A category terminology-mcp owns (in `index`) differs from its published
// row only in copy: its working copy's structure is never published.
function listCategoryRows(published, working, index = null) {
  const seen = new Set();
  const rows = [];
  for (const item of published) {
    seen.add(item.id);
    const draft = working.find(row => row.id === item.id);
    const publishedSubcategories = subcategoryList(item);
    const publishedIds = new Set(publishedSubcategories.map(sub => sub.id));
    rows.push({
      id: item.id,
      title: item.title,
      domain: item.document?.domain ?? null,
      published: true,
      withdrawn: Boolean(item.withdrawnAt),
      differsFromPublished: Boolean(draft) && (index?.categories.has(item.id) && !item.withdrawnAt
        ? copyDiffers(draft.document, item.document)
        : cataloguePublicationState(draft, item).differsFromPublished),
      subcategories: publishedSubcategories,
      unpublishedSubcategories: subcategoryList(draft).filter(sub => !publishedIds.has(sub.id)),
      updatedAt: item.updatedAt || "",
      cuedForFreeze: isPendingFreezeCue(item),
      gitSeedCue: isGitSeedFreezeCue(item),
      replicaPending: item.replicaPending === true
    });
  }
  for (const draft of working) {
    if (seen.has(draft.id)) continue;
    rows.push({
      id: draft.id,
      title: draft.title || draft.id,
      domain: draft.document?.domain ?? null,
      published: false,
      subcategories: subcategoryList(draft),
      updatedAt: draft.updatedAt || ""
    });
  }
  return rows.sort((left, right) => String(left.title).localeCompare(String(right.title)));
}

function publicationNoticeFromSearch(searchParams, kind, rows) {
  const action = searchParams.get("notice");
  if (!action || !["published", "cued"].includes(action)) return null;
  const id = searchParams.get(kind === "category" ? "category_id" : "catalogue_id");
  const candidates = Array.isArray(rows) ? rows : [rows];
  const row = candidates.find(item => item?.id === id);
  const revision = Number(row?.revision);
  if (!row || !id || !Number.isInteger(revision)) return null;
  return {
    kind,
    id,
    revision,
    action,
    replicaPending: row.replicaPending === true,
    cued: action === "cued" || searchParams.get("cued") === "1"
  };
}

function gitCategoryExists(contentService, categoryId) {
  const categories = contentService?.categories || contentService?.state?.categories || {};
  return Object.entries(categories).some(([name, meta]) =>
    (meta?.slug || slugify(name)) === categoryId
  );
}

function removedSubcategoryIds(body, params) {
  const fromBody = body?.remove_subcategory;
  if (Array.isArray(fromBody)) {
    return fromBody.map(value => String(value).trim()).filter(Boolean);
  }
  if (typeof fromBody === "string" && fromBody.trim()) return [fromBody.trim()];
  return (params?.getAll?.("remove_subcategory") || []).map(value => value.trim()).filter(Boolean);
}

export function createLocalCatalogueReviewHandler({
  contentDocuments,
  actor,
  contentService = null,
  repositoryRoot,
  env = process.env,
  subjectTerms = null
}) {
  if (!contentDocuments) throw new Error("contentDocuments is required");
  if (!actor?.subject) throw new Error("authenticated actor is required");
  if (!repositoryRoot) throw new Error("repositoryRoot is required");

  const seededKinds = new Set();
  async function ensureSeeded(kind) {
    if (seededKinds.has(kind)) return;
    if (kind === "catalogue") {
      await seedPublishedCatalogues(
        contentDocuments,
        contentService?.state?.catalogues || contentService?.catalogues || []
      );
    } else if (kind === "category") {
      await seedPublishedCategories(
        contentDocuments,
        contentService?.state?.categories || contentService?.categories || {}
      );
    }
    seededKinds.add(kind);
  }

  async function publishedCatalogue(id) {
    try {
      return await contentDocuments.getPublished({ kind: "catalogue", id });
    } catch (error) {
      if (error instanceof ContentDocumentNotFoundError) return null;
      throw error;
    }
  }

  async function publishedCategory(id) {
    try {
      return await contentDocuments.getPublished({ kind: "category", id });
    } catch (error) {
      if (error instanceof ContentDocumentNotFoundError) return null;
      throw error;
    }
  }

  async function publishedPuzzleTitlesForCatalogue(document) {
    const ids = [...new Set((document?.entries || [])
      .map(entry => entry?.id)
      .filter(Boolean))];
    await seedPublishedPuzzles(contentDocuments, contentService, ids);
    const wanted = new Set(ids);
    return Object.fromEntries(
      (await contentDocuments.listPublished({ kind: "puzzle" }))
        .filter(row => wanted.has(row.id) && typeof row.document?.title === "string")
        .map(row => [row.id, row.document.title])
    );
  }

  async function loadOrSeedCatalogue(catalogueId) {
    assertEditableCatalogueId(catalogueId);
    try {
      return await contentDocuments.getDraft({ kind: "catalogue", id: catalogueId, actor });
    } catch (error) {
      if (!isUnknownDraft(error)) throw error;
    }
    const published = await publishedCatalogue(catalogueId);
    if (published) {
      try {
        return await contentDocuments.createDraft({
          kind: "catalogue",
          id: catalogueId,
          document: published.document,
          actor
        });
      } catch (error) {
        if (!/already exists/i.test(error.message)) throw error;
        return contentDocuments.getDraft({ kind: "catalogue", id: catalogueId, actor });
      }
    }
    const fromGit = gitCatalogue(contentService, catalogueId);
    if (!fromGit) {
      throw Object.assign(new Error(`Unknown catalogue: ${catalogueId}`), { status: 404 });
    }
    const document = catalogueDocumentFromRegistry(fromGit);
    await contentDocuments.seedPublishedIfAbsent({
      kind: "catalogue",
      id: catalogueId,
      document
    });
    return contentDocuments.createDraft({
      kind: "catalogue",
      id: catalogueId,
      document,
      actor
    });
  }

  async function loadOrSeedCategory(categoryId) {
    if (!categoryId || slugify(categoryId) !== categoryId) {
      throw Object.assign(new Error("Category id must be a lowercase URL-safe slug."), { status: 400 });
    }
    try {
      return await contentDocuments.getDraft({ kind: "category", id: categoryId, actor });
    } catch (error) {
      if (!isUnknownDraft(error)) throw error;
    }
    const published = await publishedCategory(categoryId);
    if (!published) {
      throw Object.assign(new Error(`Unknown category: ${categoryId}`), { status: 404 });
    }
    try {
      return await contentDocuments.createDraft({
        kind: "category",
        id: categoryId,
        document: published.document,
        actor
      });
    } catch (error) {
      if (!/already exists/i.test(error.message)) throw error;
      return contentDocuments.getDraft({ kind: "category", id: categoryId, actor });
    }
  }

  const terminologyUrl = (env.TERMINOLOGY_EDITOR_URL || terminologyConfig(env)?.baseUrl || "")
    .replace(/\/+$/, "") || null;

  // Which subjects terminology-mcp owns, from the subscriber's mirror. Null
  // only without one (no cursor yet): every category is then edited in full.
  // A failed read throws, so a managed category never falls back to the
  // full editor.
  async function loadSubjectIndex() {
    if (typeof subjectTerms !== "function") return null;
    return subjectIndex(await subjectTerms());
  }

  function termHref(termId) {
    return terminologyUrl && termId ? terminologyTermHref(terminologyUrl, termId) : null;
  }

  // A category terminology-mcp owns: { live: true, ... } when its row is
  // published, so the editor writes player copy only; { live: false } when
  // it is retired there or not yet synced, so nothing here may publish it.
  // Null for Concept Clusters' own categories.
  function managedCategory(index, categoryId, published) {
    const termId = index?.categories.get(categoryId);
    if (!termId) return index?.retiredCategories.has(categoryId) ? { live: false } : null;
    if (!published || published.withdrawnAt) return { live: false };
    const subcategoryHrefs = {};
    for (const sub of Object.keys(published.document?.subcategories || {})) {
      const href = termHref(index.subcategories.get(`${categoryId}--${sub}`));
      if (href) subcategoryHrefs[sub] = href;
    }
    return {
      live: true,
      termHref: termHref(termId),
      domainHref: termHref(index.domains.get(published.document?.domain)),
      subcategoryHrefs
    };
  }

  const NOT_LIVE_MESSAGE = "This category belongs to terminology-mcp, which has retired it or not synced it yet. "
    + "It is restored or changed there, not here.";

  // The copy a managed-category form submits, applied onto the current
  // published structure.
  function submittedCopyDocument(structure, body, params) {
    const document = structuredClone(structure);
    const field = (key, fallback) => readFormField(body, params, key, fallback);
    document.info = patchInfo(document.info, {
      text: field("info", infoTextOf(document.info)),
      link: field("link", document.info?.link || ""),
      extraLink: field("extraLink", document.info?.extraLink || "")
    });
    if (!Object.keys(document.info).length) delete document.info;
    for (const [sub, definition] of Object.entries(document.subcategories || {})) {
      const edit = body?.subcategories?.[sub]?.info;
      const prefix = `subcategory.${sub}.`;
      const subField = (key, value) => (edit && typeof edit === "object" && key in edit)
        ? String(edit[key] ?? "").trim()
        : field(`${prefix}${key === "text" ? "info" : key}`, value);
      definition.info = patchInfo(definition.info, {
        text: subField("text", infoTextOf(definition.info)),
        link: subField("link", definition.info?.link || ""),
        extraLink: subField("extraLink", definition.info?.extraLink || "")
      });
      if (!Object.keys(definition.info).length) delete definition.info;
    }
    return document;
  }

  async function liveDomain(id) {
    try {
      const row = await contentDocuments.getPublished({ kind: "domain", id });
      return row.withdrawnAt ? null : row;
    } catch (error) {
      if (error instanceof ContentDocumentNotFoundError) return null;
      throw error;
    }
  }

  return async function handleLocalCatalogueReview(req, res) {
    const requestUrl = new URL(req.url || "/", "http://local.invalid");
    const urlPath = requestUrl.pathname;
    if (!urlPath.startsWith("/admin/catalogues") && !urlPath.startsWith("/admin/categories")
      && !urlPath.startsWith("/admin/domains")) {
      return false;
    }
    const sameOrigin = () => isSameOriginRequest({
      origin: req.headers?.origin || req.headers?.Origin,
      referer: req.headers?.referer || req.headers?.Referer,
      host: req.headers?.host || req.headers?.Host
    });

    async function livePuzzleDocuments() {
      const ids = (contentService?.puzzles || contentService?.state?.puzzles || [])
        .map(puzzle => puzzle?.id)
        .filter(Boolean);
      await seedPublishedPuzzles(contentDocuments, contentService, ids);
      return (await contentDocuments.listPublished({ kind: "puzzle" }))
        .map(row => row.document);
    }

    if (urlPath.startsWith("/admin/catalogues")) await ensureSeeded("catalogue");
    else if (urlPath.startsWith("/admin/categories")) await ensureSeeded("category");

    const domainPage = urlPath.match(/^\/admin\/domains\/([^/]+)$/);
    if (domainPage) {
      const domainId = decodeURIComponent(domainPage[1]);
      const row = await liveDomain(domainId);
      if (!row) {
        html(res, `<p>Unknown domain: ${escapeHtml(domainId)}</p>`, 404);
        return true;
      }
      const index = await loadSubjectIndex();
      const page = (document, saved = false) => renderDomainCopyPage({
        id: domainId,
        document,
        termHref: termHref(index?.domains.get(domainId)),
        saved
      });
      if (req.method === "GET") {
        html(res, page(row.document, requestUrl.searchParams.get("saved") === "1"));
        return true;
      }
      if (req.method === "POST") {
        if (!sameOrigin()) {
          html(res, renderContentLifecycleResultPage({
            title: "Domain was not saved",
            error: "Cross-origin submit is not allowed.",
            backHref: `/admin/domains/${encodeURIComponent(domainId)}`
          }), 403);
          return true;
        }
        try {
          const { json: body, params } = await readRequestPayload(req);
          if ((body?.confirm || params.get("confirm")) !== "publish-domain-copy") {
            html(res, "<p>Unknown domain action.</p>", 400);
            return true;
          }
          const info = patchInfo(row.document.info, {
            text: readFormField(body, params, "info", infoTextOf(row.document.info)),
            link: readFormField(body, params, "link", row.document.info?.link || ""),
            extraLink: readFormField(body, params, "extraLink", row.document.info?.extraLink || "")
          });
          const next = { ...row.document };
          if (Object.keys(info).length) next.info = info;
          else delete next.info;
          const validation = validateDomainDocument(next);
          if (!validation.valid) throw Object.assign(new Error(validation.errors.join("; ")), { status: 400 });
          // Applied onto the row just read, so the title the subscriber
          // keeps is never overwritten from a stale form.
          await contentDocuments.publish({
            kind: "domain",
            id: domainId,
            document: validation.document,
            actor,
            expectedRevision: row.revision
          });
          await refreshDomainsRegistry(contentDocuments);
          if (wantsJson(req, body)) {
            json(res, { id: domainId, document: validation.document }, 200);
            return true;
          }
          res.writeHead(303, {
            Location: `/admin/domains/${encodeURIComponent(domainId)}?saved=1`,
            "Cache-Control": "no-store"
          });
          res.end();
        } catch (error) {
          html(res, renderContentLifecycleResultPage({
            title: "Domain was not saved",
            error: error instanceof Error ? error.message : String(error),
            backHref: `/admin/domains/${encodeURIComponent(domainId)}`
          }), error.status || 400);
        }
        return true;
      }
      return false;
    }

    if (req.method === "GET" && urlPath === "/admin/catalogues") {
      const [published, working] = await Promise.all([
        contentDocuments.listPublished({ kind: "catalogue", includeWithdrawn: true }),
        contentDocuments.listDrafts({ kind: "catalogue", actor, includeDocument: true })
      ]);
      html(res, renderCatalogueListPage(decorateFreezeAdd(
        listCatalogueRows(published, working),
        gitIdsFromContentService(contentService).catalogues
      ), {
        notice: publicationNoticeFromSearch(requestUrl.searchParams, "catalogue", published)
      }));
      return true;
    }

    if (req.method === "GET" && urlPath === "/admin/categories") {
      const [published, working, puzzles] = await Promise.all([
        contentDocuments.listPublished({ kind: "category", includeWithdrawn: true }),
        contentDocuments.listDrafts({ kind: "category", actor, includeDocument: true }),
        livePuzzleDocuments()
      ]);
      // The category editor is the bootstrap/import path for the static
      // snapshot. Once rows exist in D1, the puzzle editor and this page use
      // the same published-category-document registration semantics.
      const registry = listMergedCategoryRegistry({
        contentService: null,
        publishedCategories: published.filter(row => !row.withdrawnAt),
        categoryDrafts: working,
        includeGit: false,
        publishedPuzzles: puzzles
      });
      const summaries = categorySummaries(puzzles, registry, {
        registrationMode: CATEGORY_REGISTRATION_MODES.PUBLISHED_DOCUMENT
      });
      const [domains, index] = await Promise.all([
        contentDocuments.listPublished({ kind: "domain" }),
        loadSubjectIndex()
      ]);
      const needsCopy = [
        ...domains.filter(row => !hasBlurb(row.document?.info))
          .map(row => ({ kind: "domain", id: row.id, title: row.document?.title || row.id })),
        ...published.filter(row => !row.withdrawnAt).flatMap(row => missingCopy(row.document)
          .map(item => ({ kind: "category", ...item, categoryTitle: row.document?.title })))
      ];
      html(res, renderCategoryListPage(decorateFreezeAdd(
        decorateCoverageCounts(listCategoryRows(published, working, index), summaries),
        gitIdsFromContentService(contentService).categories
      ), {
        notice: publicationNoticeFromSearch(requestUrl.searchParams, "category", published),
        needsCopy,
        domainCopyIds: domains.map(row => row.id),
        terminologyUrl: index ? terminologyUrl : null
      }));
      return true;
    }

    if (req.method === "POST" && urlPath === "/admin/catalogues") {
      if (!sameOrigin()) {
        reply(req, res, null, 403, { message: "Cross-origin submit is not allowed." });
        return true;
      }
      let jsonBody = null;
      try {
        const { json: body, params } = await readRequestPayload(req);
        jsonBody = body;
        const confirm = body?.confirm || params.get("confirm");
        if (confirm !== CREATE_CATALOGUE_CONFIRM) {
          reply(req, res, body, 400, { message: "Missing create-catalogue confirmation." });
          return true;
        }
        const id = String(body?.id ?? params.get("id") ?? "").trim();
        const title = String(body?.title ?? params.get("title") ?? "").trim();
        const isMeta = body?.kind === "meta" || params.get("kind") === "meta";
        try {
          assertEditableCatalogueId(id);
        } catch (error) {
          reply(req, res, body, error.status || 400, { message: error.message });
          return true;
        }
        if (await publishedCatalogue(id) || gitCatalogue(contentService, id)) {
          reply(req, res, body, 409, { message: `Catalogue "${id}" already exists.` });
          return true;
        }
        const skeleton = createCatalogueSkeleton({
          id,
          title,
          kind: isMeta ? "meta" : null
        });
        const record = await contentDocuments.createDraft({
          kind: "catalogue",
          id,
          document: skeleton,
          actor
        });
        const location = isMeta ? catalogueAdminPath(record.id) : catalogueAuthorQuery(record.id);
        if (wantsJson(req, body)) {
          json(res, {
            catalogueId: record.id,
            revision: record.revision,
            location
          }, 201);
          return true;
        }
        res.writeHead(303, {
          Location: location,
          "Cache-Control": "no-store"
        });
        res.end();
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        if (/already exists/i.test(message)) {
          reply(req, res, jsonBody, 409, { message });
          return true;
        }
        if (error.status === 400) {
          reply(req, res, jsonBody, 400, { message });
          return true;
        }
        throw error;
      }
      return true;
    }

    if (req.method === "POST" && urlPath === "/admin/categories") {
      if (!sameOrigin()) {
        reply(req, res, null, 403, { message: "Cross-origin submit is not allowed." });
        return true;
      }
      let jsonBody = null;
      try {
        const { json: body, params } = await readRequestPayload(req);
        jsonBody = body;
        const confirm = body?.confirm || params.get("confirm");
        if (confirm !== CREATE_CATEGORY_CONFIRM) {
          reply(req, res, body, 400, { message: "Missing create-category confirmation." });
          return true;
        }
        const id = String(body?.id ?? params.get("id") ?? "").trim();
        const title = String(body?.title ?? params.get("title") ?? "").trim();
        const domain = String(body?.domain ?? params.get("domain") ?? "").trim();
        const infoText = String(body?.info ?? params.get("info") ?? "").trim();
        if (!id || slugify(id) !== id) {
          reply(req, res, body, 400, { message: "Category id must be a lowercase URL-safe slug." });
          return true;
        }
        if (!title) {
          reply(req, res, body, 400, { message: "Category needs a title." });
          return true;
        }
        if (await publishedCategory(id) || gitCategoryExists(contentService, id)) {
          reply(req, res, body, 409, { message: `Category "${id}" already exists.` });
          return true;
        }
        const document = categoryDocumentFromRegistry(title, {
          slug: id,
          ...(domain ? { domain } : {}),
          ...(infoText ? { info: { text: infoText } } : {})
        });
        document.id = id;
        const record = await contentDocuments.createDraft({
          kind: "category",
          id,
          document,
          actor
        });
        const location = `/admin/categories/${encodeURIComponent(record.id)}`;
        if (wantsJson(req, body)) {
          json(res, { categoryId: record.id, revision: record.revision, location }, 201);
          return true;
        }
        res.writeHead(303, {
          Location: location,
          "Cache-Control": "no-store"
        });
        res.end();
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        if (/already exists/i.test(message)) {
          reply(req, res, jsonBody, 409, { message });
          return true;
        }
        reply(req, res, jsonBody, error.status || 400, { message });
      }
      return true;
    }

    const documentMatch = urlPath.match(/^\/admin\/catalogues\/([^/]+)\/document\.json$/);
    if (req.method === "GET" && documentMatch) {
      const catalogueId = decodeURIComponent(documentMatch[1]);
      try {
        const record = await loadOrSeedCatalogue(catalogueId);
        const published = await publishedCatalogue(catalogueId);
        json(res, {
          catalogueId: record.id,
          revision: record.revision,
          ...cataloguePublicationState(record, published),
          cuedForFreeze: isCuedForFreeze(published),
          publishedPuzzleTitles: await publishedPuzzleTitlesForCatalogue(record.document),
          document: record.document
        });
      } catch (error) {
        const status = error.status || (isUnknownDraft(error) ? 404 : 400);
        json(res, { error: error.message }, status);
      }
      return true;
    }

    const documentWrite = urlPath.match(/^\/admin\/catalogues\/([^/]+)\/document$/);
    if ((req.method === "PUT" || req.method === "POST") && documentWrite) {
      if (!sameOrigin()) {
        json(res, { error: "Cross-origin submit is not allowed." }, 403);
        return true;
      }
      const catalogueId = decodeURIComponent(documentWrite[1]);
      try {
        const { json: body } = await readRequestPayload(req);
        const expectedRevision = body?.expected_revision;
        const document = body?.document;
        if (!document || typeof document !== "object") {
          json(res, { error: "document is required" }, 400);
          return true;
        }
        if (document.id && document.id !== catalogueId) {
          json(res, { error: "document.id must match the catalogue id" }, 400);
          return true;
        }
        await loadOrSeedCatalogue(catalogueId);
        const record = await contentDocuments.saveDraft({
          kind: "catalogue",
          id: catalogueId,
          document: { ...document, id: catalogueId },
          actor,
          expectedRevision
        });
        const published = await publishedCatalogue(catalogueId);
        json(res, {
          catalogueId: record.id,
          revision: record.revision,
          ...cataloguePublicationState(record, published),
          cuedForFreeze: isCuedForFreeze(published),
          publishedPuzzleTitles: await publishedPuzzleTitlesForCatalogue(record.document),
          document: record.document
        });
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        if (/revision conflict/i.test(message)) {
          json(res, { error: message }, 409);
          return true;
        }
        json(res, { error: message }, error.status || 400);
      }
      return true;
    }

    const catalogueAction = urlPath.match(/^\/admin\/catalogues\/([^/]+)$/);
    if (req.method === "GET" && catalogueAction) {
      const catalogueId = decodeURIComponent(catalogueAction[1]);
      try {
        const record = await loadOrSeedCatalogue(catalogueId);
        if (!isMetaCatalogueDocument(record.document)) {
          res.writeHead(302, {
            Location: catalogueAuthorQuery(catalogueId),
            "Cache-Control": "no-store"
          });
          res.end();
          return true;
        }
        const publishedRows = await contentDocuments.listPublished({ kind: "catalogue" });
        const choices = mergeCatalogueChoices(gitCatalogueChoices(contentService), publishedRows);
        const published = await publishedCatalogue(catalogueId);
        const publication = cataloguePublicationState(record, published);
        html(res, renderMetaCatalogueEditPage({
          id: catalogueId,
          document: record.document,
          revision: record.revision,
          ...publication,
          cuedForFreeze: isCuedForFreeze(published),
          notice: publicationNoticeFromSearch(requestUrl.searchParams, "catalogue", published),
          leafCatalogues: choices.filter(item => item.kind !== "meta"),
          relatedCatalogues: choices
        }));
      } catch (error) {
        html(res, `<p>${escapeHtml(error.message)}</p>`, error.status || 404);
      }
      return true;
    }

    if (req.method === "POST" && catalogueAction) {
      if (!sameOrigin()) {
        html(res, "<p>Cross-origin submit is not allowed.</p>", 403);
        return true;
      }
      const catalogueId = decodeURIComponent(catalogueAction[1]);
      let jsonBody = null;
      try {
        const { json: body, params } = await readRequestPayload(req);
        jsonBody = body;
        const confirm = body?.confirm || params.get("confirm");
        const freezeReady = parseFreezeCueConfirm(confirm);
        if (freezeReady !== null) {
          const published = await contentDocuments.setFreezeCue({
            kind: "catalogue",
            id: catalogueId,
            actor,
            cued: freezeReady
          });
          if (body) {
            json(res, published, 200);
            return true;
          }
          const destination = freezeReady
            ? contentPublicationNoticePath("/admin/catalogues", {
              kind: "catalogue",
              id: catalogueId,
              revision: published.revision,
              notice: "cued",
              cued: true
            })
            : isMetaCatalogueDocument(published.document)
            ? catalogueAdminPath(catalogueId)
            : catalogueAuthorQuery(catalogueId);
          res.writeHead(303, {
            Location: destination,
            "Cache-Control": "no-store"
          });
          res.end();
          return true;
        }
        if (confirm === UNPUBLISH_CONFIRM) {
          const published = await contentDocuments.unpublish({
            kind: "catalogue",
            id: catalogueId,
            actor
          });
          html(res, renderContentLifecycleResultPage({
            title: "Unpublished",
            message: `Withdrew ${catalogueId}. Public listings may remain cached for up to 30 seconds. Publish again to restore it. Freeze later deletes the git files.`,
            backHref: isMetaCatalogueDocument(published.document)
              ? catalogueAdminPath(catalogueId)
              : "/admin/catalogues"
          }));
          return true;
        }
        if (confirm === DELETE_DRAFT_CONFIRM) {
          await contentDocuments.deleteDraft({ kind: "catalogue", id: catalogueId, actor });
          html(res, renderContentLifecycleResultPage({
            title: "Working copy deleted",
            message: `Deleted the working copy for ${catalogueId}.`,
            backHref: "/admin/catalogues"
          }));
          return true;
        }
        if (confirm === SAVE_CATALOGUE_CONFIRM) {
          const current = await loadOrSeedCatalogue(catalogueId);
          if (!isMetaCatalogueDocument(current.document)) {
            html(res, "<p>Leaf catalogues edit as Library cards.</p>", 400);
            return true;
          }
          const expectedRevision = Number(body?.expected_revision ?? params.get("expected_revision"));
          const title = readFormField(body, params, "title", current.document.title || "");
          const infoText = readFormField(body, params, "info", infoTextOf(current.document.info));
          const ordered = readBool(body, params, "ordered", current.document.ordered !== false);
          let entries;
          if (Array.isArray(body?.entries)) {
            entries = body.entries.map(entry => ({
              id: String(entry?.id || "").trim(),
              ...(typeof entry?.reason === "string" && entry.reason.trim()
                ? { reason: entry.reason.trim() }
                : {})
            })).filter(entry => entry.id);
          } else if (params.has("title") || params.has("entry_id") || params.has("new_entry_id")) {
            entries = entriesFromForm(params, {
              idKey: "entry_id",
              reasonKey: "entry_reason",
              removeKey: "remove_entry",
              addIdKey: "new_entry_id",
              addReasonKey: "new_entry_reason"
            });
          } else {
            entries = (current.document.entries || []).map(entry => ({ ...entry }));
          }
          entries = appendEntry(entries, body?.new_entry);
          let relatedEntries;
          if (Array.isArray(body?.relatedCatalogues?.entries)) {
            relatedEntries = body.relatedCatalogues.entries.map(entry => ({
              id: String(entry?.id || "").trim(),
              ...(typeof entry?.reason === "string" && entry.reason.trim()
                ? { reason: entry.reason.trim() }
                : {})
            })).filter(entry => entry.id);
          } else if (params.has("related_id") || params.has("new_related_id") || params.has("title")) {
            relatedEntries = entriesFromForm(params, {
              idKey: "related_id",
              reasonKey: "related_reason",
              removeKey: "remove_related",
              addIdKey: "new_related_id",
              addReasonKey: "new_related_reason"
            });
          } else {
            relatedEntries = (current.document.relatedCatalogues?.entries || [])
              .map(entry => ({ ...entry }));
          }
          relatedEntries = appendEntry(relatedEntries, body?.new_related);
          const document = {
            ...current.document,
            id: catalogueId,
            kind: "meta",
            title,
            ordered,
            info: patchInfo(current.document.info, { text: infoText }),
            entries
          };
          if (relatedEntries.length) {
            document.relatedCatalogues = { entries: relatedEntries };
          } else {
            delete document.relatedCatalogues;
          }
          const saved = await contentDocuments.saveDraft({
            kind: "catalogue",
            id: catalogueId,
            document,
            actor,
            expectedRevision
          });
          if (wantsJson(req, body)) {
            json(res, {
              catalogueId: saved.id,
              revision: saved.revision,
              document: saved.document
            }, 200);
            return true;
          }
          res.writeHead(303, {
            Location: catalogueAdminPath(catalogueId),
            "Cache-Control": "no-store"
          });
          res.end();
          return true;
        }
        if (confirm === PUBLISH_CONFIRM || confirm === PUBLISH_AND_CUE_CONFIRM) {
          const publishAndCue = confirm === PUBLISH_AND_CUE_CONFIRM;
          const record = await loadOrSeedCatalogue(catalogueId);
          assertPublishableTitle(record.document, "Catalogue");
          assertPublishableArticle(record.document);
          const currentPublished = await publishedCatalogue(catalogueId);
          const publication = cataloguePublicationState(record, currentPublished);
          if (publication.published && !publication.differsFromPublished) {
            reply(req, res, body, 409, {
              message: unchangedCataloguePublishMessage(catalogueId)
            });
            return true;
          }
          let published = await contentDocuments.publish({
            kind: "catalogue",
            id: catalogueId,
            document: record.document,
            actor
          });
          if (publishAndCue) {
            published = await contentDocuments.setFreezeCue({
              kind: "catalogue",
              id: catalogueId,
              actor,
              cued: true
            });
          }
          if (wantsJson(req, body)) {
            json(res, published, 200);
            return true;
          }
          const destination = publishAndCue
            ? "/admin/catalogues"
            : isMetaCatalogueDocument(record.document)
            ? catalogueAdminPath(catalogueId)
            : catalogueAuthorQuery(catalogueId);
          res.writeHead(303, {
            Location: contentPublicationNoticePath(destination, {
              kind: "catalogue",
              id: catalogueId,
              revision: published.revision,
              cued: publishAndCue
            }),
            "Cache-Control": "no-store"
          });
          res.end();
          return true;
        }
        if (confirm === REVERT_CONFIRM) {
          const current = await loadOrSeedCatalogue(catalogueId);
          const currentPublished = await publishedCatalogue(catalogueId);
          const publication = cataloguePublicationState(current, currentPublished);
          if (!publication.published || !publication.differsFromPublished) {
            reply(req, res, body, 409, {
              message: unavailableCatalogueRevertMessage(catalogueId, publication)
            });
            return true;
          }
          const record = await contentDocuments.revertDraft({
            kind: "catalogue",
            id: catalogueId,
            actor
          });
          if (wantsJson(req, body)) {
            json(res, record, 200);
            return true;
          }
          res.writeHead(303, {
            Location: isMetaCatalogueDocument(record.document)
              ? catalogueAdminPath(catalogueId)
              : catalogueAuthorQuery(catalogueId),
            "Cache-Control": "no-store"
          });
          res.end();
          return true;
        }
        reply(req, res, body, 400, {
          message: "Unknown catalogue action. Publish writes D1; cue it for Freeze on Admin."
        });
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        const status = error instanceof LocalD1ConfigError
          || error instanceof HttpD1Error
          ? 503
          : (error.status || 400);
        reply(req, res, jsonBody, status, { message });
      }
      return true;
    }

    const categoryPage = urlPath.match(/^\/admin\/categories\/([^/]+)$/);
    if (req.method === "GET" && categoryPage) {
      const categoryId = decodeURIComponent(categoryPage[1]);
      try {
        const record = await loadOrSeedCategory(categoryId);
        const published = await publishedCategory(categoryId);
        const flags = freezeFlagsFromPublished(
          published,
          gitIdsFromContentService(contentService).categories
        );
        const publication = cataloguePublicationState(record, published);
        const managed = managedCategory(await loadSubjectIndex(), categoryId, published);
        if (managed && !managed.live) {
          html(res, renderContentLifecycleResultPage({
            title: record.document.title || categoryId,
            message: NOT_LIVE_MESSAGE,
            backHref: "/admin/categories"
          }));
          return true;
        }
        html(res, renderCategoryEditPage({
          id: categoryId,
          document: managed ? applyCopy(published.document, copyOf(record.document)) : record.document,
          managed,
          revision: record.revision,
          published: publication.published,
          withdrawn: publication.withdrawn,
          differsFromPublished: managed
            ? copyDiffers(record.document, published.document)
            : publication.differsFromPublished,
          freezeAdd: flags.freezeAdd,
          gitSeedCue: flags.gitSeedCue,
          cuedForFreeze: flags.cuedForFreeze,
          notice: publicationNoticeFromSearch(requestUrl.searchParams, "category", published)
        }));
      } catch (error) {
        html(res, `<p>${escapeHtml(error.message)}</p>`, error.status || 404);
      }
      return true;
    }

    if (req.method === "POST" && categoryPage) {
      const categoryId = decodeURIComponent(categoryPage[1]);
      if (!sameOrigin()) {
        html(res, renderContentLifecycleResultPage({
          title: "Category was not saved",
          error: "Cross-origin submit is not allowed.",
          backHref: `/admin/categories/${encodeURIComponent(categoryId)}`
        }), 403);
        return true;
      }
      let action = "";
      try {
        const { json: body, params } = await readRequestPayload(req);
        const confirm = body?.confirm || params.get("confirm");
        action = confirm;
        const freezeReady = parseFreezeCueConfirm(confirm);
        if (freezeReady !== null) {
          const published = await contentDocuments.setFreezeCue({
            kind: "category",
            id: categoryId,
            actor,
            cued: freezeReady
          });
          if (body) {
            json(res, published, 200);
            return true;
          }
          const destination = freezeReady
            ? contentPublicationNoticePath("/admin/categories", {
              kind: "category",
              id: categoryId,
              revision: published.revision,
              notice: "cued",
              cued: true
            })
            : `/admin/categories/${encodeURIComponent(categoryId)}`;
          res.writeHead(303, {
            Location: destination,
            "Cache-Control": "no-store"
          });
          res.end();
          return true;
        }
        const publishedRow = await publishedCategory(categoryId);
        const managed = managedCategory(await loadSubjectIndex(), categoryId, publishedRow);
        if (managed && !managed.live && confirm !== DELETE_DRAFT_CONFIRM) {
          throw Object.assign(new Error(NOT_LIVE_MESSAGE), { status: 400 });
        }
        if (confirm === SAVE_CATEGORY_CONFIRM && managed) {
          const current = await loadOrSeedCategory(categoryId);
          const expectedRevision = Number(body?.expected_revision ?? params.get("expected_revision"));
          const structure = applyCopy(publishedRow.document, copyOf(current.document));
          await contentDocuments.saveDraft({
            kind: "category",
            id: categoryId,
            document: submittedCopyDocument(structure, body, params),
            actor,
            expectedRevision
          });
          res.writeHead(303, {
            Location: `/admin/categories/${encodeURIComponent(categoryId)}`,
            "Cache-Control": "no-store"
          });
          res.end();
          return true;
        }
        if (confirm === SAVE_CATEGORY_CONFIRM) {
          const current = await loadOrSeedCategory(categoryId);
          const expectedRevision = Number(body?.expected_revision ?? params.get("expected_revision"));
          const title = readFormField(body, params, "title", current.document.title || "");
          const domain = readFormField(body, params, "domain", current.document.domain || "");
          const infoText = readFormField(body, params, "info", infoTextOf(current.document.info));
          const infoLink = readFormField(body, params, "link", current.document.info?.link || "");
          const infoExtraLink = readFormField(
            body,
            params,
            "extraLink",
            current.document.info?.extraLink || ""
          );
          const document = {
            ...current.document,
            id: categoryId,
            title,
            info: patchInfo(current.document.info, {
              text: infoText,
              link: infoLink,
              extraLink: infoExtraLink
            })
          };
          if (domain) document.domain = domain;
          else delete document.domain;
          const submittedSubcategories = body?.subcategories
            || subcategoriesFromFormParams(current.document, params);
          const merged = mergeSubcategoryEdits(current.document, submittedSubcategories);
          const added = newSubcategoryFromInput(body, params);
          const subcategories = { ...(merged || {}) };
          if (added) {
            assertSubcategoryId(added.id, subcategories);
            subcategories[added.id] = { title: added.title, info: added.info };
          }
          const removing = removedSubcategoryIds(body, params);
          const previousTitle = current.document.title || categoryId;
          // A rename is never blocked: the old title joins previousTitles
          // and citing puzzles fold forward on their next load. Removing a
          // subcategory id is still destructive (no such history), so that
          // keeps its live-citation guard.
          const previousTitles = new Set(current.document.previousTitles || []);
          if (title.trim() !== String(previousTitle).trim()) previousTitles.add(previousTitle);
          previousTitles.delete(title.trim());
          if (previousTitles.size) document.previousTitles = [...previousTitles];
          else delete document.previousTitles;
          if (removing.length) {
            const puzzles = await livePuzzleDocuments();
            const categoryRegistry = mergeCategoryRegistry(
              await loadMergedCategoryRegistry({ contentDocuments, contentService, actor }),
              [{ document }]
            );
            for (const subId of removing) {
              assertSubcategoryUnused(puzzles, title.trim(), subId, { categoryRegistry });
              delete subcategories[subId];
            }
          }
          if (Object.keys(subcategories).length) document.subcategories = subcategories;
          else delete document.subcategories;
          await contentDocuments.saveDraft({
            kind: "category",
            id: categoryId,
            document,
            actor,
            expectedRevision
          });
          res.writeHead(303, {
            Location: `/admin/categories/${encodeURIComponent(categoryId)}`,
            "Cache-Control": "no-store"
          });
          res.end();
          return true;
        }
        if (confirm === PUBLISH_CONFIRM || confirm === PUBLISH_AND_CUE_CONFIRM) {
          const publishAndCue = confirm === PUBLISH_AND_CUE_CONFIRM;
          const record = await loadOrSeedCategory(categoryId);
          assertPublishableTitle(record.document, "Category");
          // A managed category publishes its copy onto the structure the
          // subscriber last published, never the working copy's structure.
          let published = await contentDocuments.publish({
            kind: "category",
            id: categoryId,
            document: managed ? applyCopy(publishedRow.document, copyOf(record.document)) : record.document,
            actor,
            ...(managed ? { expectedRevision: publishedRow.revision } : {})
          });
          if (publishAndCue) {
            published = await contentDocuments.setFreezeCue({
              kind: "category",
              id: categoryId,
              actor,
              cued: true
            });
          }
          if (wantsJson(req, body)) {
            json(res, published, 200);
            return true;
          }
          const destination = publishAndCue
            ? "/admin/categories"
            : `/admin/categories/${encodeURIComponent(categoryId)}`;
          res.writeHead(303, {
            Location: contentPublicationNoticePath(destination, {
              kind: "category",
              id: categoryId,
              revision: published.revision,
              cued: publishAndCue
            }),
            "Cache-Control": "no-store"
          });
          res.end();
          return true;
        }
        if (confirm === REVERT_CONFIRM) {
          await contentDocuments.revertDraft({ kind: "category", id: categoryId, actor });
          res.writeHead(303, {
            Location: `/admin/categories/${encodeURIComponent(categoryId)}`,
            "Cache-Control": "no-store"
          });
          res.end();
          return true;
        }
        if (confirm === UNPUBLISH_CONFIRM && managed) {
          throw Object.assign(new Error(
            "This category comes from terminology-mcp. Retire or merge it there; the subscriber withdraws it here."
          ), { status: 400 });
        }
        if (confirm === UNPUBLISH_CONFIRM) {
          const puzzles = await livePuzzleDocuments();
          const record = await loadOrSeedCategory(categoryId);
          const categoryRegistry = mergeCategoryRegistry(
            await loadMergedCategoryRegistry({ contentDocuments, contentService, actor }),
            [record]
          );
          assertCategoryUnused(puzzles, {
            id: categoryId,
            title: record.document.title || categoryId
          }, { categoryRegistry });
          await contentDocuments.unpublish({ kind: "category", id: categoryId, actor });
          html(res, renderContentLifecycleResultPage({
            title: "Unpublished",
            message: `Withdrew ${categoryId}. Public listings may remain cached for up to 30 seconds. Publish again to restore it.`,
            backHref: `/admin/categories/${encodeURIComponent(categoryId)}`
          }));
          return true;
        }
        if (confirm === DELETE_DRAFT_CONFIRM) {
          await contentDocuments.deleteDraft({ kind: "category", id: categoryId, actor });
          html(res, renderContentLifecycleResultPage({
            title: "Working copy deleted",
            message: `Deleted the working copy for ${categoryId}.`,
            backHref: "/admin/categories"
          }));
          return true;
        }
        html(res, "<p>Unknown category action.</p>", 400);
      } catch (error) {
        html(res, renderContentLifecycleResultPage({
          title: action === SAVE_CATEGORY_CONFIRM
            ? "Category was not saved"
            : "Category action failed",
          error: error instanceof Error ? error.message : String(error),
          backHref: `/admin/categories/${encodeURIComponent(categoryId)}`
        }), error.status || 400);
      }
      return true;
    }

    return false;
  };
}

export function createDefaultLocalCatalogueReviewHandler({
  repositoryRoot = process.cwd(),
  contentService = null,
  contentDocuments = null,
  actor = null,
  env = process.env
} = {}) {
  if (contentDocuments && actor) {
    return createLocalCatalogueReviewHandler({
      contentDocuments,
      actor,
      contentService,
      repositoryRoot,
      env
    });
  }
  let workspacePromise;
  // Built once per resolved workspace, not per request -- createLocalCatalogueReviewHandler
  // closes over an `ensureSeeded` cache meant to run each seed at most once
  // per process; rebuilding it on every request threw that cache away, so
  // every GET/POST here re-ran a full listPublished for catalogues and
  // categories that the seed step almost never actually needed.
  let handleRequestPromise;
  return async function handleDefaultLocalCatalogueReview(req, res) {
    const urlPath = (req.url || "").split("?")[0];
    if (!urlPath.startsWith("/admin/catalogues") && !urlPath.startsWith("/admin/categories")
      && !urlPath.startsWith("/admin/domains")) {
      return false;
    }
    try {
      workspacePromise ||= resolveLocalAuthoringWorkspace({ env, repositoryRoot });
      const resolved = await workspacePromise;
      if (!resolved.contentDocuments) {
        html(res, "<p>D1 content documents are not configured.</p>", 503);
        return true;
      }
      handleRequestPromise ||= Promise.resolve(createLocalCatalogueReviewHandler({
        contentDocuments: resolved.contentDocuments,
        actor: resolved.actor,
        contentService,
        repositoryRoot,
        env,
        subjectTerms: resolved.subjectTerms || null
      }));
      const handleRequest = await handleRequestPromise;
      return handleRequest(req, res);
    } catch (error) {
      if (error instanceof LocalD1ConfigError || error instanceof HttpD1Error) {
        html(res, `<p>${escapeHtml(error.message)}</p>`, 503);
        return true;
      }
      throw error;
    }
  };
}

export async function fetchLocalContentAdmin(request, options) {
  const url = new URL(request.url);
  const handleRequest = createLocalCatalogueReviewHandler(options);
  let status = 200;
  let headers = {};
  let body = "";
  const nodeHeaders = Object.fromEntries(request.headers.entries());
  if (!nodeHeaders.host && !nodeHeaders.Host) {
    nodeHeaders.host = url.host;
  }
  const handled = await handleRequest(
    {
      method: request.method,
      url: `${url.pathname}${url.search}`,
      headers: nodeHeaders,
      async *[Symbol.asyncIterator]() {
        if (request.method === "GET" || request.method === "HEAD") return;
        const bytes = Buffer.from(await request.arrayBuffer());
        if (bytes.length) yield bytes;
      }
    },
    {
      writeHead(code, nextHeaders) {
        status = code;
        headers = nextHeaders || {};
      },
      end(text = "") {
        body = text;
      }
    }
  );
  if (!handled) return null;
  return new Response(body, { status, headers });
}

export default createLocalCatalogueReviewHandler;
