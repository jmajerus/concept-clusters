import assert from "node:assert/strict";
import {
  DraftFieldError,
  applyDraftFieldEdit,
  applyDraftFieldValue,
  parseFieldEditForm,
  persistDraftFieldEdit,
  persistDraftWorkingCopy,
  persistDraftCanonicalForm
} from "../modules/draftReviewEdit.js";

export const name = "draft review edit: field addressing, revert, and OCC persist";

const document = {
  id: "edit-fixture",
  title: "Old title",
  info: "String info.",
  clusters: [{
    id: "alpha",
    name: "Alpha",
    fact: "Alpha fact.",
    termInfo: { a: "term note" },
    terms: ["a"]
  }],
  bridges: [{ id: "link", term: "link", fact: "Bridge fact." }],
  lenses: [{
    id: "lens-1",
    prompt: "Prompt?",
    explanation: "Because.",
    reasons: { a: "reason a" }
  }],
  learningIntroduction: {
    title: "Intro",
    summary: "Sum",
    content: { text: "Body" }
  }
};

const published = {
  ...document,
  title: "Published title",
  info: "Published info.",
  clusters: [{
    ...document.clusters[0],
    fact: "Published fact."
  }]
};

export async function run() {
  const patched = applyDraftFieldValue(document, {
    section: "puzzle", field: "title"
  }, "New title");
  assert.equal(patched.title, "New title");
  assert.equal(document.title, "Old title");

  const infoText = applyDraftFieldValue(document, {
    section: "puzzle", field: "info.text"
  }, "Still a string.");
  assert.equal(infoText.info, "Still a string.");

  const withLinks = applyDraftFieldValue(document, {
    section: "puzzle", field: "info.links"
  }, [{ href: "https://example.org/info" }, { href: "https://example.org/related", label: "Related" }]);
  assert.deepEqual(withLinks.info, {
    text: "String info.",
    links: [
      { href: "https://example.org/info" },
      { href: "https://example.org/related", label: "Related" }
    ]
  });

  const withCitations = applyDraftFieldValue(document, {
    section: "puzzle", field: "info.citations"
  }, [{ title: "Source", author: "Ada", url: "https://example.org/source" }]);
  assert.deepEqual(withCitations.info, {
    text: "String info.",
    citations: [{ title: "Source", author: "Ada", url: "https://example.org/source" }]
  });

  const folded = applyDraftFieldValue({
    ...document,
    info: {
      text: "String info.",
      link: "https://example.org/old",
      extraLink: "https://example.org/extra",
      citations: [{ title: "Source" }]
    }
  }, {
    section: "puzzle", field: "info.links"
  }, [{ href: "https://example.org/related", label: "Related" }]);
  assert.equal(folded.info.citations.length, 1);
  assert.deepEqual(folded.info.links, [{ href: "https://example.org/related", label: "Related" }]);
  assert.equal(folded.info.link, undefined);
  assert.equal(folded.info.extraLink, undefined);

  const publishedLinked = {
    ...published,
    info: { text: "Published info.", link: "wiki:Published" }
  };
  const revertedLinks = applyDraftFieldEdit({
    ...document,
    info: { text: "String info.", links: [{ href: "https://example.org/draft" }] }
  }, {
    isRevertField: true,
    confirm: "revert-field",
    section: "puzzle",
    field: "info.links"
  }, { publishedDocument: publishedLinked });
  assert.deepEqual(revertedLinks.info, {
    text: "String info.",
    links: [{ href: "wiki:Published" }]
  });
  assert.equal(revertedLinks.info.link, undefined);

  const linkForm = parseFieldEditForm(new URLSearchParams([
    ["confirm", "save-field"],
    ["expected_revision", "3"],
    ["section", "puzzle"],
    ["field", "info.links"],
    ["label", ""],
    ["href", "wiki:Ethos"],
    ["label", "Related"],
    ["href", "https://example.org/related"],
    ["label", ""],
    ["href", ""]
  ]));
  assert.deepEqual(linkForm.items, [
    { href: "wiki:Ethos" },
    { href: "https://example.org/related", label: "Related" }
  ]);

  assert.throws(
    () => parseFieldEditForm(new URLSearchParams([
      ["confirm", "save-field"],
      ["section", "puzzle"],
      ["field", "info.links"],
      ["label", "Orphan"],
      ["href", ""]
    ])),
    DraftFieldError
  );

  const cleared = applyDraftFieldValue(withCitations, {
    section: "puzzle", field: "info.citations"
  }, []);
  assert.equal(cleared.info, "String info.");

  const listForm = parseFieldEditForm(new URLSearchParams([
    ["confirm", "save-field"],
    ["expected_revision", "3"],
    ["section", "puzzle"],
    ["field", "info.citations"],
    ["title", "First"],
    ["author", "Ada"],
    ["publisher", ""],
    ["year", "2020"],
    ["pages", ""],
    ["url", "https://example.org/a"],
    ["title", ""],
    ["author", ""],
    ["publisher", ""],
    ["year", ""],
    ["pages", ""],
    ["url", ""]
  ]));
  assert.deepEqual(listForm.items, [
    { title: "First", author: "Ada", year: "2020", url: "https://example.org/a" }
  ]);

  assert.throws(
    () => parseFieldEditForm(new URLSearchParams([
      ["confirm", "save-field"],
      ["section", "puzzle"],
      ["field", "info.citations"],
      ["title", ""],
      ["author", "Ada"]
    ])),
    DraftFieldError
  );

  const publishedCited = {
    ...published,
    info: {
      text: "Published info.",
      citations: [{ title: "Published source" }]
    }
  };
  const revertedCitations = applyDraftFieldEdit({
    ...document,
    info: { text: "String info.", citations: [{ title: "Draft source" }] }
  }, {
    isRevertField: true,
    confirm: "revert-field",
    section: "puzzle",
    field: "info.citations"
  }, { publishedDocument: publishedCited });
  assert.deepEqual(revertedCitations.info.citations, [{ title: "Published source" }]);

  const introLinks = applyDraftFieldValue(document, {
    section: "learning", field: "links"
  }, [{ href: "https://example.org/handout", label: "Handout" }]);
  assert.deepEqual(introLinks.learningIntroduction.links, [
    { href: "https://example.org/handout", label: "Handout" }
  ]);
  assert.equal(introLinks.learningIntroduction.sources, undefined);

  const decodedLesson = applyDraftFieldValue(document, {
    section: "learning", field: "content.text"
  }, "# Title\\n\\n## Section\\nBody.");
  assert.equal(
    decodedLesson.learningIntroduction.content.text,
    "# Title\n\n## Section\nBody."
  );

  const credited = applyDraftFieldValue(document, {
    section: "learning", field: "credit"
  }, "By Jane Doe, with assistance from Gemini 3.1 Pro");
  assert.equal(
    credited.learningIntroduction.credit,
    "By Jane Doe, with assistance from Gemini 3.1 Pro"
  );

  const clearedSummary = applyDraftFieldValue(document, {
    section: "learning", field: "summary"
  }, "");
  assert.equal(clearedSummary.learningIntroduction.summary, undefined);

  const clearedTitle = applyDraftFieldValue(document, {
    section: "learning", field: "title"
  }, "   ");
  assert.equal(clearedTitle.learningIntroduction.title, undefined);

  const leftoverPublished = {
    ...published,
    learningIntroduction: {
      requirement: "optional",
      title: "Intro",
      content: { text: "Body." },
      sources: [{ label: "Handout", href: "https://example.org/handout" }]
    }
  };
  const revertedIntroLinks = applyDraftFieldEdit({
    ...document,
    learningIntroduction: {
      requirement: "optional",
      title: "Intro",
      content: { text: "Body." },
      links: [{ href: "https://example.org/other" }]
    }
  }, {
    isRevertField: true,
    confirm: "revert-field",
    section: "learning",
    field: "links"
  }, { publishedDocument: leftoverPublished });
  assert.deepEqual(revertedIntroLinks.learningIntroduction.links, [
    { href: "https://example.org/handout", label: "Handout" }
  ]);
  assert.equal(revertedIntroLinks.learningIntroduction.sources, undefined);

  const editedNote = applyDraftFieldValue({
    ...document,
    info: {
      text: "String info.",
      link: "wiki:Ethos",
      extraLink: "https://example.org/extra"
    }
  }, {
    section: "puzzle", field: "info.text"
  }, "Updated note.");
  assert.deepEqual(editedNote.info, {
    text: "Updated note.",
    link: "wiki:Ethos",
    extraLink: "https://example.org/extra"
  });

  const titleOnly = applyDraftFieldValue({
    ...document,
    info: { text: "String info.", link: "wiki:Ethos" }
  }, {
    section: "puzzle", field: "title"
  }, "New title");
  assert.equal(titleOnly.title, "New title");
  assert.deepEqual(titleOnly.info, { text: "String info.", link: "wiki:Ethos" });

  const clusterFact = applyDraftFieldValue(document, {
    section: "cluster", id: "alpha", field: "fact"
  }, "Edited fact.");
  assert.equal(clusterFact.clusters[0].fact, "Edited fact.");

  assert.throws(
    () => applyDraftFieldValue(document, { section: "cluster", id: "missing", field: "fact" }, "x"),
    DraftFieldError
  );
  assert.throws(
    () => applyDraftFieldValue(document, { section: "puzzle", field: "bogus" }, "x"),
    DraftFieldError
  );

  const reverted = applyDraftFieldEdit(document, {
    isRevertField: true,
    confirm: "revert-field",
    section: "cluster",
    id: "alpha",
    field: "fact"
  }, { publishedDocument: published });
  assert.equal(reverted.clusters[0].fact, "Published fact.");
  assert.equal(document.clusters[0].fact, "Alpha fact.");

  assert.throws(
    () => applyDraftFieldEdit(document, {
      isRevertField: true,
      confirm: "revert-field",
      section: "puzzle",
      field: "title"
    }, { publishedDocument: null }),
    DraftFieldError
  );

  const levelForm = parseFieldEditForm(new URLSearchParams({
    confirm: "save-field",
    expected_revision: "1",
    section: "puzzle",
    field: "classification",
    category: "Science",
    tags: "book, usage",
    level: "advanced"
  }));
  assert.equal(levelForm.classification.level, "advanced");
  assert.deepEqual(levelForm.classification.tags, ["book", "usage"]);
  const leveled = applyDraftFieldValue({
    ...document,
    category: "Science",
    tags: ["old"],
    level: "intermediate"
  }, levelForm, "");
  assert.equal(leveled.level, "advanced");
  assert.deepEqual(leveled.tags, ["book", "usage"]);
  assert.equal(leveled.category, "Science");
  const clearedLevel = applyDraftFieldValue(leveled, {
    section: "puzzle",
    field: "classification",
    classification: { ...levelForm.classification, level: "", tags: [] }
  }, "");
  assert.equal(clearedLevel.level, undefined);
  assert.equal(clearedLevel.tags, undefined);
  assert.throws(
    () => applyDraftFieldValue(document, {
      section: "puzzle",
      field: "classification",
      classification: {
        category: "Science",
        categories: [],
        subcategories: {},
        tags: [],
        relatedEntries: [],
        level: "expert"
      }
    }, ""),
    /level must be one of/
  );

  const form = parseFieldEditForm(new URLSearchParams({
    confirm: "save-field",
    expected_revision: "3",
    section: "puzzle",
    field: "title",
    value: "Hi"
  }));
  assert.equal(form.isSaveField, true);
  assert.equal(form.expectedRevision, 3);

  let saved = null;
  await persistDraftFieldEdit({
    draft: { document, revision: 3 },
    form,
    saveDraft: ({ document: next, expectedRevision }) => {
      saved = { document: next, expectedRevision };
    }
  });
  assert.equal(saved.expectedRevision, 3);
  assert.equal(saved.document.title, "Hi");
  assert.equal(saved.document.provenance, undefined);
  assert.equal(document.title, "Old title");

  let batchSaved = null;
  await persistDraftWorkingCopy({
    draft: { document, revision: 3 },
    expectedRevision: 3,
    params: new URLSearchParams([
      ["confirm", "save-working-copy"],
      ["expected_revision", "3"],
      ["c0.section", "puzzle"],
      ["c0.field", "title"],
      ["c0.value", "Batch title"],
      ["c1.section", "cluster"],
      ["c1.id", "alpha"],
      ["c1.field", "fact"],
      ["c1.value", "Batch fact."]
    ]),
    saveDraft: ({ document: next, expectedRevision }) => {
      batchSaved = { document: next, expectedRevision };
    }
  });
  assert.equal(batchSaved.expectedRevision, 3);
  assert.equal(batchSaved.document.title, "Batch title");
  assert.equal(batchSaved.document.clusters[0].fact, "Batch fact.");
  assert.equal(batchSaved.document.clusters[0].name, "Alpha");

  // The working-copy form submits every rendered copy control. Clearing an
  // optional lesson summary must remove its property rather than storing
  // `summary: ""`, which the strict draft schema correctly rejects.
  let clearedLessonSummary = null;
  await persistDraftWorkingCopy({
    draft: { document, revision: 3 },
    expectedRevision: 3,
    params: new URLSearchParams([
      ["confirm", "save-working-copy"],
      ["expected_revision", "3"],
      ["c0.section", "learning"],
      ["c0.field", "summary"],
      ["c0.value", ""]
    ]),
    saveDraft: ({ document: next }) => {
      clearedLessonSummary = next;
    }
  });
  assert.equal(clearedLessonSummary.learningIntroduction.summary, undefined);

  let renamedBatch = null;
  await persistDraftWorkingCopy({
    draft: {
      document: { ...document, category: "Geography", categories: ["Geography"] },
      revision: 3
    },
    categoryRegistry: {
      "Physical Geography": { slug: "geography", previousTitles: ["Geography"] }
    },
    expectedRevision: 3,
    params: new URLSearchParams(),
    saveDraft: ({ document: next }) => {
      renamedBatch = next;
    }
  });
  assert.equal(renamedBatch.category, "geography");
  assert.deepEqual(renamedBatch.categories, ["geography"]);

  let migratedSave = null;
  await persistDraftFieldEdit({
    draft: {
      document: {
        ...document,
        info: { text: "String info.", link: "wiki:Ethos", seeAlso: ["wiki:Pathos"] }
      },
      revision: 3
    },
    form,
    saveDraft: ({ document: next, expectedRevision }) => {
      migratedSave = { document: next, expectedRevision };
    }
  });
  assert.deepEqual(migratedSave.document.info, {
    text: "String info.",
    links: [{ href: "wiki:Ethos" }, { href: "wiki:Pathos" }]
  });
  assert.equal(migratedSave.document.info.link, undefined);
  assert.equal(migratedSave.document.info.seeAlso, undefined);

  let canonicalSave = null;
  const legacyDocument = {
    id: "canonical-save-fixture",
    title: "Canonical save",
    info: { text: "Note.", link: "wiki:Ethos", extraLink: "wiki:Pathos" }
  };
  const canonicalResult = await persistDraftCanonicalForm({
    draft: { document: legacyDocument, revision: 2 },
    expectedRevision: 2,
    saveDraft: ({ document: next, expectedRevision }) => {
      canonicalSave = { document: next, expectedRevision };
      return { revision: 3 };
    }
  });
  assert.equal(canonicalResult.unchanged, false);
  assert.deepEqual(canonicalSave.document.info, {
    text: "Note.",
    links: [{ href: "wiki:Ethos" }, { href: "wiki:Pathos" }]
  });

  const unchanged = await persistDraftCanonicalForm({
    draft: { document: canonicalSave.document, revision: 3 },
    expectedRevision: 3,
    saveDraft: () => {
      throw new Error("should not save unchanged canonical document");
    }
  });
  assert.equal(unchanged.unchanged, true);

  await assert.rejects(
    () => persistDraftFieldEdit({
      draft: { document, revision: 3 },
      form: { ...form, expectedRevision: 1 },
      saveDraft: () => {
        throw new Error("Draft revision conflict: expected 1, current revision is 3");
      }
    }),
    /revision conflict/i
  );

  // Provenance isn't a copy field any more: provenance-mcp's editor posts
  // its own field, applied on Save through /api/edit (provenanceEditService.js).
  assert.throws(
    () => applyDraftFieldValue(document, { section: "provenance", field: "editor" }, ""),
    /Unknown section: provenance/
  );

  // Board flags and layout settings are set in the layout view's cards
  // only; this form has no board section.
  assert.throws(
    () => applyDraftFieldValue(document, { section: "board", field: "bridgePreconnect", value: "true" }, "true"),
    /Unknown section: board/
  );

  // Linked Ghost / companion article fields on learningIntroduction:
  let withArticle = applyDraftFieldValue(
    { ...document, learningIntroduction: { requirement: "required", content: { text: "Short intro." } } },
    { section: "learning", field: "article.url" },
    "https://essays.example.org/companion/"
  );
  withArticle = applyDraftFieldValue(
    withArticle,
    { section: "learning", field: "article.title" },
    "Companion Essay"
  );
  withArticle = applyDraftFieldValue(
    withArticle,
    { section: "learning", field: "article.estimatedMinutes" },
    "16"
  );
  assert.deepEqual(withArticle.learningIntroduction.article, {
    url: "https://essays.example.org/companion/",
    title: "Companion Essay",
    estimatedMinutes: 16
  });
  // Clearing embedded content.text when an article is present drops content
  // cleanly and steps "required" down to "recommended".
  const clearedEmbedded = applyDraftFieldValue(
    withArticle,
    { section: "learning", field: "content.text" },
    ""
  );
  assert.equal(clearedEmbedded.learningIntroduction.content, undefined);
  assert.equal(clearedEmbedded.learningIntroduction.requirement, "recommended");
  assert.equal(
    clearedEmbedded.learningIntroduction.article.url,
    "https://essays.example.org/companion/"
  );
  assert.throws(
    () => applyDraftFieldValue(withArticle, { section: "learning", field: "article.estimatedMinutes" }, "abc"),
    DraftFieldError
  );
}
