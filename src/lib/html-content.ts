const BODY_CONTENT_REGEX = /<body\b[^>]*>([\s\S]*?)<\/body>/i;
const HTML_WRAPPER_REGEX = /^\s*(?:<!doctype html>\s*)?<html\b[^>]*>([\s\S]*?)<\/html>\s*$/i;

export function normalizeHtmlContent(content: string | null | undefined) {
  if (!content) {
    return "";
  }

  const trimmed = content.trim();
  if (!trimmed) {
    return "";
  }

  const bodyMatch = trimmed.match(BODY_CONTENT_REGEX);
  if (bodyMatch?.[1]) {
    return bodyMatch[1].trim();
  }

  const htmlWrapperMatch = trimmed.match(HTML_WRAPPER_REGEX);
  if (htmlWrapperMatch?.[1]) {
    return htmlWrapperMatch[1].trim();
  }

  return trimmed;
}
