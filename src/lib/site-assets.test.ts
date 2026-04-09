import { describe, expect, it } from "vitest";

import { getRemoteImageHostnames } from "@/lib/site-assets";

describe("getRemoteImageHostnames", () => {
  it("adds the Supabase hostname when a project URL is configured", () => {
    expect(
      getRemoteImageHostnames("https://demo-project.supabase.co"),
    ).toContain("demo-project.supabase.co");
  });

  it("keeps the default image hosts when no Supabase URL is configured", () => {
    expect(getRemoteImageHostnames()).toEqual([
      "images.unsplash.com",
      "plus.unsplash.com",
    ]);
  });
});
