const BODY_CONTENT_REGEX = /<body\b[^>]*>([\s\S]*?)<\/body>/i;
const HTML_WRAPPER_REGEX = /^\s*(?:<!doctype html>\s*)?<html\b[^>]*>([\s\S]*?)<\/html>\s*$/i;
const BLOCKED_TAGS = ["script", "style", "iframe", "object", "embed", "svg", "math"];
const VOID_TAGS = new Set(["br", "hr", "img"]);
const ALLOWED_TAGS = new Set([
  "a",
  "article",
  "aside",
  "blockquote",
  "br",
  "code",
  "div",
  "em",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "hr",
  "img",
  "li",
  "ol",
  "p",
  "pre",
  "section",
  "span",
  "strong",
  "table",
  "tbody",
  "td",
  "th",
  "thead",
  "tr",
  "ul",
]);

function isSafeUrl(value: string) {
  const trimmed = value.trim();
  return (
    trimmed.startsWith("/") ||
    trimmed.startsWith("#") ||
    /^[a-z][a-z0-9+.-]*:/i.test(trimmed) === false ||
    /^(https?|mailto|tel):/i.test(trimmed)
  );
}

function sanitizeAttributes(tagName: string, rawAttributes: string) {
  const allowedAttributes = new Set([
    "class",
    "id",
    "title",
    "aria-label",
    "aria-hidden",
    "role",
    "dir",
    "lang",
  ]);

  if (tagName === "a") {
    allowedAttributes.add("href");
    allowedAttributes.add("target");
    allowedAttributes.add("rel");
    allowedAttributes.add("download");
  }

  if (tagName === "img") {
    allowedAttributes.add("src");
    allowedAttributes.add("alt");
    allowedAttributes.add("width");
    allowedAttributes.add("height");
    allowedAttributes.add("loading");
    allowedAttributes.add("decoding");
    allowedAttributes.add("sizes");
  }

  if (tagName === "th" || tagName === "td") {
    allowedAttributes.add("colspan");
    allowedAttributes.add("rowspan");
    allowedAttributes.add("scope");
  }

  if (tagName === "blockquote") {
    allowedAttributes.add("cite");
  }

  if (tagName === "ol") {
    allowedAttributes.add("start");
    allowedAttributes.add("reversed");
    allowedAttributes.add("type");
  }

  if (tagName === "li") {
    allowedAttributes.add("value");
    allowedAttributes.add("type");
  }

  if (tagName === "code" || tagName === "pre") {
    allowedAttributes.add("class");
  }

  const attributes: string[] = [];

  rawAttributes.replace(
    /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g,
    (match, rawName: string, doubleQuoted?: string, singleQuoted?: string, bare?: string) => {
      const name = String(rawName).toLowerCase();
      const value = doubleQuoted ?? singleQuoted ?? bare ?? "";

      if (name.startsWith("on") || name === "style" || name === "srcdoc") {
        return "";
      }

      if (name.startsWith("data-") || name.startsWith("aria-")) {
        attributes.push(match.trim());
        return "";
      }

      if (!allowedAttributes.has(name)) {
        return "";
      }

      if ((name === "href" || name === "src" || name === "cite") && !isSafeUrl(value)) {
        return "";
      }

      if (value === "") {
        attributes.push(name);
        return "";
      }

      attributes.push(`${name}="${value.replace(/"/g, "&quot;")}"`);
      return "";
    },
  );

  return attributes.length ? ` ${attributes.join(" ")}` : "";
}

function sanitizeHtmlFragment(content: string) {
  let sanitized = content;

  for (const tag of BLOCKED_TAGS) {
    sanitized = sanitized.replace(
      new RegExp(`<${tag}\\b[\\s\\S]*?<\\/${tag}>`, "gi"),
      "",
    );
    sanitized = sanitized.replace(new RegExp(`<${tag}\\b[^>]*\/?>`, "gi"), "");
  }

  sanitized = sanitized.replace(/<!--[\s\S]*?-->/g, "");

  return sanitized.replace(/<\/?([a-zA-Z0-9-]+)([^>]*)>/g, (match, rawTagName: string, rawAttributes: string) => {
    const tagName = String(rawTagName).toLowerCase();
    const isClosingTag = match.startsWith("</");
    const isSelfClosing = /\/>\s*$/.test(match);

    if (!ALLOWED_TAGS.has(tagName)) {
      return "";
    }

    if (isClosingTag) {
      return VOID_TAGS.has(tagName) ? "" : `</${tagName}>`;
    }

    const attributes = sanitizeAttributes(tagName, rawAttributes);
    if (VOID_TAGS.has(tagName) || isSelfClosing) {
      return `<${tagName}${attributes}>`;
    }

    return `<${tagName}${attributes}>`;
  });
}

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
    return sanitizeHtmlFragment(htmlWrapperMatch[1].trim());
  }

  return sanitizeHtmlFragment(trimmed);
}
