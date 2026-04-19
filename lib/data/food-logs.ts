import "server-only";

import { and, desc, gte, lt } from "drizzle-orm";

import { dailyGoals } from "@/lib/config/daily-goals";
import { getDb } from "@/lib/db";
import { foodLogs } from "@/lib/db/schema";
import type {
  DashboardRecentItem,
  HistoryMealEntry,
  HistoryMealGroup,
  RecentLogItem,
} from "@/lib/types";

const PLACEHOLDER_IMAGE = "/food-placeholder.svg";

/** Stable locale for SSR / CSR text alignment (avoid default-locale drift). */
const LOCALE = "en-US" as const;

export function getLocalDayBoundsMs(): { start: number; end: number } {
  const now = new Date();
  const start = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
  ).getTime();
  return { start, end: start + 86_400_000 };
}

export type TodayTotals = {
  kcal: number;
  carbs: number;
  protein: number;
  fat: number;
};

export function getTodayTotals(): TodayTotals {
  const db = getDb();
  const { start, end } = getLocalDayBoundsMs();
  const rows = db
    .select()
    .from(foodLogs)
    .where(and(gte(foodLogs.loggedAt, start), lt(foodLogs.loggedAt, end)))
    .all();

  return rows.reduce(
    (acc, row) => ({
      kcal: acc.kcal + Number(row.kcal),
      carbs: acc.carbs + Number(row.carbsG),
      protein: acc.protein + Number(row.proteinG),
      fat: acc.fat + Number(row.fatG),
    }),
    { kcal: 0, carbs: 0, protein: 0, fat: 0 },
  );
}

export type DashboardGoalsView = {
  remainingKcal: number;
  dailyGoalKcal: number;
  consumedFraction: number;
  macros: {
    protein: { current: number; goal: number };
    proteinPct: number;
    carbs: { current: number; goal: number };
    carbsPct: number;
    fats: { current: number; goal: number };
    fatsPct: number;
  };
  hydration: {
    currentL: number;
    goalL: number;
    filledDrops: number;
  };
};

export function getDashboardGoalsView(): DashboardGoalsView {
  const t = getTodayTotals();
  const g = dailyGoals;
  const consumedKcal = t.kcal;
  const remainingKcal = Math.max(0, g.kcal - consumedKcal);
  const consumedFraction =
    g.kcal > 0 ? Math.min(1, consumedKcal / g.kcal) : 0;

  const pct = (current: number, goal: number) =>
    goal > 0 ? Math.min(100, Math.round((current / goal) * 100)) : 0;

  const hydrationCurrentL = 0.8;
  const filledDrops = Math.min(
    6,
    Math.round((hydrationCurrentL / g.hydrationGoalL) * 6),
  );

  return {
    remainingKcal,
    dailyGoalKcal: g.kcal,
    consumedFraction,
    macros: {
      protein: { current: Math.round(t.protein * 10) / 10, goal: g.proteinG },
      proteinPct: pct(t.protein, g.proteinG),
      carbs: { current: Math.round(t.carbs * 10) / 10, goal: g.carbsG },
      carbsPct: pct(t.carbs, g.carbsG),
      fats: { current: Math.round(t.fat * 10) / 10, goal: g.fatG },
      fatsPct: pct(t.fat, g.fatG),
    },
    hydration: {
      currentL: hydrationCurrentL,
      goalL: g.hydrationGoalL,
      filledDrops,
    },
  };
}

export function getDashboardRecentToday(): DashboardRecentItem[] {
  const db = getDb();
  const { start, end } = getLocalDayBoundsMs();
  const rows = db
    .select()
    .from(foodLogs)
    .where(and(gte(foodLogs.loggedAt, start), lt(foodLogs.loggedAt, end)))
    .orderBy(desc(foodLogs.loggedAt))
    .limit(8)
    .all();

  return rows.map((row) => ({
    id: row.id,
    name: row.title,
    kcal: Number(row.kcal),
    imageUrl: PLACEHOLDER_IMAGE,
  }));
}

function mealLabelFromHour(hour: number): string {
  if (hour < 11) {
    return "Breakfast";
  }
  if (hour < 15) {
    return "Lunch";
  }
  if (hour < 18) {
    return "Snacks";
  }
  return "Dinner";
}

function formatTime(d: Date): string {
  return d.toLocaleTimeString(LOCALE, {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function formatTodayTitle(d: Date): string {
  return d.toLocaleDateString(LOCALE, {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
}

export function getHistorySummaryToday(): {
  dailyTotalKcal: number;
  remainingKcal: number;
  progressPct: number;
  dateLabel: string;
} {
  const t = getTodayTotals();
  const g = dailyGoals;
  const remainingKcal = Math.max(0, g.kcal - t.kcal);
  const progressPct =
    g.kcal > 0 ? Math.min(100, Math.round((t.kcal / g.kcal) * 1000) / 10) : 0;
  return {
    dailyTotalKcal: t.kcal,
    remainingKcal,
    progressPct,
    dateLabel: `Today · ${formatTodayTitle(new Date())}`,
  };
}

export function getHistoryGroupsToday(): HistoryMealGroup[] {
  const db = getDb();
  const { start, end } = getLocalDayBoundsMs();
  const rows = db
    .select()
    .from(foodLogs)
    .where(and(gte(foodLogs.loggedAt, start), lt(foodLogs.loggedAt, end)))
    .orderBy(foodLogs.loggedAt)
    .all();

  if (rows.length === 0) {
    return [];
  }

  const buckets = new Map<
    string,
    { time: string; entries: HistoryMealEntry[] }
  >();

  for (const row of rows) {
    const d = new Date(row.loggedAt);
    const label = mealLabelFromHour(d.getHours());
    const entry: HistoryMealEntry = {
      id: row.id,
      name: row.title,
      detail: row.servingText,
      kcal: Number(row.kcal),
    };
    const existing = buckets.get(label);
    if (existing) {
      existing.entries.push(entry);
    } else {
      buckets.set(label, { time: formatTime(d), entries: [entry] });
    }
  }

  const order = ["Breakfast", "Lunch", "Snacks", "Dinner"];
  const groups: HistoryMealGroup[] = [];
  for (const label of order) {
    const b = buckets.get(label);
    if (b) {
      const layout: HistoryMealGroup["layout"] =
        label === "Snacks" && b.entries.length > 1 ? "grid" : "list";
      groups.push({
        label,
        time: b.time,
        entries: b.entries,
        layout,
      });
    }
  }
  return groups;
}

export type CreateFoodLogInput = {
  rawText: string;
  title: string;
  kcal: number;
  carbs: number;
  protein: number;
  fat: number;
  serving: string;
  llmProvider?: string | null;
  model?: string | null;
};

function formatLogMeta(loggedAt: number): string {
  const d = new Date(loggedAt);
  const today = new Date();
  const sameDay =
    d.getFullYear() === today.getFullYear() &&
    d.getMonth() === today.getMonth() &&
    d.getDate() === today.getDate();
  const time = d.toLocaleTimeString(LOCALE, {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  if (sameDay) {
    return `Today • ${time}`;
  }
  return d.toLocaleDateString(LOCALE, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function getRecentLogsLimit(limit: number): RecentLogItem[] {
  const db = getDb();
  const rows = db
    .select()
    .from(foodLogs)
    .orderBy(desc(foodLogs.loggedAt))
    .limit(limit)
    .all();

  return rows.map((row) => ({
    id: row.id,
    name: row.title,
    meta: formatLogMeta(row.loggedAt),
    kcal: row.kcal,
    macros: {
      carbs: row.carbsG,
      protein: row.proteinG,
      fat: row.fatG,
    },
    imageUrl: PLACEHOLDER_IMAGE,
  }));
}

export function insertFoodLog(input: CreateFoodLogInput): string {
  const db = getDb();
  const id = crypto.randomUUID();
  const loggedAt = Date.now();

  db.insert(foodLogs)
    .values({
      id,
      loggedAt,
      rawText: input.rawText,
      title: input.title,
      kcal: Math.round(input.kcal),
      carbsG: Math.round(input.carbs),
      proteinG: Math.round(input.protein),
      fatG: Math.round(input.fat),
      servingText: input.serving,
      source: "llm",
      llmProvider: input.llmProvider ?? null,
      model: input.model ?? null,
    })
    .run();

  return id;
}
