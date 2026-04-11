import type { BuildDifyChatRequestInput } from "./mapper";
import { buildDifyChatRequest, mapDifyChatResponse } from "./mapper";
import type { DifyChatResponse } from "./types";

const DIFY_BASE_URL = process.env.DIFY_BASE_URL;
const DIFY_APP_API_KEY = process.env.DIFY_APP_API_KEY;

export async function askDify(input: BuildDifyChatRequestInput) {
  if (!DIFY_BASE_URL || !DIFY_APP_API_KEY) {
    throw new Error("Dify is not configured");
  }

  const payload = buildDifyChatRequest(input);
  const response = await fetch(`${DIFY_BASE_URL}/chat-messages`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${DIFY_APP_API_KEY}`,
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Dify chat failed: ${response.status} ${text}`);
  }

  const data = (await response.json()) as DifyChatResponse;
  return mapDifyChatResponse(data);
}

