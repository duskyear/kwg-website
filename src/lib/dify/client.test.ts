import { beforeEach, describe, expect, it, vi } from "vitest";

describe("askDify", () => {
  beforeEach(() => {
    process.env.DIFY_BASE_URL = "https://example.dify.ai";
    process.env.DIFY_APP_API_KEY = "test-key";
  });

  it("posts a blocking chat request and normalizes the response", async () => {
    const fetchMock = vi.fn(async () => ({
      ok: true,
      json: async () => ({
        answer: "Hello there",
        conversation_id: "conversation-1",
        message_id: "message-1",
        metadata: { retriever_resources: [{ dataset_name: "FAQ" }] },
      }),
    }));

    vi.stubGlobal("fetch", fetchMock);
    const { askDify } = await import("./client");

    await expect(
      askDify({
        userId: "session-1",
        query: "Hello",
        locale: "en",
        pageType: "home",
        pageUrl: "/en",
        productSlug: null,
      }),
    ).resolves.toEqual({
      answer: "Hello there",
      conversationId: "conversation-1",
      messageId: "message-1",
      retrieverResources: [{ dataset_name: "FAQ" }],
    });

    expect(fetchMock).toHaveBeenCalledWith(
      "https://example.dify.ai/chat-messages",
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({
          Authorization: "Bearer test-key",
          "Content-Type": "application/json",
        }),
      }),
    );
  });
});

