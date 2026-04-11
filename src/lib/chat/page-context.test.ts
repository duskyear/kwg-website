import { describe, expect, it } from "vitest";

import {
  getQuickActions,
  getWelcomeMessageKey,
  shouldResetConversation,
} from "./page-context";

describe("shouldResetConversation", () => {
  it("keeps the same conversation on the same page type and product", () => {
    expect(
      shouldResetConversation({
        previousPageType: "product",
        nextPageType: "product",
        previousProductSlug: "pump-a",
        nextProductSlug: "pump-a",
      }),
    ).toBe(false);
  });

  it("resets when the product slug changes", () => {
    expect(
      shouldResetConversation({
        previousPageType: "product",
        nextPageType: "product",
        previousProductSlug: "pump-a",
        nextProductSlug: "pump-b",
      }),
    ).toBe(true);
  });

  it("resets when the page type changes", () => {
    expect(
      shouldResetConversation({
        previousPageType: "home",
        nextPageType: "contact",
        previousProductSlug: null,
        nextProductSlug: null,
      }),
    ).toBe(true);
  });
});

describe("page context helpers", () => {
  it("returns the product welcome key for product pages", () => {
    expect(getWelcomeMessageKey("product")).toBe("chat.welcomeProduct");
  });

  it("returns product quick actions for product pages", () => {
    expect(getQuickActions("product")).toEqual([
      "Is this product suitable for my project?",
      "Do you support customization?",
      "Can I request technical details?",
    ]);
  });
});

