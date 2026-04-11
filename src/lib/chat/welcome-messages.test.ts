import { describe, expect, it } from "vitest";

import { getQuickActions, getWelcomeMessageKey } from "./welcome-messages";

describe("welcome message helpers", () => {
  it("uses the home welcome key by default", () => {
    expect(getWelcomeMessageKey()).toBe("chat.welcomeHome");
  });

  it("uses the contact welcome key for quote pages", () => {
    expect(getWelcomeMessageKey("quote")).toBe("chat.welcomeContact");
  });

  it("returns home quick actions by default", () => {
    expect(getQuickActions()).toEqual([
      "What products do you offer?",
      "Do you support OEM customization?",
      "How can I request a quote?",
    ]);
  });
});

