import type { ChatLocale } from "@/types/chat";

export type ChatLeadRequest = {
  sessionId: string;
  locale: ChatLocale;
  name?: string;
  email: string;
  company?: string;
  phone?: string;
  country?: string;
  inquiryType?: "quote" | "product" | "partnership" | "support";
  requirement: string;
  pageUrl?: string;
  source?: "chat_widget" | "quote_page" | "contact_page";
};

export type ChatLeadResponse = {
  ok: boolean;
  leadId?: string;
  message: string;
};

