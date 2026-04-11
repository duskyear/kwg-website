import { NextResponse } from "next/server";

import { submitChatLead } from "@/lib/chat/leads";
import type { ChatLeadRequest } from "@/types/lead";

async function parseRequestQuoteBody(req: Request): Promise<ChatLeadRequest | null> {
  const contentType = req.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    return (await req.json()) as ChatLeadRequest;
  }

  const formData = await req.formData();
  const email = String(formData.get("email") ?? "").trim();
  const requirement = String(formData.get("message") ?? "").trim();

  return {
    sessionId: String(formData.get("sessionId") ?? ""),
    locale: String(formData.get("locale") ?? "en") as ChatLeadRequest["locale"],
    name: String(formData.get("name") ?? "").trim() || undefined,
    email,
    company: String(formData.get("company") ?? "").trim() || undefined,
    phone: String(formData.get("phone") ?? "").trim() || undefined,
    country: String(formData.get("country") ?? "").trim() || undefined,
    inquiryType: "quote",
    requirement,
    pageUrl: String(formData.get("pageUrl") ?? "").trim() || undefined,
    source: "quote_page",
  };
}

export async function POST(req: Request) {
  try {
    const body = await parseRequestQuoteBody(req);

    if (!body?.email?.trim() || !body.requirement?.trim()) {
      return NextResponse.json(
        { ok: false, message: "Email and requirement are required." },
        { status: 400 },
      );
    }

    const result = await submitChatLead({
      ...body,
      source: "quote_page",
      inquiryType: "quote",
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { ok: false, message: "Failed to submit quote request." },
      { status: 500 },
    );
  }
}

