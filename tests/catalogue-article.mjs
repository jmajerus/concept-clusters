import assert from "node:assert/strict";
import {
  prepareCatalogueDocumentForPublication,
  setCatalogueArticleField
} from "../modules/catalogueAuthorEngine.js";
import { catalogueFromJsonLd, catalogueToJsonLd } from "../modules/catalogueJsonLd.js";
import { catalogueInputDocument } from "../modules/authoringMcpTaxonomy.js";
import {
  validateCatalogueCreation,
  validateCatalogueUpdate,
  validateMetaCatalogueUpdate
} from "../modules/catalogueValidation.js";
import { catalogueDocumentFromRegistry } from "../modules/contentDocumentSeed.js";
import { createContentInterchangeService } from "../modules/contentInterchangeService.js";
import { createHostedAuthoringContentService } from "../modules/hostedAuthoringContentService.js";
import { validateCatalogueContent } from "../modules/contentValidation.js";
import { catalogueFromDocument } from "../modules/playCorpus.js";

export const name = "catalogue article: companion essay beside the info blurb";

const ARTICLE = Object.freeze({
  url: "https://essay.example.org/reading-images/",
  title: "Reading images",
  summary: "Why a real photograph can still say something false.",
  estimatedMinutes: 12
});

function leaf(extra = {}) {
  return {
    id: "verification-unit",
    title: "Verification unit",
    info: { text: "Short blurb that stays on cards." },
    entries: [{ id: "puzzle-a", reason: "Start here." }],
    ...extra
  };
}

export async function run() {
  // Shape: a valid article passes; bad URL, unknown key, and bad minutes fail.
  assert.deepEqual(validateCatalogueContent(leaf({ article: { ...ARTICLE } })), []);
  assert.match(
    validateCatalogueContent(leaf({ article: { url: "essay.example.org/x" } })).join("\n"),
    /article\.url must be a full http\(s\) URL/
  );
  assert.match(
    validateCatalogueContent(leaf({ article: { ...ARTICLE, author: "x" } })).join("\n"),
    /article\.author is not a supported field/
  );
  assert.match(
    validateCatalogueContent(leaf({ article: { ...ARTICLE, estimatedMinutes: 0 } })).join("\n"),
    /article\.estimatedMinutes must be an integer/
  );

  const puzzleIds = new Set(["puzzle-a"]);

  // Create: null means "no essay".
  const created = validateCatalogueCreation(leaf({ article: null }), { puzzleIds, catalogues: [] });
  assert.equal(created.valid, true, created.errors.join("\n"));
  assert.equal("article" in created.catalogue, false);

  // Update: omitting article keeps it, null removes it, info.text survives both.
  const existing = leaf({ article: { ...ARTICLE } });
  const kept = validateCatalogueUpdate(leaf(), { puzzleIds, catalogues: [existing] });
  assert.equal(kept.valid, true, kept.errors.join("\n"));
  assert.deepEqual(kept.catalogue.article, ARTICLE);
  assert.equal(kept.catalogue.info.text, "Short blurb that stays on cards.");
  const cleared = validateCatalogueUpdate(leaf({ article: null }), { puzzleIds, catalogues: [existing] });
  assert.equal(cleared.valid, true, cleared.errors.join("\n"));
  assert.equal("article" in cleared.catalogue, false);
  assert.equal(cleared.catalogue.info.text, "Short blurb that stays on cards.");

  // Meta catalogues take an essay too, with the same clear rule.
  const child = leaf();
  const meta = {
    id: "verification-path",
    title: "Verification path",
    kind: "meta",
    info: { text: "Meta blurb." },
    article: { ...ARTICLE },
    entries: [{ id: child.id }]
  };
  const metaCleared = validateMetaCatalogueUpdate(
    { ...meta, article: null },
    { catalogues: [child, meta] }
  );
  assert.equal(metaCleared.valid, true, metaCleared.errors.join("\n"));
  assert.equal("article" in metaCleared.catalogue, false);

  // Every projection carries it: git seed, public play, MCP input, JSON-LD.
  const document = leaf({ article: { ...ARTICLE } });
  assert.deepEqual(catalogueDocumentFromRegistry(document).article, ARTICLE);
  assert.deepEqual(catalogueFromDocument(document).article, ARTICLE);
  assert.deepEqual(catalogueInputDocument(document).article, ARTICLE);
  // Git/content-service reads (the MCP fallback when D1 has no row).
  for (const service of [
    createContentInterchangeService({ puzzles: [], catalogues: [document] }),
    createHostedAuthoringContentService({ puzzles: [], catalogues: [document] })
  ]) {
    const read = await service.getCatalogueDocument(document.id);
    assert.deepEqual(read.article, ARTICLE);
    assert.equal(read.info.text, "Short blurb that stays on cards.");
  }
  const roundTrip = catalogueFromJsonLd(catalogueToJsonLd(document)).catalogue;
  assert.deepEqual(roundTrip.article, ARTICLE);
  assert.deepEqual(roundTrip.info, document.info);

  // Studio setter: fields accumulate, minutes become an integer, and clearing
  // every field removes the article. The blurb is untouched throughout.
  let edited = setCatalogueArticleField(leaf(), "title", "Reading images");
  assert.deepEqual(edited.article, { title: "Reading images" });
  edited = setCatalogueArticleField(edited, "url", ` ${ARTICLE.url} `);
  edited = setCatalogueArticleField(edited, "estimatedMinutes", "12");
  assert.deepEqual(edited.article, { title: "Reading images", url: ARTICLE.url, estimatedMinutes: 12 });
  assert.equal(edited.info.text, "Short blurb that stays on cards.");
  const prepared = prepareCatalogueDocumentForPublication(edited);
  assert.deepEqual(prepared.article, { url: ARTICLE.url, title: "Reading images", estimatedMinutes: 12 });
  assert.deepEqual(prepared.info, { text: "Short blurb that stays on cards." });
  let emptied = setCatalogueArticleField(edited, "title", "");
  emptied = setCatalogueArticleField(emptied, "url", "");
  emptied = setCatalogueArticleField(emptied, "estimatedMinutes", "");
  assert.equal("article" in emptied, false);
  assert.throws(() => setCatalogueArticleField(leaf(), "author", "x"), /Unknown article field/);
}
