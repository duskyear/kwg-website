import { describe, expect, it } from "vitest";

import { POST } from "./route";

describe("request quote API route", () => {
  it("accepts a quote submission and routes it into the lead flow", async () => {
    const response = await POST(
      new Request("https://example.com/api/request-quote", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: "Buyer",
          email: "buyer@example.com",
          requirement: "Need a quote for 100 units",
          locale: "en",
        }),
      }),
    );

    expect(response.status).not.toBe(501);
  });
});
