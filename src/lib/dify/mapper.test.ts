import { describe, expect, it } from "vitest";

import { buildDifyChatRequest, mapDifyChatResponse } from "./mapper";

describe("buildDifyChatRequest", () => {
  it("includes the page context and omits conversation id when absent", () => {
    expect(
      buildDifyChatRequest({
        userId: "session-1",
        query: "Hello",
        locale: "en",
        pageType: "home",
        pageUrl: "/en",
        productSlug: null,
      }),
    ).toEqual({
      inputs: {
        locale: "en",
        page_type: "home",
        page_url: "/en",
        product_slug: null,
      },
      query: "Hello",
      response_mode: "blocking",
      user: "session-1",
    });
  });
});

describe("mapDifyChatResponse", () => {
  it("normalizes the response payload", () => {
    expect(
      mapDifyChatResponse({
        answer: "Sure",
        conversation_id: "conversation-1",
        message_id: "message-1",
        metadata: {
          retriever_resources: [{ dataset_name: "FAQ" }],
        },
      }),
    ).toEqual({
      answer: "Sure",
      conversationId: "conversation-1",
      messageId: "message-1",
      retrieverResources: [{ dataset_name: "FAQ" }],
    });
  });
});

