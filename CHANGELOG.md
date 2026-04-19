# Changelog

All notable changes to this project are documented here. Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) (simplified). For architecture notes, see [KNOWLEDGE_BASE.md](./KNOWLEDGE_BASE.md).

## [Unreleased]

### Added

- SQLite + Drizzle `food_logs`, `lib/data/food-logs.ts` aggregates, `createFoodLog` Server Action, `POST /api/food/parse` with Gemini or Ollama ([`docs/MODELS.md`](./docs/MODELS.md), [`.env.example`](./.env.example)).
- Dashboard `AddFoodBar`, confirm page wired to sessionStorage draft + LLM estimates.
- [`LEARNING_CONCEPTS.md`](./LEARNING_CONCEPTS.md): diagram-led crash course (Node/npm, TypeScript, React, App Router, layouts, RSC vs client, Tailwind, data today vs planned).
- Project changelog (`CHANGELOG.md`).

### Changed

- [`KNOWLEDGE_BASE.md`](./KNOWLEDGE_BASE.md): high-level and low-level diagrams; links to `LEARNING_CONCEPTS.md`.

---

## [0.1.0] — 2026-04-01

### Added

- Next.js 15 (App Router) app **The Mindful Ledger**: dashboard, favorites, history, log confirm, settings.
- Stitch-inspired UI: design tokens in Tailwind, Manrope + Material Symbols, `AppShell` (header, bottom nav, FAB).
- Mock data layer: [`lib/mock-data.ts`](./lib/mock-data.ts), types in [`lib/types.ts`](./lib/types.ts); placeholder [`lib/persistence.ts`](./lib/persistence.ts) for future DB.
- Cursor rule [`.cursor/rules/learn-first-feature-work.mdc`](./.cursor/rules/learn-first-feature-work.mdc) (learn-first feature workflow).
- Living architecture doc [`KNOWLEDGE_BASE.md`](./KNOWLEDGE_BASE.md) (stack, FE/BE map, diagrams).

### Notes

- Favorites “starred” section still uses mock data; food **recent** strip uses the database.
