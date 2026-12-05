// Copy-field save/revert for /admin/drafts. Addresses one field with
// structured form keys (section, id, term, field) rather than a JSONPath
// string. Revert copies from the live published document -- it does not
// trust a hidden "before" value in the form.

import { documentForEditor, documentForStorage } from "./authoredPuzzleDocument.js";
import { PUZZLE_LEVELS } from "../puzzles/categories.js";
import { DraftConflictError } from "./draftRepository.js";
import { decodeAuthoredEscapedNewlines } from "./learningIntroduction.js";
import { AUTHORING_SETTINGS } from "./authoringSettings.js";
import {
  applyProvenanceCollaboration,
  applyGenerativeContributorModel,
  applyProvenanceClientSetting,
  applyReviewedBy,
  applyClaudeRowEdits,
  hasClaudeRow,
  identifyUnnamedGenerativeContributor,
  soleUnidentifiedGenerativeContributor,
  unidentifiedGenerativeContributor,
  generativeHostKey,
  expandProvenanceContributor
} from "./authoringProvenance.js";
import { authoredLinks, authoredLearningLinks } from "./termInfo.js";

export const SAVE_FIELD_CONFIRM = "save-field";
export const SAVE_WORKING_COPY_CONFIRM = "save-working-copy";
export const REVERT_FIELD_CONFIRM = "revert-field";
export const SAVE_CANONICAL_CONFIRM = "save-canonical-form";
export const WORKING_COPY_FORM_ID = "draft-working-copy";

const SECTIONS = new Set(["puzzle", "cluster", "term", "bridge", "lens", "learning", "provenance"]);

const INFO_LIST_FIELDS = new Set(["info.links", "info.citations"]);
const LEARNING_LIST_FIELDS = new Set(["links"]);
const CITATION_KEYS = ["title", "author", "publisher", "year", "pages", "url"];
const LINK_KEYS = ["label", "href"];
const INFO_LINK_KEYS = ["links", "link", "linkLabel", "extraLink", "seeAlso"];

const FIELDS_BY_SECTION = {
  puzzle: new Set(["title", "classification", "info.text", "info.links", "info.citations"]),
  cluster: new Set(["name", "fact", "info.text", "info.links"]),
  term: new Set(["info.text", "info.links"]),
  bridge: new Set(["term", "fact", "info.text", "info.links"]),
  lens: new Set(["prompt", "explanation", "reason"]),
  learning: new Set([
    "title", "summary", "content.text",
    "article.url", "article.title", "article.summary", "article.estimatedMinutes",
    "credit", "links"
  ]),
  provenance: new Set(["collaboration", "generativeModel", "reasoning", "switch", "editor"])
};

function isListField(field) {
  return INFO_LIST_FIELDS.has(field) || LEARNING_LIST_FIELDS.has(field);
}

export class DraftFieldError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.name = "DraftFieldError";
    this.status = status;
  }
}

export function isDraftConflictError(error) {
  if (error instanceof DraftConflictError) return true;
  return /revision conflict/i.test(error?.message || "");
}

function cloneDocument(document) {
  return structuredClone(document);
}

function requireString(value, label) {
  if (typeof value !== "string" || !value.trim()) {
    throw new DraftFieldError(`${label} is required`);
  }
  return value;
}

function findItem(list, id, keys) {
  if (!Array.isArray(list) || typeof id !== "string" || !id) return null;
  return list.find(item => keys.some(key => item?.[key] === id)) || null;
}

function requireItem(list, id, keys, label) {
  const item = findItem(list, id, keys);
  if (!item) throw new DraftFieldError(`Unknown ${label}: ${id}`);
  return item;
}

function infoPart(info, part) {
  if (info == null) return "";
  if (typeof info === "string") return part === "text" ? info : "";
  if (typeof info === "object") {
    const value = info[part];
    return typeof value === "string" ? value : "";
  }
  return "";
}

function writeInfoPart(current, part, value) {
  const nextValue = typeof value === "string" ? value : "";
  if (part === "text") {
    if (current == null || typeof current === "string") {
      return nextValue;
    }
    const next = { ...current };
    if (nextValue) next.text = nextValue;
    else delete next.text;
    return pruneInfo(next);
  }
  if (current == null) {
    return nextValue ? { [part]: nextValue } : undefined;
  }
  if (typeof current === "string") {
    if (!nextValue) return current;
    return pruneInfo({ text: current, [part]: nextValue });
  }
  const next = { ...current };
  if (nextValue) next[part] = nextValue;
  else delete next[part];
  return pruneInfo(next);
}

function writeInfoList(current, listKey, items) {
  if (typeof items === "string") {
    return writeInfoPart(current, listKey, items);
  }
  const nextItems = Array.isArray(items) ? items : [];
  if (current == null || typeof current === "string") {
    if (!nextItems.length) return current == null ? undefined : current;
    return pruneInfo({
      ...(typeof current === "string" && current ? { text: current } : {}),
      [listKey]: nextItems
    });
  }
  const next = { ...current };
  if (nextItems.length) next[listKey] = nextItems;
  else delete next[listKey];
  return pruneInfo(next);
}

function assignInfoList(container, key, listKey, items) {
  const next = writeInfoList(container[key], listKey, items);
  if (next === undefined) delete container[key];
  else container[key] = next;
}

function cloneValue(value) {
  if (value == null || typeof value !== "object") return value ?? (Array.isArray(value) ? [] : value);
  return structuredClone(value);
}

function publishedInfoValue(info, field) {
  if (field === "info.text") return infoPart(info, "text");
  if (field === "info.links") return authoredLinks(info);
  if (field === "info.citations") {
    if (info && typeof info === "object" && Array.isArray(info.citations)) {
      return cloneValue(info.citations);
    }
    return [];
  }
  return undefined;
}

function stripInfoLinkFields(info) {
  const next = { ...info };
  for (const key of INFO_LINK_KEYS) delete next[key];
  return next;
}

function assignInfoLinks(container, key, items, publishedInfo = undefined) {
  const current = container[key];
  const base = current == null || typeof current === "string"
    ? (typeof current === "string" && current ? { text: current } : {})
    : { ...current };
  const next = stripInfoLinkFields(base);
  if (publishedInfo !== undefined) {
    const links = authoredLinks(publishedInfo);
    if (links.length) next.links = links;
  } else if (Array.isArray(items) && items.length) {
    next.links = items;
  }
  const pruned = pruneInfo(next);
  if (pruned === undefined) delete container[key];
  else container[key] = pruned;
}

function applyInfoField(container, key, field, value) {
  if (field === "info.text") assignInfo(container, key, "text", value);
  else if (field === "info.links") assignInfoLinks(container, key, value);
  else if (field === "info.citations") assignInfoList(container, key, "citations", value);
}

function publishedInfoObject(published, address) {
  const { section, id, term } = address;
  if (section === "puzzle") return published.info;
  if (section === "cluster") return findItem(published.clusters, id, ["id", "name"])?.info;
  if (section === "term") {
    const cluster = findItem(published.clusters, id, ["id", "name"]);
    return cluster?.termInfo?.[term];
  }
  if (section === "bridge") return findItem(published.bridges, id, ["id", "term"])?.info;
  return undefined;
}

function collectRows(params, keys) {
  const columns = Object.fromEntries(keys.map(key => [key, params.getAll(key)]));
  const length = Math.max(0, ...keys.map(key => columns[key].length));
  const rows = [];
  for (let i = 0; i < length; i += 1) {
    const row = {};
    let filled = false;
    for (const key of keys) {
      const value = (columns[key][i] || "").trim();
      if (value) {
        row[key] = value;
        filled = true;
      }
    }
    if (filled) rows.push(row);
  }
  return rows;
}

function parseCitationItems(params) {
  return collectRows(params, CITATION_KEYS).map((row, index) => {
    if (!row.title) {
      throw new DraftFieldError(`Citation ${index + 1} needs a title`);
    }
    return row;
  });
}

function parseInfoLinkItems(params) {
  return collectRows(params, LINK_KEYS).map((row, index) => {
    if (!row.href) {
      throw new DraftFieldError(`Link ${index + 1} needs a URL`);
    }
    return row.label ? { href: row.href, label: row.label } : { href: row.href };
  });
}

function parseListItems(field, params) {
  if (field === "info.citations" || field === "citations") return parseCitationItems(params);
  if (field === "info.links" || field === "links") return parseInfoLinkItems(params);
  return null;
}

function parseClassification(params) {
  const unique = values => [...new Set(values.map(value => value.trim()).filter(Boolean))];
  const categories = unique(params.getAll("categories"));
  const subcategoryCategories = params.getAll("subcategoryCategory");
  const subcategoryIds = params.getAll("subcategoryId");
  const subcategories = {};
  for (let index = 0; index < Math.max(subcategoryCategories.length, subcategoryIds.length); index += 1) {
    const category = (subcategoryCategories[index] || "").trim();
    const id = (subcategoryIds[index] || "").trim();
    if (category && id) subcategories[category] = id;
  }
  const relatedIds = params.getAll("relatedId");
  const relatedReasons = params.getAll("relatedReason");
  const relatedVia = params.getAll("relatedVia");
  const relatedEntries = [];
  for (let index = 0; index < relatedIds.length; index += 1) {
    const id = (relatedIds[index] || "").trim();
    if (!id) continue;
    const reason = (relatedReasons[index] || "").trim();
    const via = unique((relatedVia[index] || "").split(","));
    relatedEntries.push({ id, ...(reason ? { reason } : {}), ...(via.length ? { via } : {}) });
  }
  return {
    category: (params.get("category") || "").trim(),
    categories,
    subcategories,
    tags: unique((params.get("tags") || "").split(/[\n,]/)),
    level: (params.get("level") || "").trim(),
    relatedEntries
  };
}

function pruneInfo(info) {
  if (!info || typeof info !== "object") return info;
  const keys = Object.keys(info).filter(key => {
    const value = info[key];
    if (value == null || value === "") return false;
    if (Array.isArray(value) && value.length === 0) return false;
    return true;
  });
  if (!keys.length) return undefined;
  if (keys.length === 1 && keys[0] === "text" && typeof info.text === "string") {
    return info.text;
  }
  const out = {};
  for (const key of keys) out[key] = info[key];
  return out;
}

function assignInfo(container, key, part, value) {
  const next = writeInfoPart(container[key], part, value);
  if (next === undefined) delete container[key];
  else container[key] = next;
}

function ensureLearningIntro(document) {
  if (!document.learningIntroduction || typeof document.learningIntroduction !== "object") {
    document.learningIntroduction = {};
  }
  return document.learningIntroduction;
}

function parseAddress(form) {
  const section = requireString(form.section, "section");
  if (!SECTIONS.has(section)) {
    throw new DraftFieldError(`Unknown section: ${section}`);
  }
  const field = requireString(form.field, "field");
  if (!FIELDS_BY_SECTION[section].has(field)) {
    throw new DraftFieldError(`Unknown field "${field}" for section "${section}"`);
  }
  const id = typeof form.id === "string" ? form.id : "";
  const term = typeof form.term === "string" ? form.term : "";
  if (section === "cluster" || section === "bridge" || section === "lens") {
    requireString(id, "id");
  }
  if (section === "term") {
    requireString(id, "id");
    requireString(term, "term");
  }
  if (section === "lens" && field === "reason") {
    requireString(term, "term");
  }
  if (section === "provenance" && (field === "generativeModel" || field === "reasoning" || field === "switch")) {
    requireString(id, "id");
  }
  return { section, field, id, term };
}

// Shared parser for the per-drafting-client host/value array pairs
// (model, reasoning, switch) -- each row emits one hidden "<field>Host"
// input alongside its visible "<field>Value" control.
function parseHostValuePairs(params, hostKey, valueKey) {
  const hosts = params.getAll(hostKey);
  const values = params.getAll(valueKey);
  const count = Math.min(hosts.length, values.length);
  const pairs = [];
  for (let i = 0; i < count; i += 1) {
    const host = hosts[i].trim();
    if (!host) continue;
    pairs.push({ host, value: values[i] ?? "" });
  }
  return pairs;
}

function parseProvenanceModels(params) {
  return parseHostValuePairs(params, "modelHost", "modelValue")
    .map(({ host, value }) => ({ host, model: value }));
}

// Each Claude row posts its key; the checkbox posts it again only when
// checked, since an unchecked box sends nothing.
function parseClaudeSurfaces(params) {
  const checked = new Set(params.getAll("claudeCodeHost").map(host => host.trim()));
  return params.getAll("claudeSurfaceHost")
    .map(host => host.trim())
    .filter(Boolean)
    .map(host => ({ host, claudeCode: checked.has(host) }));
}

// The blank "another Claude model" row: nothing unless a model is chosen.
function parseAddedClaudeRow(params) {
  const model = (params.get("addClaudeModel") || "").trim();
  return model ? { model, claudeCode: params.has("addClaudeCode") } : null;
}

function hasHumanContributor(provenance, settings) {
  return (provenance?.contributors || []).some(entry =>
    expandProvenanceContributor(entry, settings)?.kind === "human");
}

function nonEmptyIdentify(value) {
  return typeof value === "string" && value.trim() !== "";
}

export function applyProvenanceEditor(document, form, settings = AUTHORING_SETTINGS) {
  let next = document;
  try {
    // Naming the unnamed placeholder runs before anything keyed on a host, so
    // later model/reasoning/switch rows address the named contributor.
    // Explicitly naming the blank works whenever a blank exists. Inferring
    // intent from the add row only makes sense while the blank is the only
    // agent on record -- with another client already credited, choosing one
    // there is genuinely adding a second contributor.
    const placeholder = unidentifiedGenerativeContributor(next.provenance, settings);
    const solePlaceholder = soleUnidentifiedGenerativeContributor(next.provenance, settings);
    let namedAs = "";
    let models = [...(form.models || [])];
    if (placeholder && nonEmptyIdentify(form.identifyHost)) {
      namedAs = form.identifyHost.trim();
      // The placeholder's own row posts its model alongside the chosen client.
      const own = models.findIndex(({ host }) =>
        generativeHostKey(host, settings) === generativeHostKey(placeholder.name, settings));
      const model = own >= 0 ? models.splice(own, 1)[0].model : "";
      next = identifyUnnamedGenerativeContributor(next, { host: namedAs, model, settings });
    } else if (solePlaceholder) {
      // Adding a client through the add row, with the placeholder still the
      // only agent on record, fills the blank rather than inventing a second
      // collaborator beside it -- there was one agent, now it has a name.
      const added = models.findIndex(({ host }) =>
        host && generativeHostKey(host, settings) !== generativeHostKey(solePlaceholder.name, settings));
      if (added >= 0) {
        const { host, model } = models.splice(added, 1)[0];
        namedAs = host;
        next = identifyUnnamedGenerativeContributor(next, { host, model, settings });
      }
    }
    // A row still addressed to the placeholder now belongs to the named client.
    const retarget = host => namedAs &&
      generativeHostKey(host, settings) === generativeHostKey(placeholder?.name || "", settings)
      ? namedAs
      : host;

    // Claude rows post their full name as the host, since one puzzle may
    // credit Claude with several models; they are edited together by key.
    // Anything else, including adding Claude where none is credited yet,
    // takes the host-keyed path.
    const isClaudeRow = host => hasClaudeRow(next.provenance, retarget(host), settings);
    const claudeRows = new Map();
    const claudeRow = host => {
      const key = retarget(host);
      if (!claudeRows.has(key)) claudeRows.set(key, { rowKey: key });
      return claudeRows.get(key);
    };
    let reasonings = form.reasonings || [];
    let switches = form.switches || [];
    for (const { host, model } of models.filter(({ host }) => isClaudeRow(host))) {
      claudeRow(host).model = model;
    }
    for (const { host, value } of reasonings.filter(({ host }) => isClaudeRow(host))) {
      claudeRow(host).reasoning = value;
    }
    for (const { host, value } of switches.filter(({ host }) => isClaudeRow(host))) {
      claudeRow(host).switch = value;
    }
    for (const { host, claudeCode } of form.claudeSurfaces || []) {
      if (isClaudeRow(host)) claudeRow(host).claudeCode = claudeCode;
    }
    models = models.filter(({ host }) => !isClaudeRow(host));
    reasonings = reasonings.filter(({ host }) => !isClaudeRow(host));
    switches = switches.filter(({ host }) => !isClaudeRow(host));

    next = applyClaudeRowEdits(next, {
      rows: [...claudeRows.values()],
      added: form.addedClaudeRow || null,
      settings
    });
    for (const { host, model } of models) {
      next = applyGenerativeContributorModel(next, { host: retarget(host), model, settings });
    }
    for (const { host, value } of reasonings) {
      next = applyProvenanceClientSetting(next, { host: retarget(host), field: "reasoning", value, settings });
    }
    for (const { host, value } of switches) {
      next = applyProvenanceClientSetting(next, { host: retarget(host), field: "switch", value, settings });
    }
    const authorName = typeof form.authorName === "string" ? form.authorName.trim() : "";
    const needsEditor = form.reviewedBySelf ||
      ["human", "humanPrimary", "aiPrimary"].includes(form.collaboration);
    if (needsEditor && !authorName && !hasHumanContributor(next.provenance, settings)) {
      throw new Error("There is no name to credit you by: sign in with a display name, or set AUTHORING_AUTHOR_NAME on the server.");
    }
    if (form.collaboration !== undefined && form.collaboration !== "") {
      next = applyProvenanceCollaboration(next, {
        collaboration: form.collaboration,
        authorName: typeof form.authorName === "string" ? form.authorName : null,
        settings
      });
    }
    // As the reviewer, you take the reviewer slot; the box is for someone else.
    const reviewedBy = form.reviewedBySelf ? authorName : form.reviewedBy;
    if (reviewedBy !== undefined && (reviewedBy.trim() || next.provenance)) {
      next = applyReviewedBy(next, {
        reviewedBy: typeof reviewedBy === "string" ? reviewedBy : "",
        settings
      });
    }
  } catch (error) {
    throw new DraftFieldError(error?.message || "Could not update provenance");
  }
  return next;
}

function publishedAddressValue(published, address) {
  if (!published || typeof published !== "object") {
    throw new DraftFieldError("There is no published wording for this field");
  }
  const { section, field, id, term } = address;
  if (section === "puzzle") {
    if (field === "title") return published.title ?? "";
    const infoValue = publishedInfoValue(published.info, field);
    if (infoValue !== undefined) return infoValue;
  }
  if (section === "cluster") {
    const cluster = findItem(published.clusters, id, ["id", "name"]);
    if (!cluster) throw new DraftFieldError("There is no published wording for this field");
    if (field === "name") return cluster.name ?? "";
    if (field === "fact") return cluster.fact ?? "";
    const infoValue = publishedInfoValue(cluster.info, field);
    if (infoValue !== undefined) return infoValue;
  }
  if (section === "term") {
    const cluster = findItem(published.clusters, id, ["id", "name"]);
    const info = cluster?.termInfo?.[term];
    if (info == null) {
      if (INFO_LIST_FIELDS.has(field)) return [];
      throw new DraftFieldError("There is no published wording for this field");
    }
    const infoValue = publishedInfoValue(info, field);
    if (infoValue !== undefined) return infoValue;
  }
  if (section === "bridge") {
    const bridge = findItem(published.bridges, id, ["id", "term"]);
    if (!bridge) throw new DraftFieldError("There is no published wording for this field");
    if (field === "term") return bridge.term ?? "";
    if (field === "fact") return bridge.fact ?? "";
    const infoValue = publishedInfoValue(bridge.info, field);
    if (infoValue !== undefined) return infoValue;
  }
  if (section === "lens") {
    const lens = findItem(published.lenses, id, ["id", "prompt"]);
    if (!lens) throw new DraftFieldError("There is no published wording for this field");
    if (field === "prompt") return lens.prompt ?? "";
    if (field === "explanation") return lens.explanation ?? "";
    if (field === "reason") {
      const reason = lens.reasons?.[term];
      if (typeof reason !== "string") {
        throw new DraftFieldError("There is no published wording for this field");
      }
      return reason;
    }
  }
  if (section === "learning") {
    const intro = published.learningIntroduction;
    if (!intro) throw new DraftFieldError("There is no published wording for this field");
    if (field === "title") return intro.title ?? "";
    if (field === "summary") return intro.summary ?? "";
    if (field === "content.text") return intro.content?.text ?? "";
    if (field === "article.url") return intro.article?.url ?? "";
    if (field === "article.title") return intro.article?.title ?? "";
    if (field === "article.summary") return intro.article?.summary ?? "";
    if (field === "article.estimatedMinutes") {
      return intro.article?.estimatedMinutes !== undefined
        ? String(intro.article.estimatedMinutes)
        : "";
    }
    if (field === "credit") return intro.credit ?? "";
    if (field === "links") return authoredLearningLinks(intro);
  }
  if (section === "provenance") {
    if (field === "collaboration") return published.provenance?.collaboration ?? "";
  }
  throw new DraftFieldError("There is no published wording for this field");
}

export function applyDraftFieldValue(document, form, value, { settings = AUTHORING_SETTINGS } = {}) {
  if (!document || typeof document !== "object" || Array.isArray(document)) {
    throw new DraftFieldError("Draft document must be a JSON object");
  }
  const address = parseAddress(form);
  const next = cloneDocument(document);
  const { section, field, id, term } = address;

  if (section === "puzzle") {
    if (field === "title") next.title = value;
    else if (field === "classification") {
      const classification = form.classification;
      if (!classification?.category) throw new DraftFieldError("Primary category is required");
      next.category = classification.category;
      const categories = [...new Set([classification.category, ...classification.categories])];
      if (categories.length > 1) next.categories = categories;
      else delete next.categories;
      if (Object.keys(classification.subcategories).length) next.subcategories = classification.subcategories;
      else delete next.subcategories;
      if (classification.tags.length) next.tags = classification.tags;
      else delete next.tags;
      const level = classification.level || "";
      if (!level) delete next.level;
      else if (PUZZLE_LEVELS.includes(level) || level === document.level) next.level = level;
      else {
        throw new DraftFieldError(
          `level must be one of ${PUZZLE_LEVELS.join(", ")}`
        );
      }
      if (classification.relatedEntries.length) next.relatedPuzzles = { entries: classification.relatedEntries };
      else delete next.relatedPuzzles;
    }
    else applyInfoField(next, "info", field, value);
    return next;
  }

  if (section === "cluster") {
    const cluster = requireItem(next.clusters, id, ["id", "name"], "cluster");
    if (field === "name") cluster.name = value;
    else if (field === "fact") cluster.fact = value;
    else applyInfoField(cluster, "info", field, value);
    return next;
  }

  if (section === "term") {
    const cluster = requireItem(next.clusters, id, ["id", "name"], "cluster");
    if (!cluster.termInfo || typeof cluster.termInfo !== "object") cluster.termInfo = {};
    applyInfoField(cluster.termInfo, term, field, value);
    if (cluster.termInfo[term] === undefined) delete cluster.termInfo[term];
    if (!Object.keys(cluster.termInfo).length) delete cluster.termInfo;
    return next;
  }

  if (section === "bridge") {
    const bridge = requireItem(next.bridges, id, ["id", "term"], "bridge");
    if (field === "term") bridge.term = value;
    else if (field === "fact") bridge.fact = value;
    else applyInfoField(bridge, "info", field, value);
    return next;
  }

  if (section === "lens") {
    const lens = requireItem(next.lenses, id, ["id", "prompt"], "lens");
    if (field === "prompt") lens.prompt = value;
    else if (field === "explanation") lens.explanation = value;
    else if (field === "reason") {
      if (!lens.reasons || typeof lens.reasons !== "object") lens.reasons = {};
      if (value) lens.reasons[term] = value;
      else delete lens.reasons[term];
      if (!Object.keys(lens.reasons).length) delete lens.reasons;
    }
    return next;
  }

  if (section === "provenance") {
    if (field === "editor") {
      return applyProvenanceEditor(next, form, settings);
    }
    if (field === "collaboration") {
      try {
        return applyProvenanceCollaboration(next, {
          collaboration: value,
          authorName: typeof form.authorName === "string" ? form.authorName : null,
          settings
        });
      } catch (error) {
        throw new DraftFieldError(error?.message || "Could not set collaboration");
      }
    }
    if (field === "generativeModel") {
      try {
        return applyGenerativeContributorModel(next, {
          host: id,
          model: typeof value === "string" ? value : "",
          settings
        });
      } catch (error) {
        throw new DraftFieldError(error?.message || "Could not set generative model");
      }
    }
    if (field === "reasoning" || field === "switch") {
      try {
        return applyProvenanceClientSetting(next, {
          host: id,
          field,
          value: typeof value === "string" ? value : "",
          settings
        });
      } catch (error) {
        throw new DraftFieldError(error?.message || `Could not set ${field}`);
      }
    }
    return next;
  }

  const intro = ensureLearningIntro(next);
  if (field === "title" || field === "summary") {
    // These are optional schema fields. A blank drafts-page control means
    // "unset", not an invalid present empty string.
    if (typeof value === "string" && value.trim()) intro[field] = value;
    else delete intro[field];
  }
  else if (field === "credit") {
    if (value) intro.credit = value;
    else delete intro.credit;
  } else if (field === "content.text") {
    const decoded = decodeAuthoredEscapedNewlines(value);
    if (typeof decoded === "string" && decoded.trim()) {
      if (!intro.content || typeof intro.content !== "object") intro.content = {};
      intro.content.text = decoded;
    } else if (intro.article && typeof intro.article === "object") {
      delete intro.content;
      if (intro.requirement === "required") intro.requirement = "recommended";
    } else {
      if (!intro.content || typeof intro.content !== "object") intro.content = {};
      intro.content.text = decoded;
    }
  } else if (field.startsWith("article.")) {
    const articleField = field.slice("article.".length);
    if (!intro.article || typeof intro.article !== "object" || Array.isArray(intro.article)) {
      intro.article = {};
    }
    const trimmed = typeof value === "string" ? value.trim() : "";
    if (articleField === "url") {
      if (trimmed) {
        intro.article.url = trimmed;
        if (!intro.requirement) intro.requirement = "recommended";
      } else {
        delete intro.article;
      }
    } else if (articleField === "title" || articleField === "summary") {
      if (trimmed) intro.article[articleField] = trimmed;
      else delete intro.article[articleField];
      if (!Object.keys(intro.article).length) delete intro.article;
    } else if (articleField === "estimatedMinutes") {
      if (!trimmed) {
        delete intro.article.estimatedMinutes;
      } else {
        const parsed = Number.parseInt(trimmed, 10);
        if (!/^\d+$/.test(trimmed) || !Number.isInteger(parsed) || parsed < 1 || parsed > 120) {
          throw new DraftFieldError("article.estimatedMinutes must be an integer from 1 to 120");
        }
        intro.article.estimatedMinutes = parsed;
      }
      if (!Object.keys(intro.article).length) delete intro.article;
    }
  } else if (field === "links") {
    if (Array.isArray(value) && value.length) intro.links = value;
    else delete intro.links;
    delete intro.sources;
  }
  return next;
}

export function applyDraftFieldEdit(document, form, {
  publishedDocument = null,
  settings = AUTHORING_SETTINGS
} = {}) {
  const address = parseAddress(form);
  if (form.isRevertField || form.isRevert || form.confirm === REVERT_FIELD_CONFIRM) {
    if (address.field === "info.links") {
      if (!publishedDocument || typeof publishedDocument !== "object") {
        throw new DraftFieldError("There is no published wording for this field");
      }
      const next = cloneDocument(document);
      const publishedInfo = publishedInfoObject(publishedDocument, address);
      if (address.section === "puzzle") {
        assignInfoLinks(next, "info", null, publishedInfo);
      } else if (address.section === "cluster") {
        assignInfoLinks(
          requireItem(next.clusters, address.id, ["id", "name"], "cluster"),
          "info", null, publishedInfo
        );
      } else if (address.section === "term") {
        const cluster = requireItem(next.clusters, address.id, ["id", "name"], "cluster");
        if (!cluster.termInfo || typeof cluster.termInfo !== "object") cluster.termInfo = {};
        assignInfoLinks(cluster.termInfo, address.term, null, publishedInfo);
        if (cluster.termInfo[address.term] === undefined) delete cluster.termInfo[address.term];
        if (!Object.keys(cluster.termInfo).length) delete cluster.termInfo;
      } else if (address.section === "bridge") {
        assignInfoLinks(
          requireItem(next.bridges, address.id, ["id", "term"], "bridge"),
          "info", null, publishedInfo
        );
      }
      return next;
    }
    const value = publishedAddressValue(publishedDocument, address);
    return applyDraftFieldValue(document, form, value, { settings });
  }
  if (isListField(form.field) && Array.isArray(form.items)) {
    return applyDraftFieldValue(document, form, form.items, { settings });
  }
  return applyDraftFieldValue(
    document,
    form,
    typeof form.value === "string" ? form.value : "",
    { settings }
  );
}

/**
 * The provenance editor's fields (provenanceFields.js), as
 * applyProvenanceEditor takes them. The puzzle page posts them in its
 * working-copy slot; the essay panel posts them bare.
 */
export function parseProvenanceEditorParams(params) {
  // "Your part" (provenanceFields.js) is a collaboration mode, or "reviewed":
  // mode ai with the editor as reviewer.
  const part = params.has("part") ? (params.get("part") || "") : undefined;
  return {
    authorName: params.get("authorName") || "",
    collaboration: part !== undefined
      ? (part === "reviewed" ? "ai" : part)
      : params.has("collaboration") ? (params.get("collaboration") || "") : undefined,
    reviewedBySelf: part === "reviewed",
    reviewedBy: params.has("reviewedBy") ? (params.get("reviewedBy") || "") : undefined,
    models: parseProvenanceModels(params),
    reasonings: parseHostValuePairs(params, "reasoningHost", "reasoningValue"),
    switches: parseHostValuePairs(params, "switchHost", "switchValue"),
    // Naming the unnamed placeholder: the row posts the client chosen for it.
    identifyHost: params.get("identifyHost") || "",
    claudeSurfaces: parseClaudeSurfaces(params),
    addedClaudeRow: parseAddedClaudeRow(params)
  };
}

export function parseFieldEditForm(params) {
  const confirm = params.get("confirm");
  const expectedRevision = Number.parseInt(params.get("expected_revision"), 10);
  const field = params.get("field") || "";
  return {
    confirm,
    isSaveField: confirm === SAVE_FIELD_CONFIRM,
    isRevertField: confirm === REVERT_FIELD_CONFIRM,
    expectedRevision: Number.isInteger(expectedRevision) ? expectedRevision : null,
    section: params.get("section") || "",
    id: params.get("id") || "",
    term: params.get("term") || "",
    field,
    value: params.get("value") ?? "",
    ...parseProvenanceEditorParams(params),
    items: isListField(field) ? parseListItems(field, params) : null
    ,classification: field === "classification" ? parseClassification(params) : null
  };
}

function paramKeys(params) {
  return [...new Set([...params.keys()])];
}

export function parseWorkingCopyEdits(params) {
  const groups = new Map();
  for (const key of paramKeys(params)) {
    const match = /^c(\d+)\.(.+)$/.exec(key);
    if (!match) continue;
    const index = Number(match[1]);
    const prop = match[2];
    if (!groups.has(index)) groups.set(index, new URLSearchParams());
    const group = groups.get(index);
    for (const value of params.getAll(key)) group.append(prop, value);
  }
  return [...groups.entries()]
    .sort((left, right) => left[0] - right[0])
    .map(([, group]) => {
      group.set("confirm", SAVE_FIELD_CONFIRM);
      return parseFieldEditForm(group);
    })
    .filter(form => form.section && form.field);
}

/**
 * @param {{
 *   draft: { document: object },
 *   publishedDocument?: object | null,
 *   categoryRegistry?: object | null,
 *   form: object,
 *   saveDraft: (args: { document: object, expectedRevision: number }) => unknown
 * }} args
 */
export async function persistDraftFieldEdit({
  draft,
  publishedDocument = null,
  categoryRegistry = null,
  settings = AUTHORING_SETTINGS,
  form,
  saveDraft
}) {
  if (!form?.isSaveField && !form?.isRevertField) {
    throw new DraftFieldError("Missing field-edit confirmation");
  }
  if (!Number.isInteger(form.expectedRevision) || form.expectedRevision < 1) {
    throw new DraftFieldError("expected_revision must be a positive integer");
  }
  if (!draft?.document) throw new DraftFieldError("Draft has no document");
  const document = applyDraftFieldEdit(
    documentForEditor(draft.document, { categoryRegistry }),
    form,
    { publishedDocument, settings }
  );
  return saveDraft({
    document: documentForStorage(document, { categoryRegistry }),
    expectedRevision: form.expectedRevision
  });
}

/**
 * Apply every copy control on /admin/drafts in one OCC write.
 * @param {{
 *   draft: { document: object },
 *   params: URLSearchParams | FormData,
 *   expectedRevision: number,
 *   categoryRegistry?: object | null,
 *   saveDraft: (args: { document: object, expectedRevision: number }) => unknown
 * }} args
 */
export async function persistDraftWorkingCopy({
  draft,
  params,
  expectedRevision,
  categoryRegistry = null,
  settings = AUTHORING_SETTINGS,
  saveDraft
}) {
  if (!Number.isInteger(expectedRevision) || expectedRevision < 1) {
    throw new DraftFieldError("expected_revision must be a positive integer");
  }
  if (!draft?.document) throw new DraftFieldError("Draft has no document");
  let document = documentForEditor(draft.document, { categoryRegistry });
  for (const form of parseWorkingCopyEdits(params)) {
    document = applyDraftFieldEdit(document, {
      ...form,
      isSaveField: true,
      isRevertField: false
    }, { settings });
  }
  return saveDraft({
    document: documentForStorage(document, { categoryRegistry }),
    expectedRevision
  });
}

/**
 * @param {{
 *   draft: { document: object, revision?: number },
 *   expectedRevision: number,
 *   categoryRegistry?: object | null,
 *   saveDraft: (args: { document: object, expectedRevision: number }) => unknown
 * }} args
 */
export async function persistDraftCanonicalForm({
  draft,
  expectedRevision,
  categoryRegistry = null,
  saveDraft
}) {
  if (!Number.isInteger(expectedRevision) || expectedRevision < 1) {
    throw new DraftFieldError("expected_revision must be a positive integer");
  }
  if (!draft?.document) throw new DraftFieldError("Draft has no document");
  const document = documentForStorage(draft.document, { categoryRegistry });
  if (JSON.stringify(document) === JSON.stringify(draft.document)) {
    return { unchanged: true };
  }
  const saved = await saveDraft({ document, expectedRevision });
  return { unchanged: false, saved };
}

export function draftFieldRedirectPath(draftId) {
  return `/admin/drafts/${encodeURIComponent(draftId)}`;
}

export function draftListPublicationRedirectPath({
  puzzleId,
  cued = false,
  notice = "published",
  layoutKept = [],
  layoutFallback = []
} = {}) {
  const query = new URLSearchParams({ notice });
  if (puzzleId) query.set("puzzle_id", puzzleId);
  if (cued) query.set("cued", "1");
  if (layoutKept.length) query.set("layout_kept", layoutKept.join(","));
  if (layoutFallback.length) query.set("layout_fallback", layoutFallback.join(","));
  return `/admin/drafts?${query}`;
}

export function draftEditorPublicationRedirectPath({
  draftId,
  puzzleId,
  revision,
  layoutKept = [],
  layoutFallback = []
} = {}) {
  const query = new URLSearchParams({ notice: "published" });
  if (puzzleId) query.set("puzzle_id", puzzleId);
  if (Number.isInteger(Number(revision))) query.set("revision", String(revision));
  if (layoutKept.length) query.set("layout_kept", layoutKept.join(","));
  if (layoutFallback.length) query.set("layout_fallback", layoutFallback.join(","));
  return `${draftFieldRedirectPath(draftId)}?${query}`;
}

export function draftPublicationNoticeFromSearch(searchParams, rows, {
  requireRevision = false
} = {}) {
  const action = searchParams.get("notice");
  if (!action || !["published", "cued"].includes(action)) return null;
  const id = searchParams.get("puzzle_id");
  const candidates = Array.isArray(rows) ? rows : [rows];
  const row = candidates.find(item => item?.id === id);
  if (!row || !id) return null;
  const revision = Number(row.revision);
  if (!Number.isInteger(revision)) return null;
  if (requireRevision && Number(searchParams.get("revision")) !== revision) return null;
  return {
    kind: "puzzle",
    id,
    revision,
    action,
    replicaPending: row.replicaPending === true,
    cued: action === "cued" || searchParams.get("cued") === "1",
    layoutKept: (searchParams.get("layout_kept") || "")
      .split(",")
      .filter(mode => ["star", "graph", "sets"].includes(mode)),
    layoutFallback: (searchParams.get("layout_fallback") || "")
      .split(",")
      .filter(mode => ["star", "graph", "sets"].includes(mode))
  };
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[char]);
}

/** @param {{ draftId?: string, error?: string | null }} [opts] */
export function renderDraftFieldConflictPage({ draftId, error = null } = {}) {
  const message = error || "The draft was updated elsewhere. Reload and try again.";
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>Draft was updated elsewhere</title>
  <style>
    body { font: 16px/1.5 -apple-system, system-ui, sans-serif; max-width: 860px; margin: 0 auto; padding: 24px 16px 64px; color: #1a1a1a; }
    .validation { padding: 10px 14px; border-radius: 6px; margin: 16px 0; background: #fee2e2; }
    a { color: #2563eb; }
  </style>
</head>
<body>
  <h1>Draft was updated elsewhere</h1>
  <p class="validation">${escapeHtml(message)}</p>
  <p><a href="${escapeHtml(draftFieldRedirectPath(draftId))}">← back to draft</a></p>
</body>
</html>`;
}

export default persistDraftFieldEdit;
