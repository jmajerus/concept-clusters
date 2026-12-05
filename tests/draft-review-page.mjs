import assert from "node:assert/strict";
import {
  renderDraftListPage,
  renderDraftPage as renderDraftPageRaw,
  renderPendingCreditPublishPage,
  renderPuzzleReviewIssuesPage
} from "../modules/draftReviewPage.js";
import { listMergedCategoryRegistry } from "../modules/authoringMcpTaxonomy.js";
import { SAVE_TO_CANONICALIZE_FLAG_ID } from "../modules/authoredPuzzleDocument.js";
import { CATEGORIES } from "../puzzles/categories.js";
import { citationStatusesFrom } from "../modules/citationSourceStatus.js";

export const name = "draft review page: content rendering and GitHub snapshot badges";

// draftReviewPage.js requires categoryRegistry explicitly -- no git-only
// default, since in the authoring environment D1 is the upstream source of
// truth and a silent fallback would just defer the same bug it was fixed to
// catch. Most of this file's tests don't exercise category rendering at
// all, so this wrapper makes the git registry an explicit, deliberate test
// input once here rather than repeating it at every unrelated call site;
// tests that need a live D1-only registry override it per call (see below).
function renderDraftPage(draft, options = {}) {
  return renderDraftPageRaw(draft, { categoryRegistry: CATEGORIES, ...options });
}

const baseDraft = {
  draftId: "review-fixture",
  puzzleId: "review-fixture",
  title: "Review Fixture",
  revision: 1,
  status: "draft",
  updatedAt: "2026-08-15T00:00:00.000Z",
  validation: null,
  document: {
    id: "review-fixture",
    title: "Review Fixture",
    category: "Science",
    clusters: [
      { id: "alpha", name: "Alpha", color: "teal", fact: "Alpha fact.", terms: ["a", "b", "c"], seeds: ["a", "b"] }
    ],
    bridges: []
  }
};

export async function run() {
  // A provenance-only edit: the field-level diff is empty by design, so the
  // page has to learn about it from its own flag. Before this, the page said
  // "No changes from the published puzzle" over a real edit and -- worse --
  // treated the draft as already in authoring play, withholding Publish so
  // the edit could not leave the working copy.
  const emptyPublishedDiff = {
    total: 0,
    counts: { changed: 0, added: 0, removed: 0 },
    fields: {},
    clusters: { added: [], removed: [], changed: {} },
    bridges: { added: [], removed: [], changed: {} },
    lenses: { added: [], removed: [], changed: {} }
  };
  const provenanceOnlyDraft = {
    ...baseDraft,
    validation: { valid: true },
    d1Published: true,
    publishedDiff: emptyPublishedDiff
  };
  const withoutProvenanceEdit = renderDraftPage({
    ...provenanceOnlyDraft,
    provenanceDiffersFromPublished: false
  });
  assert.match(withoutProvenanceEdit, /No changes from the published puzzle/);
  // The button is always rendered; canPublish controls the disabled
  // attribute, so that is what has to be asserted.
  assert.match(
    withoutProvenanceEdit,
    /name="confirm" value="publish" disabled/,
    "an unchanged working copy is already in authoring play, so Publish is disabled"
  );

  const withProvenanceEdit = renderDraftPage({
    ...provenanceOnlyDraft,
    provenanceDiffersFromPublished: true
  });
  assert.doesNotMatch(withProvenanceEdit, /No changes from the published puzzle/);
  assert.match(withProvenanceEdit, /1 change from the published puzzle/);
  assert.match(withProvenanceEdit, /provenance changed/);
  assert.match(
    withProvenanceEdit,
    /name="confirm" value="publish">/,
    "a provenance-only edit must still be publishable"
  );
  assert.doesNotMatch(
    withProvenanceEdit,
    /name="confirm" value="publish" disabled/,
    "Publish must not be withheld when only provenance changed"
  );
  assert.doesNotMatch(withProvenanceEdit, /name="show_as_revised"/);

  // The draft page says which saves still owe credit and offers Replay now;
  // a replayed row is not pending, and the outcome is shown after a replay.
  const deferred = (stampId, reason) => ({
    stampId, clientName: "codex", capturedAt: "2026-12-05T00:00:00.000Z", deferred: { reason, creditWorthy: true, frame: {} }
  });
  const pendingPage = renderDraftPage({
    ...provenanceOnlyDraft,
    assistanceStamps: [deferred("s1", "unreachable"), deferred("s2", "unreachable"), { stampId: "r1", replayOf: "s2" }],
    replayedNotice: "The provenance service still can't be reached; nothing changed. It is retried hourly."
  });
  assert.match(pendingPage, /Provenance pending: 1 save to this draft \(from codex\) not credited yet/);
  assert.match(pendingPage, /name="confirm" value="replay-deferred-stamps"[\s\S]*?Replay now/);
  assert.match(pendingPage, /role="status">The provenance service still can&#39;t be reached/);
  const settledPage = renderDraftPage({
    ...provenanceOnlyDraft,
    assistanceStamps: [deferred("s1", "unreachable"), { stampId: "r1", replayOf: "s1" }]
  });
  assert.doesNotMatch(settledPage, /Provenance pending|Replay now/);

  // Publishing while credit is pending asks once, carrying the form (and an
  // earlier acknowledgement) forward; it never refuses.
  const warning = renderPendingCreditPublishPage({
    draftId: "review-fixture",
    pending: { count: 1, reasons: ["unidentified"], clients: ["codex"], since: null },
    params: new URLSearchParams([["confirm", "publish"], ["acknowledge_open_proposals", "1"], ["acknowledge_pending_credit", "0"]])
  });
  assert.match(warning, /didn&#39;t recognize the client/);
  assert.match(warning, /name="acknowledge_open_proposals" value="1"/);
  assert.equal(warning.match(/name="acknowledge_pending_credit"/g).length, 1);
  assert.match(warning, /name="acknowledge_pending_credit" value="1"[\s\S]*Publish anyway/);

  // The rename form is gated on the server's own liveness answer, not on the
  // page's publication flags: a withdrawn row or a git-only id is live to the
  // rename POST, so offering the form for one would guarantee a 409.
  assert.match(
    renderDraftPage({ ...baseDraft }),
    /name="new_id"/,
    "a never-published draft can still be renamed"
  );
  assert.doesNotMatch(
    renderDraftPage({ ...baseDraft, puzzleIdIsLive: true }),
    /name="new_id"/,
    "a live id offers no rename field"
  );
  assert.match(
    renderDraftPage({ ...baseDraft, puzzleIdIsLive: true }),
    /has been published, so other/
  );

  const withdrawnDetail = renderDraftPage({ ...baseDraft, puzzleIdIsLive: true, d1Withdrawn: true });
  assert.match(withdrawnDetail, /even after unpublishing/);
  assert.match(withdrawnDetail, /requires a migration/);
  assert.doesNotMatch(withdrawnDetail, /Unpublish it/);

  // A withdrawn id is still spoken for, so a shadow over one keeps its badge
  // rather than being collapsed into "withdrawn".
  const withdrawnShadowRow = renderDraftListPage([{
    id: "withdrawn-shadow",
    title: "Withdrawn shadow",
    category: "Science",
    hasWorkingCopy: true,
    withdrawn: true,
    shadowsPublished: true
  }], { variant: "local" });
  assert.match(withdrawnShadowRow, /badge">withdrawn<\/span>\s*<span class="badge badge-warn"[^>]*>shadow</);

  const pendingReviewList = renderDraftListPage([
    { id: "two-reviews", title: "Two reviews", category: "Science", hasWorkingCopy: true, published: true, pendingReviewCount: 2 },
    { id: "one-review", title: "One review", category: "Science", hasWorkingCopy: true, published: true, pendingReviewCount: 1 },
    { id: "no-review", title: "No review", category: "Science", hasWorkingCopy: true, published: true }
  ], { variant: "local" });
  assert.match(pendingReviewList, />2 reviews pending</);
  assert.match(pendingReviewList, />review pending</);
  assert.match(pendingReviewList, /data-puzzle-id="no-review"[^>]*data-review-pending="0"/);
  assert.match(pendingReviewList, /data-puzzle-id="two-reviews"[^>]*data-review-pending="1"/);
  assert.match(pendingReviewList, /value="review"> Review pending/);

  // Credit pending: a save whose stamp still waits on provenance-mcp is
  // flagged and filterable, never hidden or blocked.
  const creditList = renderDraftListPage([
    { id: "down", title: "Down", category: "Science", hasWorkingCopy: true,
      provenancePending: { count: 2, reasons: ["unreachable"], clients: ["codex"], since: null } },
    { id: "unknown", title: "Unknown", category: "Science", hasWorkingCopy: true,
      provenancePending: { count: 1, reasons: ["unidentified"], clients: ["<odd>"], since: null } },
    { id: "fine", title: "Fine", category: "Science", hasWorkingCopy: true }
  ], { variant: "local" });
  assert.match(creditList, /data-puzzle-id="down"[^>]*data-credit-pending="1"/);
  assert.match(creditList, /data-puzzle-id="fine"[^>]*data-credit-pending="0"/);
  assert.match(creditList, /title="Provenance pending: 2 saves to this puzzle or its extended lesson \(from codex\)[^"]*">credit pending</);
  assert.match(creditList, />credit: name client</);
  assert.match(creditList, /&lt;odd&gt;/);
  assert.doesNotMatch(creditList, /<odd>/);
  assert.match(creditList, /value="credit"> Credit pending/);
  assert.match(creditList, /scope === "credit" && creditPending/);

  // A shadow reads the same diff marks as an edit, so the summary has to say
  // what they mean here, and the list badges the row that is otherwise
  // indistinguishable from a legitimate working copy.
  const shadowPage = renderDraftPage({
    ...baseDraft,
    shadowsPublished: true,
    publishedDiff: {
      total: 4,
      counts: { changed: 1, added: 0, removed: 3 },
      fields: {},
      clusters: { added: [], removed: [], changed: {} },
      bridges: { added: [], removed: [], changed: {} },
      lenses: { added: [], removed: [{ id: "gone" }], changed: {} }
    }
  });
  assert.match(shadowPage, /was not opened from the published puzzle/);
  assert.match(shadowPage, /not an edit history/);
  assert.doesNotMatch(shadowPage, /4 changes from the published puzzle/);

  // No GitHub snapshot: omit the production badge rather than claiming
  // the puzzle is not in GitHub. D1 `submitted` is not a visible status.
  const draftPage = renderDraftPage({ ...baseDraft, inCurrentBundle: null });
  assert.doesNotMatch(draftPage, /live in this Worker/);
  assert.doesNotMatch(draftPage, /not yet visible in this Worker/);
  assert.doesNotMatch(draftPage, /in GitHub snapshot/);
  assert.doesNotMatch(draftPage, /class="badge">submitted</);
  assert.match(draftPage, /value="publish"/);
  // Publishing sends the saved working copy; the page asks first when its
  // working-copy form has unsaved edits.
  assert.match(draftPage, /<form method="post" action="[^"]+" data-publish-guard>/);
  assert.match(draftPage, /form\[data-publish-guard\]/);
  assert.doesNotMatch(draftPage, /value="unpublish"/);
  assert.doesNotMatch(draftPage, /value="revert-published"/);
  assert.match(draftPage, /value="delete-draft"/);
  assert.match(draftPage, /badge-warn">working copy</);
  // Board flags and layout settings live in the layout view's cards only,
  // so this page has no second set of controls to fall out of step.
  for (const label of [/Board experiments/, /Bridge pre-connect/, /Lens flow trace/, /Lens reveal cue/,
    /<label>Free-term strip/, /<label>Board size/]) {
    assert.doesNotMatch(draftPage, label);
  }
  assert.doesNotMatch(draftPage, /badge-ok">published</);
  const publishedNoticeList = renderDraftListPage([{ ...baseDraft }], {
    notice: {
      kind: "puzzle",
      id: "review-fixture",
      revision: 2,
      cued: true
    }
  });
  assert.match(publishedNoticeList, /<h1>Puzzles<\/h1>/);
  assert.match(publishedNoticeList, /role="status"/);
  assert.match(publishedNoticeList, /Published.*review-fixture[\s\S]*D1 revision 2/);
  assert.match(publishedNoticeList, /Cued for the next freeze/);
  assert.match(publishedNoticeList, /Public play reads the published D1 snapshot/);
  assert.match(publishedNoticeList, /30-second cache window/);
  assert.doesNotMatch(publishedNoticeList, /git-bundled production player is unchanged/);
  assert.doesNotMatch(publishedNoticeList, /<h1>Published<\/h1>/);
  const cuedNoticeList = renderDraftListPage([{ ...baseDraft }], {
    notice: {
      kind: "puzzle",
      id: "review-fixture",
      revision: 2,
      action: "cued",
      cued: true
    }
  });
  assert.match(cuedNoticeList, /Cued[\s\S]*review-fixture[\s\S]*D1 revision 2/);
  assert.doesNotMatch(cuedNoticeList, /<strong>Published<\/strong>/);
  const publishedNoticeEditor = renderDraftPage({ ...baseDraft }, {
    notice: { kind: "puzzle", id: "review-fixture", revision: 2 }
  });
  assert.match(publishedNoticeEditor, /role="status"/);
  assert.match(publishedNoticeEditor, /Published[\s\S]*review-fixture[\s\S]*D1 revision 2/);
  const freezePage = renderDraftPage({
    ...baseDraft,
    d1Published: true,
    readyForFreeze: true,
    freezeAdd: true
  });
  assert.match(freezePage, /badge-ok">published</);
  assert.match(freezePage, /add on next freeze/);
  assert.doesNotMatch(freezePage, /badge-warn">working copy</);
  assert.match(freezePage, />Clear freeze cue</);
  const reviewPage = renderDraftPage({ ...baseDraft, d1Published: true, cuedForFreeze: false });
  assert.match(reviewPage, /badge-ok">published</);
  assert.match(reviewPage, />not cued for freeze</);
  assert.match(reviewPage, />Cue for freeze</);
  const cuedPage = renderDraftPage({
    ...baseDraft,
    d1Published: true,
    cuedForFreeze: true
  });
  assert.match(cuedPage, />cued for freeze</);
  assert.doesNotMatch(cuedPage, />not cued for freeze</);
  assert.doesNotMatch(freezePage, /value="revert-published"/);
  assert.match(freezePage, /value="unpublish"/);
  assert.match(freezePage, /value="publish" disabled/);

  // Subcategory assignment shows as an at-a-glance badge (title, not raw
  // id) next to category/tags, not as a static line mixed in with
  // genuinely immutable fields -- and a changed assignment gets the same
  // "was:" diff callout category/tags/large already get.
  const subcategoryPage = renderDraftPage({
    ...baseDraft,
    document: { ...baseDraft.document, subcategories: { Biology: "foundations" } },
    publishedDiff: {
      fields: {
        subcategories: { before: { Biology: "genomics" }, after: { Biology: "foundations" } }
      }
    }
  });
  assert.match(subcategoryPage, /<span class="badge[^"]*">Biology: Foundations<\/span>/);
  assert.doesNotMatch(subcategoryPage, /field-label">subcategories:/,
    "no leftover static subcategories line outside the badge/editor");
  assert.match(subcategoryPage, /<p class="diff-was">was: Biology: Genomics<\/p>/);

  const levelPage = renderDraftPage({
    ...baseDraft,
    document: { ...baseDraft.document, level: "advanced", tags: ["book"] },
    publishedDiff: {
      fields: {
        level: { before: "intermediate", after: "advanced" }
      }
    }
  });
  assert.match(levelPage, /<span class="badge[^"]*">Advanced<\/span>/);
  assert.match(levelPage, /<option value="advanced" selected>Advanced<\/option>/);
  assert.match(levelPage, /<p class="diff-was">was: intermediate<\/p>/);
  assert.match(levelPage, /name="c\d+\.level"/);
  const unsetLevelPage = renderDraftPage(baseDraft);
  assert.match(unsetLevelPage, /<option value="" selected>Unset<\/option>/);
  assert.doesNotMatch(unsetLevelPage, /<span class="badge[^"]*">Advanced<\/span>/);

  // A puzzle authored with only `categories` (array), no singular `category`
  // -- a legitimate shape per categoriesForPuzzle(). The primary <select>
  // used to match document.category directly, so nothing matched, the
  // browser silently defaulted to the first alphabetical <option>
  // ("Anthropology"), and because every field on this page saves together
  // in one shared form, ANY save (even one touching an unrelated field)
  // would submit that wrong default and silently overwrite the real
  // category. primaryCategoryForPuzzle must be what both the accent badge
  // and the <select> resolve against.
  const categoriesOnlyPage = renderDraftPage({
    ...baseDraft,
    document: { ...baseDraft.document, category: undefined, categories: ["Biology"] }
  });
  assert.match(categoriesOnlyPage, /<span class="badge badge-accent">Biology<\/span>/);
  assert.match(categoriesOnlyPage, /<option value="Biology" selected>Biology<\/option>/);
  assert.doesNotMatch(categoriesOnlyPage, /<option value="Anthropology" selected>/);

  // A category or subcategory created through D1 authoring and not yet
  // frozen into git is invisible to the static CATEGORIES import used by
  // default -- threading a live merged registry through must make it
  // selectable and show its subcategory dropdown with the real title, not
  // just a raw id.
  const liveCategoryRegistry = {
    Ethnobotany: { subcategories: { "plant-lore": { title: "Plant Lore" } } }
  };
  const liveRegistryPage = renderDraftPage({
    ...baseDraft,
    document: {
      ...baseDraft.document,
      category: "Ethnobotany",
      subcategories: { Ethnobotany: "plant-lore" }
    }
  }, { categoryRegistry: liveCategoryRegistry });
  assert.match(liveRegistryPage, /<option value="Ethnobotany" selected>Ethnobotany<\/option>/);
  assert.match(liveRegistryPage, /Ethnobotany subcategory/);
  assert.match(liveRegistryPage, /<option value="plant-lore" selected>Plant Lore<\/option>/);

  // Secondary categories are checkboxes (a native <select multiple> could
  // not be deselected by a plain click), the primary's box is disabled, and
  // every category with subcategories gets a selector -- only the ones for
  // unselected categories are hidden and disabled, so the client element
  // can reveal them live when the primary or a secondary changes.
  const liveRegistryWithTwo = {
    ...liveCategoryRegistry,
    Meteorology: { subcategories: { climatology: { title: "Climatology" } } }
  };
  const twoRegistryPage = renderDraftPage({
    ...baseDraft,
    document: {
      ...baseDraft.document,
      category: "Ethnobotany",
      categories: ["Ethnobotany"],
      subcategories: { Ethnobotany: "plant-lore" }
    }
  }, { categoryRegistry: liveRegistryWithTwo });
  assert.match(twoRegistryPage, /<classification-editor>/);
  assert.match(twoRegistryPage, /type="checkbox" name="c\d+\.categories" value="Ethnobotany" disabled data-secondary-category/);
  assert.match(twoRegistryPage, /type="checkbox" name="c\d+\.categories" value="Meteorology" data-secondary-category/);
  assert.doesNotMatch(twoRegistryPage, /<select[^>]*multiple/);
  assert.match(twoRegistryPage, /<label data-subcategory-for="Ethnobotany">Ethnobotany subcategory <select[^>]*name="c\d+\.subcategoryId">/);
  assert.match(twoRegistryPage, /<label data-subcategory-for="Meteorology" hidden>Meteorology subcategory <select[^>]*name="c\d+\.subcategoryId" disabled>/);
  assert.match(twoRegistryPage, /name="c\d+\.subcategoryCategory" value="Meteorology" disabled>/);

  // The live admin registry is D1-only when a content-document adapter is
  // present. A published category document is selectable even with no puzzle
  // membership; a category draft is visible to authoring reads but must not
  // become a new puzzle classification choice.
  const d1CategoryRegistry = listMergedCategoryRegistry({
    contentService: null,
    includeGit: false,
    publishedCategories: [{
      id: "botany",
      document: {
        id: "botany",
        title: "Botany",
        subcategories: { horticulture: { title: "Horticulture" } }
      }
    }],
    categoryDrafts: [{
      id: "draft-only",
      document: {
        id: "draft-only",
        title: "Draft Only",
        subcategories: { provisional: { title: "Provisional" } }
      }
    }]
  });
  const d1List = renderDraftListPage([], {
    variant: "local",
    categoryRegistry: d1CategoryRegistry
  });
  assert.match(d1List, /<option value="Botany"><\/option>/);
  assert.doesNotMatch(d1List, /<option value="Draft Only"><\/option>/);
  const d1Page = renderDraftPage({
    ...baseDraft,
    document: {
      ...baseDraft.document,
      category: "botany",
      subcategories: { botany: "horticulture" }
    }
  }, { categoryRegistry: d1CategoryRegistry });
  assert.match(d1Page, /<option value="Botany" selected>Botany<\/option>/);
  assert.match(d1Page, /Botany subcategory/);
  assert.match(d1Page, /<option value="horticulture" selected>Horticulture<\/option>/);
  assert.doesNotMatch(d1Page, /value="Draft Only"/);

  // Existing unresolved assignments remain editable/preservable, but do not
  // make the unresolved category or subcategory an available new choice.
  const unresolvedPage = renderDraftPage({
    ...baseDraft,
    document: {
      ...baseDraft.document,
      category: "zoology",
      subcategories: { zoology: "field-biology" }
    }
  }, { categoryRegistry: d1CategoryRegistry });
  assert.match(unresolvedPage, /<option value="zoology" selected>zoology \(not registered\)<\/option>/);
  assert.match(unresolvedPage, /<option value="field-biology" selected>field-biology \(not registered\)<\/option>/);
  assert.match(liveRegistryPage, /<span class="badge[^"]*">Ethnobotany: Plant Lore<\/span>/);

  const identicalPlay = renderDraftPage({
    ...baseDraft,
    d1Published: true,
    validation: { valid: true, errors: [], flags: [] },
    publishedDiff: {
      total: 0,
      counts: { changed: 0, added: 0, removed: 0 },
      fields: {},
      clusters: { added: [], removed: [], changed: {} },
      bridges: { added: [], removed: [], changed: {} },
      lenses: { added: [], removed: [], changed: {} }
    }
  });
  assert.match(identicalPlay, /No changes from the published puzzle/);
  assert.match(identicalPlay, /value="publish" disabled/);
  assert.doesNotMatch(identicalPlay, /value="revert-published"/);
  assert.match(identicalPlay, /value="unpublish"/);
  assert.match(identicalPlay, /published D1 snapshot/);

  const seededReview = renderDraftPage({
    ...baseDraft,
    openedFromPublished: true,
    d1Published: true,
    validation: { valid: true, errors: [], flags: [] },
    publishedDiff: {
      total: 1,
      counts: { changed: 1, added: 0, removed: 0 },
      fields: {},
      clusters: { added: [], removed: [], changed: {} },
      bridges: { added: [], removed: [], changed: {} },
      lenses: { added: [], removed: [], changed: {} }
    }
  });
  assert.match(seededReview, /value="discard-review"/);
  assert.match(seededReview, /Discard review deletes the working copy/);
  assert.doesNotMatch(seededReview, /value="revert-published"/);
  assert.doesNotMatch(seededReview, /value="revert-working-copy"/);

  const baselineReview = renderDraftPage({
    ...baseDraft,
    hasReviewBaseline: true,
    workingCopyHistoryCount: 2,
    d1Published: true,
    validation: { valid: true, errors: [], flags: [] },
    publishedDiff: {
      total: 1,
      counts: { changed: 1, added: 0, removed: 0 },
      fields: {},
      clusters: { added: [], removed: [], changed: {} },
      bridges: { added: [], removed: [], changed: {} },
      lenses: { added: [], removed: [], changed: {} }
    }
  });
  assert.match(baselineReview, /value="undo-review"/);

  const choicePage = renderDraftPage({
    ...baseDraft,
    openedFromPublished: true,
    hasReviewBaseline: true,
    reviewBasePublishedRevision: 4,
    currentPublishedRevision: 5,
    workingCopyHistoryCount: 2,
    d1Published: true,
    validation: { valid: true, errors: [], flags: [] },
    publishedDiff: {
      total: 1,
      counts: { changed: 1, added: 0, removed: 0 },
      fields: {},
      clusters: { added: [], removed: [], changed: {} },
      bridges: { added: [], removed: [], changed: {} },
      lenses: { added: [], removed: [], changed: {} }
    },
    reviewAnchorDocument: { ...baseDraft.document, title: "Later publication" },
    reviewBaseSnapshots: { 4: baseDraft.document },
    reviewCandidates: [{
      id: 9,
      eventType: "proposed",
      basePublishedRevision: 4,
      clientSystem: "Codex gpt-5.4",
      comments: "The fact was broader than the cluster.",
      proposal: {
        ...baseDraft.document,
        clusters: [{
          ...baseDraft.document.clusters[0],
          fact: "A sharper alpha fact."
        }]
      }
    }, {
      id: 10,
      eventType: "proposed",
      basePublishedRevision: 4,
      clientSystem: "Claude Code",
      comments: "Added a lesson.",
      proposal: {
        ...baseDraft.document,
        learningIntroduction: {
          requirement: "recommended",
          credit: "Claude",
          content: { text: "Start with the alpha fact." }
        }
      }
    }]
  });
  assert.match(choicePage, /Codex gpt-5.4/);
  assert.match(choicePage, /A sharper alpha fact/);
  assert.match(choicePage, /The fact was broader than the cluster/);
  assert.match(choicePage, /value="accept-review"/);
  assert.match(choicePage, /name="proposal_id" value="9"/);
  assert.match(choicePage, /value="reject-review"/);
  assert.match(choicePage, /Pending proposals/);
  assert.match(choicePage, /pending changes to the working copy/);
  assert.match(choicePage, /value="publish"/);
  assert.doesNotMatch(choicePage, /title: Review Fixture/);
  assert.doesNotMatch(choicePage, /different published revision/);
  const stackedChoice = renderDraftPage({
    ...baseDraft,
    validation: { valid: true, errors: [], flags: [] },
    reviewCandidates: [{
      id: 3,
      eventType: "proposed",
      proposal: {
        envelope: "review-patch",
        baseDraftRevision: 1,
        stacksOn: null,
        changes: [{
          path: "clusters[alpha].fact",
          op: "replace",
          before: "Alpha fact.",
          after: "From the first review."
        }]
      }
    }, {
      id: 4,
      eventType: "proposed",
      proposal: {
        envelope: "review-patch",
        baseDraftRevision: 1,
        stacksOn: 3,
        changes: [{
          path: "clusters[alpha].fact",
          op: "replace",
          before: "From the first review.",
          after: "From the stacked review."
        }]
      }
    }]
  });
  assert.match(stackedChoice, /name="proposal_id" value="3"/);
  assert.match(stackedChoice, /Accept that proposal before this one/);
  assert.match(stackedChoice, /From the stacked review/);
  const stackedCards = stackedChoice.split('class="review-candidate"').slice(1);
  assert.match(stackedCards[0], /value="accept-review"/);
  assert.doesNotMatch(stackedCards[1], /value="accept-review"/);
  assert.match(stackedCards[1], /value="reject-review"/);
  const localReviewChoice = renderDraftPage({
    ...baseDraft,
    validation: { valid: true, errors: [], flags: [] },
    reviewCandidates: [{
      id: 9,
      eventType: "proposed",
      proposal: baseDraft.document
    }]
  }, { variant: "local" });
  assert.match(localReviewChoice, /Pending proposals/);
  assert.match(localReviewChoice, /class="play-button secondary" href="\/\?puzzle=review-fixture" target="_blank" rel="noopener"/);
  assert.match(localReviewChoice, /class="play-button" href="\/\?puzzle=review-fixture&amp;play&amp;proposal=9" target="_blank" rel="noopener">Play</);
  assert.match(localReviewChoice, /Play opens one proposal in a new tab and leaves the working copy as it is/);
  assert.doesNotMatch(choicePage, /proposal=9/);
  assert.doesNotMatch(choicePage, /Open board/);
  assert.doesNotMatch(choicePage, /value="discard-review"/);
  assert.doesNotMatch(choicePage, /value="undo-review"/);
  assert.doesNotMatch(choicePage, /value="delete-draft"/);
  assert.match(choicePage, /Start with the alpha fact/);
  assert.doesNotMatch(choicePage, /name="lesson_from"/);
  assert.doesNotMatch(choicePage, /value="publish-review"/);
  assert.doesNotMatch(baselineReview, /value="discard-review"/);
  assert.doesNotMatch(baselineReview, /value="revert-published"/);

  const discardedChronicle = renderPuzzleReviewIssuesPage({
    draft: { draftId: "review-fixture", title: "Review Fixture", document: { title: "Review Fixture" } },
    chronicleOnly: true,
    publishedSnapshots: { 4: baseDraft.document },
    events: [{
      id: 1,
      reviewerKind: "human",
      reviewedAt: "2026-09-27T00:00:00.000Z",
      eventType: "rejected",
      issueId: null,
      comments: null,
      outcome: null,
      draftRevision: 2,
      basePublishedRevision: 4,
      proposal: {
        ...baseDraft.document,
        clusters: [{
          ...baseDraft.document.clusters[0],
          fact: "Rewritten fact."
        }]
      }
    }]
  });
  assert.match(discardedChronicle, /Rejected proposal kept against published revision 4/);
  assert.match(discardedChronicle, /working copy was discarded/);
  assert.doesNotMatch(discardedChronicle, /value="review-issue"/);

  const dirtyPlay = renderDraftPage({
    ...baseDraft,
    d1Published: true,
    validation: { valid: true, errors: [], flags: [] },
    publishedDiff: {
      total: 2,
      counts: { changed: 2, added: 0, removed: 0 },
      fields: {},
      clusters: { added: [], removed: [], changed: {} },
      bridges: { added: [], removed: [], changed: {} },
      lenses: { added: [], removed: [], changed: {} }
    }
  });
  assert.match(dirtyPlay, /value="publish">Publish/);
  assert.doesNotMatch(dirtyPlay, /value="publish" disabled/);
  assert.doesNotMatch(dirtyPlay, /name="show_as_revised"/);
  const revisedOffer = renderDraftPage({
    ...baseDraft,
    d1Published: true,
    playerTextDiffersFromPublished: true,
    firstPublishedAt: "2020-01-15T00:00:00.000Z",
    validation: { valid: true, errors: [], flags: [] },
    publishedDiff: {
      total: 2,
      counts: { changed: 2, added: 0, removed: 0 },
      fields: {},
      clusters: { added: [], removed: [], changed: {} },
      bridges: { added: [], removed: [], changed: {} },
      lenses: { added: [], removed: [], changed: {} }
    }
  });
  assert.match(revisedOffer, /name="show_as_revised" value="1"/);
  assert.match(revisedOffer, /Show “Revised .+” on the lesson/);
  assert.doesNotMatch(revisedOffer, /name="show_as_revised"[^>]*checked/);
  const sameMonthOffer = renderDraftPage({
    ...baseDraft,
    d1Published: true,
    playerTextDiffersFromPublished: true,
    firstPublishedAt: new Date().toISOString(),
    validation: { valid: true, errors: [], flags: [] },
    publishedDiff: {
      total: 2,
      counts: { changed: 2, added: 0, removed: 0 },
      fields: {},
      clusters: { added: [], removed: [], changed: {} },
      bridges: { added: [], removed: [], changed: {} },
      lenses: { added: [], removed: [], changed: {} }
    }
  });
  assert.doesNotMatch(sameMonthOffer, /name="show_as_revised"/);
  const shelfLessonChoice = renderDraftPage({
    ...baseDraft,
    d1Published: true,
    validation: { valid: true, errors: [], flags: [] },
    firstPublishedAt: "2020-01-15T00:00:00.000Z",
    reviewAnchorDocument: baseDraft.document,
    reviewCandidates: [{
      id: 1,
      eventType: "proposed",
      proposal: { ...baseDraft.document, category: "Math" }
    }, {
      id: 2,
      eventType: "proposed",
      proposal: {
        ...baseDraft.document,
        learningIntroduction: {
          requirement: "optional",
          content: { text: "A new lesson." }
        }
      }
    }]
  });
  assert.match(shelfLessonChoice, /value="accept-review"/);
  assert.match(shelfLessonChoice, /A new lesson/);
  assert.doesNotMatch(shelfLessonChoice, /name="lesson_from"/);
  assert.match(dirtyPlay, /value="revert-published"/);
  assert.match(dirtyPlay, /value="unpublish"/);
  assert.match(dirtyPlay, /Revert to published restores the last D1 published document/);

  const withHistory = renderDraftPage({
    ...baseDraft,
    workingCopyHistoryCount: 2
  });
  assert.match(withHistory, /value="revert-working-copy"/);
  assert.match(withHistory, /Revert to last working copy restores the previous save/);
  assert.doesNotMatch(draftPage, /value="revert-working-copy"/);

  // GitHub snapshot is a dedicated field, not D1 `submitted`.
  const livePage = renderDraftPage({
    ...baseDraft,
    status: "submitted",
    inGithubProduction: true
  });
  assert.match(livePage, /in GitHub snapshot/);
  assert.doesNotMatch(livePage, /class="badge">submitted</);
  assert.doesNotMatch(livePage, /live in this Worker/);

  const stalePage = renderDraftPage({
    ...baseDraft,
    status: "submitted",
    d1Published: true,
    cuedForFreeze: false,
    inGithubProduction: false
  });
  assert.match(stalePage, /not in GitHub snapshot/);
  assert.match(stalePage, /badge-ok">published</, "D1 publication is independent of GitHub membership");
  assert.match(stalePage, />not cued for freeze</, "publication is independent of the freeze cue");
  assert.doesNotMatch(stalePage, />in GitHub snapshot</);
  assert.doesNotMatch(stalePage, /not yet visible in this Worker/);

  const listPage = renderDraftListPage([
    { ...baseDraft, inCurrentBundle: null },
    {
      ...baseDraft,
      draftId: "review-fixture-2",
      status: "submitted",
      inGithubProduction: false,
      categories: ["Science", "Biology", "Chemistry"],
      subcategories: { Biology: "foundations" }
    }
  ]);
  assert.match(listPage, /not in GitHub snapshot/);
  assert.match(listPage, /data-github="0"/);
  assert.match(listPage, />GitHub snapshot</);
  assert.doesNotMatch(listPage, /value="refresh-github-production"/);
  assert.doesNotMatch(listPage, />Live</);
  assert.doesNotMatch(listPage, /class="badge">submitted</);
  assert.match(listPage, /<h2>Science<\/h2>/);
  assert.match(listPage, /<th>Secondary categories<\/th>/);
  assert.match(listPage, /<td>Biology, Chemistry<\/td>/,
    "secondary categories listed as titles, primary excluded");
  assert.match(listPage, /data-filter="[^"]*Chemistry[^"]*"/,
    "secondary categories take part in the filter");
  assert.match(listPage, /<th>Subcategories<\/th>/);
  assert.match(listPage, /Biology: Foundations/);
  assert.match(listPage, /placeholder="Title, id, category, or subcategory"/);
  const hostedList = renderDraftListPage([baseDraft], {
    existingPuzzles: [{ id: "energy-flow", title: "Energy Flow" }]
  });
  assert.doesNotMatch(hostedList, /New puzzle/);
  assert.doesNotMatch(hostedList, /create-draft/);
  assert.doesNotMatch(hostedList, /Open existing puzzle/);
  assert.match(hostedList, /<h1>Puzzles<\/h1>/);
  assert.match(hostedList, /Working copies/);
  assert.match(hostedList, /value="modified"> Modified/);
  assert.match(hostedList, /value="cued"> Cued/);
  assert.match(hostedList, /value="published"> Published only/);
  assert.match(hostedList, /value="drafts"> Not in GitHub/);
  assert.match(hostedList, /By category/);
  assert.match(hostedList, /value="recent"/);
  assert.match(hostedList, /id="corpus-by-recent"/);
  assert.match(hostedList, /puzzle-corpus-search/);
  assert.match(hostedList, /href="\/admin"/);
  assert.match(hostedList, /href="\/admin\/catalogues"/);
  assert.doesNotMatch(hostedList, />Layouts</, "the Layouts column is local-only");
  assert.doesNotMatch(hostedList, /Layouts to fix/);

  // Layouts column: one chip per mode, coloured by who saved it, labelled
  // with how the board uses it; a mode with nothing saved is "–".
  const layoutList = renderDraftListPage([{
    ...baseDraft,
    savedLayout: {
      schemaVersion: 1,
      modes: {
        graph: { fixed: false, source: "auto", nodes: {} },
        star: { nodes: {} }
      }
    }
  }, {
    ...baseDraft,
    draftId: "review-fixture-3",
    savedLayout: {
      schemaVersion: 1,
      modes: { graph: { nodes: {} }, star: { source: "auto", nodes: {} }, sets: { nodes: {} } }
    }
  }], { variant: "local" });
  assert.match(layoutList, />Layouts<\/th>/);
  assert.match(layoutList, /value="layouts"> Layout work/);
  assert.match(layoutList, /data-layout-mode="graph" data-layout-source="auto" data-layout-use="hint"[^>]*>G hint</);
  assert.match(layoutList, /data-layout-mode="star" data-layout-source="author" data-layout-use="fixed"[^>]*>S fixed</,
    "Star layouts are always fixed");
  assert.match(layoutList, /data-layout-mode="sets" data-layout-source="none"[^>]*>C –</);
  assert.match(layoutList, /data-layout-mode="graph" data-layout-source="author" data-layout-use="fixed"[^>]*>G fixed</,
    "a layout saved without the flag is fixed");
  assert.match(layoutList, /data-layout-mode="star" data-layout-source="auto"[^>]*>S fixed</);
  assert.match(layoutList, /data-draft-id="review-fixture-3"[^>]*data-layout-fix="0"/, "every mode saved and sound");
  assert.match(layoutList, /data-draft-id="review-fixture"[^>]*data-layout-fix="1"/, "Circle unsaved");
  assert.doesNotMatch(layoutList, /data-layout-repair/);

  // A chip needing repair is marked "!", with the reason in its tooltip:
  // saved defects, a hint's defective starting point, or an outdated layout
  // (whose saved metrics no longer apply, so staleness alone is reported).
  const repairList = renderDraftListPage([{
    ...baseDraft,
    savedLayout: {
      schemaVersion: 1,
      modes: {
        graph: { nodes: {} },
        star: { nodes: {} },
        sets: { fixed: false, nodes: {} }
      }
    },
    layoutAttention: {
      graph: { fixed: true, stale: false, defects: { lineCrossings: 1, total: 1 } },
      star: { fixed: true, stale: true, defects: { edgeNodeIntersections: 2, total: 2 } },
      sets: { fixed: false, stale: false, defects: { lineCircleIntersections: 2, total: 2 } }
    }
  }], { variant: "local" });
  assert.match(repairList, /data-layout-mode="graph"[^>]*data-layout-repair="1" title="Graph: saved by an author, fixed positions\. Needs repair: 1 line crossing when saved">G fixed !</);
  assert.match(repairList, /data-layout-mode="star"[^>]*data-layout-repair="1" title="Star: [^"]*changed since it was saved; players get it adapted, unchecked">S fixed !</);
  assert.doesNotMatch(repairList, /lines? through (a pill|pills)/, "an outdated layout's saved metrics are not reported");
  assert.match(repairList, /data-layout-mode="sets"[^>]*title="Circle: [^"]*saved starting point had 2 lines through circles; players get a fresh search from it">C hint !</);
  assert.match(repairList, /class="badge layout-chip layout-chip-author layout-chip-repair"/);
  assert.match(repairList, /data-layout-fix="1"/);

  // The automatic layout pass's marker, and Layout work: a mode to fix, a
  // pass still to come or failed, or a finished pass whose layouts are not
  // published yet. Publishing ends the last; a published row with a mode to
  // fix stays.
  const sound = {
    schemaVersion: 1,
    modes: { graph: { nodes: {} }, star: { nodes: {} }, sets: { nodes: {} } }
  };
  const autoRow = (draftId, autoLayout, extra = {}) => ({ ...baseDraft, draftId, savedLayout: sound, autoLayout, ...extra });
  const autoList = renderDraftListPage([
    autoRow("auto-done", { state: "done", at: "2026-10-17T12:00:00Z", defects: { graph: 0, sets: 2, star: null } }),
    autoRow("auto-pending", { state: "pending", expectedAt: "2026-10-17T12:05:00Z" }),
    autoRow("auto-running", { state: "running", since: "2026-10-17T12:01:00Z" }),
    autoRow("auto-failed", { state: "failed", at: "2026-10-17T12:02:00Z", error: "browserType.launch: no browser" }),
    autoRow("auto-published", { state: "done", at: "2026-10-17T12:00:00Z" }, { d1Published: true, unpublishedChangeDomains: [] }),
    autoRow("auto-unpublished-layout", { state: "done", at: "2026-10-17T12:00:00Z" }, { d1Published: true, unpublishedChangeDomains: ["layout"] }),
    autoRow("no-auto", null)
  ], { variant: "local" });
  const rowOf = draftId => autoList.match(new RegExp(`<tr[^>]*data-draft-id="${draftId}"[\\s\\S]*?</tr>`))[0];
  assert.match(rowOf("auto-done"), /data-auto-layout="done" title="Automatic layout pass finished 2026-10-17 12:00 UTC on the current board: Graph clean, Circle 2 problems, Star kept">auto ✓</);
  assert.match(rowOf("auto-pending"), /data-auto-layout="pending"[^>]*>auto …</);
  assert.match(rowOf("auto-running"), /data-auto-layout="running"[^>]*>auto ▶</);
  assert.match(rowOf("auto-failed"), /data-auto-layout="failed" title="[^"]*browserType\.launch: no browser[^"]*">auto ✗</);
  assert.doesNotMatch(rowOf("no-auto"), /data-auto-layout/);
  for (const draftId of ["auto-done", "auto-pending", "auto-running", "auto-failed", "auto-unpublished-layout"]) {
    assert.match(rowOf(draftId), /data-layout-fix="0" data-layout-work="1"/, `${draftId} is layout work`);
  }
  assert.match(rowOf("auto-published"), /data-layout-work="0"/, "a published, reviewed board leaves Layout work");
  assert.match(rowOf("no-auto"), /data-layout-work="0"/);
  const publishedWithIssue = renderDraftListPage([
    autoRow("issue", { state: "done", at: "2026-10-17T12:00:00Z" }, {
      d1Published: true,
      unpublishedChangeDomains: [],
      savedLayout: { schemaVersion: 1, modes: { graph: { nodes: {} } } }
    })
  ], { variant: "local" });
  assert.match(publishedWithIssue, /data-layout-fix="1" data-layout-work="1"/, "published with a mode still to fix stays");
  const freezeList = renderDraftListPage([{
    ...baseDraft,
    d1Published: true,
    readyForFreeze: true,
    freezeAdd: true
  }]);
  assert.match(freezeList, /badge-ok">published</);
  assert.match(freezeList, /add on next freeze/);
  assert.doesNotMatch(freezeList, /badge-ok">authoring play/);

  const stacked = renderDraftListPage([{
    ...baseDraft,
    hasWorkingCopy: true,
    published: true,
    d1Published: true,
    status: "published",
    inCurrentBundle: true,
    cuedForFreeze: false
  }]);
  assert.match(stacked, /badge-ok">published</);
  assert.match(stacked, />not cued for freeze</);
  assert.doesNotMatch(stacked, /badge-warn">working copy</);
  assert.match(stacked, /data-has-draft="1"/);
  assert.match(stacked, /data-working-copy="0"/);
  assert.match(stacked, /data-modified="1"/, "an uncued publication is modified since the last freeze");
  assert.match(stacked, /data-cued="0"/);

  // An unchanged copy and a freeze-only update do not imply unpublished edits.
  assert.doesNotMatch(stacked, /badge-warn">unpublished changes</);
  const pending = renderDraftListPage([{
    ...baseDraft, published: true, unpublishedChanges: true,
    unpublishedChangeDomains: ["content", "classification", "pedagogy", "lesson", "administration", "provenance", "layout"], gitSeedCue: true
  }]);
  assert.match(pending, /<th>Unpublished Changes<\/th>/);
  assert.doesNotMatch(pending, /badge-warn">unpublished changes</);
  for (const domain of ["content", "classification", "pedagogy", "lesson", "administration", "provenance", "layout"]) {
    assert.match(pending, new RegExp(`data-change-domain="${domain}"`));
  }
  assert.match(pending, /data-unpublished-changes="1"/);
  assert.match(pending, /data-modified="0"/, "private edits are independent of freeze status");
  assert.match(pending, /value="unpublished"> Unpublished changes/);
  for (const flags of [{ published: false }, { published: true, withdrawn: true }]) {
    const inactive = renderDraftListPage([{
      ...baseDraft, ...flags, unpublishedChanges: true, unpublishedChangeDomains: ["content"]
    }]);
    assert.doesNotMatch(inactive, /badge-warn">unpublished changes</);
    assert.match(inactive, /data-unpublished-changes="0"/);
    assert.doesNotMatch(inactive, /data-change-domain=/);
  }

  const withdrawnCorpus = renderDraftListPage([
    { id: "withdrawn-copy", draftId: "withdrawn-copy", published: true, withdrawn: true },
    { id: "withdrawn-only", hasWorkingCopy: false, published: true, withdrawn: true },
    { id: "live-only", hasWorkingCopy: false, published: true }
  ]);
  assert.match(withdrawnCorpus, /data-puzzle-id="withdrawn-copy"[^>]*data-working-copy="1"[^>]*data-published-live="0"/);
  assert.match(withdrawnCorpus, /data-puzzle-id="withdrawn-only"[^>]*data-has-draft="0"[^>]*data-published-live="0"/);
  const publishedGroup = withdrawnCorpus.match(/<h2>Published only<\/h2>[\s\S]*?<\/section>/)[0];
  assert.match(publishedGroup, /live-only/);
  assert.doesNotMatch(publishedGroup, /withdrawn-only/);
  assert.match(withdrawnCorpus.split('id="corpus-by-recent"')[1], /withdrawn-only/,
    "withdrawn rows without a copy remain accessible in Recent under All");

  // The four states a row can be in for the Modified / Cued scopes.
  const scopeAttrs = item => {
    const html = renderDraftListPage([{ ...baseDraft, ...item }]);
    return [/data-modified="(\d)"/, /data-cued="(\d)"/].map(re => html.match(re)[1]).join("");
  };
  assert.equal(scopeAttrs({ published: true, d1Published: true, status: "published", gitSeedCue: true, cuedForFreeze: false }), "00",
    "a published row with no pending freeze badge is what the last Freeze shipped: neither");
  assert.equal(scopeAttrs({ published: true, d1Published: true, status: "published", gitSeedCue: false, cuedForFreeze: true }), "11",
    "cued is modified");
  assert.equal(scopeAttrs({ published: true, d1Published: true, status: "published", freezeAdd: true, cuedForFreeze: true }), "11",
    "new to git is cued and modified");
  assert.equal(scopeAttrs({ hasWorkingCopy: true, published: false, status: "draft" }), "10",
    "a working copy not yet published is modified, not cued");
  assert.equal(scopeAttrs({ published: true, d1Published: true, withdrawn: true, cuedForFreeze: true }), "10",
    "a withdrawn working copy is unpublished and modified, but not cued");
  assert.doesNotMatch(stacked, /this draft is in this checkout/);
  assert.doesNotMatch(stacked, /badge-ok">authoring play/);
  assert.doesNotMatch(stacked, />Checkout</);
  assert.doesNotMatch(stacked, /class="badge">published</);

  const recentList = renderDraftListPage([
    {
      ...baseDraft,
      draftId: "older-work",
      title: "Older work",
      updatedAt: "2026-06-01T00:00:00.000Z"
    },
    {
      ...baseDraft,
      draftId: "newer-work",
      title: "Newer work",
      updatedAt: "2026-08-28T00:00:00.000Z"
    }
  ]);
  const recentHtml = recentList.split('id="corpus-by-recent"')[1] || "";
  const newerAt = recentHtml.indexOf("newer-work");
  const olderAt = recentHtml.indexOf("older-work");
  assert.ok(newerAt >= 0 && olderAt > newerAt, "Recent view lists newer working copies first");

  // Content itself still renders as expected -- the badge logic is
  // additive, not a replacement for the existing formatted view.
  assert.match(draftPage, /Alpha fact\./);
  assert.match(draftPage, /Raw document JSON/);

  // Symmetry flags render as their own non-blocking section, separate from
  // (and additive to) pass/fail validation -- present only when there's
  // something to flag.
  const flaggedPage = renderDraftPage({
    ...baseDraft,
    validation: {
      valid: true,
      errors: [],
      flags: [{ id: "uniform-partition", message: "All 4 clusters have exactly 5 terms." }]
    }
  });
  assert.match(flaggedPage, /1 authoring flag/);
  assert.match(flaggedPage, /All 4 clusters have exactly 5 terms\./);
  assert.match(flaggedPage, /✓ Last validation passed\./);
  assert.match(draftPage, /<h2>Actions<\/h2>/);
  assert.match(draftPage, /href="\/admin"/);
  assert.match(draftPage, /value="publish"/);
  assert.match(draftPage, /value="publish" disabled/);
  assert.doesNotMatch(draftPage, /Export to player/);
  assert.doesNotMatch(draftPage, /value="open-pull-request"/);
  assert.doesNotMatch(flaggedPage, /value="publish" disabled/);
  assert.doesNotMatch(flaggedPage, /Export to player/);
  assert.doesNotMatch(flaggedPage, /Install in this checkout/);
  assert.doesNotMatch(flaggedPage, /class="play-button"/);
  assert.doesNotMatch(flaggedPage, /install-and-play/);
  assert.match(flaggedPage, /no git checkout/);

  const unflaggedPage = renderDraftPage({
    ...baseDraft,
    validation: { valid: true, errors: [], flags: [] }
  });
  assert.doesNotMatch(unflaggedPage, /authoring flag/);

  // An MCP-visible flag (no pageOnly stamp) renders with no badge --
  // flaggedPage above already covers this via uniform-partition.
  assert.doesNotMatch(flaggedPage, /page-only/);

  // A page-only structural observation (stamped by withUserOnlyFlags/
  // authoring-worker.ts before it reaches renderDraftPage) lives in a
  // closed, neutral disclosure rather than looking like a warning.
  const pageOnlyFlagPage = renderDraftPage({
    ...baseDraft,
    validation: {
      valid: true,
      errors: [],
      flags: [{
        id: "uniform-bridge-relation-kind",
        message: "All 3 bridges use relationKind \"contrast\".",
        pageOnly: true
      }]
    }
  });
  assert.match(pageOnlyFlagPage, /<details class="structural-notes">/);
  assert.match(pageOnlyFlagPage, /Structural note \(1\)/);
  assert.match(pageOnlyFlagPage, /All 3 bridges use relationKind &quot;contrast&quot;\./);
  assert.match(pageOnlyFlagPage, /not validation failures or MCP flags/);

  // Mixed list: only the pageOnly one gets the badge.
  const mixedFlagsPage = renderDraftPage({
    ...baseDraft,
    validation: {
      valid: true,
      errors: [],
      flags: [
        { id: "uniform-partition", message: "All 4 clusters have exactly 5 terms." },
        { id: "uniform-bridge-relation-kind", message: "All 3 bridges use relationKind \"contrast\".", pageOnly: true }
      ]
    }
  });
  assert.match(mixedFlagsPage, /1 authoring flag/);
  assert.match(mixedFlagsPage, /Structural note \(1\)/);

  const canonicalFlagPage = renderDraftPage({
    ...baseDraft,
    validation: {
      valid: true,
      errors: [],
      flags: [{
        id: SAVE_TO_CANONICALIZE_FLAG_ID,
        message: "Save it to persist the current schema."
      }]
    }
  });
  assert.match(canonicalFlagPage, /Save it to persist the current schema/);
  assert.match(canonicalFlagPage, /confirm" value="save-canonical-form"/);
  assert.match(canonicalFlagPage, />Save canonical form</);

  // Local checkout copy: Worker/PR wording stays the hosted default.
  const localList = renderDraftListPage(
    [{ ...baseDraft, status: "installed", inCurrentBundle: true }],
    { variant: "local" }
  );
  assert.match(localList, /Publish makes the D1 snapshot available to public play/);
  assert.match(localList, /joined with the last freeze patch/);
  assert.match(localList, /Refresh from GitHub on Admin/);
  assert.match(localList, /Show <strong>Working copies<\/strong>/);
  assert.match(localList, /value="drafts"/);
  assert.match(localList, /data-working-copy="1"/);
  assert.match(localList, /data-has-draft="1"/);
  assert.match(localList, /value="refresh-github-production"/);
  assert.match(localList, /GitHub snapshot column is empty until you fetch origin/);
  assert.doesNotMatch(localList, /this draft is in this checkout/);
  assert.doesNotMatch(localList, />Checkout</);
  assert.match(localList, />GitHub snapshot</);
  assert.doesNotMatch(localList, />Live</);
  assert.match(localList, />Play</);
  assert.match(localList, /New puzzle/);
  assert.doesNotMatch(localList, /Open existing puzzle/);
  assert.match(localList, /href="\/admin\/catalogues"/);
  assert.match(localList, /confirm" value="create-draft"/);
  assert.doesNotMatch(localList, /confirm" value="open-existing-draft"/);
  assert.match(localList, /Create and open board/);
  assert.match(localList, /href="\/\?puzzle=review-fixture&amp;play"/);
  assert.match(localList, /href="\/\?puzzle=review-fixture&amp;author=layout"/);
  assert.match(localList, />Layout</);
  assert.doesNotMatch(localList, /live in this Worker/);
  assert.doesNotMatch(localList, /asks GitHub/);

  const localPage = renderDraftPage(
    { ...baseDraft, status: "installed", inCurrentBundle: true, validation: { valid: true, errors: [], flags: [] } },
    { variant: "local" }
  );
  assert.match(localPage, /badge-warn">working copy</);
  assert.doesNotMatch(localPage, /this draft is in this checkout/);
  assert.doesNotMatch(localPage, />installed</);
  assert.match(localPage, /✓ Validation passed\./);
  assert.doesNotMatch(localPage, /Install in this checkout/);
  assert.doesNotMatch(localPage, /value="install-checkout"/);
  assert.match(localPage, /Open board/);
  assert.doesNotMatch(localPage, /<a href="\/\?puzzle=review-fixture">Open board<\/a>/);
  assert.match(localPage, /\/admin\/catalogues/);
  assert.match(localPage, /class="play-button secondary" href="\/\?puzzle=review-fixture" target="_blank" rel="noopener"/);
  assert.match(localPage, /class="play-button" href="\/\?puzzle=review-fixture&amp;play"/);
  assert.match(localPage, /class="play-button secondary" href="\/\?puzzle=review-fixture&amp;author=layout" target="_blank" rel="noopener" data-draft-preview aria-disabled="true">Layout</,
    "Layout opens the working copy's layout view in a new tab, gated like Play");
  assert.doesNotMatch(localPage, /install-and-play/);
  assert.doesNotMatch(localPage, /value="open-pull-request"/);
  assert.doesNotMatch(localPage, /Export to player/);
  assert.match(localPage, /value="publish"/);
  assert.doesNotMatch(localPage, /value="publish" disabled/);
  assert.doesNotMatch(localPage, /value="revert-published"/);
  assert.doesNotMatch(localPage, /value="unpublish"/);
  assert.match(localPage, /value="delete-draft"/);
  assert.match(localPage, /Freeze on/);
  assert.doesNotMatch(localPage, /Update export/);
  assert.doesNotMatch(localPage, /live in this Worker/);
  assert.doesNotMatch(localPage, /Last validation passed/);
  assert.doesNotMatch(localPage, /no git checkout/);
  assert.doesNotMatch(localPage, /Uninstall leftover checkout files/);

  const localNeedsInstall = renderDraftPage(
    { ...baseDraft, validation: { valid: true, errors: [], flags: [] } },
    { variant: "local" }
  );
  assert.match(localNeedsInstall, /class="play-button" href="\/\?puzzle=review-fixture&amp;play"/);
  assert.doesNotMatch(localNeedsInstall, /install-and-play/);

  const localWorking = renderDraftPage(
    { ...baseDraft, inCurrentBundle: null },
    { variant: "local" }
  );
  assert.match(localWorking, /badge-warn">working copy</);
  assert.doesNotMatch(localWorking, /this draft is in this checkout/);
  assert.doesNotMatch(localWorking, /this draft is not in this checkout/);
  assert.doesNotMatch(localWorking, /badge-ok">published</);

  // Stored drafts are the simplified format: cluster ids as strings and
  // idealTerms as { clusterId: term }. JSON-LD is interchange-only.
  const simplifiedPage = renderDraftPage({
    ...baseDraft,
    document: {
      id: "rhetorical-appeals",
      title: "Rhetorical appeals",
      category: "Language Arts",
      clusters: [
        { id: "ethos", name: "Ethos", color: "teal", fact: "Ethos fact.", seeds: ["character"], terms: ["character"] },
        { id: "pathos", name: "Pathos", color: "blue", fact: "Pathos fact.", seeds: ["emotion"], terms: ["emotion"] },
        { id: "logos", name: "Logos", color: "amber", fact: "Logos fact.", seeds: ["reasoning"], terms: ["reasoning"] }
      ],
      bridges: [{
        term: "artistic proofs",
        clusters: ["ethos", "pathos", "logos"],
        fact: "The three artistic proofs.",
        relationKind: "foundation",
        idealTerms: { ethos: "character", pathos: "emotion", logos: "reasoning" }
      }]
    }
  });
  assert.doesNotMatch(simplifiedPage, /\[object Object\]/);
  assert.match(simplifiedPage, /connects: Ethos ↔ Pathos ↔ Logos/);
  assert.match(simplifiedPage, /Ethos: <strong>character<\/strong>/);
  assert.match(simplifiedPage, /Pathos: <strong>emotion<\/strong>/);
  assert.match(simplifiedPage, /Logos: <strong>reasoning<\/strong>/);
  assert.doesNotMatch(simplifiedPage, /termRole|Term role|Save term role/);

  // Puzzle drafts no longer ship via Export / Install; Freeze is on Admin.
  assert.doesNotMatch(draftPage, /Replace the published puzzle/);
  assert.doesNotMatch(draftPage, /name="replace"/);
  assert.doesNotMatch(draftPage, /already published/);

  const publishedPage = renderDraftPage({
    ...baseDraft,
    alreadyPublished: true,
    d1Published: true,
    lastAgentReviewedAt: "2026-09-08T12:00:00.000Z",
    lastHumanReviewedAt: "2026-09-09T12:00:00.000Z",
    reviewEvents: [{
      reviewerKind: "human",
      reviewedAt: "2026-09-09T12:00:00.000Z",
      issueId: null,
      eventType: "review",
      comments: "Keep the revised bridge wording.",
      outcome: null,
      draftRevision: null,
      guidance: null
    }],
    reviewIssues: [{
      issueId: "issue-source-check",
      status: "open",
      openedAt: "2026-09-10T12:00:00.000Z",
      openedBy: "agent",
      summary: "Verify the primary source.",
      lastActivityAt: "2026-09-10T12:00:00.000Z",
      events: []
    }],
    validation: { valid: true, errors: [], flags: [] }
  });
  assert.doesNotMatch(publishedPage, /already published/);
  assert.doesNotMatch(publishedPage, /Open a pull request/);
  assert.doesNotMatch(publishedPage, /name="replace"/);
  assert.doesNotMatch(publishedPage, /Export to player/);
  assert.doesNotMatch(publishedPage, /Replace the published puzzle/);
  assert.match(publishedPage, /Agent review: 2026-09-08T12:00:00.000Z/);
  assert.match(publishedPage, /Human review: 2026-09-09T12:00:00.000Z/);
  assert.match(publishedPage, /Review issues/);
  assert.match(publishedPage, /\/admin\/drafts\/review-fixture\/review-issues/);
  assert.doesNotMatch(publishedPage, /issue-source-check/);
  const issuePage = renderPuzzleReviewIssuesPage({
    draft: { ...baseDraft, document: baseDraft.document },
    issues: [{
      issueId: "issue-26e7ca85-2f10-49d4-8264-4485a7f7f2bf",
      number: 1,
      status: "open",
      openedAt: "2026-09-10T12:00:00.000Z",
      openedBy: "agent",
      summary: "Verify the primary source.",
      lastActivityAt: "2026-09-10T12:00:00.000Z",
      events: [{
        reviewerKind: "agent",
        clientSystem: "Cursor (Grok 4.7)",
        clientName: "cursor-vscode",
        reviewedAt: "2026-09-10T12:00:00.000Z",
        eventType: "open",
        comments: "Verify the primary source."
      }]
    }],
    events: [{ reviewerKind: "human", reviewedAt: "2026-09-09T12:00:00.000Z", issueId: null, eventType: "review", outcome: "changed", comments: "Keep the revised bridge wording." }],
    lastAgentReviewedAt: "2026-09-08T12:00:00.000Z",
    lastHumanReviewedAt: "2026-09-09T12:00:00.000Z"
  });
  assert.match(issuePage, /Open a new issue/);
  assert.match(issuePage, /Issue 1/);
  assert.match(issuePage, /opened by Cursor \(Grok 4\.7\)/);
  assert.match(issuePage, /<strong>Cursor \(Grok 4\.7\)<\/strong>/);
  assert.doesNotMatch(issuePage, /<strong>agent<\/strong>/);
  assert.match(issuePage, /Verify the primary source/);
  assert.match(issuePage, /name="issue_id" value="1"/);
  assert.doesNotMatch(issuePage, /issue-26e7ca85-2f10-49d4-8264-4485a7f7f2bf/);
  assert.match(issuePage, /Mark resolved/);
  assert.match(issuePage, /Mark reviewed by human/);

  const historyPage = renderPuzzleReviewIssuesPage({
    draft: { draftId: "review-fixture", title: "Review Fixture", document: { title: "Review Fixture" } },
    events: [
      { id: 9, reviewerKind: "human", reviewedAt: "2026-10-02T02:48:32.869Z", issueId: null, eventType: "rejected", comments: null, outcome: null, sourceEventId: 4, basePublishedRevision: 7, proposal: { ...baseDraft.document, clusters: [{ ...baseDraft.document.clusters[0], fact: "Losing fact." }] } },
      { id: 4, reviewerKind: "agent", reviewedAt: "2026-10-01T11:00:00.000Z", issueId: null, eventType: "proposed", comments: "Rival rewrite notes.", outcome: null, clientSystem: "codex" },
      { id: 7, reviewerKind: "agent", reviewedAt: "2026-10-01T15:02:30.229Z", issueId: null, eventType: "review", outcome: "changed", draftRevision: 26, comments: "Later pass." },
      { id: 8, reviewerKind: "human", reviewedAt: "2026-10-02T02:48:32.869Z", issueId: null, eventType: "accepted", comments: null, outcome: null, publishedRevision: 8, sourceEventId: 5 },
      { id: 6, reviewerKind: "agent", reviewedAt: "2026-10-01T13:26:11.071Z", issueId: null, eventType: "review", outcome: "changed", draftRevision: 8, comments: "Earlier pass." },
      { id: 5, reviewerKind: "agent", reviewedAt: "2026-10-01T12:00:00.000Z", issueId: null, eventType: "proposed", comments: "Tightened the cluster facts.", outcome: null, clientSystem: "claude-code" }
    ],
    publishedSnapshots: {
      7: baseDraft.document,
      8: { ...baseDraft.document, clusters: [{ ...baseDraft.document.clusters[0], fact: "Winning fact." }] }
    }
  });
  const earlierPass = historyPage.indexOf("Earlier pass.");
  const laterPass = historyPage.indexOf("Later pass.");
  const acceptedAt = historyPage.indexOf("2026-10-02T02:48:32.869Z · accepted");
  const rejectedAt = historyPage.indexOf("2026-10-02T02:48:32.869Z · rejected");
  assert.ok(earlierPass > -1 && laterPass > earlierPass);
  assert.ok(acceptedAt > laterPass);
  assert.ok(rejectedAt > acceptedAt);
  assert.doesNotMatch(historyPage, /· proposed/);
  assert.match(historyPage, /Tightened the cluster facts\./);
  assert.match(historyPage, /Rival rewrite notes\./);
  assert.match(historyPage, /Not chosen: .*proposal was published as revision 8\./);
  assert.doesNotMatch(historyPage, /kept against published revision 7/);
  assert.match(historyPage, /Changes from published revision 7: 1 changed/);
  assert.match(historyPage, /Winning fact\./);
  assert.match(historyPage, /Proposed changes to published revision 7: 1 changed/);
  assert.match(historyPage, /Losing fact\./);
  const unidentifiedHistory = renderPuzzleReviewIssuesPage({
    draft: { draftId: "review-fixture", title: "Review Fixture", document: { title: "Review Fixture" } },
    events: [
      {
        id: 2,
        reviewerKind: "human",
        reviewedAt: "2026-10-22T10:11:07.265Z",
        issueId: null,
        eventType: "accepted",
        sourceEventId: 1
      },
      {
        id: 1,
        reviewerKind: "agent",
        reviewedAt: "2026-10-22T07:20:30.545Z",
        issueId: null,
        eventType: "proposed",
        clientName: "mcp-client",
        comments: "Filed the lesson."
      }
    ]
  });
  assert.match(unidentifiedHistory, /Accepted an unidentified agent&#39;s proposal \(client name mcp-client\) onto the working copy/);
  const uncheckedHistory = renderPuzzleReviewIssuesPage({
    draft: { draftId: "review-fixture", title: "Review Fixture", document: { title: "Review Fixture" } },
    events: [
      { id: 2, reviewerKind: "human", reviewedAt: "2026-10-22T07:21:00.000Z", issueId: null, eventType: "accepted", sourceEventId: 1 },
      {
        id: 1, reviewerKind: "agent", reviewedAt: "2026-10-22T07:20:30.545Z", issueId: null,
        eventType: "proposed", clientName: "github/autopilot", clientUnchecked: "noService", comments: "Filed."
      }
    ]
  });
  assert.match(uncheckedHistory, /Accepted an unchecked agent&#39;s proposal \(client name github\/autopilot\)/);
  assert.doesNotMatch(unidentifiedHistory, /mcp-client's proposal/);
  const losingUnidentified = renderPuzzleReviewIssuesPage({
    draft: { draftId: "review-fixture", title: "Review Fixture", document: { title: "Review Fixture" } },
    events: [
      {
        id: 9,
        reviewerKind: "human",
        reviewedAt: "2026-10-02T02:48:32.869Z",
        issueId: null,
        eventType: "rejected",
        sourceEventId: 4,
        basePublishedRevision: 7,
        proposal: { ...baseDraft.document, title: "Losing title" }
      },
      {
        id: 4,
        reviewerKind: "agent",
        reviewedAt: "2026-10-01T11:00:00.000Z",
        issueId: null,
        eventType: "proposed",
        clientName: "other-client"
      },
      {
        id: 8,
        reviewerKind: "human",
        reviewedAt: "2026-10-02T02:48:32.869Z",
        issueId: null,
        eventType: "accepted",
        publishedRevision: 8,
        sourceEventId: 5
      },
      {
        id: 5,
        reviewerKind: "agent",
        reviewedAt: "2026-10-01T12:00:00.000Z",
        issueId: null,
        eventType: "proposed",
        clientName: "mcp-client"
      }
    ],
    publishedSnapshots: {
      7: baseDraft.document,
      8: { ...baseDraft.document, title: "Winning title" }
    }
  });
  assert.match(
    losingUnidentified,
    /Not chosen: an unidentified agent&#39;s proposal \(client name mcp-client\) was published as revision 8\./
  );
  assert.doesNotMatch(losingUnidentified, /other proposal/);

  const publishedLocal = renderDraftPage({
    ...baseDraft,
    alreadyPublished: true,
    validation: { valid: true, errors: [], flags: [] }
  }, { variant: "local" });
  assert.doesNotMatch(publishedLocal, /overwrites the working-tree files/);
  assert.doesNotMatch(publishedLocal, /name="replace"/);

  const publishedSubmitted = renderDraftPage({
    ...baseDraft,
    status: "submitted",
    alreadyPublished: true,
    inCurrentBundle: true,
    validation: { valid: true, errors: [], flags: [] }
  });
  assert.doesNotMatch(publishedSubmitted, /Updating the pull request/);
  assert.doesNotMatch(publishedSubmitted, /Update export/);
  assert.doesNotMatch(publishedSubmitted, /name="replace"/);

  const changedLens = renderDraftPage({
    ...baseDraft,
    alreadyPublished: true,
    publishedDiff: {
      total: 1,
      counts: { changed: 1, added: 0, removed: 0 },
      fields: {},
      clusters: { added: [], removed: [], changed: {} },
      bridges: { added: [], removed: [], changed: {} },
      lenses: {
        added: [],
        removed: [],
        changed: {
          "epic-craft": {
            fields: {
              prompt: {
                before: "Which concepts belong to Homeric epic?",
                after: "Which concepts are specifically about how a classical epic begins?"
              },
              targets: {
                before: ["in medias res", "invocation of the Muse", "dactylic hexameter"],
                after: ["invocation of the Muse", "in medias res"]
              }
            }
          }
        }
      }
    },
    document: {
      ...baseDraft.document,
      lenses: [{
        id: "epic-craft",
        prompt: "Which concepts are specifically about how a classical epic begins?",
        explanation: "An invocation and in medias res.",
        targets: ["invocation of the Muse", "in medias res"]
      }]
    },
    validation: { valid: true, errors: [], flags: [] }
  });
  assert.match(changedLens, /1 change from the published puzzle/);
  assert.match(changedLens, /class="lens diff-changed"/);
  assert.match(changedLens, /was: Which concepts belong to Homeric epic\?/);
  assert.match(changedLens, /was: in medias res, invocation of the Muse, dactylic hexameter/);

  const lensReasons = renderDraftPage({
    ...baseDraft,
    document: {
      ...baseDraft.document,
      lenses: [{
        id: "why-alpha",
        prompt: "Why does Alpha include a?",
        explanation: "Because a is a seed.",
        targets: ["a"],
        reasons: { a: "a is a seed term." }
      }]
    }
  });
  assert.match(
    lensReasons,
    /<li><strong>a<\/strong>: a is a seed term\.\s*<copy-field>[\s\S]*?<\/copy-field>\s*<\/li>/
  );
  assert.doesNotMatch(lensReasons, /<\/li>\s*<copy-field>/);

  const unchangedPublished = renderDraftPage({
    ...baseDraft,
    alreadyPublished: true,
    publishedDiff: {
      total: 0,
      counts: { changed: 0, added: 0, removed: 0 },
      fields: {},
      clusters: { added: [], removed: [], changed: {} },
      bridges: { added: [], removed: [], changed: {} },
      lenses: { added: [], removed: [], changed: {} }
    }
  });
  assert.match(unchangedPublished, /No changes from the published puzzle/);
  assert.doesNotMatch(unchangedPublished, /name="show_as_revised"/);
  assert.doesNotMatch(draftPage, /name="show_as_revised"/);
  assert.doesNotMatch(draftPage, /from the published puzzle/);

  assert.match(draftPage, /<copy-field>/);
  assert.match(draftPage, /<repeatable-list>/);
  assert.match(draftPage, /confirm" value="save-working-copy"/);
  assert.match(draftPage, /id="draft-working-copy"/);
  assert.doesNotMatch(draftPage, /confirm" value="save-field"/);
  assert.match(draftPage, />Edit cluster name</);
  assert.match(draftPage, />Add term note</);
  assert.match(draftPage, />Add cluster info</);
  assert.match(draftPage, />Add links</);
  assert.match(draftPage, />Add citations</);
  assert.equal(
    (draftPage.match(/value="info.citations"/g) || []).length,
    1
  );
  assert.doesNotMatch(draftPage, />Edit</);
  assert.match(draftPage, /name="expected_revision" value="1"/);
  assert.match(draftPage, /field" value="fact"/);
  assert.doesNotMatch(draftPage, /Use published wording/);
  assert.match(changedLens, /Use published wording/);
  assert.match(changedLens, /data-restore-published/);
  assert.doesNotMatch(changedLens, /confirm" value="revert-field"/);

  assert.match(draftPage, /links:<\/span> <span class="empty">\(none\)<\/span>/);
  assert.match(draftPage, /citations:<\/span> <span class="empty">\(none\)<\/span>/);

  const citedPage = renderDraftPage({
    ...baseDraft,
    document: {
      ...baseDraft.document,
      info: {
        text: "Puzzle note.",
        extraLink: "https://example.org/extra",
        citations: [{
          title: "A Visible Source",
          author: "Ada",
          year: "2020",
          url: "https://example.org/source"
        }]
      },
      learningIntroduction: {
        requirement: "optional",
        title: "Intro",
        content: { text: "Body." },
        sources: [{ label: "Handout", href: "https://example.org/handout" }],
        citations: [{ title: "Intro Source", year: "2019" }]
      }
    }
  });
  assert.match(citedPage, /A Visible Source/);
  assert.match(citedPage, /https:\/\/example.org\/source/);
  assert.match(citedPage, /https:\/\/example.org\/extra/);
  assert.match(citedPage, /Handout/);
  assert.match(citedPage, /field" value="info.citations"/);
  assert.match(citedPage, /title" value="A Visible Source"/);
  assert.match(citedPage, /field" value="info.links"/);
  assert.match(citedPage, />Edit links</);
  assert.match(citedPage, />Edit citations</);
  assert.match(citedPage, /field" value="links"/);
  assert.match(citedPage, /label" value="Handout"/);
  assert.match(citedPage, /field" value="credit"/);
  assert.match(
    citedPage,
    /Bibliographic references are edited on puzzle info citations/
  );
  assert.doesNotMatch(citedPage, /field" value="citations"/);

  const overlappingLinksPage = renderDraftPage({
    ...baseDraft,
    alreadyPublished: true,
    publishedDiff: {
      total: 1,
      counts: { changed: 1, added: 0, removed: 0 },
      fields: {
        "info.links": {
          before: null,
          after: [{ href: "https://example.org/source", label: "Source" }]
        }
      },
      clusters: { added: [], removed: [], changed: {} },
      bridges: { added: [], removed: [], changed: {} },
      lenses: { added: [], removed: [], changed: {} }
    },
    document: {
      ...baseDraft.document,
      info: {
        text: "Puzzle note.",
        links: [{ href: "https://example.org/source", label: "Source" }],
        citations: [{
          title: "A Visible Source",
          author: "Ada",
          url: "https://example.org/source"
        }]
      }
    },
    validation: { valid: true, errors: [], flags: [] }
  });
  assert.match(
    overlappingLinksPage,
    /links:<\/span> <span class="empty">\(none\)<\/span>/
  );
  assert.match(overlappingLinksPage, /citations:[\s\S]*https:\/\/example\.org\/source/);

  // Each puzzle citation shows where it stands in the Zotero pilot.
  const sourcedCitations = [
    { title: "Guyton and Hall Textbook of Medical Physiology, 14th ed.", author: "John E. Hall", year: "2021" },
    { title: "Cognitive load", url: "https://en.wikipedia.org/wiki/Cognitive_load" },
    { title: "A New Book", author: "Ann Author", publisher: "Press", year: "2024" }
  ];
  const sourcedPage = renderDraftPage({
    ...baseDraft,
    document: { ...baseDraft.document, info: { text: "Info.", citations: sourcedCitations } }
  }, {
    citationSources: citationStatusesFrom(sourcedCitations, {
      workItems: new Map([["book:guyton and hall textbook of medical physiology|ed14",
        { zotero_library: "user:827407", zotero_item_key: "8XDXS32D" }]]),
      sources: new Map([["user:827407/8XDXS32D", { citekey: "hall2020guyton", itemType: "book" }]])
    })
  });
  assert.match(sourcedPage, /badge-ok">Zotero<\/span><code>hall2020guyton<\/code> book/);
  assert.match(sourcedPage, /href="zotero:\/\/select\/library\/items\/8XDXS32D"/);
  assert.match(sourcedPage, /href="https:\/\/www\.zotero\.org\/users\/827407\/items\/8XDXS32D"/);
  assert.match(sourcedPage, /title="en\.wikipedia\.org: not a listed scholarly host"><span class="badge badge-neutral">inline only/);
  assert.match(sourcedPage, /badge-warn">not in Zotero/);
  // Without statuses (off the Postgres workspace) the list renders as before.
  assert.doesNotMatch(renderDraftPage({
    ...baseDraft,
    document: { ...baseDraft.document, info: { text: "Info.", citations: sourcedCitations } }
  }), /class="citation-source"/);
  assert.doesNotMatch(overlappingLinksPage, /was: Puzzle note\./);
  assert.match(overlappingLinksPage, /Use published wording/);
  assert.equal(
    (overlappingLinksPage.match(/Use published wording/g) || []).length,
    1
  );

  // A direct browser-created draft has no MCP call frame to stamp. Its
  // provenance editor must still be available for a human to record a known
  // drafting client rather than disappearing altogether.
  const blankProvenancePage = renderDraftPage(baseDraft, {
    actor: { name: "Jane Doe", email: "jane@example.com" }
  });
  assert.match(blankProvenancePage, /<h2>Provenance<\/h2>/);
  assert.match(blankProvenancePage, /No provenance has been recorded for this draft/);
  assert.match(blankProvenancePage, /add drafting client/);
  const unidentifiedProvenancePage = renderDraftPage({
    ...baseDraft,
    document: {
      ...baseDraft.document,
      provenance: {
        collaboration: "ai",
        contributors: [{ name: "generative assistance", kind: "generative" }]
      }
    },
    assistanceStamps: [{ clientName: "mcp-client" }],
    reviewEvents: [{ eventType: "proposed", clientName: "mcp-client" }]
  }, { actor: { name: "Jane Doe", email: "jane@example.com" } });
  assert.match(unidentifiedProvenancePage, /id="provenance-identify"/);
  assert.match(unidentifiedProvenancePage, /called itself <code>mcp-client<\/code>/);
  assert.match(unidentifiedProvenancePage, /Choose that agent on the drafting client row/);
  // A pending unidentified stamp is still reported; once a later row
  // resolves it, neither row is.
  const pendingRow = {
    stampId: "first", clientName: "github/autopilot",
    deferred: { reason: "unidentified", creditWorthy: true, frame: {} }
  };
  const reviewNoteFor = assistanceStamps => renderDraftPage({
    ...baseDraft,
    document: {
      ...baseDraft.document,
      provenance: { collaboration: "ai", contributors: [{ name: "generative assistance", kind: "generative" }] }
    },
    assistanceStamps
  }, { actor: { name: "Jane Doe", email: "jane@example.com" } });
  assert.match(reviewNoteFor([pendingRow]), /called itself <code>github\/autopilot<\/code>/);
  assert.doesNotMatch(reviewNoteFor([pendingRow, { clientName: "github/autopilot", replayOf: "first" }]),
    /called itself/);
  assert.doesNotMatch(reviewNoteFor([{ clientName: "offline", deferred: { creditWorthy: true, frame: {} } }]),
    /called itself/);
  // A write deferred because no service was set up is a server setting, not
  // an unrecognized agent, until a later row replays it.
  const offRow = {
    stampId: "off", clientName: "github/autopilot",
    deferred: { reason: "noService", creditWorthy: true, frame: {} }
  };
  assert.match(reviewNoteFor([offRow]), /recorded with the provenance service off/);
  assert.doesNotMatch(reviewNoteFor([offRow]), /called itself/);
  assert.doesNotMatch(reviewNoteFor([offRow, { clientName: "github/autopilot", system: "GitHub Copilot", replayOf: "off" }]),
    /provenance service off/);
  const uncheckedReviewPage = renderDraftPage({
    ...baseDraft,
    document: { ...baseDraft.document, provenance: { collaboration: "ai", contributors: [] } },
    reviewEvents: [{ eventType: "review", clientName: "github/autopilot", clientUnchecked: "unreachable" }]
  }, { actor: { name: "Jane Doe", email: "jane@example.com" } });
  assert.match(uncheckedReviewPage, /recorded with the provenance service unreachable/);
  assert.doesNotMatch(uncheckedReviewPage, /called itself/);
  // The unnamed row's client is chosen in the browser, so its model list is
  // the whole catalog (like the add row), not the placeholder name's offers.
  const unidentifiedWithOffersPage = renderDraftPage({
    ...baseDraft,
    document: {
      ...baseDraft.document,
      provenance: {
        collaboration: "ai",
        contributors: [{ name: "generative assistance", kind: "generative" }]
      }
    }
  }, {
    actor: { name: "Jane Doe" },
    provenanceModelOffers: {
      available: true,
      labels: ["Claude Sonnet 5", "GPT-5.6 Sol"],
      offersByName: { "github copilot": ["Claude Sonnet 5", "GPT-5.6 Sol"] }
    }
  });
  assert.match(unidentifiedWithOffersPage, /provenance-client-unnamed(?:(?!data-provenance-field="model")[\s\S])*data-provenance-field="model"><option value="">\(unspecified\)<\/option><option value="Claude Sonnet 5">/);
  assert.match(blankProvenancePage, /<option value="Muse Code"[^>]*>Muse Code<\/option>/);

  // A host already stamped (MCP auto-stamp or a prior manual add) gets one
  // editable model row. It must not also appear in the "add drafting client"
  // dropdown as a second, redundant way to set the same field.
  const stampedProvenancePage = renderDraftPage({
    ...baseDraft,
    document: {
      ...baseDraft.document,
      provenance: {
        collaboration: "ai",
        contributors: [{ name: "Codex (GPT-5.6 Sol)" }]
      }
    }
  }, {
    actor: { name: "Jane Doe", email: "jane@example.com" },
    provenanceModelOffers: {
      available: true,
      labels: ["GPT-5.6 Sol"],
      offersByName: { codex: ["GPT-5.6 Sol"] }
    }
  });
  assert.match(stampedProvenancePage, /id="provenance-model-codex"[\s\S]*?<option value="GPT-5\.6 Sol" selected>GPT-5\.6 Sol<\/option>/);
  assert.match(stampedProvenancePage, /add drafting client/);
  assert.doesNotMatch(stampedProvenancePage, /<option value="Codex"[^>]*>Codex<\/option>/);
  assert.match(stampedProvenancePage, /<option value="Muse Code"[^>]*>Muse Code<\/option>/);

  const copilotOffers = {
    available: true,
    labels: ["Claude Sonnet 5", "GPT-5.6 Sol"],
    offersByName: {
      "github copilot": ["Claude Sonnet 5", "GPT-5.6 Sol"],
      codex: ["GPT-5.6 Sol"]
    }
  };
  const copilotPage = renderDraftPage({
    ...baseDraft,
    document: {
      ...baseDraft.document,
      provenance: {
        collaboration: "ai",
        contributors: [{ name: "GitHub Copilot" }]
      }
    }
  }, {
    actor: { name: "Jane Doe" },
    provenanceModelOffers: copilotOffers
  });
  assert.match(copilotPage, /id="provenance-model-github-copilot"[\s\S]*?<option value="Claude Sonnet 5">Claude Sonnet 5<\/option>/);
  assert.doesNotMatch(copilotPage, /id="provenance-model-github-copilot"[\s\S]*?<option value="GPT-5\.6 Terra">GPT-5\.6 Terra<\/option>/);
  // Only Claude rows carry the Claude Code checkbox, addressed by the row's
  // full name and checked when the row already says Claude Code.
  assert.doesNotMatch(stampedProvenancePage, /name="[^"]*claudeCodeHost"/);
  assert.doesNotMatch(stampedProvenancePage, /another Claude model/);
  const claudeRowPage = (contributors, assistanceStamps = []) => renderDraftPage({
    ...baseDraft,
    document: { ...baseDraft.document, provenance: { collaboration: "ai", contributors } },
    assistanceStamps
  }, { actor: { name: "Jane Doe", email: "jane@example.com" } });
  const claudePage = claudeRowPage([{ name: "Claude (Claude Opus 5.5)" }]);
  assert.match(claudePage, /name="[^"]*modelHost" value="Claude \(Opus 5\.5\)"/);
  assert.match(claudePage, /type="checkbox" id="provenance-claude-code-claude-\(opus-5\.5\)" name="[^"]*claudeCodeHost" value="Claude \(Opus 5\.5\)" data-provenance-field="claudeCode">/);
  assert.match(
    claudeRowPage([{ name: "Claude Code" }]),
    /type="checkbox" id="provenance-claude-code-claude-code" name="[^"]*claudeCodeHost" value="Claude Code" data-provenance-field="claudeCode" checked>/
  );
  // Each Claude model is its own row; the blank row adds another, and the
  // general add row no longer offers a Claude client.
  const twoClaudePage = claudeRowPage([
    { name: "Claude (Sonnet 5)" },
    { name: "Claude Code (Claude Sonnet 5.5)", reasoning: "high" }
  ]);
  assert.match(twoClaudePage, /name="[^"]*modelHost" value="Claude \(Sonnet 5\)"/);
  assert.match(twoClaudePage, /name="[^"]*modelHost" value="Claude Code \(Claude Sonnet 5\.5\)"/);
  assert.match(twoClaudePage, /another Claude model<\/label>\s*<select[^>]*name="[^"]*addClaudeModel"/);
  assert.match(twoClaudePage, /byline \(derived\):<\/span> Drafted with Claude \(Sonnet 5, Sonnet 5\.5\)/);
  assert.doesNotMatch(twoClaudePage, /<option value="Claude Code"[^>]*>Claude Code<\/option>/);
  assert.doesNotMatch(twoClaudePage, /<option value="Claude"[^>]*>Claude<\/option>/);
  assert.match(stampedProvenancePage, /<option value="Claude"[^>]*>Claude<\/option>/);

  // With the blank row, once: what the frame reported for this draft's
  // Claude calls, raw.
  assert.doesNotMatch(claudePage, /reported by:/);
  const reportedPage = claudeRowPage([{ name: "Claude (Claude Opus 5.5)" }], [
    { capturedAt: "2026-10-14T02:48:40.189Z", hostId: "claude", clientName: "Anthropic/ClaudeAI" },
    { capturedAt: "2026-10-14T02:49:26.860Z", hostId: "claude", clientName: "Anthropic/ClaudeAI" },
    { capturedAt: "2026-10-15T03:57:18.236Z", hostId: "claude-code", clientName: "claude-code" },
    { capturedAt: "2026-10-15T04:00:00.000Z", hostId: "zcode", clientName: "zcode" }
  ]);
  assert.match(
    reportedPage,
    /reported by: <code>Anthropic\/ClaudeAI<\/code> ×2 \(10-14\) · <code>claude-code<\/code> ×1 \(10-15\)<\/span>/
  );
  assert.equal(reportedPage.match(/reported by:/g).length, 1);
  assert.doesNotMatch(reportedPage, /<code>zcode<\/code>/);

  // A stored model differing only by case from a canonical suggestion must
  // still land on that option selected -- a case-sensitive comparison would
  // treat it as "known" (skipping the not-in-list fallback) while matching
  // no <option>, silently rendering nothing selected.
  const caseInsensitiveModelPage = renderDraftPage({
    ...baseDraft,
    document: {
      ...baseDraft.document,
      provenance: {
        collaboration: "ai",
        contributors: [{ name: "Codex (gpt-5.6 sol)", model: "gpt-5.6 sol" }]
      }
    }
  }, {
    actor: { name: "Jane Doe", email: "jane@example.com" },
    provenanceModelOffers: {
      available: true,
      labels: ["GPT-5.6 Sol"],
      offersByName: { codex: ["GPT-5.6 Sol"] }
    }
  });
  assert.match(caseInsensitiveModelPage, /<option value="GPT-5\.6 Sol" selected>GPT-5\.6 Sol<\/option>/);
  assert.doesNotMatch(caseInsensitiveModelPage, /\(not in list\)/);

  // A generative contributor's name is stored data, not a fixed vocabulary
  // -- it must not break out of the id/for attributes built from it.
  const unsafeHostPage = renderDraftPage({
    ...baseDraft,
    document: {
      ...baseDraft.document,
      provenance: {
        collaboration: "ai",
        contributors: [{ kind: "generative", name: 'Evil" onmouseover="alert(1)' }]
      }
    }
  }, { actor: { name: "Jane Doe", email: "jane@example.com" } });
  assert.doesNotMatch(unsafeHostPage, /id="provenance-model-evil"-onmouseover="alert\(1\)"/);
  assert.match(unsafeHostPage, /id="provenance-model-evil&quot;-onmouseover=&quot;alert\(1\)"/);

  const creditsOnlyPage = renderDraftPage({
    ...baseDraft,
    document: {
      ...baseDraft.document,
      provenance: {
        collaboration: "ai",
        contributors: [{ name: "Codex" }]
      }
    }
  }, { actor: { name: "Jane Doe", email: "jane@example.com" } });
  assert.match(creditsOnlyPage, /<h2>Credits<\/h2>/);
  assert.match(creditsOnlyPage, /<h2>Provenance<\/h2>/);
  assert.match(creditsOnlyPage, /byline \(derived\):/);

  const modelEditorPage = renderDraftPage({
    ...baseDraft,
    document: {
      ...baseDraft.document,
      provenance: {
        collaboration: "ai",
        contributors: [{ name: "Codex (GPT-5.6 Sol)" }, { name: "Cursor" }]
      },
      learningIntroduction: {
        requirement: "optional",
        content: { text: "Intro body." }
      }
    }
  }, {
    actor: { name: "Jane Doe", email: "jane@example.com" },
    provenanceModelOffers: {
      available: true,
      labels: ["GPT-5.6 Sol", "Composer 2.5"],
      offersByName: {
        codex: ["GPT-5.6 Sol"],
        cursor: ["Composer 2.5"]
      }
    }
  });
  assert.match(modelEditorPage, /Confirmed by the MCP probe/);
  assert.match(modelEditorPage, /field" value="editor"/);
  // The model editor retains the contributor's exact client surface.
  assert.match(modelEditorPage, /modelHost" value="Codex"/);
  assert.match(modelEditorPage, /class="provenance-host">Codex</);
  assert.doesNotMatch(modelEditorPage, /class="field-label">Codex</);
  assert.match(modelEditorPage, /class="field-label">Drafting client</);
  assert.match(modelEditorPage, />model<\/label>/);
  assert.match(modelEditorPage, /<option value="GPT-5\.6 Sol" selected>GPT-5\.6 Sol<\/option>/);
  assert.match(modelEditorPage, /<option value="">\(unspecified\)<\/option>/);
  assert.match(modelEditorPage, /<option value="Composer 2\.5">/);
  assert.doesNotMatch(modelEditorPage, /By Cursor, with editorial direction/);
  assert.match(modelEditorPage, /\.reasoningValue"/);
  assert.match(modelEditorPage, /\.switchValue"/);
  assert.match(modelEditorPage, /\.reasoningHost"/);
  assert.match(modelEditorPage, /\.switchHost"/);
  assert.match(modelEditorPage, /\.collaboration"/);
  assert.match(modelEditorPage, /\.reviewedBy"/);
  assert.match(modelEditorPage, />Reviewed by</);
  assert.match(modelEditorPage, /not a sign-off the reviewer has to click/);
  assert.match(modelEditorPage, /Saved with Save working copy/);
  assert.doesNotMatch(modelEditorPage, />Update provenance</);
  assert.doesNotMatch(modelEditorPage, /Set model/);
  assert.doesNotMatch(modelEditorPage, /Set collaboration/);
  assert.doesNotMatch(modelEditorPage, /Set reasoning/);
  assert.doesNotMatch(modelEditorPage, /field" value="generativeModel"/);
  assert.match(modelEditorPage, /<option value="default">Default<\/option>/);
  assert.match(modelEditorPage, /<option value="max">Max<\/option>/);
  assert.match(modelEditorPage, /<option value="noThinking">No Thinking<\/option>/);
  assert.match(modelEditorPage, /<option value="thinking">Thinking<\/option>/);
  assert.match(modelEditorPage, /concatenate into the derived byline/);

  const retargetedBylinePage = renderDraftPage({
    ...baseDraft,
    document: {
      ...baseDraft.document,
      provenance: {
        collaboration: "ai",
        contributors: [{ name: "Cursor (Grok 4.6 High Fast)", reasoning: "high", switch: "thinking" }]
      },
      learningIntroduction: {
        requirement: "optional",
        content: { text: "Intro body." }
      }
    }
  });
  assert.match(retargetedBylinePage, /byline \(derived\):<\/span> Drafted with Cursor \(Grok 4\.6 High Thinking\)/);
  // The stripped model ("Grok 4.6") isn't itself a canonical suggestion
  // ("Cursor Grok 4.6" is) -- it stays selected and visible rather than
  // silently disappearing from the dropdown.
  assert.match(retargetedBylinePage, /<option value="Grok 4\.6" selected>Grok 4\.6 \(not in list\)<\/option>/);
  assert.doesNotMatch(retargetedBylinePage, /value="Grok 4\.6 High Fast"/);

  const bridgePage = renderDraftPage({
    ...baseDraft,
    document: {
      ...baseDraft.document,
      bridges: [{
        id: "local-link",
        term: "local link",
        clusters: ["alpha"],
        fact: "A local mechanism.",
        info: { text: "Bridge note." }
      }]
    }
  });
  assert.doesNotMatch(bridgePage, /bridge-term-role|Term role/);
  const bridgeSection = bridgePage.match(/<section class="bridge[\s\S]*?<\/section>/)?.[0] || "";
  assert.match(bridgeSection, /local link/);
  assert.match(bridgeSection, /field" value="info.links"/);

  // Linked article URLs on /admin/drafts only emit an <a> anchor for http(s)
  // schemes; invalid intermediate values (e.g. javascript:) render as plain text.
  const safeArticlePage = renderDraftPage({
    ...baseDraft,
    document: {
      ...baseDraft.document,
      learningIntroduction: {
        requirement: "recommended",
        article: {
          url: "https://essays.example.org/safe-post/",
          title: "Safe Essay",
          estimatedMinutes: 11
        }
      }
    }
  });
  assert.match(safeArticlePage, /<a href="https:\/\/essays\.example\.org\/safe-post\/"/);
  assert.match(safeArticlePage, /11 min/);

  const unsafeArticlePage = renderDraftPage({
    ...baseDraft,
    document: {
      ...baseDraft.document,
      learningIntroduction: {
        requirement: "recommended",
        article: {
          url: "javascript:alert(1)",
          title: "Unsafe Scheme"
        }
      }
    }
  });
  assert.doesNotMatch(unsafeArticlePage, /href="javascript:/i);
  assert.match(unsafeArticlePage, /<span>javascript:alert\(1\)<\/span>/);
}
