import {
  addCatalogueEntry,
  moveCatalogueEntry,
  removeCatalogueEntry,
  setCatalogueArticleField,
  setCatalogueEntryReason,
  setCatalogueInfoText,
  setCatalogueOrdered,
  setCatalogueTitle
} from "./catalogueAuthorEngine.js";
import { bindEssaySync, renderEssayPanel } from "./essayPanel.js";
import { PROVENANCE_CLIENTS_TAG, PROVENANCE_LAST_USED_SCRIPT } from "./provenanceLastUsedElement.js";
import { PROVENANCE_FIELDS_STYLE } from "./provenanceFields.js";

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[char]);
}

export function createCatalogueStudio({
  root,
  puzzles = [],
  setMessage,
  paintOverview,
  onHide
}) {
  let catalogueId = null;
  let document = null;
  let revision = 0;
  let published = false;
  let withdrawn = false;
  let differsFromPublished = false;
  let cuedForFreeze = false;
  let publishedPuzzleTitles = {};
  let selectedId = null;
  // The companion essay's summary (essayPanel.js), fetched beside the document.
  let essaySummary = null;
  let statusText = "";
  let saving = false;

  function selectedEntry() {
    return (document?.entries || []).find(entry => entry.id === selectedId) || null;
  }

  function hide() {
    catalogueId = null;
    document = null;
    selectedId = null;
    differsFromPublished = false;
    publishedPuzzleTitles = {};
    essaySummary = null;
    withdrawn = false;
    cuedForFreeze = false;
    if (root) root.hidden = true;
    onHide?.();
  }

  function puzzleTitle(id) {
    return publishedPuzzleTitles[id] || puzzles.find(item => item.id === id)?.title || id;
  }

  function availablePuzzleIds() {
    const taken = new Set((document?.entries || []).map(entry => entry.id));
    return puzzles
      .filter(item => !taken.has(item.id))
      .map(item => ({ ...item, title: puzzleTitle(item.id) }));
  }

  function overviewDocument() {
    return {
      ...document,
      entries: (document?.entries || []).map(entry => ({
        ...entry,
        title: puzzleTitle(entry.id)
      }))
    };
  }

  function inspectorHtml() {
    if (!document) return "";
    const entry = selectedEntry();
    const options = availablePuzzleIds().map(item =>
      `<option value="${escapeHtml(item.id)}">${escapeHtml(item.title)}</option>`
    ).join("");
    const infoText = typeof document.info === "string"
      ? document.info
      : (document.info?.text || "");
    const article = document.article && typeof document.article === "object"
      ? document.article
      : {};
    const activePublished = published && !withdrawn;
    const canPublish = !activePublished || differsFromPublished;
    const lifecycleHint = withdrawn
      ? "The D1 snapshot is withdrawn. Republish this working copy to restore it to public play after the cache refreshes."
      : activePublished && !differsFromPublished
      ? "This working copy is already the published D1 snapshot. Edit it before publishing again."
      : activePublished
      ? "This working copy has unpublished changes. Publish to update the D1 snapshot used by public play."
      : "This working copy has not been published to D1 yet.";
    let body = `
      <div class="authoring-inspector">
        <h3>Catalogue</h3>
        <label>title <input data-field="title" value="${escapeHtml(document.title || "")}"></label>
        <label>blurb <textarea data-field="info">${escapeHtml(infoText)}</textarea></label>
        <fieldset class="authoring-article">
          <legend>Companion essay (optional)</legend>
          <label>URL <input type="url" data-article-field="url" placeholder="https://…" value="${escapeHtml(article.url || "")}"></label>
          <label>title <input data-article-field="title" value="${escapeHtml(article.title || "")}"></label>
          <label>summary <textarea data-article-field="summary">${escapeHtml(article.summary || "")}</textarea></label>
          <label>minutes <input type="number" min="1" max="120" step="1" data-article-field="estimatedMinutes" value="${escapeHtml(article.estimatedMinutes ?? "")}"></label>
          ${renderEssayPanel(essaySummary, { hasArticle: Boolean(article.url) })}
        </fieldset>
        <label class="authoring-check"><input type="checkbox" data-field="ordered"${
          document.ordered === false ? "" : " checked"
        }> Ordered sequence</label>
      </div>
      <div class="authoring-add">
        <input list="catalogue-puzzle-options" id="catalogue-add-puzzle" placeholder="Add puzzle id" ${
          options ? "" : "disabled"
        }>
        <datalist id="catalogue-puzzle-options">${options}</datalist>
        <button type="button" data-action="add-entry" ${options ? "" : "disabled"}>Add puzzle</button>
      </div>`;
    if (entry) {
      body += `
        <div class="authoring-inspector">
          <h3>${escapeHtml(puzzleTitle(entry.id))}</h3>
          <p class="meta"><code>${escapeHtml(entry.id)}</code></p>
          <label>reason
            <textarea data-field="reason">${escapeHtml(entry.reason || "")}</textarea>
          </label>
          <button type="button" data-action="remove-entry">Remove from catalogue</button>
        </div>`;
    } else {
      body += `<p class="meta">Tap a card to edit its reason, or drag cards to reorder.</p>`;
    }
    body += `
      <form method="post" action="/admin/catalogues/${encodeURIComponent(catalogueId)}">
        <p><button type="submit" name="confirm" value="publish"${canPublish ? "" : " disabled"}>${withdrawn ? "Republish" : "Publish"}</button>
        <button type="submit" name="confirm" value="publish-and-cue" class="secondary"${canPublish ? "" : " disabled"}
          title="Publish for public play and cue this snapshot for the next freeze into git.">${withdrawn ? "Republish" : "Publish"} &amp; Cue</button></p>
      </form>
      ${activePublished && differsFromPublished
        ? `<form method="post" action="/admin/catalogues/${encodeURIComponent(catalogueId)}">
             <input type="hidden" name="confirm" value="revert-published">
             <p><button type="submit" class="play-button secondary">Revert to published</button></p>
           </form>`
        : ""}
      ${published && !withdrawn
        ? `<form method="post" action="/admin/catalogues/${encodeURIComponent(catalogueId)}">
             <input type="hidden" name="confirm" value="${
               cuedForFreeze ? "hold-from-freeze" : "cue-for-freeze"
             }">
             <p><button type="submit" class="play-button secondary">${
               cuedForFreeze ? "Clear freeze cue" : "Cue for freeze"
             }</button></p>
           </form>`
        : ""}
      <p class="meta"><a href="/admin/catalogues">All catalogues</a>
      · ${lifecycleHint} Publish makes the snapshot available to public play
      after the cache refreshes. Cue for freeze returns to the catalogue list;
      clearing its cue keeps it published. Freeze from
      <a href="/admin">Admin</a> refreshes the static copy in git.</p>`;
    return body;
  }

  function render() {
    if (!root) return;
    if (!catalogueId || !document) {
      root.hidden = true;
      return;
    }
    root.hidden = false;
    root.innerHTML = `
      <div class="authoring-studio-heading">
        <strong>Catalogue authoring</strong>
        <span class="authoring-status">${escapeHtml(saving ? "Saving…" : statusText)}</span>
      </div>
      ${inspectorHtml()}`;
  }

  async function persist(next, { message = "", selectId = selectedId } = {}) {
    if (!catalogueId) return;
    saving = true;
    render();
    try {
      const response = await fetch(
        `/admin/catalogues/${encodeURIComponent(catalogueId)}/document`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            expected_revision: revision,
            document: next
          })
        }
      );
      const body = await response.json().catch(() => ({}));
      if (response.status === 409) {
        await load(catalogueId, { message: "Someone else saved first. Reloaded." });
        return;
      }
      if (!response.ok) throw new Error(body.error || `Save failed (${response.status})`);
      document = body.document;
      revision = body.revision;
      published = Boolean(body.published);
      withdrawn = Boolean(body.withdrawn);
      differsFromPublished = Boolean(body.differsFromPublished);
      cuedForFreeze = Boolean(body.cuedForFreeze);
      publishedPuzzleTitles = body.publishedPuzzleTitles || {};
      selectedId = selectId && (document.entries || []).some(entry => entry.id === selectId)
        ? selectId
        : null;
      statusText = message || "Saved.";
      if (message) setMessage(message);
      paintOverview(overviewDocument(), { selectedId, onSelect: selectEntry });
    } catch (error) {
      statusText = error instanceof Error ? error.message : String(error);
      setMessage(statusText, "error");
    } finally {
      saving = false;
      render();
    }
  }

  function mutate(fn, extras = {}) {
    try {
      return persist(fn(document), extras);
    } catch (error) {
      const text = error instanceof Error ? error.message : String(error);
      statusText = text;
      setMessage(text, "error");
      render();
    }
  }

  function selectEntry(puzzleId) {
    selectedId = puzzleId;
    paintOverview(overviewDocument(), { selectedId, onSelect: selectEntry });
    render();
  }

  // Not awaited: the editor opens without it, and a failure only hides the panel.
  async function loadEssaySummary(id) {
    try {
      const response = await fetch(
        `/admin/essays/catalogue/${encodeURIComponent(id)}/summary.json`,
        { cache: "no-store" }
      );
      const summary = response.ok ? await response.json() : null;
      if (catalogueId !== id) return;
      essaySummary = summary;
      render();
    } catch {
      // No panel.
    }
  }

  async function load(nextId, { message = "" } = {}) {
    if (nextId !== catalogueId) essaySummary = null;
    catalogueId = nextId;
    selectedId = null;
    loadEssaySummary(nextId);
    const response = await fetch(
      `/admin/catalogues/${encodeURIComponent(nextId)}/document.json`,
      { cache: "no-store" }
    );
    const body = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(body.error || `HTTP ${response.status}`);
    document = body.document;
    revision = body.revision;
    published = Boolean(body.published);
    withdrawn = Boolean(body.withdrawn);
    differsFromPublished = Boolean(body.differsFromPublished);
    cuedForFreeze = Boolean(body.cuedForFreeze);
    publishedPuzzleTitles = body.publishedPuzzleTitles || {};
    statusText = message || "Add puzzles, write reasons, drag to order.";
    if (message) setMessage(message);
    else setMessage(statusText);
    paintOverview(overviewDocument(), { selectedId, onSelect: selectEntry });
    render();
  }

  // After a sync, show the essay's new state (the link fields come with the next load).
  // The essay's credits form is the puzzle page's provenance editor: the play
  // app adds its look and its "use last" element here, once.
  if (root && globalThis.customElements && !customElements.get(PROVENANCE_CLIENTS_TAG)) {
    const style = globalThis.document.createElement("style");
    style.textContent = PROVENANCE_FIELDS_STYLE;
    const script = globalThis.document.createElement("script");
    script.textContent = PROVENANCE_LAST_USED_SCRIPT;
    globalThis.document.head.append(style, script);
  }
  if (root) bindEssaySync(root, {
    onSynced: body => catalogueId && load(catalogueId, { message: body?.credit === "saved" ? "Essay credits saved." : "Synced from Ghost." })
  });

  root?.addEventListener("click", event => {
    const action = event.target.closest?.("[data-action]")?.getAttribute("data-action");
    if (!action || !document) return;
    if (action === "add-entry") {
      const input = root.querySelector("#catalogue-add-puzzle");
      const id = input?.value?.trim();
      if (!id) return;
      mutate(current => addCatalogueEntry(current, id), {
        message: `Added ${puzzleTitle(id)}.`,
        selectId: id
      });
      return;
    }
    if (action === "remove-entry" && selectedId) {
      const id = selectedId;
      mutate(current => removeCatalogueEntry(current, id), {
        message: `Removed ${puzzleTitle(id)}.`,
        selectId: null
      });
    }
  });

  root?.addEventListener("change", event => {
    const articleField = event.target.getAttribute?.("data-article-field");
    if (articleField && document) {
      mutate(current => setCatalogueArticleField(current, articleField, event.target.value));
      return;
    }
    const field = event.target.getAttribute?.("data-field");
    if (!field || !document) return;
    if (field === "title") {
      mutate(current => setCatalogueTitle(current, event.target.value));
    } else if (field === "info") {
      mutate(current => setCatalogueInfoText(current, event.target.value));
    } else if (field === "ordered") {
      mutate(current => setCatalogueOrdered(current, event.target.checked), {
        message: event.target.checked ? "Marked ordered." : "Marked unordered."
      });
    } else if (field === "reason" && selectedId) {
      mutate(current => setCatalogueEntryReason(current, selectedId, event.target.value), {
        selectId: selectedId
      });
    }
  });

  return {
    load,
    hide,
    isActive: () => Boolean(catalogueId),
    getDocument: () => document,
    move(fromIndex, toIndex) {
      if (!document) return;
      mutate(current => moveCatalogueEntry(current, fromIndex, toIndex), {
        message: "Reordered.",
        selectId: selectedId
      });
    }
  };
}

export function bindCatalogueCardDrag(listEl, {
  getEntries,
  onMove
}) {
  if (!listEl) return;
  let fromId = null;
  listEl.addEventListener("dragstart", event => {
    const card = event.target.closest?.("[data-puzzle-id]");
    if (!card) return;
    fromId = card.getAttribute("data-puzzle-id");
    event.dataTransfer?.setData("text/plain", fromId);
    event.dataTransfer.effectAllowed = "move";
  });
  listEl.addEventListener("dragover", event => {
    if (!fromId) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  });
  listEl.addEventListener("drop", event => {
    event.preventDefault();
    const card = event.target.closest?.("[data-puzzle-id]");
    const toId = card?.getAttribute("data-puzzle-id");
    const entries = getEntries() || [];
    const fromIndex = entries.findIndex(entry => entry.id === fromId);
    const toIndex = entries.findIndex(entry => entry.id === toId);
    fromId = null;
    if (fromIndex < 0 || toIndex < 0 || fromIndex === toIndex) return;
    onMove(fromIndex, toIndex);
  });
  listEl.addEventListener("dragend", () => {
    fromId = null;
  });
}
