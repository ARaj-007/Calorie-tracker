# Calorie tracker — knowledge base

Living doc: keep it short. Append **Changelog** per milestone; update diagrams when structure changes. **Concept crash course (diagrams)** → [`LEARNING_CONCEPTS.md`](./LEARNING_CONCEPTS.md). Setup/run → [README.md](./README.md).

---

## Stack at a glance

- **Framework:** Next.js 15 (App Router), React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS (tokens in `tailwind.config.ts`, globals in `app/globals.css`)
- **Fonts / icons:** Manrope (`next/font`), Material Symbols (`globals.css` import)
- **Data:** SQLite + Drizzle → [`lib/db/`](./lib/db/), queries/mutations → [`lib/data/food-logs.ts`](./lib/data/food-logs.ts); types → [`lib/types.ts`](./lib/types.ts). Favorites “starred” UI still uses [`lib/mock-data.ts`](./lib/mock-data.ts) until you add real favorites.
- **AI:** `POST` [`app/api/food/parse/route.ts`](./app/api/food/parse/route.ts) → [`lib/nutrition/parse-food-text.ts`](./lib/nutrition/parse-food-text.ts); providers → [`lib/llm/language-model.ts`](./lib/llm/language-model.ts). Env + models → [`docs/MODELS.md`](./docs/MODELS.md), [`.env.example`](./.env.example).

---

## High-level system view

One deployable **Next.js** app: browser talks to the server; the server reads/writes **persistence** (mock modules today, SQLite when wired).

```mermaid
flowchart TB
  subgraph userDevice [User device]
    U[User]
  end
  subgraph browser [Browser]
    RT[React UI]
  end
  subgraph nextServer [Next.js server]
    AR[App Router RSC and actions]
  end
  subgraph store [Persistence]
    DS[SQLite food_logs]
  end
  U --> RT
  RT --> AR
  AR --> DS
```

---

## Low-level views

### UI composition (today)

How root layout nests into route pages and shared chrome. `(main)` is omitted from the URL.

```mermaid
flowchart TB
  L0[app/layout.tsx root shell]
  L1["app/(main)/layout.tsx"]
  SH[AppShell]
  H[AppHeader]
  BN[BottomNav]
  FB[Fab]
  P["page.tsx / favorites history etc"]
  LD["lib/data/food-logs + lib/types"]
  L0 --> L1
  L1 --> SH
  SH --> H
  SH --> BN
  SH --> FB
  SH --> P
  P --> LD
```

### Server data path (planned)

When Drizzle lands: same pages call **query/mutation** code instead of importing mock constants.

```mermaid
flowchart LR
  subgraph client [Browser]
    UI[React UI]
  end
  subgraph nextSrv [Next server Node]
    RSC[ServerComponents]
    SA[ServerActions]
    Q[QueryMutationLayer]
    DR[Drizzle]
  end
  subgraph disk [Disk]
    DB[(SQLite)]
  end
  UI --> RSC
  UI --> SA
  RSC --> Q
  SA --> Q
  Q --> DR
  DR --> DB
```

Optional later: `app/api/*` between UI and `Q` for JSON clients.

---

## Front-end structure

| Path | Role |
|------|------|
| [`app/layout.tsx`](./app/layout.tsx) | Root `<html>` / `<body>`, font variable, global CSS |
| [`app/(main)/layout.tsx`](./app/(main)/layout.tsx) | Wraps main app in `AppShell` (header, bottom nav, FAB) |
| [`app/(main)/page.tsx`](./app/(main)/page.tsx) | `/` — dashboard |
| [`app/(main)/favorites/page.tsx`](./app/(main)/favorites/page.tsx) | `/favorites` |
| [`app/(main)/history/page.tsx`](./app/(main)/history/page.tsx) | `/history` |
| [`app/(main)/log/confirm/page.tsx`](./app/(main)/log/confirm/page.tsx) | `/log/confirm` |
| [`app/(main)/settings/page.tsx`](./app/(main)/settings/page.tsx) | `/settings` |
| [`components/app-shell.tsx`](./components/app-shell.tsx) | Shell: header + `children` + nav + FAB (client; pathname-aware) |
| [`components/app-header.tsx`](./components/app-header.tsx) | Top bar, desktop nav |
| [`components/bottom-nav.tsx`](./components/bottom-nav.tsx) | Mobile bottom nav |
| [`components/fab.tsx`](./components/fab.tsx) | Floating add → `/log/confirm` |
| [`components/material-icon.tsx`](./components/material-icon.tsx) | Material Symbols wrapper |

`(main)` is a **route group**: organizes files; does **not** change URLs.

---

## Back-end structure

### Today

- **SQLite** (default `data/app.db`, gitignored) + **Drizzle** schema [`lib/db/schema.ts`](./lib/db/schema.ts), connection + migrations in [`lib/db/index.ts`](./lib/db/index.ts).
- **Reads:** [`lib/data/food-logs.ts`](./lib/data/food-logs.ts) — dashboard totals, today’s “Recent”, history, favorites “recent logs” strip.
- **Writes:** [`app/(main)/log/confirm/actions.ts`](./app/(main)/log/confirm/actions.ts) — `createFoodLog` + `revalidatePath`.
- **LLM parse:** [`app/api/food/parse/route.ts`](./app/api/food/parse/route.ts) (JSON in/out); vendors **Gemini** or **Ollama** via env (see [`docs/MODELS.md`](./docs/MODELS.md)).
- [`lib/persistence.ts`](./lib/persistence.ts) — still re-exports types; prefer `lib/data/*` for new queries.

### Next ideas (not built yet)

- Auth + multi-user row scoping; favorites backed by DB; hydration tracking.
- Optional extra LLM adapters using the same `generateObject` + Zod path.

---

## Request flow (reads vs writes)

```mermaid
flowchart TB
  subgraph reads [Reads first paint]
    P[Navigation or refresh]
    PG[page.tsx Server Component]
    GET[await getData from lib]
    P --> PG
    PG --> GET
  end
  subgraph writes [Writes]
    U[User submit or action]
    A[Server Action]
    M[mutate via Drizzle]
    RV[revalidatePath or redirect]
    U --> A
    A --> M
    M --> RV
  end
```

Dashboard / history / favorites (recent) call **`lib/data/food-logs`** against SQLite; confirm flow uses **sessionStorage** draft then Server Action insert.

---

## Where to change what

| Goal | Where |
|------|--------|
| Global theme / Tailwind tokens | `tailwind.config.ts`, `app/globals.css` |
| Document shell / fonts | `app/layout.tsx` |
| Header, nav, FAB on all main pages | `components/app-shell.tsx`, `app-header.tsx`, `bottom-nav.tsx`, `fab.tsx` |
| One screen’s layout/content | Matching `app/(main)/**/page.tsx` |
| Shared UI chunk | New or existing file under `components/` |
| Type shapes | `lib/types.ts` |
| Food log totals / history / recent strip | `lib/data/food-logs.ts`, `lib/db/schema.ts` |
| Favorites “starred” demo cards | `lib/mock-data.ts` |
| LLM env + model choice | `.env.local`, [`docs/MODELS.md`](./docs/MODELS.md) |
| Next image hosts | `next.config.ts` |
| AI / project conventions | `.cursor/rules/*.mdc` |
| Learn stack concepts (diagrams) | [`LEARNING_CONCEPTS.md`](./LEARNING_CONCEPTS.md) |

---

## Changelog

Milestones only; full history → [`CHANGELOG.md`](./CHANGELOG.md).

- **2026-04-18** — **Concepts:** vendor-agnostic LLM via **AI SDK** + `generateObject` + **Zod** output contract; **Gemini vs Ollama** selected only in `getResolvedLanguageModel`; **sessionStorage** draft between parse API and confirm to avoid URL/query leaks; **SQLite + Drizzle** for append-only `food_logs`; **`dynamic = force-dynamic`** on `(main)` layout so dashboard reflects new logs after `revalidatePath`.
- **2026-04-18** — LLM food parse: `POST /api/food/parse`, confirm `createFoodLog` action, dashboard `AddFoodBar`, DB migrations under `lib/db/migrations/`; docs [`docs/MODELS.md`](./docs/MODELS.md), [`.env.example`](./.env.example).
- **2026-04-18** — Local project path `~/Projects/personal/calorie-tracker`; Git identity via `~/.gitconfig` `includeIf` (`personal` / `school` / `work`); remote `origin` → `devAbhiyansh/calorie-tracker` (push may be blocked on managed machines—use personal network or IT-approved flow).
- **2026-04-01** — Added project [`CHANGELOG.md`](./CHANGELOG.md); keep detailed release notes there.
- **2026-04-01** — Added `KNOWLEDGE_BASE.md` (initial stack, FE map, BE today vs planned, diagrams, maintenance note).
- **2026-04-01** — High-level system diagram + low-level UI composition and planned server data path in `KNOWLEDGE_BASE.md`.
- **2026-04-01** — Added [`LEARNING_CONCEPTS.md`](./LEARNING_CONCEPTS.md); linked from intro and “Where to change what”.
