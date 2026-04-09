import { describe, expect, it } from "vitest";

import { buildMetadata } from "@/lib/seo";

describe("buildMetadata", () => {
  it("uses the provided title and description", () => {
    expect(
      buildMetadata({
        title: "Modular Process Skid",
        description: "Fast-deploy modular package for process integration.",
      }),
    ).toMatchObject({
      title: "Modular Process Skid",
      description: "Fast-deploy modular package for process integration.",
    });
  });

  it("falls back to a branded title when no title is provided", () => {
    expect(
      buildMetadata({
        title: null,
        description: "KWG industrial delivery",
      }),
    ).toMatchObject({
      title: "KWG Industrial",
      description: "KWG industrial delivery",
    });
  });
});
