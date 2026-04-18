# Tech stack crash course — The Mindful Ledger

Diagram-led notes for this repo. **Facts and file paths** → [`KNOWLEDGE_BASE.md`](./KNOWLEDGE_BASE.md). **Setup commands** → [`README.md`](./README.md).

---

## 1. Everything in one picture

```mermaid
flowchart TB
  subgraph dev [Your Mac]
    NODE[Node.js runtime]
    NPM[npm reads package.json]
    DEV[next dev compiles app]
  end
  subgraph code [Source you edit]
    TS[TypeScript plus JSX in app and components]
    TW[Tailwind classes plus tailwind.config]
  end
  subgraph output [What ships to the browser]
    HTML[HTML plus CSS plus JS bundle]
  end
  NODE --> NPM
  NPM --> DEV
  DEV --> TS
  DEV --> TW
  DEV --> HTML
```

**Idea:** You edit TS/TSX + Tailwind; Node runs the toolchain; the browser receives rendered UI and interactive JS where needed.

---

## 2. Node.js and npm

| Concept | Meaning |
|--------|---------|
| **Node.js** | Runs JavaScript **outside** the browser (build tools, dev server, future DB scripts). |
| **npm** | Reads **`package.json`**: installs libraries into `node_modules`, runs scripts like **`npm run dev`**. |
| **`package-lock.json`** | Pins exact versions so installs are reproducible. |

```mermaid
flowchart LR
  PJ[package.json lists dependencies]
  NI[npm install]
  NM[node_modules folder]
  SCR[npm run dev]
  PJ --> NI
  NI --> NM
  SCR --> SRV[Next dev server]
```

---

## 3. TypeScript

**JavaScript + types** checked before runtime. Catches many mistakes while you edit.

```mermaid
flowchart LR
  SRC[.ts and .tsx source]
  TSC[TypeScript check]
  OK[Build or dev OK]
  BAD[Red squiggles or build error]
  SRC --> TSC
  TSC --> OK
  TSC --> BAD
```

In this repo: shapes for food entries and dashboard rows live in [`lib/types.ts`](./lib/types.ts).

---

## 4. React and JSX

**UI = functions (components)** that return **JSX** (HTML-like markup). State and events live in **client** components; static structure can stay on the **server**.

```mermaid
flowchart TB
  APP[App]
  APP --> SHELL[AppShell]
  SHELL --> HDR[AppHeader]
  SHELL --> MAIN[Page content]
  SHELL --> NAV[BottomNav]
```

**Concept:** One **tree** of components. Props flow down; events bubble up (in client components).

---

## 5. Next.js App Router — file routes

**Folder + file name → URL.** No separate routing config for basic pages.

```mermaid
flowchart TB
  subgraph files [app folder]
    L[layout.tsx]
    M["(main)/layout.tsx"]
    P1["(main)/page.tsx"]
    PF["(main)/favorites/page.tsx"]
  end
  subgraph urls [URLs]
    U0[/]
    UF[/favorites]
  end
  P1 --> U0
  PF --> UF
```

**`(main)`** is a **route group**: folders for organization only — **not** part of the URL.

---

## 6. Layouts nest like Russian dolls

Each **`layout.tsx`** wraps its **child segments**. Root layout = `<html>` and `<body>`; inner layout = chrome (header, nav).

```mermaid
flowchart TB
  R[Root layout html body]
  M[Main layout AppShell]
  PG[page.tsx for this route]
  R --> M
  M --> PG
```

---

## 7. Server Components vs Client Components

**Default in `app/`:** **Server Components** — run on the server, no browser JS required for that subtree. **`"use client"`** at top of a file: that file (and its imports) run in the **browser** too — needed for hooks like `usePathname`, clicks, local state.

```mermaid
flowchart LR
  subgraph server [Server]
    RSC[Server Components fetch data render HTML]
  end
  subgraph browser [Browser]
    CC[Client Components hydrate interactivity]
  end
  RSC -->|HTML plus flight payload| CC
```

**Practice:** Keep **`"use client"`** only on leaves that need it (e.g. [`components/app-shell.tsx`](./components/app-shell.tsx)) so more work stays on the server.

---

## 8. Tailwind CSS

**Utility classes** in `className` (e.g. `flex`, `p-4`, `bg-primary`). At **build time**, Tailwind scans your source and **emits only the CSS you used**. Design tokens (custom colors) live in **`tailwind.config.ts`**.

```mermaid
flowchart LR
  TSX[className in TSX]
  CFG[tailwind.config.ts theme]
  OUT[Compiled CSS]
  TSX --> OUT
  CFG --> OUT
```

---

## 9. Fonts and icons (this project)

- **Manrope:** loaded with **`next/font/google`** in [`app/layout.tsx`](./app/layout.tsx) — optimized, self-hosted by Next when possible.
- **Material Symbols:** font loaded via **`@import`** in [`app/globals.css`](./app/globals.css); [`components/material-icon.tsx`](./components/material-icon.tsx) renders the glyph.

---

## 10. Data today vs planned

**Today:** Pages **import** objects from [`lib/mock-data.ts`](./lib/mock-data.ts) — no database.

**Planned:** Same pages will **`await`** functions that query **SQLite** through **Drizzle**; writes via **Server Actions**.

```mermaid
flowchart TB
  subgraph today [Today]
    PG1[page.tsx]
    MOCK[lib/mock-data]
    PG1 --> MOCK
  end
  subgraph later [Planned]
    PG2[page.tsx]
    Q[query functions]
    DR[Drizzle]
    DB[(SQLite)]
    PG2 --> Q
    Q --> DR
    DR --> DB
  end
```

---

## 11. Mental model checklist

| Question | Where to look |
|----------|----------------|
| Which URL? | Folder under `app/(main)/` → `page.tsx` |
| Shared header or nav? | `components/app-shell.tsx` and friends |
| Colors / spacing tokens? | `tailwind.config.ts` |
| Fake numbers for UI? | `lib/mock-data.ts` |
| Type of a food row? | `lib/types.ts` |

When you add a **backend**, see **Server data path** in [`KNOWLEDGE_BASE.md`](./KNOWLEDGE_BASE.md).
