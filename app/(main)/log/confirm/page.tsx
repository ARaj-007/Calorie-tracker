"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";

import {
  createFoodLog,
  type CreateFoodLogState,
} from "@/app/(main)/log/confirm/actions";
import { MaterialIcon } from "@/components/material-icon";
import { FOOD_LOG_DRAFT_STORAGE_KEY } from "@/lib/constants";
import type { FoodLogDraftPayload } from "@/lib/types";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex-grow rounded-full bg-primary py-5 font-manrope font-bold text-on-primary shadow-lg shadow-primary/10 transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-60"
    >
      {pending ? "Saving…" : "Confirm & Log"}
    </button>
  );
}

function isValidDraft(x: unknown): x is FoodLogDraftPayload {
  if (!x || typeof x !== "object") {
    return false;
  }
  const o = x as Record<string, unknown>;
  return (
    typeof o.title === "string" &&
    typeof o.kcal === "number" &&
    o.macros !== null &&
    typeof o.macros === "object" &&
    typeof (o.macros as { carbs: unknown }).carbs === "number" &&
    typeof (o.macros as { protein: unknown }).protein === "number" &&
    typeof (o.macros as { fat: unknown }).fat === "number" &&
    typeof o.serving === "string" &&
    typeof o.rawText === "string" &&
    (o.isEstimate === undefined || typeof o.isEstimate === "boolean")
  );
}

export default function LogConfirmPage() {
  const router = useRouter();
  const [draft, setDraft] = useState<FoodLogDraftPayload | undefined>(
    undefined,
  );
  const [state, formAction] = useActionState<
    CreateFoodLogState | undefined,
    FormData
  >(createFoodLog, undefined);

  useEffect(() => {
    const raw = sessionStorage.getItem(FOOD_LOG_DRAFT_STORAGE_KEY);
    if (!raw) {
      router.replace("/");
      return;
    }
    try {
      const parsed: unknown = JSON.parse(raw);
      if (!isValidDraft(parsed)) {
        router.replace("/");
        return;
      }
      setDraft({
        ...parsed,
        isEstimate: parsed.isEstimate ?? true,
      });
    } catch {
      router.replace("/");
    }
  }, [router]);

  if (draft === undefined) {
    return (
      <main className="flex min-h-[calc(100dvh-12rem)] flex-col items-center justify-center px-6 py-12 md:min-h-[calc(100dvh-8rem)]">
        <p className="text-on-surface-variant">Loading…</p>
      </main>
    );
  }

  const p = draft;

  return (
    <main className="flex min-h-[calc(100dvh-12rem)] flex-col items-center justify-center px-6 py-12 md:min-h-[calc(100dvh-8rem)]">
      <div className="relative w-full max-w-2xl overflow-hidden rounded-[2rem] bg-surface-container-low p-8 md:p-12">
        <Link
          href="/"
          className="absolute right-8 top-8 text-on-surface-variant transition-colors hover:text-on-surface"
          aria-label="Close"
        >
          <MaterialIcon name="close" />
        </Link>

        <div className="mb-12">
          <p className="mb-2 font-manrope text-sm font-semibold uppercase tracking-widest text-primary">
            Parsed Result
          </p>
          <h1 className="font-manrope text-4xl font-extrabold tracking-tight text-on-surface md:text-5xl">
            {p.title}
          </h1>
          {p.isEstimate ? (
            <p className="mt-3 text-sm text-on-surface-variant">
              AI estimate—not a medical measurement. Adjust serving if needed.
            </p>
          ) : null}
        </div>

        {state?.ok === false ? (
          <p className="mb-6 text-sm font-medium text-error" role="alert">
            {state.message}
          </p>
        ) : null}

        <form action={formAction} className="block">
          <input type="hidden" name="rawText" value={p.rawText} />
          <input type="hidden" name="title" value={p.title} />
          <input type="hidden" name="kcal" value={String(p.kcal)} />
          <input type="hidden" name="carbs" value={String(p.macros.carbs)} />
          <input type="hidden" name="protein" value={String(p.macros.protein)} />
          <input type="hidden" name="fat" value={String(p.macros.fat)} />
          {p.providerId ? (
            <input type="hidden" name="providerId" value={p.providerId} />
          ) : null}
          {p.modelId ? (
            <input type="hidden" name="modelId" value={p.modelId} />
          ) : null}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="flex aspect-square flex-col justify-between rounded-3xl bg-surface-container-highest p-8 md:col-span-7 md:aspect-auto">
              <div>
                <MaterialIcon
                  name="bolt"
                  filled
                  className="mb-4 text-primary"
                />
                <h2 className="font-manrope text-sm font-medium uppercase tracking-wide text-on-surface-variant">
                  Total Energy
                </h2>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-manrope text-7xl font-bold tracking-tighter text-on-surface md:text-8xl">
                  {p.kcal}
                </span>
                <span className="font-manrope text-xl text-on-surface-variant">
                  kcal
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-4 md:col-span-5">
              <div className="flex items-center justify-between rounded-2xl bg-surface-container-lowest p-6 transition-transform duration-300 hover:scale-[1.02]">
                <div>
                  <p className="mb-1 font-manrope text-xs uppercase tracking-widest text-on-surface-variant">
                    Protein
                  </p>
                  <p className="font-manrope text-xl font-bold">
                    {p.macros.protein}g
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary-fixed-dim">
                  <div className="h-6 w-6 rounded-full bg-primary" />
                </div>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-surface-container-lowest p-6 transition-transform duration-300 hover:scale-[1.02]">
                <div>
                  <p className="mb-1 font-manrope text-xs uppercase tracking-widest text-on-surface-variant">
                    Carbs
                  </p>
                  <p className="font-manrope text-xl font-bold">
                    {p.macros.carbs}g
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-secondary-fixed-dim">
                  <div className="h-6 w-6 rounded-full bg-secondary" />
                </div>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-surface-container-lowest p-6 transition-transform duration-300 hover:scale-[1.02]">
                <div>
                  <p className="mb-1 font-manrope text-xs uppercase tracking-widest text-on-surface-variant">
                    Fats
                  </p>
                  <p className="font-manrope text-xl font-bold">
                    {p.macros.fat}g
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-tertiary-fixed-dim">
                  <div className="h-6 w-6 rounded-full bg-tertiary" />
                </div>
              </div>
            </div>

            <div className="mt-4 md:col-span-12">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="serving"
                  className="px-1 font-manrope text-sm text-on-surface-variant"
                >
                  Serving Amount
                </label>
                <div className="flex items-center gap-4 rounded-2xl bg-surface-container-highest/50 px-6 py-4">
                  <MaterialIcon
                    name="restaurant"
                    className="text-on-surface-variant"
                  />
                  <input
                    id="serving"
                    name="serving"
                    className="w-full border-none bg-transparent font-manrope text-lg text-on-surface placeholder:text-outline-variant focus:ring-0"
                    type="text"
                    defaultValue={p.serving}
                    key={p.rawText}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row md:col-span-12">
              <SubmitButton />
              <Link
                href="/"
                className="rounded-full border border-outline-variant/20 px-8 py-5 text-center font-manrope font-semibold text-on-surface-variant transition-colors hover:bg-surface-container-highest"
              >
                Cancel
              </Link>
            </div>
          </div>
        </form>

        <div
          className="pointer-events-none absolute -bottom-24 -left-24 -z-10 h-64 w-64 rounded-full bg-primary/5 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -right-24 -top-24 -z-10 h-64 w-64 rounded-full bg-tertiary/5 blur-3xl"
          aria-hidden
        />
      </div>
    </main>
  );
}
