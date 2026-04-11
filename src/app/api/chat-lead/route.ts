import { NextResponse } from "next/server";

import { submitChatLead } from "@/lib/chat/leads";
import type { ChatLeadRequest } from "@/types/lead";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ChatLeadRequest;

    if (!body.email?.trim() || !body.requirement?.trim()) {
      return NextResponse.json(
        { ok: false, message: "Email and requirement are required." },
        { status: 400 },
      );
    }

    const result = await submitChatLead(body);
    return NextResponse.json(result);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { ok: false, message: "Failed to submit lead." },
      { status: 500 },
    );
  }
}

