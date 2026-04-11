import type { DifySuggestedResponse } from "./types";

const DIFY_BASE_URL = process.env.DIFY_BASE_URL;
const DIFY_APP_API_KEY = process.env.DIFY_APP_API_KEY;

export async function getSuggestedQuestions(messageId: string) {
  if (!DIFY_BASE_URL || !DIFY_APP_API_KEY) {
    return [];
  }

  const response = await fetch(`${DIFY_BASE_URL}/messages/${messageId}/suggested`, {
    headers: {
      Authorization: `Bearer ${DIFY_APP_API_KEY}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    return [];
  }

  const data = (await response.json()) as DifySuggestedResponse;
  return data.data ?? [];
}

