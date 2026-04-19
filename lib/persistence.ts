/**
 * Persistence boundary for food logs and favorites.
 * Prefer `lib/data/food-logs.ts` for food log queries. This file remains a
 * type re-export boundary for older imports.
 *
 * Suggested next steps: `drizzle-orm`, `better-sqlite3`, schema in
 * `lib/db/schema.ts`, migrations via `drizzle-kit`, then Server Actions
 * or Route Handlers that call into this layer.
 */

export type {
  DashboardRecentItem,
  FavoriteItem,
  HistoryMealGroup,
  ParsedConfirmPayload,
  RecentLogItem,
} from "./types";
