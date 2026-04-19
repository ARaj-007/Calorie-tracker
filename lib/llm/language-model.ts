import "server-only";

import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createOpenAI } from "@ai-sdk/openai";
import type { LanguageModel } from "ai";

import type { LlmProviderId } from "./types";

export type ResolvedLanguageModel = {
  model: LanguageModel;
  providerId: LlmProviderId;
  modelId: string;
};

export function getResolvedLanguageModel(): ResolvedLanguageModel {
  const provider = (process.env.LLM_PROVIDER ?? "gemini").toLowerCase();

  if (provider === "ollama") {
    const baseURL =
      process.env.OLLAMA_BASE_URL ?? "http://127.0.0.1:11434/v1";
    const modelId = process.env.OLLAMA_MODEL ?? "llama3.2";
    const ollama = createOpenAI({
      baseURL,
      apiKey: process.env.OLLAMA_API_KEY ?? "ollama",
    });
    return { model: ollama(modelId), providerId: "ollama", modelId };
  }

  const apiKey =
    process.env.GEMINI_API_KEY ?? process.env.GOOGLE_GENERATIVE_AI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "Set GEMINI_API_KEY (or GOOGLE_GENERATIVE_AI_API_KEY) when LLM_PROVIDER=gemini",
    );
  }

  const google = createGoogleGenerativeAI({ apiKey });
  const modelId = process.env.GEMINI_MODEL ?? "gemini-2.0-flash";
  return { model: google(modelId), providerId: "gemini", modelId };
}
