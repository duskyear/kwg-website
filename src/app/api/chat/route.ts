import { NextResponse } from "next/server";

import { askDify } from "@/lib/dify/client";
import { getSuggestedQuestions } from "@/lib/dify/suggested";
import { evaluateRisk } from "@/lib/chat/risk-routing";
import { ensureChatSession, updateSessionConversationMapping } from "@/lib/chat/session";
import { shouldResetConversation } from "@/lib/chat/page-context";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import type { ChatRequest, ChatResponse } from "@/types/chat";

async function persistChatMessage(
  table: "chat_messages",
  payload: Record<string, unknown>,
) {
  const supabase = await getSupabaseServerClient();

  if (!supabase) {
    return;
  }

  await supabase.from(table).insert(payload);
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ChatRequest;

    if (!body.message?.trim()) {
      return NextResponse.json(
        { ok: false, answer: "Message is required." },
        { status: 400 },
      );
    }

    const session = await ensureChatSession({
      locale: body.locale,
      pageUrl: body.pageUrl,
      pageType: body.pageType,
      productSlug: body.productSlug,
    });
    const risk = evaluateRisk(body.message);
    const supabase = await getSupabaseServerClient();

    await persistChatMessage("chat_messages", {
      session_id: session.id,
      role: "user",
      content: body.message,
      detected_intent: risk.detectedIntent,
      risk_level: risk.riskLevel,
      page_url: body.pageUrl ?? null,
      page_type: body.pageType ?? null,
      product_slug: body.productSlug ?? null,
    });

    if (risk.blockDirectAnswer) {
      const answer =
        "For quotation, delivery timeline, certification confirmation, or project-specific requirements, please leave your details and our team will follow up.";

      await persistChatMessage("chat_messages", {
        session_id: session.id,
        role: "assistant",
        content: answer,
        detected_intent: risk.detectedIntent,
        risk_level: risk.riskLevel,
        page_url: body.pageUrl ?? null,
        page_type: body.pageType ?? null,
        product_slug: body.productSlug ?? null,
      });

      await updateSessionConversationMapping({
        sessionId: session.id,
        difyConversationId: session.dify_conversation_id,
        lastDifyMessageId: session.last_dify_message_id,
        pageUrl: body.pageUrl,
        pageType: body.pageType,
        productSlug: body.productSlug ?? null,
      });

      const response: ChatResponse = {
        ok: true,
        answer,
        sessionId: session.id,
        detectedIntent: risk.detectedIntent,
        riskLevel: risk.riskLevel,
        requireLeadForm: true,
        requireHumanHandoff: true,
        suggestedActions: [
          { type: "lead_form", label: "Leave your details" },
          { type: "quote", label: "Request a Quote" },
          { type: "contact", label: "Contact Sales" },
        ],
      };

      return NextResponse.json(response);
    }

    const difyConversationId = shouldResetConversation({
      previousPageType: session.current_page_type,
      nextPageType: body.pageType,
      previousProductSlug: session.current_product_slug,
      nextProductSlug: body.productSlug,
    })
      ? null
      : session.dify_conversation_id;

    const dify = await askDify({
      userId: session.id,
      query: body.message,
      locale: body.locale,
      pageType: body.pageType,
      pageUrl: body.pageUrl,
      productSlug: body.productSlug ?? null,
      difyConversationId,
    });

    const followUpQuestions = await getSuggestedQuestions(dify.messageId);

    await persistChatMessage("chat_messages", {
      session_id: session.id,
      role: "assistant",
      content: dify.answer,
      detected_intent: risk.detectedIntent,
      risk_level: risk.riskLevel,
      page_url: body.pageUrl ?? null,
      page_type: body.pageType ?? null,
      product_slug: body.productSlug ?? null,
      dify_message_id: dify.messageId,
      raw_provider_payload: {
        conversationId: dify.conversationId,
        retrieverResources: dify.retrieverResources,
      },
    });

    await updateSessionConversationMapping({
      sessionId: session.id,
      difyConversationId: dify.conversationId,
      lastDifyMessageId: dify.messageId,
      pageUrl: body.pageUrl,
      pageType: body.pageType,
      productSlug: body.productSlug ?? null,
    });

    const response: ChatResponse = {
      ok: true,
      answer: dify.answer,
      sessionId: session.id,
      difyConversationId: dify.conversationId,
      difyMessageId: dify.messageId,
      detectedIntent: risk.detectedIntent,
      riskLevel: risk.riskLevel,
      followUpQuestions,
      requireLeadForm: risk.requireLeadForm,
      requireHumanHandoff: risk.requireHumanHandoff,
      suggestedActions:
        risk.riskLevel === "medium"
          ? [
              { type: "quote", label: "Request a Quote" },
              { type: "contact", label: "Contact Sales" },
            ]
          : undefined,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {
        ok: false,
        answer: "Sorry, something went wrong. Please try again or contact our team directly.",
      },
      { status: 500 },
    );
  }
}

