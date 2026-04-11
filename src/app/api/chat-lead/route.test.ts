import { beforeEach, describe, expect, it, vi } from "vitest";

const sendChatLeadNotificationMock = vi.fn();
const insertMock = vi.fn();
const updateMock = vi.fn();
const eqMock = vi.fn();
const selectMock = vi.fn();
const singleMock = vi.fn();
const fromMock = vi.fn();

vi.mock("@/lib/mail/send-chat-lead", () => ({
  sendChatLeadNotification: sendChatLeadNotificationMock,
}));

vi.mock("@/lib/supabase/server", () => ({
  getSupabaseServerClient: vi.fn(async () => ({
    from: fromMock,
  })),
}));

describe("POST /api/chat-lead", () => {
  beforeEach(() => {
    vi.resetModules();
    sendChatLeadNotificationMock.mockReset();
    insertMock.mockReset();
    updateMock.mockReset();
    eqMock.mockReset();
    selectMock.mockReset();
    singleMock.mockReset();
    fromMock.mockReset();

    fromMock.mockImplementation((table: string) => {
      if (table === "chat_leads") {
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
    });
    updateMock.mockReturnValue({
      eq: eqMock,
    });
    eqMock.mockResolvedValue({ error: null });
    singleMock.mockResolvedValue({ data: { id: "lead-1" }, error: null });
    sendChatLeadNotificationMock.mockResolvedValue(undefined);
  });

  it("persists a lead and marks the session as handed off", async () => {
    const { POST } = await import("./route");
    const response = await POST(
      new Request("https://example.com/api/chat-lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          sessionId: "session-1",
          locale: "en",
          email: "buyer@example.com",
          requirement: "Need a quote for 100 units",
          source: "chat_widget",
        }),
      }),
    );

    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(payload).toEqual({
      ok: true,
      leadId: "lead-1",
      message: "Thank you. Our team will follow up with you soon.",
    });
    expect(sendChatLeadNotificationMock).toHaveBeenCalledWith(
      expect.objectContaining({
        leadId: "lead-1",
        email: "buyer@example.com",
      }),
    );
    expect(updateMock).toHaveBeenCalledWith(
      expect.objectContaining({
        lead_submitted: true,
        status: "handoff",
      }),
    );
  });
});

