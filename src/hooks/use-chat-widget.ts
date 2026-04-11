"use client";

import { useEffect, useMemo, useState } from "react";

import { getChatCopy } from "@/lib/chat/copy";
import type {
  ChatLocale,
  ChatMessage,
  ChatResponse,
  ChatWidgetState,
  PageType,
} from "@/types/chat";

type ChatWidgetContext = {
  locale: ChatLocale;
  pageType: PageType;
  pageUrl: string;
  productSlug: string | null;
};

function buildMessage(content: string, role: "user" | "assistant", difyMessageId?: string) {
  return {
    id: crypto.randomUUID(),
    role,
    content,
    difyMessageId,
  } satisfies ChatMessage;
}

export function useChatWidget(context: ChatWidgetContext) {
  const [state, setState] = useState<ChatWidgetState>("closed");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [followUpQuestions, setFollowUpQuestions] = useState<string[]>([]);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [showHandoff, setShowHandoff] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const copy = useMemo(() => getChatCopy(context.locale), [context.locale]);
  const quickActions = useMemo(
    () => copy.quickActions[context.pageType],
    [copy, context.pageType],
  );
  const contextKey = `${context.pageType}:${context.productSlug ?? ""}:${context.pageUrl}`;

  useEffect(() => {
    setMessages([]);
    setFollowUpQuestions([]);
    setShowLeadForm(false);
    setShowHandoff(false);
    setError(null);

    if (state !== "closed") {
      setState("open_idle");
    }
  }, [contextKey]);

  async function sendMessage(message: string) {
    const trimmed = message.trim();
    if (!trimmed || sending) {
      return;
    }

    setSending(true);
    setError(null);
    setMessages((prev) => [...prev, buildMessage(trimmed, "user")]);
    setState("loading");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sessionId,
          locale: context.locale,
          message: trimmed,
          pageUrl: context.pageUrl,
          pageType: context.pageType,
          productSlug: context.productSlug,
        }),
      });

      const data = (await response.json()) as ChatResponse;

      if (!response.ok || !data.ok) {
        throw new Error(data.answer ?? copy.errorFallback);
      }

      setSessionId(data.sessionId);
      setMessages((prev) => [
        ...prev,
        buildMessage(data.answer, "assistant", data.difyMessageId),
      ]);
      setFollowUpQuestions(data.followUpQuestions ?? []);
      setShowLeadForm(Boolean(data.requireLeadForm));
      setShowHandoff(Boolean(data.requireHumanHandoff));
      setState(
        data.requireLeadForm
          ? "lead_form"
          : data.requireHumanHandoff
            ? "handoff"
            : "answered",
      );
      setInputValue("");
    } catch (caughtError) {
      const fallback =
        caughtError instanceof Error ? caughtError.message : copy.errorFallback;
      setError(fallback);
      setState("error");
    } finally {
      setSending(false);
    }
  }

  async function submitLead(input: {
    name?: string;
    email: string;
    company?: string;
    phone?: string;
    country?: string;
    requirement: string;
    inquiryType?: "quote" | "product" | "partnership" | "support";
  }) {
    setSending(true);
    setError(null);

    try {
      const response = await fetch("/api/chat-lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sessionId,
          locale: context.locale,
          pageUrl: context.pageUrl,
          source: "chat_widget",
          ...input,
        }),
      });

      const data = (await response.json()) as { ok: boolean; message?: string };

      if (!response.ok || !data.ok) {
        throw new Error(data.message ?? copy.errorFallback);
      }

      setShowLeadForm(false);
      setShowHandoff(true);
      setState("handoff");
      setMessages((prev) => [
        ...prev,
        buildMessage(data.message ?? copy.handoffBody, "assistant"),
      ]);
    } catch (caughtError) {
      const fallback =
        caughtError instanceof Error ? caughtError.message : copy.errorFallback;
      setError(fallback);
      setState("error");
    } finally {
      setSending(false);
    }
  }

  return {
    copy,
    error,
    followUpQuestions,
    inputValue,
    messages,
    quickActions,
    sending,
    sessionId,
    setInputValue,
    setState,
    showHandoff,
    showLeadForm,
    state,
    submitLead,
    sendMessage,
  };
}

export type UseChatWidgetResult = ReturnType<typeof useChatWidget>;

