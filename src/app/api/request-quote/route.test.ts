import { describe, expect, it } from "vitest";

import { POST } from "./route";

describe("request quote API route", () => {
  it("returns a not-implemented response until email delivery is wired", async () => {
    const response = await POST();
    const payload = await response.json();

    expect(response.status).toBe(501);
    expect(payload).toEqual({
      ok: false,
      message: "Request quote submission is not configured yet.",
    });
  });
});
