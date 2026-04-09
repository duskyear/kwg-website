import { describe, expect, it } from "vitest";

import { buildLocaleSwitchHref, replaceLocaleInPathname } from "@/lib/i18n/pathnames";

describe("replaceLocaleInPathname", () => {
  it("replaces the locale segment for a nested detail page", () => {
    expect(replaceLocaleInPathname("/en/products/modular-skid", "de")).toBe(
      "/de/products/modular-skid",
    );
  });

  it("replaces the locale segment for the localized homepage", () => {
    expect(replaceLocaleInPathname("/zh", "pl")).toBe("/pl");
  });

  it("adds the locale prefix when the pathname is not yet localized", () => {
    expect(replaceLocaleInPathname("/news/sample-story", "en")).toBe(
      "/en/news/sample-story",
    );
  });
});

describe("buildLocaleSwitchHref", () => {
  it("preserves the current hash fragment when switching locales", () => {
    expect(buildLocaleSwitchHref("/en", "#about-us", "zh")).toBe("/zh#about-us");
  });
});
