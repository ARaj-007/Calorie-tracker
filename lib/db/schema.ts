import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const foodLogs = sqliteTable("food_logs", {
  id: text("id").primaryKey(),
  loggedAt: integer("logged_at", { mode: "number" }).notNull(),
  rawText: text("raw_text").notNull(),
  title: text("title").notNull(),
  kcal: integer("kcal").notNull(),
  carbsG: integer("carbs_g").notNull(),
  proteinG: integer("protein_g").notNull(),
  fatG: integer("fat_g").notNull(),
  servingText: text("serving_text").notNull(),
  source: text("source").notNull().default("llm"),
  llmProvider: text("llm_provider"),
  model: text("model"),
});
