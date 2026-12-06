// Strictly authoring/editorial settings. Not deployment, ports, or MCP URLs.
// Credit wording, AI-system names and model names belong to provenance-mcp;
// the byline renderer is modules/authoringProvenance.js.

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
  // The name an editor is credited by when sign-in gives none is left unset
  // here (a public repo names no one); it is read from AUTHORING_AUTHOR_NAME
  // when used (defaultAuthorName). A settings object may set a name, or null
  // for none.
  credit: Object.freeze({})
});

export default AUTHORING_SETTINGS;
