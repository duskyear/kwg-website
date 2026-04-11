import type { Locale } from "@/lib/i18n/config";

export type ChatLocale = Locale;

export type PageType = "home" | "product" | "contact" | "quote" | "other";

export type DetectedIntent =
  | "general"
  | "product"
  | "quotation"
  | "certification"
  | "logistics"
  | "support"
  | "handoff";

export type RiskLevel = "low" | "medium" | "high";

export type ReplyMode = "normal" | "guarded" | "handoff_only";

export type ChatAction = {
  type: "ask" | "quote" | "contact" | "lead_form";
  label: string;
  value?: string;
};

export type ChatSource = {
  title: string;
  url?: string;
  type?: "faq" | "article" | "product" | "document";
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  difyMessageId?: string;
};

export type ChatRequest = {
  sessionId?: string;
  locale: ChatLocale;
  message: string;
  pageUrl?: string;
  pageType?: PageType;
  productSlug?: string | null;
};

export type ChatResponse = {
  ok: boolean;
  answer: string;
  sessionId: string;
  difyConversationId?: string;
  difyMessageId?: string;
  detectedIntent?: DetectedIntent;
  riskLevel?: RiskLevel;
  sources?: ChatSource[];
  followUpQuestions?: string[];
  suggestedActions?: ChatAction[];
  requireLeadForm?: boolean;
  requireHumanHandoff?: boolean;
};

export type ChatWidgetState =
  | "closed"
  | "open_idle"
  | "loading"
  | "answered"
  | "lead_form"
  | "handoff"
  | "error";
