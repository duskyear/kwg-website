import { afterEach, describe, expect, it } from "vitest";

const originalEnv = {
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY:
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY,
};

function restoreEnv() {
  const env = process.env as Record<string, string | undefined>;

  if (originalEnv.NEXT_PUBLIC_SUPABASE_URL === undefined) {
    delete env.NEXT_PUBLIC_SUPABASE_URL;
  } else {
    env.NEXT_PUBLIC_SUPABASE_URL = originalEnv.NEXT_PUBLIC_SUPABASE_URL;
  }

  if (originalEnv.NEXT_PUBLIC_SUPABASE_ANON_KEY === undefined) {
    delete env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  } else {
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY = originalEnv.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  }

  if (originalEnv.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY === undefined) {
    delete env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;
  } else {
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY =
      originalEnv.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;
  }
}

describe("getSupabaseEnv", () => {
  afterEach(() => {
    restoreEnv();
  });

  it("uses the publishable key when the anon key variable is absent", async () => {
    const env = process.env as Record<string, string | undefined>;
    env.NEXT_PUBLIC_SUPABASE_URL = "https://example.supabase.co";
    delete env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY = "publishable-key";

    const { getSupabaseEnv, isSupabaseConfigured } = await import("./env");

    expect(getSupabaseEnv()).toEqual({
      url: "https://example.supabase.co",
      anonKey: "publishable-key",
    });
    expect(isSupabaseConfigured()).toBe(true);
  });
});
