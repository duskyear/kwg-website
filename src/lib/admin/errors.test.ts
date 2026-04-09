import { describe, expect, it } from "vitest";

import { getFriendlyProductSlugError } from "./errors";

describe("getFriendlyProductSlugError", () => {
  it("maps unique constraint errors to a friendly message", () => {
    expect(
      getFriendlyProductSlugError(
        'duplicate key value violates unique constraint "products_slug_key"',
      ),
    ).toBe("Product slug already exists. Please choose a different slug.");
  });

  it("returns null for unrelated errors", () => {
    expect(getFriendlyProductSlugError("some other error")).toBeNull();
  });
});
