// The edit page's read-only view of how a puzzle was made: its construction
// record (docs/STORAGE-DOMAINS.md), and where the saved working copy departs
// from it. An agent wrote the inventory and the check covers only part of
// its shape, so every field here may be missing or of another type.
import { isHttpArticleUrl } from "./learningIntroduction.js";
import { compareInventoryWithBoard } from "./puzzleInventory.js";

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[char]);
}

const text = value => (typeof value === "string" ? value.trim() : "");
const texts = value => (Array.isArray(value) ? value.map(text).filter(Boolean) : []);
const objects = value => (Array.isArray(value) ? value : [])
  .filter(item => item && typeof item === "object" && !Array.isArray(item));

function line(label, html) {
  return html ? `<p class="info-link"><span class="field-label">${label}:</span> ${html}</p>` : "";
}

// "Heading: what — why" lists, without entries that have nothing to say.
function section(heading, items) {
  const shown = items.filter(Boolean);
  return shown.length
    ? `<h3>${heading}</h3><ul>${shown.map(item => `<li>${item}</li>`).join("")}</ul>`
    : "";
}

function withReason(what, why) {
  if (!text(what)) return "";
  if (!text(why)) return `<strong>${escapeHtml(what)}</strong>`;
  const colon = /[.?!:]$/.test(text(what)) ? "" : ":";
  return `<strong>${escapeHtml(text(what))}</strong>${colon} ${escapeHtml(why)}`;
}

// compareInventoryWithBoard names a cluster or distinction, or one of these.
const PLACES = { bridge: "the bridges", connection: "the connections" };
const placeName = place => escapeHtml(PLACES[place] || place);

function source(anchor) {
  const title = text(anchor?.title);
  const url = text(anchor?.url);
  if (!title && !url) return "";
  const label = escapeHtml(title || url);
  const linked = isHttpArticleUrl(url)
    ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`
    : label;
  const pages = typeof anchor.pages === "number" ? String(anchor.pages) : text(anchor.pages);
  return [linked, escapeHtml(text(anchor.author)), pages && `pages ${escapeHtml(pages)}`]
    .filter(Boolean).join(", ");
}

function summaryOf({ dropped, added, moved, distinctionsNotOnBoard }) {
  const parts = [
    dropped.length && `${dropped.length} dropped`,
    added.length && `${added.length} added`,
    moved.length && `${moved.length} moved`,
    distinctionsNotOnBoard.length &&
      `${distinctionsNotOnBoard.length} distinction${distinctionsNotOnBoard.length === 1 ? "" : "s"} not on this board`
  ].filter(Boolean);
  return parts.length ? parts.join(", ") : "the board has every term of its inventory, and no others";
}

export function renderConstructionRecord(construction, document) {
  const inventory = construction?.inventory;
  if (!inventory || typeof inventory !== "object") return "";
  const changes = compareInventoryWithBoard(inventory, document);
  const distinctions = objects(inventory.distinctions);
  const nameById = new Map(distinctions.map(({ id, name }) => [id, text(name) || id]));
  const absent = new Set(changes.distinctionsNotOnBoard.map(({ id }) => id));
  const dropped = new Set(changes.dropped.map(({ term, from }) => JSON.stringify([from, term])));
  const scope = inventory.scope && typeof inventory.scope === "object" ? inventory.scope : {};
  const client = construction.client || {};
  const guidance = construction.guidance;

  return `<details class="construction-record">
    <summary>Construction record: ${escapeHtml(summaryOf(changes))}</summary>
    <p class="meta">The concept inventory this puzzle was made from, compared with the saved working copy.
      Differences are places to look, not faults. A renamed term shows as one dropped and one added.</p>
    ${section("Dropped", changes.dropped.map(({ term, from }) =>
      `<strong>${escapeHtml(term)}</strong>, from ${placeName(from)}`))}
    ${section("Added", changes.added.map(({ term, to }) =>
      `<strong>${escapeHtml(term)}</strong>, in ${placeName(to)}`))}
    ${section("Moved", changes.moved.map(({ term, from, to }) =>
      `<strong>${escapeHtml(term)}</strong>, from ${placeName(from)} to ${placeName(to)}`))}
    <h3>Inventory: ${escapeHtml(inventory.title || inventory.id)}</h3>
    ${line("thesis", escapeHtml(text(inventory.thesis)))}
    ${distinctions.map(distinction => `<div class="construction-distinction">
      <h4>${escapeHtml(distinction.name || distinction.id)}${absent.has(distinction.id) ? " (not on this board)" : ""}</h4>
      <p>${escapeHtml(text(distinction.job))}</p>
      ${line("terms", texts(distinction.candidateTerms).map(term =>
        dropped.has(JSON.stringify([distinction.name, term]))
          ? `<span class="diff-term-removed">${escapeHtml(term)}</span>`
          : escapeHtml(term)).join(", "))}
      ${line("source", source(distinction.anchor))}
      ${line("near duplicates", texts(distinction.nearDuplicates).map(escapeHtml).join(", "))}
    </div>`).join("\n")}
    ${section("Connections", objects(inventory.connections).map(({ concept, distinctions: linked, because }) =>
      withReason(concept, [
        texts(linked).map(id => nameById.get(id) || id).join(" and "), text(because)
      ].filter(Boolean).join(". "))))}
    ${line("no connections because", escapeHtml(text(inventory.noConnectionsBecause)))}
    ${section("Left out", objects(inventory.excluded).map(({ item, reason }) => withReason(item, reason)))}
    ${section("Other organizations considered", objects(inventory.rivalOrganizations)
      .map(({ alternative, chosenBecause }) => withReason(alternative, chosenBecause)))}
    ${line("in scope", escapeHtml(text(scope.in)))}
    ${line("out of scope", escapeHtml(text(scope.out)))}
    ${section("Open questions", texts(scope.openQuestions).map(escapeHtml))}
    ${section("Settled questions", objects(inventory.resolvedQuestions)
      .map(({ question, resolution }) => withReason(question, resolution)))}
    <p class="meta">Checked ${escapeHtml(construction.checkedAt || "at an unknown time")}${
      text(client.name) ? ` by ${escapeHtml([client.name, client.version, client.model].filter(Boolean).join(" "))}` : ""}${
      Number.isInteger(guidance?.major) ? `, guidance ${guidance.major}.${guidance.minor}` : ""}.</p>
  </details>`;
}
