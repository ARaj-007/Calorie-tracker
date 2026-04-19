import "server-only";

import { generateObject, NoObjectGeneratedError } from "ai";

import { getResolvedLanguageModel } from "@/lib/llm/language-model";
import type { ParsedConfirmPayload } from "@/lib/types";

import { foodEstimateSchema } from "./food-parse-schema";
import { FOOD_NUTRITION_SYSTEM } from "./prompts";

export type ParseFoodSuccess = {
  ok: true;
  data: ParsedConfirmPayload;
  rawText: string;
  isEstimate: true;
  providerId: string;
  modelId: string;
};

export type ParseFoodFailure = {
  ok: false;
  code:
    | "LLM_CONFIG"
    | "LLM_UPSTREAM"
    | "LLM_INVALID_OUTPUT"
    | "LLM_TIMEOUT"
    | "UNKNOWN";
  message: string;
};

export type ParseFoodResult = ParseFoodSuccess | ParseFoodFailure;

function normalizePayload(raw: {
  title: string;
  kcal: number;
  macros: { carbs: number; protein: number; fat: number };
  serving: string;
}): ParsedConfirmPayload {
  const round1 = (n: number) => Math.round(n * 10) / 10;
  return {
    title: raw.title.trim(),
    kcal: Math.round(raw.kcal),
    macros: {
      carbs: round1(raw.macros.carbs),
      protein: round1(raw.macros.protein),
      fat: round1(raw.macros.fat),
    },
    serving: raw.serving.trim(),
  };
}

export async function parseFoodText(rawText: string): Promise<ParseFoodResult> {
  const trimmed = rawText.trim();
  if (!trimmed) {
    return { ok: false, code: "LLM_INVALID_OUTPUT", message: "Text is empty." };
  }

  let resolved;
  try {
    resolved = getResolvedLanguageModel();
  } catch (e) {
    const message = e instanceof Error ? e.message : "LLM configuration error.";
    return { ok: false, code: "LLM_CONFIG", message };
  }

  const controller = new AbortController();
  const timeoutMs = Number.parseInt(process.env.LLM_TIMEOUT_MS ?? "45000", 10);
  const t = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const { object } = await generateObject({
      model: resolved.model,
      schema: foodEstimateSchema,
      system: FOOD_NUTRITION_SYSTEM,
      prompt: `Food description:\n\n${trimmed}`,
      abortSignal: controller.signal,
      maxRetries: 1,
    });

    return {
      ok: true,
      data: normalizePayload(object),
      rawText: trimmed,
      isEstimate: true,
      providerId: resolved.providerId,
      modelId: resolved.modelId,
    };
  } catch (e) {
    if (e instanceof Error && e.name === "AbortError") {
      return {
        ok: false,
        code: "LLM_TIMEOUT",
        message: "The model took too long to respond. Try again.",
      };
    }
    if (NoObjectGeneratedError.isInstance(e)) {
      return {
        ok: false,
        code: "LLM_INVALID_OUTPUT",
        message: "Could not parse a valid nutrition estimate. Try rephrasing.",
      };
    }
    const message =
      e instanceof Error ? e.message : "Something went wrong calling the model.";
    return { ok: false, code: "LLM_UPSTREAM", message };
  } finally {
    clearTimeout(t);
  }
}
