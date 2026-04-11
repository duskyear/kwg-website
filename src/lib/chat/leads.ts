import { getSupabaseServerClient } from "@/lib/supabase/server";
import type { ChatLeadRequest, ChatLeadResponse } from "@/types/lead";

import { sendChatLeadNotification } from "@/lib/mail/send-chat-lead";

export async function submitChatLead(input: ChatLeadRequest): Promise<ChatLeadResponse> {
  const supabase = await getSupabaseServerClient();

  if (!supabase) {
    return {
      ok: true,
      leadId: crypto.randomUUID(),
      message: "Thank you. Our team will follow up with you soon.",
    };
  }

  const { data, error } = await supabase
    .from("chat_leads")
    .insert({
      session_id: input.sessionId,
      locale: input.locale,
      name: input.name ?? null,
      email: input.email,
      company: input.company ?? null,
      phone: input.phone ?? null,
      country: input.country ?? null,
      inquiry_type: input.inquiryType ?? null,
      requirement: input.requirement,
      page_url: input.pageUrl ?? null,
      source: input.source ?? "chat_widget",
      status: "new",
    })
    .select("id")
    .single<{ id: string }>();

  if (error || !data) {
    throw new Error("Failed to create lead");
  }

  const { error: sessionError } = await supabase
    .from("chat_sessions")
    .update({
      lead_submitted: true,
      status: "handoff",
      updated_at: new Date().toISOString(),
    })
    .eq("id", input.sessionId);

  if (sessionError) {
    throw new Error("Failed to update chat session");
  }

  await sendChatLeadNotification({
    leadId: data.id,
    email: input.email,
    name: input.name,
    company: input.company,
    requirement: input.requirement,
    inquiryType: input.inquiryType,
    locale: input.locale,
  });

  return {
    ok: true,
    leadId: data.id,
    message: "Thank you. Our team will follow up with you soon.",
  };
}

