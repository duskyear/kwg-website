import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      ok: false,
      message: "Request quote submission is not configured yet.",
    },
    { status: 501 },
  );
}
