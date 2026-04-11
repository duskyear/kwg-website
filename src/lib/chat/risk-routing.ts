import type { DetectedIntent, ReplyMode, RiskLevel } from "@/types/chat";

export type RiskDecision = {
  detectedIntent: DetectedIntent;
  riskLevel: RiskLevel;
  replyMode: ReplyMode;
  requireLeadForm: boolean;
  requireHumanHandoff: boolean;
  blockDirectAnswer: boolean;
};

const HIGH_RISK_PATTERNS = [
  /\b(price|pricing|quotation|quote|cost)\b/i,
  /\b(delivery|lead time|shipment time|timeline)\b/i,
  /\b(ce|certificate|certification|compliance)\b/i,
  /\b(warranty|after-sales|claim|refund)\b/i,
  /\b(custom|customization|oem|odm|project solution)\b/i,
];

const MEDIUM_RISK_PATTERNS = [
  /\b(technical details|specification|suitable for|application)\b/i,
  /\b(logistics|shipping|export)\b/i,
];

export function evaluateRisk(message: string): RiskDecision {
  const normalized = message.trim();
  const isHigh = HIGH_RISK_PATTERNS.some((pattern) => pattern.test(normalized));
  const isMedium = MEDIUM_RISK_PATTERNS.some((pattern) => pattern.test(normalized));

  let detectedIntent: DetectedIntent = "general";

  if (/\b(quote|quotation|price|pricing|cost)\b/i.test(normalized)) {
    detectedIntent = "quotation";
  } else if (/\b(certificate|certification|ce|compliance)\b/i.test(normalized)) {
    detectedIntent = "certification";
  } else if (/\b(shipping|logistics|delivery|lead time)\b/i.test(normalized)) {
    detectedIntent = "logistics";
  } else if (/\b(support|after-sales|warranty|claim|refund)\b/i.test(normalized)) {
    detectedIntent = "support";
  } else if (/\b(product|model|custom|customization|oem|application)\b/i.test(normalized)) {
    detectedIntent = "product";
  }

  if (isHigh) {
    return {
      detectedIntent,
      riskLevel: "high",
      replyMode: "handoff_only",
      requireLeadForm: true,
      requireHumanHandoff: true,
      blockDirectAnswer: true,
    };
  }

  if (isMedium) {
    return {
      detectedIntent,
      riskLevel: "medium",
      replyMode: "guarded",
      requireLeadForm: false,
      requireHumanHandoff: false,
      blockDirectAnswer: false,
    };
  }

  return {
    detectedIntent,
    riskLevel: "low",
    replyMode: "normal",
    requireLeadForm: false,
    requireHumanHandoff: false,
    blockDirectAnswer: false,
  };
}

