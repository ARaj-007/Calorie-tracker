"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { MaterialIcon } from "@/components/material-icon";
import { FOOD_LOG_DRAFT_STORAGE_KEY } from "@/lib/constants";
import type { FoodLogDraftPayload } from "@/lib/types";

export function AddFoodBar() {
  const router = useRouter();
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onAdd() {
    setError(null);
    const trimmed = text.trim();
    if (!trimmed) {
      setError("Describe what you ate first.");
      return;
    }
    setPending(true);
    try {
      const res = await fetch("/api/food/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: trimmed }),
      });
      const json = (await res.json()) as
        | {
            ok: true;
            data: FoodLogDraftPayload;
            rawText: string;
            isEstimate: boolean;
            providerId?: string;
            modelId?: string;
          }
        | { ok: false; code?: string; message?: string };

      if (!res.ok || !json.ok) {
        setError(
          "message" in json && json.message
            ? json.message
            : "Could not estimate nutrition.",
        );
        return;
      }

      const draft: FoodLogDraftPayload = {
        ...json.data,
        rawText: json.rawText,
        isEstimate: json.isEstimate,
        providerId: json.providerId,
        modelId: json.modelId,
      };
      sessionStorage.setItem(
        FOOD_LOG_DRAFT_STORAGE_KEY,
        JSON.stringify(draft),
      );
      router.push("/log/confirm");
    } catch {
      setError("Network error. Check your connection and try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div>
      <div className="group relative">
        <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-r from-primary-fixed-dim to-surface-container-highest opacity-25 blur transition duration-1000 group-focus-within:opacity-50" />
        <div className="relative flex items-center rounded-[2rem] bg-surface-container-lowest p-4 shadow-sm">
          <MaterialIcon
            name="auto_awesome"
            className="mx-4 text-3xl text-primary"
          />
          <input
            className="w-full border-none bg-transparent px-2 py-4 text-xl font-medium text-on-surface placeholder:text-outline-variant focus:ring-0 md:text-2xl"
            placeholder="1 cup of oatmeal with blueberries..."
            type="text"
            aria-label="Describe food in natural language"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                void onAdd();
              }
            }}
            disabled={pending}
          />
          <button
            type="button"
            className="rounded-full bg-primary px-8 py-4 font-bold tracking-wide text-on-primary transition-transform hover:scale-105 disabled:opacity-60"
            onClick={() => void onAdd()}
            disabled={pending}
          >
            {pending ? "…" : "Add"}
          </button>
        </div>
      </div>
      {error ? (
        <p className="mt-2 text-center text-sm font-medium text-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
