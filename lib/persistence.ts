/**
 * Persistence boundary for food logs and favorites.
 * Today the UI reads from `mock-data`; swap those imports for functions
 * exported here once Drizzle + SQLite (or another store) is wired.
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
