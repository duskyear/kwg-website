import { beforeEach, describe, expect, it, vi } from "vitest";

const ensureChatSessionMock = vi.fn();
const updateSessionConversationMappingMock = vi.fn();
const askDifyMock = vi.fn();
const getSuggestedQuestionsMock = vi.fn();

const insertMock = vi.fn();
const updateMock = vi.fn();
const eqMock = vi.fn();
const selectMock = vi.fn();
const singleMock = vi.fn();
const maybeSingleMock = vi.fn();
const fromMock = vi.fn();
const supabaseMock = {
  from: fromMock,
};

vi.mock("@/lib/chat/session", () => ({
  ensureChatSession: ensureChatSessionMock,
  updateSessionConversationMapping: updateSessionConversationMappingMock,
}));

vi.mock("@/lib/dify/client", () => ({
  askDify: askDifyMock,
}));

vi.mock("@/lib/dify/suggested", () => ({
  getSuggestedQuestions: getSuggestedQuestionsMock,
}));

vi.mock("@/lib/supabase/server", () => ({
  getSupabaseServerClient: vi.fn(async () => supabaseMock),
}));

describe("POST /api/chat", () => {
  beforeEach(() => {
    vi.resetModules();
    ensureChatSessionMock.mockReset();
    updateSessionConversationMappingMock.mockReset();
    askDifyMock.mockReset();
    getSuggestedQuestionsMock.mockReset();
    insertMock.mockReset();
    updateMock.mockReset();
    eqMock.mockReset();
    selectMock.mockReset();
    singleMock.mockReset();
    maybeSingleMock.mockReset();
    fromMock.mockReset();

    fromMock.mockImplementation((table: string) => {
      if (table === "chat_messages") {
        return {
          insert: insertMock,
        };
      }

      if (table === "chat_sessions") {
        return {
          update: updateMock,
        };
      }

      return {};
    });

    insertMock.mockReturnValue({
      select: selectMock,
    });
    selectMock.mockReturnValue({
      single: singleMock,
      maybeSingle: maybeSingleMock,
    });
    updateMock.mockReturnValue({
      eq: eqMock,
    });
    eqMock.mockReturnValue({
      select: selectMock,
    });
    singleMock.mockResolvedValue({ data: { id: "record-1" }, error: null });
    maybeSingleMock.mockResolvedValue({ data: null, error: null });

    getSuggestedQuestionsMock.mockResolvedValue(["Ask about certificates"]);
  });

  it("returns a guarded response for quotation questions", async () => {
    ensureChatSessionMock.mockResolvedValue({
      id: "session-1",
      locale: "en",
      entry_page_url: "/en",
      entry_page_type: "home",
      current_page_url: "/en",
      current_page_type: "home",
      current_product_slug: null,
      dify_conversation_id: null,
      last_dify_message_id: null,
      lead_submitted: false,
      status: "active",
    });

    const { POST } = await import("./route");
    const response = await POST(
      new Request("https://example.com/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          locale: "en",
          message: "Can you give me a quotation?",
          pageUrl: "/en",
          pageType: "home",
        }),
      }),
    );

    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(askDifyMock).not.toHaveBeenCalled();
    expect(payload).toMatchObject({
      ok: true,
      sessionId: "session-1",
      riskLevel: "high",
      requireLeadForm: true,
      requireHumanHandoff: true,
    });
  });

  it("passes the current conversation id on same-page follow-up", async () => {
    ensureChatSessionMock.mockResolvedValue({
      id: "session-2",
      locale: "en",
      entry_page_url: "/en/products/a",
      entry_page_type: "product",
      current_page_url: "/en/products/a",
      current_page_type: "product",
      current_product_slug: "pump-a",
      dify_conversation_id: "conversation-1",
      last_dify_message_id: "message-0",
      lead_submitted: false,
      status: "active",
    });
    askDifyMock.mockResolvedValue({
      answer: "Yes, it can.",
      conversationId: "conversation-2",
      messageId: "message-2",
      retrieverResources: [],
    });

    const { POST } = await import("./route");
    const response = await POST(
      new Request("https://example.com/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          locale: "en",
          message: "Is this product suitable for my project?",
          pageUrl: "/en/products/a",
          pageType: "product",
          productSlug: "pump-a",
        }),
      }),
    );

    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(askDifyMock).toHaveBeenCalledWith(
      expect.objectContaining({
        userId: "session-2",
        query: "Is this product suitable for my project?",
        locale: "en",
        pageType: "product",
        pageUrl: "/en/products/a",
        productSlug: "pump-a",
        difyConversationId: "conversation-1",
      }),
    );
    expect(payload).toMatchObject({
      ok: true,
      sessionId: "session-2",
      difyConversationId: "conversation-2",
      difyMessageId: "message-2",
      followUpQuestions: ["Ask about certificates"],
    });
  });

  it("resets the conversation when the page context changes", async () => {
    ensureChatSessionMock.mockResolvedValue({
      id: "session-3",
      locale: "en",
      entry_page_url: "/en",
      entry_page_type: "home",
      current_page_url: "/en",
      current_page_type: "home",
      current_product_slug: null,
      dify_conversation_id: "conversation-3",
      last_dify_message_id: "message-3",
      lead_submitted: false,
      status: "active",
    });
    askDifyMock.mockResolvedValue({
      answer: "Here is the product overview.",
      conversationId: "conversation-4",
      messageId: "message-4",
      retrieverResources: [],
    });

    const { POST } = await import("./route");
    await POST(
      new Request("https://example.com/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          locale: "en",
          message: "Tell me about this product",
          pageUrl: "/en/products/a",
          pageType: "product",
          productSlug: "pump-a",
        }),
      }),
    );

    expect(askDifyMock).toHaveBeenCalledWith(
      expect.objectContaining({
        difyConversationId: null,
      }),
    );
  });
});

