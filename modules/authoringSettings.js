// Strictly authoring/editorial settings — credit wording and related
// attribution knobs. Not deployment, ports, or MCP URLs.
//
// Known generative hosts: modules/authoringHosts.js
//
// Credit model: parse known bylines into { hosts, author }, then render with
// the preferred template. `accept` patterns are the only rewrite vocabulary;
// grow them when a real puzzle line fails to parse — do not invent ahead.
// Templates use {hosts} and {author}.

import { AUTHORING_HOSTS } from "./authoringHosts.js";

export {
  AUTHORING_HOSTS,
  authoringHostLabel,
  isKnownGenerativeSystemName,
  knownHostLabelForName
} from "./authoringHosts.js";

/**
 * The editor's name for credits when sign-in gives none: the settings' own
 * `credit.defaultAuthorName` if it names one (null: none), otherwise
 * AUTHORING_AUTHOR_NAME, read when called (after .env is loaded).
 */
export function defaultAuthorName(settings = AUTHORING_SETTINGS, env = globalThis.process?.env) {
  const configured = settings?.credit?.defaultAuthorName;
  if (configured !== undefined) return typeof configured === "string" && configured.trim() ? configured.trim() : null;
  const fromEnv = env?.AUTHORING_AUTHOR_NAME;
  return typeof fromEnv === "string" && fromEnv.trim() ? fromEnv.trim() : null;
}

export const AUTHORING_SETTINGS = Object.freeze({
  credit: Object.freeze({
    maxLength: 160,
    // The name an editor is credited by when sign-in gives none: left unset
    // here (a public repo names no one), it is read from AUTHORING_AUTHOR_NAME
    // when used (defaultAuthorName). A settings object may set a name, or
    // null for none.
    // Template id used when both hosts and author are known.
    // Switch to "compact" for shorter bylines across suggestions + corpus.
    preferred: "directed",
    templates: Object.freeze({
      directed: "By {hosts}, with editorial direction by {author}",
      compact: "{hosts}; editor: {author}",
      draftedOnly: "Drafted with {hosts}",
      humanOnly: "By {author}"
    }),
    // Ordered; first match wins. hosts/author are 1-based capture groups.
    accept: Object.freeze([
      Object.freeze({
        id: "directed",
        pattern: /^By\s+(.+?),\s*with editorial direction by\s+(.+)$/i,
        hosts: 1,
        author: 2
      }),
      Object.freeze({
        id: "legacyAssist",
        pattern: /^By\s+(.+?),\s*with assistance from\s+(.+)$/i,
        author: 1,
        hosts: 2
      }),
      Object.freeze({
        id: "compact",
        pattern: /^(.+?);\s*editor:\s*(.+)$/i,
        hosts: 1,
        author: 2
      }),
      Object.freeze({
        id: "draftedOnly",
        pattern: /^Drafted with\s+(.+)$/i,
        hosts: 1
      }),
      Object.freeze({
        id: "assistedBy",
        pattern: /^Assisted by\s+(.+)$/i,
        hosts: 1
      }),
      Object.freeze({
        id: "humanOnly",
        pattern: /^By\s+([^,;]+)$/i,
        author: 1
      })
    ]),
    // Examples shown in schema/guidance/drafts UI (not live identity).
    exampleHost: "Cursor",
    exampleAuthor: "Jane Doe"
  }),
  hosts: AUTHORING_HOSTS
});

export function fillAuthoringTemplate(template, vars = {}) {
  return String(template ?? "").replace(/\{(\w+)\}/g, (_, key) => {
    const value = vars[key];
    return value == null ? "" : String(value);
  });
}

export function preferredCreditTemplateId(settings = AUTHORING_SETTINGS) {
  const preferred = settings.credit?.preferred;
  const templates = settings.credit?.templates || {};
  if (preferred && templates[preferred]) return preferred;
  return templates.directed ? "directed" : Object.keys(templates)[0] || "directed";
}

export function preferredLessonCreditExample(settings = AUTHORING_SETTINGS) {
  const credit = settings.credit || {};
  const id = preferredCreditTemplateId(settings);
  return fillAuthoringTemplate(credit.templates?.[id], {
    hosts: credit.exampleHost || "Cursor",
    author: credit.exampleAuthor || "Jane Doe"
  });
}

export function lessonCreditFieldDescription(settings = AUTHORING_SETTINGS) {
  const credit = settings.credit || {};
  const preferred = preferredLessonCreditExample(settings);
  const human = fillAuthoringTemplate(credit.templates?.humanOnly, {
    author: credit.exampleAuthor || "Jane Doe"
  });
  return (
    "Optional lesson byline the human sets on the drafts page. Preferred " +
    `shape when an MCP host drafted under human direction: "${preferred}". ` +
    `Human-only: "${human}". Omit for no footnote. Do not put this in ` +
    "content.text. Authoring agents must not write this field."
  );
}

export function lessonCreditSuggestionHint(settings = AUTHORING_SETTINGS) {
  const example = preferredLessonCreditExample(settings);
  return (
    `Preferred shape names the drafting host(s) and your editorial role, e.g. “${example}”. ` +
    "Applying appends another host when one is missing, or rewrites a known variant to the preferred wording. You remain accountable for the published text."
  );
}

export default AUTHORING_SETTINGS;
