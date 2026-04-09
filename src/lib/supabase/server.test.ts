import { beforeEach, describe, expect, it, vi } from "vitest";

const createServerClientMock = vi.fn(() => ({ client: true }));
const cookieStoreMock = {
  getAll: vi.fn(() => []),
  set: vi.fn(),
};
const cookiesMock = vi.fn(async () => cookieStoreMock);

vi.mock("next/headers", () => ({
  cookies: cookiesMock,
}));

vi.mock("@supabase/ssr", () => ({
  createServerClient: createServerClientMock,
}));

describe("getSupabaseServerClient", () => {
  beforeEach(() => {
    vi.resetModules();
    createServerClientMock.mockClear();
    cookiesMock.mockClear();
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://example.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "anon-key";
  });

  it("reuses the same client for repeated calls in one request", async () => {
    const { getSupabaseServerClient } = await import("./server");

    const [clientA, clientB] = await Promise.all([
      getSupabaseServerClient(),
      getSupabaseServerClient(),
    ]);

    expect(clientA).toStrictEqual(clientB);
    expect(createServerClientMock).toHaveBeenCalledTimes(1);
  });
});
