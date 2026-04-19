import { NextResponse } from "next/server";

import { parseFoodText } from "@/lib/nutrition/parse-food-text";

export const runtime = "nodejs";

const MAX_LEN = 2000;

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, code: "BAD_JSON", message: "Invalid JSON body." },
      { status: 400 },
    );
  }

  const text =
    typeof body === "object" &&
    body !== null &&
    "text" in body &&
    typeof (body as { text: unknown }).text === "string"
      ? (body as { text: string }).text
      : null;

  if (text === null) {
    return NextResponse.json(
      { ok: false, code: "VALIDATION", message: 'Expected { "text": string }.' },
      { status: 400 },
    );
  }

  if (text.length > MAX_LEN) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION",
        message: `Text must be at most ${MAX_LEN} characters.`,
      },
      { status: 400 },
    );
  }

  const trimmed = text.trim();
  if (!trimmed) {
    return NextResponse.json(
      { ok: false, code: "VALIDATION", message: "Text cannot be empty." },
      { status: 400 },
    );
  }

  const result = await parseFoodText(trimmed);
  if (!result.ok) {
    const status =
      result.code === "LLM_CONFIG"
        ? 503
        : result.code === "LLM_TIMEOUT"
          ? 504
          : 502;
    return NextResponse.json(
      { ok: false, code: result.code, message: result.message },
      { status },
    );
  }

  return NextResponse.json({
    ok: true,
    data: result.data,
    rawText: result.rawText,
    isEstimate: result.isEstimate,
    providerId: result.providerId,
    modelId: result.modelId,
  });
}
