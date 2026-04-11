import { describe, expect, it } from "vitest";

import { evaluateRisk, type RiskDecision } from "./risk-routing";

describe("evaluateRisk", () => {
  it("treats quotation requests as high risk", () => {
    const decision = evaluateRisk("Can you give me a quotation for this product?");

    expect(decision).toEqual<RiskDecision>({
      detectedIntent: "quotation",
      riskLevel: "high",
      replyMode: "handoff_only",
      requireLeadForm: true,
      requireHumanHandoff: true,
      blockDirectAnswer: true,
    });
  });

  it("treats technical product questions as medium risk", () => {
    const decision = evaluateRisk("Is this product suitable for my project?");

    expect(decision.riskLevel).toBe("medium");
    expect(decision.detectedIntent).toBe("product");
    expect(decision.replyMode).toBe("guarded");
    expect(decision.blockDirectAnswer).toBe(false);
  });

  it("treats general company questions as low risk", () => {
    const decision = evaluateRisk("Who are you?");

    expect(decision).toMatchObject({
      detectedIntent: "general",
      riskLevel: "low",
      replyMode: "normal",
      requireLeadForm: false,
      requireHumanHandoff: false,
      blockDirectAnswer: false,
    });
  });
});

