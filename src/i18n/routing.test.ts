import { describe, expect, it } from "vitest";

import { routing } from "@/i18n/routing";

describe("routing", () => {
  it("disables browser language detection", () => {
    expect(routing.localeDetection).toBe(false);
  });

  it("keeps English as the default locale", () => {
    expect(routing.defaultLocale).toBe("en");
  });
});
