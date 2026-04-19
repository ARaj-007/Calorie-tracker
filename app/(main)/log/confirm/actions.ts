"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { insertFoodLog } from "@/lib/data/food-logs";

const createSchema = z.object({
  rawText: z.string().min(1).max(4000),
  title: z.string().min(1).max(200),
  kcal: z.number().int().nonnegative().max(20000),
  carbs: z.number().nonnegative().max(5000),
  protein: z.number().nonnegative().max(5000),
  fat: z.number().nonnegative().max(5000),
  serving: z.string().min(1).max(600),
  providerId: z.string().max(32).optional(),
  modelId: z.string().max(120).optional(),
});

export type CreateFoodLogState = { ok: false; message: string };

function str(form: FormData, key: string): string | undefined {
  const v = form.get(key);
  if (v === null || v === undefined) {
    return undefined;
  }
  const s = String(v).trim();
  return s === "" ? undefined : s;
}

export async function createFoodLog(
  _prev: CreateFoodLogState | undefined,
  formData: FormData,
): Promise<CreateFoodLogState | undefined> {
  const raw = {
    rawText: formData.get("rawText"),
    title: formData.get("title"),
    kcal: Number(formData.get("kcal")),
    carbs: Number(formData.get("carbs")),
    protein: Number(formData.get("protein")),
    fat: Number(formData.get("fat")),
    serving: formData.get("serving"),
    providerId: str(formData, "providerId"),
    modelId: str(formData, "modelId"),
  };

  const parsed = createSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, message: "Invalid form data." };
  }

  insertFoodLog({
    rawText: parsed.data.rawText,
    title: parsed.data.title,
    kcal: parsed.data.kcal,
    carbs: parsed.data.carbs,
    protein: parsed.data.protein,
    fat: parsed.data.fat,
    serving: parsed.data.serving,
    llmProvider: parsed.data.providerId ?? undefined,
    model: parsed.data.modelId ?? undefined,
  });

  revalidatePath("/");
  revalidatePath("/history");
  revalidatePath("/favorites");
  redirect("/");
}
