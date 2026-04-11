import { describe, expect, it } from "vitest";

import { normalizeHtmlContent } from "./html-content";

describe("normalizeHtmlContent", () => {
  it("keeps a normal html fragment unchanged", () => {
    expect(normalizeHtmlContent("<h2>About KWG</h2><p>Intro</p>")).toBe(
      "<h2>About KWG</h2><p>Intro</p>",
    );
  });

  it("extracts the body from a full html document", () => {
    expect(
      normalizeHtmlContent(
        "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><title>About</title></head><body><h2>About KWG</h2><p>Intro</p></body></html>",
      ),
    ).toBe("<h2>About KWG</h2><p>Intro</p>");
  });

  it("removes obvious script injection vectors from rich text content", () => {
    expect(
      normalizeHtmlContent(
        '<p onclick="alert(1)">Intro</p><script>alert(2)</script><img src="/a.jpg" onerror="alert(3)">',
      ),
    ).toBe('<p>Intro</p><img src="/a.jpg">');
  });

  it("returns an empty string for missing content", () => {
    expect(normalizeHtmlContent(null)).toBe("");
    expect(normalizeHtmlContent(undefined)).toBe("");
    expect(normalizeHtmlContent("   ")).toBe("");
  });
});
