import { validateCitations, validateLinkList } from "./contentValidation.js";
import { CREDIT_MAX_LENGTH as MAX_LESSON_CREDIT_LENGTH } from "./authoringProvenance.js";
import {
  articleIssues,
  LEARNING_MEDIA_TYPE,
  LEARNING_REQUIREMENTS
} from "./learningIntroduction.js";
import { lessonBlockIssues } from "./lessonBlocks.js";

export const MAX_LEARNING_MARKDOWN_BYTES = 128 * 1024;

function nonEmptyString(value) {
  return typeof value === "string" && !!value.trim();
}

function validateLearningArticle(article, fail) {
  for (const issue of articleIssues(article, "learningIntroduction.article")) fail(issue);
}

export function validateLearningIntroductionStructure(
  puzzle,
  { requireEmbedded = false } = {}
) {
  const introduction = puzzle?.learningIntroduction;
  if (introduction === undefined) return [];
  const errors = [];
  const fail = message => errors.push(message);
  if (!introduction || typeof introduction !== "object" ||
      Array.isArray(introduction)) {
    return ["learningIntroduction must be an object"];
  }
  if (!LEARNING_REQUIREMENTS.has(introduction.requirement)) {
    fail('learningIntroduction.requirement must be "optional", "recommended", or "required"');
  }
  for (const field of ["title", "summary", "credit"]) {
    if (introduction[field] !== undefined &&
        !nonEmptyString(introduction[field])) {
      fail(`learningIntroduction.${field} must be a non-empty string when present`);
    }
  }
  if (typeof introduction.credit === "string" &&
      introduction.credit.length > MAX_LESSON_CREDIT_LENGTH) {
    fail(
      `learningIntroduction.credit must be ${MAX_LESSON_CREDIT_LENGTH} characters or fewer`
    );
  }
  if (introduction.estimatedMinutes !== undefined &&
      (!Number.isInteger(introduction.estimatedMinutes) ||
        introduction.estimatedMinutes < 1 ||
        introduction.estimatedMinutes > 60)) {
    fail("learningIntroduction.estimatedMinutes must be an integer from 1 to 60");
  }
  const content = introduction.content;
  const article = introduction.article;
  const hasContent = content !== undefined;
  const hasArticle = article !== undefined;
  if (!hasContent && !hasArticle) {
    fail("learningIntroduction must provide content, article, or both");
  }
  if (!hasContent && hasArticle && introduction.requirement === "required") {
    fail(
      'learningIntroduction.requirement cannot be "required" when content is omitted; external article lessons must be "optional" or "recommended"'
    );
  }
  if (hasContent) {
    if (!content || typeof content !== "object" || Array.isArray(content)) {
      fail("learningIntroduction.content must be an object");
    } else {
      if (content.mediaType !== LEARNING_MEDIA_TYPE) {
        fail(`learningIntroduction.content.mediaType must be "${LEARNING_MEDIA_TYPE}"`);
      }
      const hasText = content.text !== undefined;
      const hasSrc = content.src !== undefined;
      if (hasText === hasSrc) {
        fail("learningIntroduction.content must provide exactly one of text or src");
      } else if (hasText) {
        if (!nonEmptyString(content.text)) {
          fail("learningIntroduction.content.text must be a non-empty string");
        } else if (new TextEncoder().encode(content.text).byteLength >
            MAX_LEARNING_MARKDOWN_BYTES) {
          fail(`learningIntroduction Markdown exceeds ${MAX_LEARNING_MARKDOWN_BYTES} bytes`);
        } else {
          lessonBlockIssues(content.text).forEach(fail);
        }
      } else {
        if (!nonEmptyString(content.src)) {
          fail("learningIntroduction.content.src must be a non-empty string");
        }
        if (requireEmbedded) {
          fail("hosted drafts must embed learningIntroduction.content.text; packaged src resources are added during repository publication");
        }
      }
    }
  }
  if (hasArticle) {
    validateLearningArticle(article, fail);
  }

  errors.push(
    ...validateLinkList(introduction.links, "learningIntroduction.links"),
    ...validateLinkList(introduction.sources, "learningIntroduction.sources"),
    ...validateCitations(introduction.citations, "learningIntroduction.citations")
  );
  return errors;
}
