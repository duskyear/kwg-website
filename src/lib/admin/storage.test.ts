import { describe, expect, it } from "vitest";

import { buildAdminImagePath } from "./storage";

describe("buildAdminImagePath", () => {
  it("creates stable folder paths for products", () => {
    expect(buildAdminImagePath("products", "demo.png")).toMatch(
      /^products\/\d{4}\/.+-demo\.png$/,
    );
  });

  it("strips non-ascii characters from uploaded file names", () => {
    expect(buildAdminImagePath("products", "未标题-1.jpg")).toMatch(
      /^products\/\d{4}\/[a-z0-9-]+\.jpg$/,
    );
  });
});
