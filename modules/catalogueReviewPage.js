import { authoringAdminNav, corpusBooksTaggedHref } from "./authoringAdminIndex.js";
import { categoryTermId } from "./taxonomySnapshot.js";
import {
  CUE_FOR_FREEZE_CONFIRM,
  HOLD_FROM_FREEZE_CONFIRM
} from "./contentFreezePlan.js";
import { DOMAINS, RESERVED_DOMAIN_IDS } from "../puzzles/domains.js";

export const PUBLISH_AND_CUE_CONFIRM = "publish-and-cue";
export const PUBLIC_PLAY_PUBLICATION_NOTE =
  "Public play reads the published D1 snapshot. A fresh visit or navigation " +
  "after the 30-second cache window picks up changes. Freeze refreshes the " +
  "static copy in git.";

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[char]);
}

const PAGE_STYLE = `
  body { font: 16px/1.5 -apple-system, system-ui, sans-serif; max-width: 920px; margin: 0 auto; padding: 24px 16px 64px; color: #1a1a1a; }
  .meta { color: #666; font-size: 14px; }
  a { color: #2563eb; }
  table { border-collapse: collapse; width: 100%; }
  th, td { text-align: left; padding: 8px 10px 8px 0; border-bottom: 1px solid #e5e7eb; vertical-align: top; }
  .domain-divider td { padding: 14px 0 4px; border-bottom: none; font-size: 11px; text-transform: uppercase; letter-spacing: 0.04em; color: #9ca3af; }
  .zero-count { color: #b91c1c; }
  tbody tr.domain-divider:first-child td { padding-top: 4px; }
  .badge { display: inline-block; font-size: 12px; padding: 2px 8px; border-radius: 999px; background: #e5e7eb; }
  .badge-ok { background: #dcfce7; }
  .badge-warn { background: #fef3c7; }
  .badge-new { background: #dbeafe; color: #1e3a8a; }
  form.new-catalogue, form.submit-pr, form.category-edit { margin: 24px 0; padding: 16px; border: 1px solid #e5e7eb; border-radius: 8px; }
  form.row-action { margin: 0; padding: 0; border: 0; display: inline; }
  fieldset { border: 1px solid #e5e7eb; border-radius: 8px; margin: 12px 0; padding: 8px 12px; }
  legend { padding: 0 6px; color: #666; }
  label { display: block; margin: 8px 0; }
  input, textarea, select { font: inherit; padding: 6px 8px; width: 100%; max-width: 40rem; box-sizing: border-box; }
  textarea { min-height: 6em; }
  button, .play-button {
    font: inherit; padding: 8px 14px; border-radius: 6px; border: 0;
    background: #2563eb; color: #fff; cursor: pointer; text-decoration: none; display: inline-block;
  }
  .play-button.secondary { background: #fff; color: #2563eb; border: 1px solid #2563eb; }
  .validation { padding: 10px 14px; border-radius: 6px; margin: 16px 0; }
  .validation-ok { background: #dcfce7; }
  .validation-fail { background: #fee2e2; white-space: pre-wrap; }
`;

function pageShell(title, body) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>${escapeHtml(title)}</title>
  <style>${PAGE_STYLE}</style>
</head>
<body>${body}</body>
</html>`;
}

export function renderFreezeAddBadge(freezeAdd) {
  return freezeAdd
    ? '<span class="badge badge-new">add on next freeze</span>'
    : "";
}

export function renderPublishedFreezeBadges({
  published = false,
  d1Published = false,
  withdrawn = false,
  d1Withdrawn = false,
  freezeAdd = false,
  gitSeedCue = false,
  cuedForFreeze = false,
  readyForFreeze = false
} = {}) {
  if (!(published || d1Published) || withdrawn || d1Withdrawn) return "";
  if (freezeAdd) return renderFreezeAddBadge(true);
  if (gitSeedCue) return "";
  if (!(cuedForFreeze || readyForFreeze)) return '<span class="badge">not cued for freeze</span>';
  return '<span class="badge badge-accent">cued for freeze</span>';
}

export function renderFreezeCueForm(action, {
  published = false,
  withdrawn = false,
  cuedForFreeze = false,
  readyForFreeze = false
} = {}) {
  if (!published || withdrawn) return "";
  if (cuedForFreeze || readyForFreeze) {
    return `<form class="submit-pr" method="post" action="${escapeHtml(action)}">
      <input type="hidden" name="confirm" value="${HOLD_FROM_FREEZE_CONFIRM}">
      <h2>Freeze cue</h2>
      <p class="meta">This published snapshot is cued for the next freeze into git.
      Clearing its cue keeps it published for public play. Freeze can still
      include it as a dependency of another cued document.</p>
      <p><button type="submit" class="play-button secondary">Clear freeze cue</button></p>
    </form>`;
  }
  return `<form class="submit-pr" method="post" action="${escapeHtml(action)}">
    <input type="hidden" name="confirm" value="${CUE_FOR_FREEZE_CONFIRM}">
    <h2>Freeze cue</h2>
    <p class="meta">Cue marks the published snapshot for the next freeze into git
    and returns to the list. It is already available to public play.
    Publish leaves it uncued; Freeze can still include it as a dependency
    of another cued document.</p>
    <p><button type="submit">Cue for freeze</button></p>
  </form>`;
}

export function catalogueAuthorQuery(catalogueId) {
  return `/?catalogue=${encodeURIComponent(catalogueId)}&view=author`;
}

export function catalogueAdminPath(catalogueId) {
  return `/admin/catalogues/${encodeURIComponent(catalogueId)}`;
}

export function isMetaCatalogueDocument(document) {
  return document?.kind === "meta";
}

export function catalogueEditHref(item) {
  return item?.kind === "meta"
    ? catalogueAdminPath(item.id)
    : catalogueAuthorQuery(item.id);
}

function navLinks() {
  return authoringAdminNav();
}

export function renderDocumentLifecycleForms(action, { published = false, withdrawn = false } = {}) {
  const unpublish = published && !withdrawn
    ? `<form class="submit-pr" method="post" action="${escapeHtml(action)}">
      <input type="hidden" name="confirm" value="unpublish">
      <p class="meta">Unpublish withdraws this document from public play after
      the cache refreshes. Git seed will not restore it. Publish again to bring
      it back. Freeze later deletes the corresponding static files.</p>
      <p><button type="submit" class="play-button secondary">Unpublish</button></p>
    </form>`
    : "";
  return `${unpublish}
    <form class="submit-pr" method="post" action="${escapeHtml(action)}">
      <input type="hidden" name="confirm" value="delete-draft">
      <p class="meta">Deletes your working copy. A published or withdrawn
      row is unchanged.</p>
      <p><button type="submit" class="play-button secondary">Delete working copy</button></p>
    </form>`;
}

export function renderContentLifecycleResultPage({
  title,
  message,
  error = null,
  backHref
} = {}) {
  const heading = error ? title || "Could not complete" : title;
  const body = error
    ? `<h1>${escapeHtml(heading)}</h1>
       <p class="validation validation-fail">${escapeHtml(error)}</p>
       <p class="meta"><a href="${escapeHtml(backHref)}">← back</a></p>`
    : `<h1>${escapeHtml(heading)}</h1>
       <p class="validation validation-ok">${escapeHtml(message)}</p>
       <p class="meta"><a href="${escapeHtml(backHref)}">← back</a></p>`;
  return pageShell(heading, body);
}

export function contentPublicationNoticePath(path, {
  kind,
  id,
  revision,
  cued = false,
  notice = "published"
} = {}) {
  const query = new URLSearchParams({ notice });
  const idKey = kind === "category" ? "category_id" : "catalogue_id";
  if (id) query.set(idKey, String(id));
  if (Number.isInteger(Number(revision))) query.set("revision", String(revision));
  if (cued) query.set("cued", "1");
  return path + (path.includes("?") ? "&" : "?") + query.toString();
}

export function renderContentPublicationNotice(notice) {
  if (!notice || !["catalogue", "category"].includes(notice.kind) || !notice.id ||
      !Number.isInteger(notice.revision)) {
    return "";
  }
  const idKey = notice.kind === "category" ? "category_id" : "catalogue_id";
  const action = notice.action || "published";
  const cued = notice.cued || action === "cued";
  const revisionLabel = notice.replicaPending ? "revision" : "D1 revision";
  const message = action === "cued"
    ? '  <strong>Cued</strong> <code>' + escapeHtml(notice.id) + '</code>'
      + ' as ' + revisionLabel + ' ' + escapeHtml(String(notice.revision)) + ' for the next freeze.'
    : '  <strong>Published</strong> <code>' + escapeHtml(notice.id) + '</code>'
      + ' as ' + revisionLabel + ' ' + escapeHtml(String(notice.revision)) + '.'
      + (cued ? ' Cued for the next freeze.' : '');
  const lag = notice.replicaPending
    ? '  <p class="meta">On the LAN. Not yet on the public site.</p>'
    : "";
  return [
    '<div class="validation validation-ok" role="status">',
    message,
    ...(lag ? [lag] : []),
    '  <p class="meta">' + escapeHtml(PUBLIC_PLAY_PUBLICATION_NOTE) + '</p>',
    '</div>',
    '<script>',
    '  if (window.history && window.history.replaceState) {',
    '    const cleanUrl = new URL(window.location.href);',
    '    cleanUrl.searchParams.delete("notice");',
    '    cleanUrl.searchParams.delete("' + idKey + '");',
    '    cleanUrl.searchParams.delete("revision");',
    '    cleanUrl.searchParams.delete("cued");',
    '    window.history.replaceState(null, "", cleanUrl.pathname + cleanUrl.search + cleanUrl.hash);',
    '  }',
    '</script>'
  ].join("\n");
}

function publishedPlaceBadge(item) {
  if (item?.replicaPending) {
    return '<span class="badge badge-warn" title="On the LAN. Not yet on the public site.">not on the public site</span>';
  }
  return '<span class="badge badge-ok">published in D1</span>';
}

function catalogueChoiceOptions(choices, excludeIds = []) {
  const skip = new Set(excludeIds);
  return (choices || [])
    .filter(item => item?.id && !skip.has(item.id))
    .sort((left, right) => String(left.title || left.id).localeCompare(String(right.title || right.id)))
    .map(item =>
      `<option value="${escapeHtml(item.id)}">${escapeHtml(item.title || item.id)}</option>`
    )
    .join("");
}

export function renderCatalogueListPage(catalogues, { notice = null } = {}) {
  const rows = catalogues.map(item => `<tr>
    <td><a href="${escapeHtml(catalogueEditHref(item))}">${escapeHtml(item.title || item.id)}</a></td>
    <td><code>${escapeHtml(item.id)}</code></td>
    <td>${item.kind === "meta"
      ? '<span class="badge">meta</span>'
      : '<span class="badge">leaf</span>'}</td>
    <td>${item.withdrawn
      ? '<span class="badge">withdrawn</span>'
      : item.published
      ? `${publishedPlaceBadge(item)} ${renderPublishedFreezeBadges(item)}`
      : '<span class="badge badge-warn">working copy only</span>'}</td>
    <td>${escapeHtml(String(item.entryCount ?? 0))}</td>
    <td>${item.published && !item.withdrawn
      ? `<form class="row-action" method="post" action="${escapeHtml(catalogueAdminPath(item.id))}">
           <input type="hidden" name="confirm" value="unpublish">
           <button type="submit" class="play-button secondary">Unpublish</button>
         </form>`
      : ""}</td>
  </tr>`).join("\n");
  const table = catalogues.length
    ? `<table>
         <thead><tr><th>Title</th><th>Id</th><th>Kind</th><th>Status</th><th>Entries</th><th></th></tr></thead>
         <tbody>${rows}</tbody>
       </table>`
    : "<p>No editable catalogues yet.</p>";
  const body = `<h1>Catalogues</h1>
    ${renderContentPublicationNotice(notice)}
    <p class="meta">Documents in D1. Leaf catalogues edit as Library cards
    (\`/?catalogue=&amp;view=author\`). Meta catalogues edit here
    (\`/admin/catalogues/&lt;id&gt;\`); their entries are other catalogues.
    <strong>Publish</strong> makes the D1 snapshot available to public play
    after the cache refreshes. Cue a published snapshot for the next freeze;
    that returns to this list. <strong>Freeze</strong> from Admin refreshes
    the static copy in git.
    Derived catalogues (All Puzzles,
    New, level-*, domain-*) stay out of this list.
    <span class="badge badge-new">add on next freeze</span> marks a published
    D1 row that git does not have yet and that you cued.
    <span class="badge">not cued for freeze</span> remains published for
    public play; it has no explicit freeze cue.
    ${navLinks()}</p>
    <form class="new-catalogue" method="post" action="/admin/catalogues">
      <h2>New catalogue</h2>
      <p class="meta">Creates a working copy in D1. Publish makes it available to
      public play after the cache refreshes. Cue and Freeze are separate actions.</p>
      <input type="hidden" name="confirm" value="create-catalogue">
      <p><label>id <input name="id" required pattern="[a-z0-9]+(?:-[a-z0-9]+)*" placeholder="my-catalogue"></label></p>
      <p><label>title <input name="title" required></label></p>
      <p><label><input type="checkbox" name="kind" value="meta"> Meta catalogue
      (entries are other catalogues)</label></p>
      <p><button type="submit">Create and open editor</button></p>
    </form>
    ${table}`;
  return pageShell("Catalogues", body);
}

export function renderContentPublishResultPage({
  kind,
  id,
  published = null,
  cued = false,
  error = null,
  backHref
} = {}) {
  const label = kind === "puzzle" ? "puzzle" : kind === "category" ? "category" : "catalogue";
  const title = error ? `Could not publish ${label}` : `Published ${label}`;
  const cuedNote = cued
    ? " Cued for the next freeze."
    : "";
  const body = error
    ? `<h1>Could not publish</h1>
       <p class="validation validation-fail">${escapeHtml(error)}</p>
       <p class="meta"><a href="${escapeHtml(backHref)}">← back</a></p>`
    : `<h1>Published</h1>
       <p class="validation validation-ok">Published <code>${escapeHtml(id)}</code>
       as D1 revision ${escapeHtml(String(published.revision))}.${cuedNote}</p>
       <p class="meta">${escapeHtml(PUBLIC_PLAY_PUBLICATION_NOTE)}
       <a href="${escapeHtml(backHref)}">← back</a></p>`;
  return pageShell(title, body);
}

function entryFields(entries, { idName, reasonName, removeName }) {
  if (!entries.length) {
    return "<p class=\"meta\">None yet.</p>";
  }
  return entries.map(entry => `<fieldset>
        <legend><code>${escapeHtml(entry.id)}</code></legend>
        <input type="hidden" name="${escapeHtml(idName)}" value="${escapeHtml(entry.id)}">
        <p><label>reason <textarea name="${escapeHtml(reasonName)}">${escapeHtml(entry.reason || "")}</textarea></label></p>
        <p><label><input type="checkbox" name="${escapeHtml(removeName)}" value="${escapeHtml(entry.id)}"> Remove</label></p>
      </fieldset>`).join("\n");
}

export function renderMetaCatalogueEditPage({
  id,
  document,
  revision,
  published = false,
  withdrawn = false,
  differsFromPublished = false,
  cuedForFreeze = false,
  readyForFreeze = false,
  leafCatalogues = [],
  relatedCatalogues = [],
  notice = null
} = {}) {
  const entries = Array.isArray(document?.entries) ? document.entries : [];
  const related = Array.isArray(document?.relatedCatalogues?.entries)
    ? document.relatedCatalogues.entries
    : [];
  const taken = new Set([id, ...entries.map(entry => entry.id)]);
  const relatedTaken = new Set([...taken, ...related.map(entry => entry.id)]);
  const addOptions = catalogueChoiceOptions(leafCatalogues, [...taken]);
  const relatedOptions = catalogueChoiceOptions(relatedCatalogues, [...relatedTaken]);
  const activePublished = published && !withdrawn;
  const canPublish = !activePublished || differsFromPublished;
  const lifecycleHint = withdrawn
    ? "The D1 snapshot is withdrawn. Republish this working copy to restore it to public play after the cache refreshes."
    : activePublished && !differsFromPublished
    ? "This working copy is already the published D1 snapshot. Edit it before publishing again."
    : activePublished
    ? "This working copy has unpublished changes. Publish to update the D1 snapshot used by public play."
    : "This working copy has not been published to D1 yet.";
  const publishLabel = withdrawn ? "Republish" : "Publish";
  const publishDisabled = canPublish ? "" : " disabled";
  const body = `<h1>${escapeHtml(document.title || id)}</h1>
    ${renderContentPublicationNotice(notice)}
    <p class="meta"><code>${escapeHtml(id)}</code>
    · meta catalogue
    · draft revision ${escapeHtml(String(revision))}
    · ${withdrawn
      ? "withdrawn from public play"
      : published ? "published for public play" : "working copy only"}
    · ${navLinks()}</p>
    <p class="meta">Entries are other catalogues, one level deep. Nested
    leaves stay off the top-level Library list unless a leaf itself sets
    <code>showInLibrary</code>. Puzzle assignment is not edited here.
    Cue means you are done with this editor and returns to the catalogue list.
    Freeze on <a href="/admin">Admin</a> writes the git module, including
    <code>kind: meta</code>.</p>
    <p class="meta">${lifecycleHint}</p>
    ${activePublished ? renderCorpusBooksLink(categoryTermId(id, document.domain)) : ""}
    <form class="category-edit" method="post" action="${escapeHtml(catalogueAdminPath(id))}">
      <input type="hidden" name="confirm" value="save-catalogue">
      <input type="hidden" name="expected_revision" value="${escapeHtml(String(revision))}">
      <p><label>title <input name="title" required value="${escapeHtml(document.title || "")}"></label></p>
      <p><label>blurb <textarea name="info">${escapeHtml(infoTextOf(document.info))}</textarea></label></p>
      <p><label><input type="checkbox" name="ordered" value="true"${
        document.ordered === false ? "" : " checked"
      }> Ordered sequence</label></p>
      <h2>Catalogues in this set</h2>
      ${entryFields(entries, {
        idName: "entry_id",
        reasonName: "entry_reason",
        removeName: "remove_entry"
      })}
      <fieldset>
        <legend>Add catalogue</legend>
        <p><label>id <input name="new_entry_id" list="meta-entry-options" placeholder="leaf-catalogue-id"></label></p>
        <datalist id="meta-entry-options">${addOptions}</datalist>
        <p><label>reason <textarea name="new_entry_reason"></textarea></label></p>
      </fieldset>
      <h2>See also</h2>
      <p class="meta"><code>relatedCatalogues</code> — not nested, no
      breadcrumb. May point at another meta catalogue.</p>
      ${entryFields(related, {
        idName: "related_id",
        reasonName: "related_reason",
        removeName: "remove_related"
      })}
      <fieldset>
        <legend>Add related catalogue</legend>
        <p><label>id <input name="new_related_id" list="meta-related-options" placeholder="catalogue-id"></label></p>
        <datalist id="meta-related-options">${relatedOptions}</datalist>
        <p><label>reason <textarea name="new_related_reason"></textarea></label></p>
      </fieldset>
      <p><button type="submit">Save working copy</button></p>
    </form>
    <form class="submit-pr" method="post" action="${escapeHtml(catalogueAdminPath(id))}">
      <p><button type="submit" name="confirm" value="publish"${publishDisabled}>${publishLabel}</button>
      <button type="submit" name="confirm" value="${PUBLISH_AND_CUE_CONFIRM}" class="secondary"${publishDisabled}
        title="Publish for public play and cue this snapshot for the next freeze into git.">${publishLabel} &amp; Cue</button></p>
    </form>
    ${activePublished && differsFromPublished
      ? `<form class="submit-pr" method="post" action="${escapeHtml(catalogueAdminPath(id))}">
           <input type="hidden" name="confirm" value="revert-published">
           <p><button type="submit" class="play-button secondary">Revert to published</button></p>
         </form>`
      : ""}
    ${renderFreezeCueForm(catalogueAdminPath(id), {
      published, withdrawn, cuedForFreeze: cuedForFreeze || readyForFreeze
    })}
    ${renderDocumentLifecycleForms(catalogueAdminPath(id), { published, withdrawn })}`;
  return pageShell(document.title || id, body);
}

function subcategoryEntries(document) {
  const subs = document?.subcategories;
  if (!subs || typeof subs !== "object" || Array.isArray(subs)) return [];
  return Object.entries(subs).sort(([left], [right]) => left.localeCompare(right));
}

function infoTextOf(info) {
  return typeof info === "string" ? info : (info?.text || "");
}

function infoLinkOf(info) {
  return typeof info === "object" && info ? (info.link || "") : "";
}

function infoExtraLinkOf(info) {
  return typeof info === "object" && info ? (info.extraLink || "") : "";
}

function domainSelect(selected) {
  const ids = Object.keys(DOMAINS).filter(id => !RESERVED_DOMAIN_IDS.has(id));
  const options = ['<option value="">—</option>'];
  if (selected && !ids.includes(selected)) {
    options.push(
      `<option value="${escapeHtml(selected)}" selected>${escapeHtml(selected)}</option>`
    );
  }
  for (const id of ids) {
    options.push(
      `<option value="${escapeHtml(id)}"${id === selected ? " selected" : ""}>${escapeHtml(DOMAINS[id].title || id)}</option>`
    );
  }
  return `<select name="domain">${options.join("")}</select>`;
}

function subcategoryFieldset(subId, definition) {
  return `<fieldset>
        <legend><code>${escapeHtml(subId)}</code></legend>
        <p><label>title <input name="subcategory.${escapeHtml(subId)}.title" required value="${escapeHtml(definition?.title || "")}"></label></p>
        <p><label>blurb <textarea name="subcategory.${escapeHtml(subId)}.info">${escapeHtml(infoTextOf(definition?.info))}</textarea></label></p>
        <p><label>link <input name="subcategory.${escapeHtml(subId)}.link" value="${escapeHtml(infoLinkOf(definition?.info))}" placeholder="wiki:Topic or https://…"></label></p>
        <p><label>extra link <input name="subcategory.${escapeHtml(subId)}.extraLink" value="${escapeHtml(infoExtraLinkOf(definition?.info))}"></label></p>
        <p><label><input type="checkbox" name="remove_subcategory" value="${escapeHtml(subId)}"> Remove on save</label></p>
      </fieldset>`;
}

// Domain title for display, or null when unassigned/unrecognized (a legacy
// or reserved id -- see RESERVED_DOMAIN_IDS -- falls back to null rather
// than throwing, same as an actually-empty domain).
function categoryDomainTitle(domainId) {
  return DOMAINS[domainId]?.title || null;
}

// Same grouping/order the live "all" page uses (renderDomainGroupedCategoryCards
// in overviewRenderer.js): domains alphabetical by title, categories
// alphabetical within each (already true of the incoming list-sorted-by-title
// order, so groups just partition it), domain-less categories last under
// "Other subjects" rather than first.
function groupCategoriesByDomain(categories) {
  const byDomain = new Map();
  const ungrouped = [];
  for (const item of categories) {
    const title = categoryDomainTitle(item.domain);
    if (!title) {
      ungrouped.push(item);
      continue;
    }
    if (!byDomain.has(item.domain)) byDomain.set(item.domain, []);
    byDomain.get(item.domain).push(item);
  }
  const groups = [...byDomain.keys()]
    .sort((a, b) => categoryDomainTitle(a).localeCompare(categoryDomainTitle(b)))
    .map(id => ({ id, title: categoryDomainTitle(id), items: byDomain.get(id) }));
  if (ungrouped.length) groups.push({ title: "Other subjects", items: ungrouped });
  return groups;
}

// Bold/colored only for a *confirmed* zero (a category or subcategory the
// live puzzle corpus genuinely has nothing in) -- never for null ("no data",
// e.g. a title that didn't resolve against categorySummaries), which would
// misrepresent a data gap as a content gap.
function puzzleCountCell(count) {
  if (count == null) return "—";
  return count === 0 ? `<strong class="zero-count">0</strong>` : escapeHtml(String(count));
}

function subcategoryListCell(subcategories) {
  if (!subcategories?.length) return "";
  return subcategories.map(sub => {
    const title = escapeHtml(sub.title);
    return sub.puzzleCount === 0
      ? `<strong class="zero-count">${title} (0)</strong>`
      : `${title} (${escapeHtml(String(sub.puzzleCount))})`;
  }).join(" · ");
}

function categorySubcategoryCell(item) {
  const published = subcategoryListCell(item.subcategories);
  const unpublished = subcategoryListCell(item.unpublishedSubcategories);
  if (!published && !unpublished) return "—";
  const unpublishedNote = unpublished
    ? `<div class="meta">Not on the published snapshot: ${unpublished}</div>`
    : "";
  return `${published}${unpublishedNote}`;
}

function categoryStatusCell(item) {
  if (item.withdrawn) return '<span class="badge">withdrawn</span>';
  if (!item.published) return '<span class="badge badge-warn">working copy only</span>';
  const unpublished = item.differsFromPublished
    ? ' <span class="badge badge-warn">unpublished changes</span>'
    : "";
  return `${publishedPlaceBadge(item)} ${renderPublishedFreezeBadges(item)}${unpublished}`;
}

// Subjects players would see without a blurb, newest additions from
// terminology-mcp included. Each links to the field that fills it.
function renderNeedsCopy(needsCopy) {
  if (!needsCopy?.length) return "";
  const items = needsCopy.map(item => {
    const href = item.kind === "domain"
      ? `/admin/domains/${encodeURIComponent(item.id)}`
      : `/admin/categories/${encodeURIComponent(item.id)}${item.sub ? `#sub-${encodeURIComponent(item.sub)}` : ""}`;
    const where = item.kind === "domain" ? "domain" : item.sub ? `subcategory of ${escapeHtml(item.categoryTitle || item.id)}` : "category";
    return `<li><a href="${escapeHtml(href)}">${escapeHtml(item.title)}</a> <span class="meta">${where}</span></li>`;
  }).join("\n");
  return `<section class="needs-copy">
      <h2>Needs player copy (${needsCopy.length})</h2>
      <p class="meta">No blurb yet. Players see these without the short
      explanation and link the rest have.</p>
      <ul>${items}</ul>
    </section>`;
}

export function renderCategoryListPage(categories, {
  notice = null,
  needsCopy = [],
  domainCopyIds = [],
  terminologyUrl = null
} = {}) {
  const editableDomains = new Set(domainCopyIds);
  function categoryRow(item) {
    return `<tr>
    <td><a href="/admin/categories/${encodeURIComponent(item.id)}">${escapeHtml(item.title || item.id)}</a></td>
    <td>${escapeHtml(categoryDomainTitle(item.domain) || "—")}</td>
    <td><code>${escapeHtml(item.id)}</code></td>
    <td>${categoryStatusCell(item)}</td>
    <td>${puzzleCountCell(item.puzzleCount)}</td>
    <td class="meta">${categorySubcategoryCell(item)}</td>
  </tr>`;
  }
  const rows = groupCategoriesByDomain(categories)
    .map(group => {
      const blurb = group.id && editableDomains.has(group.id)
        ? ` <a class="meta" href="/admin/domains/${encodeURIComponent(group.id)}">domain blurb</a>`
        : "";
      return `<tr class="domain-divider"><td colspan="6">${escapeHtml(group.title)}${blurb}</td></tr>
      ${group.items.map(categoryRow).join("\n")}`;
    })
    .join("\n");
  const table = categories.length
    ? `<table>
         <thead><tr><th>Title</th><th>Domain</th><th>Id</th><th>Status</th><th>Puzzles</th><th>Subcategories</th></tr></thead>
         <tbody>${rows}</tbody>
       </table>`
    : "<p>No categories yet.</p>";
  const source = terminologyUrl
    ? `<p class="meta">Domains, categories, and subcategories come from
    terminology-mcp's <a href="${escapeHtml(`${terminologyUrl}/?scheme=cc-subjects`)}"><code>cc-subjects</code></a>:
    add, rename, or move them there and they arrive here within a minute.
    This page writes their player copy -- blurbs and links.</p>`
    : "";
  const body = `<h1>Categories</h1>
    ${renderContentPublicationNotice(notice)}
    ${source}
    ${renderNeedsCopy(needsCopy)}
    <p class="meta">Shared taxonomy documents in D1. Title, domain, blurb, and
    registered subcategories. Puzzle membership stays derived.
    <span class="badge badge-new">add on next freeze</span> marks a published
    D1 row that git does not have yet and that you cued.
    <span class="badge">not cued for freeze</span> remains published for
    public play; it has no explicit freeze cue. A row with no freeze badge
    came from git or was frozen already.
    <span class="badge badge-warn">unpublished changes</span> means the working
    copy differs from the published D1 snapshot that public play reads.
    The subcategory column is that snapshot. Names under “Not on the published snapshot” exist only on the
    working copy.
    Cue means you are done and returns to this list.
    ${navLinks()}</p>
    <form class="new-catalogue" method="post" action="/admin/categories">
      <h2>New category</h2>
      <p class="meta">For categories outside the subject taxonomy, like Trivia
      and Vocabulary; subject categories are added in terminology-mcp.
      Creates a working copy. Publish makes it available to public
      play after the cache refreshes. Membership stays derived from puzzles.</p>
      <input type="hidden" name="confirm" value="create-category">
      <p><label>id <input name="id" required pattern="[a-z0-9]+(?:-[a-z0-9]+)*" placeholder="molecular-biology"></label></p>
      <p><label>title <input name="title" required placeholder="Molecular Biology"></label></p>
      <p><label>domain ${domainSelect("")}</label></p>
      <p><label>blurb <textarea name="info"></textarea></label></p>
      <p><button type="submit">Create and open editor</button></p>
    </form>
    ${table}`;
  return pageShell("Categories", body);
}

// Published categories are corpus-mcp's tag vocabulary; its filter takes in
// the subcategories too.
function renderCorpusBooksLink(termId) {
  const href = corpusBooksTaggedHref(termId);
  if (!href) return "";
  return `<p class="meta"><a href="${escapeHtml(href)}">Corpus books tagged
    <code>${escapeHtml(termId)}</code></a> or a subcategory of it.</p>`;
}

function infoFields(prefix, info) {
  return `<p><label>blurb <textarea name="${prefix}info">${escapeHtml(infoTextOf(info))}</textarea></label></p>
        <p><label>link <input name="${prefix}link" value="${escapeHtml(infoLinkOf(info))}" placeholder="wiki:Topic or https://…"></label></p>
        <p><label>extra link <input name="${prefix}extraLink" value="${escapeHtml(infoExtraLinkOf(info))}"></label></p>`;
}

function termLink(href, label = "edit in terminology-mcp") {
  return href ? `<a class="meta" href="${escapeHtml(href)}">${label}</a>` : "";
}

// A subject terminology-mcp owns: its title and subcategories are shown,
// not edited; the form writes player copy only.
function managedCategoryForm(id, document, revision, managed) {
  const subcategories = subcategoryEntries(document);
  const subcategoryFields = subcategories.length
    ? subcategories.map(([subId, definition]) => `<fieldset id="sub-${escapeHtml(subId)}">
        <legend>${escapeHtml(definition?.title || subId)} <code>${escapeHtml(subId)}</code>
        ${termLink(managed.subcategoryHrefs?.[subId])}</legend>
        ${infoFields(`subcategory.${escapeHtml(subId)}.`, definition?.info)}
      </fieldset>`).join("\n")
    : "<p class=\"meta\">No subcategories in terminology-mcp under this category.</p>";
  return `<p class="meta">Title, domain, and subcategories come from
    terminology-mcp's <code>cc-subjects</code> ${termLink(managed.termHref, "(open this term)")}.
    Rename, add, or move them there; this page writes the player copy.
    Domain: ${escapeHtml(DOMAINS[document.domain]?.title || document.domain || "—")}
    ${termLink(managed.domainHref)}.</p>
    <form class="category-edit" method="post" action="/admin/categories/${encodeURIComponent(id)}">
      <input type="hidden" name="confirm" value="save-category">
      <input type="hidden" name="expected_revision" value="${escapeHtml(String(revision))}">
      ${infoFields("", document.info)}
      <h2>Subcategories</h2>
      ${subcategoryFields}
      <p><button type="submit">Save working copy</button></p>
    </form>`;
}

export function renderCategoryEditPage({
  id,
  document,
  revision,
  published = false,
  withdrawn = false,
  differsFromPublished = false,
  freezeAdd = false,
  gitSeedCue = false,
  cuedForFreeze = false,
  readyForFreeze = false,
  notice = null,
  managed = null
}) {
  const subcategories = subcategoryEntries(document);
  const subcategoryFields = subcategories.length
    ? subcategories.map(([subId, definition]) => subcategoryFieldset(subId, definition)).join("\n")
    : "<p class=\"meta\">No subcategories registered on this category yet.</p>";
  const activePublished = published && !withdrawn;
  const canPublish = !activePublished || differsFromPublished;
  const publishDisabled = canPublish ? "" : " disabled";
  const publishLabel = withdrawn ? "Republish" : "Publish";
  const lifecycleHint = withdrawn
    ? "The D1 snapshot is withdrawn. Republish this working copy to restore it to public play after the cache refreshes."
    : activePublished && !differsFromPublished
    ? "This working copy is already the published D1 snapshot. Edit it before publishing again."
    : activePublished
    ? "This working copy has unpublished changes. Publish to update the D1 snapshot used by public play. Freeze writes that snapshot, not this form, until you publish."
    : "This working copy has not been published to D1 yet.";
  const body = `<h1>${escapeHtml(document.title || id)}</h1>
    ${renderContentPublicationNotice(notice)}
    <p class="meta"><code>${escapeHtml(id)}</code>
    · draft revision ${escapeHtml(String(revision))}
    · ${withdrawn
      ? "withdrawn from public play"
      : published ? "published for public play" : "working copy only"}
    ${renderPublishedFreezeBadges({
      published, withdrawn, freezeAdd, gitSeedCue,
      cuedForFreeze: cuedForFreeze || readyForFreeze
    })}
    · ${navLinks()}</p>
    <p class="meta">${lifecycleHint}</p>
    ${activePublished ? renderCorpusBooksLink(categoryTermId(id, document.domain)) : ""}
    ${managed ? managedCategoryForm(id, document, revision, managed) : `<form class="category-edit" method="post" action="/admin/categories/${encodeURIComponent(id)}">
      <input type="hidden" name="confirm" value="save-category">
      <input type="hidden" name="expected_revision" value="${escapeHtml(String(revision))}">
      <p><label>title <input name="title" required value="${escapeHtml(document.title || "")}"></label></p>
      <p class="meta">The id above is the stable join used by puzzle
      <code>category</code> references. The title is display copy and can be
      reworded without rewriting puzzles; the id stays put.</p>
      <p><label>domain ${domainSelect(document.domain || "")}</label></p>
      <p><label>blurb <textarea name="info">${escapeHtml(infoTextOf(document.info))}</textarea></label></p>
      <p><label>link <input name="link" value="${escapeHtml(infoLinkOf(document.info))}" placeholder="wiki:Topic or https://…"></label></p>
      <p><label>extra link <input name="extraLink" value="${escapeHtml(infoExtraLinkOf(document.info))}"></label></p>
      <h2>Subcategories</h2>
      <p class="meta">Registered browse partitions. The id is the stable URL
      slug; titles and blurbs are copy. Puzzle assignment stays on each
      puzzle. Generated All/Other are not stored here. Check “Remove on save”
      and submit this form; the server will explain and reject the save if a
      live puzzle still cites that category/subcategory.</p>
      ${subcategoryFields}
      <fieldset>
        <legend>Add subcategory</legend>
        <p class="meta">Creates a partition on this working copy. It stays
        empty in the Library until a puzzle names this id.</p>
        <p><label>id <input name="new_subcategory_id" pattern="[a-z0-9]+(?:-[a-z0-9]+)*" placeholder="molecular-evolution"></label></p>
        <p><label>title <input name="new_subcategory_title"></label></p>
        <p><label>blurb <textarea name="new_subcategory_info"></textarea></label></p>
        <p><label>link <input name="new_subcategory_link" placeholder="wiki:Topic or https://…"></label></p>
      </fieldset>
      <p><button type="submit">Save working copy</button></p>
    </form>`}
    <form class="submit-pr" method="post" action="/admin/categories/${encodeURIComponent(id)}">
      <p><button type="submit" name="confirm" value="publish"${publishDisabled}>${publishLabel}</button>
      <button type="submit" name="confirm" value="${PUBLISH_AND_CUE_CONFIRM}" class="secondary"${publishDisabled}
        title="Publish for public play and cue this snapshot for the next freeze into git.">${publishLabel} &amp; Cue</button></p>
    </form>
    ${activePublished && differsFromPublished
      ? `<form class="submit-pr" method="post" action="/admin/categories/${encodeURIComponent(id)}">
           <input type="hidden" name="confirm" value="revert-published">
           <p><button type="submit" class="play-button secondary">Revert to published</button></p>
         </form>`
      : ""}
    ${renderFreezeCueForm(`/admin/categories/${encodeURIComponent(id)}`, {
      published, withdrawn, cuedForFreeze: cuedForFreeze || readyForFreeze
    })}
    ${renderDocumentLifecycleForms(`/admin/categories/${encodeURIComponent(id)}`, {
      // terminology-mcp decides whether a subject exists.
      published: managed ? false : published,
      withdrawn
    })}`;
  return pageShell(document.title || id, body);
}

// A domain's player copy. Domains have no working copy: the copy is
// published straight onto the current row, which carries nothing else a
// person edits here.
export function renderDomainCopyPage({ id, document, termHref = null, saved = false }) {
  const body = `<h1>${escapeHtml(document.title || id)}</h1>
    <p class="meta"><code>${escapeHtml(id)}</code> · domain · ${navLinks()}</p>
    ${saved ? '<p role="status">Published. Public play picks it up after the cache refreshes.</p>' : ""}
    <p class="meta">The title comes from terminology-mcp's <code>cc-subjects</code>
    ${termLink(termHref, "(open this term)")}. The blurb and links below are
    player copy, shown on the category browse screen and the domain's
    Library card. Publish writes them to public play.</p>
    <form class="category-edit" method="post" action="/admin/domains/${encodeURIComponent(id)}">
      <input type="hidden" name="confirm" value="publish-domain-copy">
      ${infoFields("", document.info)}
      <p><button type="submit">Publish</button> <a href="/admin/categories">Back to categories</a></p>
    </form>`;
  return pageShell(document.title || id, body);
}
