import "server-only";

import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import fs from "node:fs";
import path from "node:path";

import * as schema from "./schema";

const defaultUrl = "file:./data/app.db";

function sqliteFilePathFromUrl(url: string): string {
  if (url.startsWith("file:")) {
    return url.slice("file:".length);
  }
  return url;
}

let _db: ReturnType<typeof drizzle<typeof schema>> | null = null;

export function getDb() {
  if (_db) {
    return _db;
  }

  const url = process.env.DATABASE_URL ?? defaultUrl;
  const filePath = sqliteFilePathFromUrl(url);
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const sqlite = new Database(filePath);
  sqlite.pragma("journal_mode = WAL");
  _db = drizzle(sqlite, { schema });

  const migrationsFolder = path.join(process.cwd(), "lib/db/migrations");
  if (fs.existsSync(migrationsFolder)) {
    migrate(_db, { migrationsFolder });
  }

  return _db;
}

export { schema };
