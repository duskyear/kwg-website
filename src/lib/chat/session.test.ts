import { beforeEach, describe, expect, it, vi } from "vitest";

let cookieJar = new Map<string, string>();

const cookieStoreMock = {
  get: vi.fn((name: string) => {
    const value = cookieJar.get(name);
    return value ? { name, value } : undefined;
  }),
  set: vi.fn((name: string, value: string) => {
    cookieJar.set(name, value);
  }),
  getAll: vi.fn(() => []),
};

vi.mock("next/headers", () => ({
  cookies: vi.fn(async () => cookieStoreMock),
}));

vi.mock("@/lib/supabase/server", () => ({
  getSupabaseServerClient: vi.fn(async () => null),
}));

describe("chat session helpers", () => {
  beforeEach(() => {
    cookieJar = new Map();
    cookieStoreMock.get.mockClear();
    cookieStoreMock.set.mockClear();
  });

  it("creates a session cookie on first use and reuses it afterwards", async () => {
    const { ensureChatSession, getCookieSessionId } = await import("./session");

    const first = await ensureChatSession({
      locale: "en",
      pageUrl: "/en",
      pageType: "home",
    });
    const cookieId = await getCookieSessionId();
    const second = await ensureChatSession({
      locale: "en",
      pageUrl: "/en",
      pageType: "home",
    });

    expect(first.id).toBe(cookieId);
    expect(second.id).toBe(first.id);
    expect(cookieStoreMock.set).toHaveBeenCalledTimes(2);
  });

  it("keeps session updates as a no-op when supabase is unavailable", async () => {
    const { updateSessionConversationMapping } = await import("./session");

    await expect(
      updateSessionConversationMapping({
        sessionId: "session-1",
        difyConversationId: "conversation-1",
      }),
    ).resolves.toBeUndefined();
  });
});

