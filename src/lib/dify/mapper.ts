import type { ChatLocale, PageType } from "@/types/chat";

import type { DifyChatRequest, DifyChatResponse } from "./types";

export type BuildDifyChatRequestInput = {
  userId: string;
  query: string;
  locale: ChatLocale;
  pageType?: PageType;
  pageUrl?: string;
  productSlug?: string | null;
  difyConversationId?: string | null;
};

export function buildDifyChatRequest(
  input: BuildDifyChatRequestInput,
): DifyChatRequest {
  const payload: DifyChatRequest = {
    inputs: {
      locale: input.locale,
      page_type: input.pageType ?? "other",
      page_url: input.pageUrl ?? null,
      product_slug: input.productSlug ?? null,
    },
    query: input.query,
    response_mode: "blocking",
    user: input.userId,
  };

  if (input.difyConversationId) {
    payload.conversation_id = input.difyConversationId;
  }

  return payload;
}

export function mapDifyChatResponse(response: DifyChatResponse) {
  return {
    answer: response.answer,
    conversationId: response.conversation_id,
    messageId: response.message_id,
    retrieverResources: response.metadata?.retriever_resources ?? [],
  };
}

