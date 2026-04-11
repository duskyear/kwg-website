import type { PageType } from "@/types/chat";

export function getWelcomeMessageKey(pageType?: PageType) {
  switch (pageType) {
    case "product":
      return "chat.welcomeProduct";
    case "contact":
    case "quote":
      return "chat.welcomeContact";
    default:
      return "chat.welcomeHome";
  }
}

export function getQuickActions(pageType?: PageType) {
  if (pageType === "product") {
    return [
      "Is this product suitable for my project?",
      "Do you support customization?",
      "Can I request technical details?",
    ];
  }

  if (pageType === "contact" || pageType === "quote") {
    return [
      "I want to request a quote",
      "How can I contact sales?",
      "What information should I provide?",
    ];
  }

  return [
    "What products do you offer?",
    "Do you support OEM customization?",
    "How can I request a quote?",
  ];
}

