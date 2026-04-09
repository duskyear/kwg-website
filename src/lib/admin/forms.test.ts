import { describe, expect, it } from "vitest";

import { getLocalizedFieldName, getSiteSettingsSections, toPublishState } from "./forms";

describe("admin form helpers", () => {
  it("builds localized field names", () => {
    expect(getLocalizedFieldName("title", "zh")).toBe("title_zh");
  });

  it("maps publish actions", () => {
    expect(toPublishState("publish")).toBe(true);
    expect(toPublishState("draft")).toBe(false);
  });
});

describe("getSiteSettingsSections", () => {
  it("returns stable admin editing groups", () => {
    expect(getSiteSettingsSections()).toEqual([
      "general",
      "seo",
      "hero",
      "homepage",
      "footer",
    ]);
  });
});
