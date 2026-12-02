// GET /admin/drafts/<id>/lesson: a puzzle's lesson as the player sees it,
// without opening the board. The page mounts the player's own
// <cc-learning-introduction> element in its inline mode, so what an editor
// reads here is rendered by the same code as the Lesson dialog in play.
//
// The puzzle list stores the lessons its current filter shows, in order, in
// sessionStorage when a Lesson link is followed; this page reads that queue
// for Previous / Next, so a bulk lesson pass can be read straight through.

export const LESSON_QUEUE_STORAGE_KEY = "cc-admin-lesson-queue";

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[char]);
}

// JSON inside <script type="application/json">: only "<" can end the element.
function scriptJson(value) {
  return JSON.stringify(value ?? null).replace(/</g, "\\u003c");
}

export function lessonReviewHref(id, version = null) {
  const base = `/admin/drafts/${encodeURIComponent(id)}/lesson`;
  return version === "published" ? `${base}?version=published` : base;
}

const LESSON_PAGE_STYLE = `
  body { padding: 18px 20px 40px; }
  .lesson-review-bar {
    max-width: 720px;
    margin: 0 auto 14px;
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px 16px;
    font-size: 14px;
  }
  .lesson-review-bar a { color: var(--blue); }
  .lesson-review-bar .versions a, .lesson-review-bar .versions strong { margin-right: 10px; }
  .lesson-review-note {
    max-width: 720px;
    margin: 0 auto 12px;
    color: var(--ink-soft);
    font-size: 13px;
  }
  .lesson-review-empty {
    max-width: 720px;
    margin: 30px auto;
    color: var(--ink-soft);
  }
  [data-lesson-queue][hidden] { display: none; }
`;

const LESSON_QUEUE_SCRIPT = `
(function () {
  var nav = document.querySelector("[data-lesson-queue]");
  if (!nav) return;
  var queue;
  try {
    queue = JSON.parse(sessionStorage.getItem(${JSON.stringify(LESSON_QUEUE_STORAGE_KEY)}) || "[]");
  } catch (error) {
    queue = [];
  }
  if (!Array.isArray(queue)) return;
  var here = location.pathname;
  var index = -1;
  for (var i = 0; i < queue.length; i += 1) {
    if (queue[i] && queue[i].href === here) { index = i; break; }
  }
  if (index === -1 || queue.length < 2) return;
  function link(entry, label) {
    var anchor = document.createElement("a");
    anchor.href = entry.href;
    anchor.textContent = label;
    anchor.title = entry.title || entry.href;
    return anchor;
  }
  if (index > 0) nav.appendChild(link(queue[index - 1], "\\u2190 Previous"));
  var position = document.createElement("span");
  position.textContent = " " + (index + 1) + " of " + queue.length + " ";
  nav.appendChild(position);
  if (index < queue.length - 1) nav.appendChild(link(queue[index + 1], "Next \\u2192"));
  nav.hidden = false;
  document.addEventListener("keydown", function (event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    var target = event.key === "ArrowLeft" ? queue[index - 1]
      : event.key === "ArrowRight" ? queue[index + 1] : null;
    if (target) location.href = target.href;
  });
})();
`;

const LESSON_MOUNT_SCRIPT = `
import { normalizedLearningIntroduction } from "/modules/learningIntroduction.js";
import "/modules/learningIntroductionElement.js";
const data = JSON.parse(document.getElementById("lesson-data").textContent);
const element = document.getElementById("lesson-view");
if (data && element) {
  element.model = {
    puzzle: data.puzzle,
    introduction: normalizedLearningIntroduction(data.puzzle),
    about: data.about,
    gate: false,
    status: null
  };
  element.openLesson(null);
}
`;

/**
 * @param {{
 *   id: string,
 *   title: string,
 *   editHref: string,
 *   version: "working" | "published",
 *   shown: { puzzle: object, about: object } | null,
 *   hasWorkingCopy: boolean,
 *   hasPublished: boolean,
 *   differsFromPublished: boolean
 * }} options
 */
export function renderLessonReviewPage({
  id,
  title,
  editHref,
  version,
  shown,
  hasWorkingCopy,
  hasPublished,
  differsFromPublished
}) {
  const hasLesson = Boolean(shown?.puzzle?.learningIntroduction);
  const versionLinks = [];
  if (hasWorkingCopy && hasPublished) {
    versionLinks.push(version === "working"
      ? "<strong>Working copy</strong>"
      : `<a href="${escapeHtml(lessonReviewHref(id))}">Working copy</a>`);
    versionLinks.push(version === "published"
      ? "<strong>Published</strong>"
      : `<a href="${escapeHtml(lessonReviewHref(id, "published"))}">Published</a>`);
  }
  const note = hasWorkingCopy && hasPublished
    ? differsFromPublished
      ? "The working copy's lesson differs from the published one."
      : "The working copy's lesson matches the published one."
    : hasWorkingCopy
      ? "Working copy. Not published yet."
      : "Published. No working copy.";
  const versionLabel = version === "published" ? "published puzzle" : "working copy";
  const body = `
  <nav class="lesson-review-bar">
    <span><a href="/admin/drafts">← Puzzles</a> · <a href="${escapeHtml(editHref)}">Edit</a></span>
    <span class="versions">${versionLinks.join("")}</span>
    <span data-lesson-queue hidden></span>
  </nav>
  <p class="lesson-review-note">${escapeHtml(title)} · <code>${escapeHtml(id)}</code> · ${escapeHtml(note)}</p>
  ${hasLesson
    ? `<cc-learning-introduction id="lesson-view" inline></cc-learning-introduction>`
    : `<p class="lesson-review-empty">The ${versionLabel} has no lesson.</p>`}
  <script type="application/json" id="lesson-data">${scriptJson(hasLesson ? shown : null)}</script>`;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>Lesson: ${escapeHtml(title)}</title>
  <link rel="stylesheet" href="/styles.css">
  <style>${LESSON_PAGE_STYLE}</style>
</head>
<body>${body}
<script>${LESSON_QUEUE_SCRIPT}</script>
<script type="module">${LESSON_MOUNT_SCRIPT}</script>
</body>
</html>`;
}
