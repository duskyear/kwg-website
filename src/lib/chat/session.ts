import { cookies } from "next/headers";

import { getSupabaseServerClient } from "@/lib/supabase/server";
import type { PageType } from "@/types/chat";

export const CHAT_SESSION_COOKIE = "kwg_chat_session";

export type ChatSessionRecord = {
  id: string;
  locale: string;
  entry_page_url: string | null;
  entry_page_type: PageType | null;
  current_page_url: string | null;
  current_page_type: PageType | null;
  current_product_slug: string | null;
  dify_conversation_id: string | null;
  last_dify_message_id: string | null;
  lead_submitted: boolean;
  status: "active" | "handoff" | "closed";
  created_at?: string;
  updated_at?: string;
};

export async function getCookieSessionId() {
  const cookieStore = await cookies();
  return cookieStore.get(CHAT_SESSION_COOKIE)?.value ?? null;
}

export async function setCookieSessionId(sessionId: string) {
  const cookieStore = await cookies();

  try {
    cookieStore.set(CHAT_SESSION_COOKIE, sessionId, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
  } catch {
    // Route handlers can write cookies; server components may not.
  }
}

function createFallbackSession(input: {
  sessionId: string;
  locale: string;
  pageUrl?: string;
  pageType?: PageType;
  productSlug?: string | null;
}): ChatSessionRecord {
  return {
    id: input.sessionId,
    locale: input.locale,
    entry_page_url: input.pageUrl ?? null,
    entry_page_type: input.pageType ?? null,
    current_page_url: input.pageUrl ?? null,
    current_page_type: input.pageType ?? null,
    current_product_slug: input.productSlug ?? null,
    dify_conversation_id: null,
    last_dify_message_id: null,
    lead_submitted: false,
    status: "active",
  };
}

export async function ensureChatSession(input: {
  locale: string;
  pageUrl?: string;
  pageType?: PageType;
  productSlug?: string | null;
}): Promise<ChatSessionRecord> {
  const existingId = await getCookieSessionId();
  const sessionId = existingId ?? crypto.randomUUID();
  const fallbackSession = createFallbackSession({ ...input, sessionId });
  const supabase = await getSupabaseServerClient();

  if (existingId && supabase) {
    const { data } = await supabase
      .from("chat_sessions")
      .select("*")
      .eq("id", existingId)
      .maybeSingle<ChatSessionRecord>();

    if (data) {
      return data;
    }
  }

  if (supabase) {
    const { data, error } = await supabase
      .from("chat_sessions")
      .insert({
        id: sessionId,
        locale: input.locale,
        entry_page_url: input.pageUrl ?? null,
        entry_page_type: input.pageType ?? null,
        current_page_url: input.pageUrl ?? null,
        current_page_type: input.pageType ?? null,
        current_product_slug: input.productSlug ?? null,
        dify_conversation_id: null,
        last_dify_message_id: null,
        lead_submitted: false,
        status: "active",
      })
      .select("*")
      .single<ChatSessionRecord>();

    if (!error && data) {
      await setCookieSessionId(data.id);
      return data;
    }
  }

  await setCookieSessionId(fallbackSession.id);
  return fallbackSession;
}

export async function updateSessionConversationMapping(input: {
  sessionId: string;
  difyConversationId?: string | null;
  lastDifyMessageId?: string | null;
  pageUrl?: string;
  pageType?: PageType;
  productSlug?: string | null;
}) {
  const supabase = await getSupabaseServerClient();

  if (!supabase) {
    return;
  }

  const { error } = await supabase
    .from("chat_sessions")
    .update({
      dify_conversation_id: input.difyConversationId ?? null,
      last_dify_message_id: input.lastDifyMessageId ?? null,
      current_page_url: input.pageUrl ?? null,
      current_page_type: input.pageType ?? null,
      current_product_slug: input.productSlug ?? null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", input.sessionId);

  if (error) {
    throw new Error("Failed to update chat session");
  }
}

