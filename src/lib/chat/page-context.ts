import type { PageType } from "@/types/chat";

import { getQuickActions as getWelcomeQuickActions, getWelcomeMessageKey as getWelcomeMessageKeyFromMessages } from "./welcome-messages";

export function shouldResetConversation(input: {
  previousPageType?: PageType | null;
  nextPageType?: PageType | undefined;
  previousProductSlug?: string | null;
  nextProductSlug?: string | null | undefined;
}) {
  if (!input.previousPageType) {
    return false;
  }

  if (input.previousPageType !== input.nextPageType) {
    return true;
  }

  if (
    input.previousPageType === "product" &&
    input.previousProductSlug !== input.nextProductSlug
  ) {
    return true;
  }

  return false;
}

export function getWelcomeMessageKey(pageType?: PageType) {
  return getWelcomeMessageKeyFromMessages(pageType);
}

export function getQuickActions(pageType?: PageType) {
  return getWelcomeQuickActions(pageType);
}

