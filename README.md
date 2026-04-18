# Calorie tracker

Personal Next.js app (TypeScript + Tailwind). Full roadmap: `~/.cursor/plans/calorie_tracker_setup_82eac712.plan.md`.

## Prerequisites on your Mac

- **Node.js 20+** (you have this via nvm: `node -v`)
- **npm** (comes with Node)
- **Git** (optional but recommended): `git --version`
- **Cursor or VS Code** for editing
- A terminal (Terminal.app, iTerm, or Cursor’s integrated terminal)

## First-time install

From this folder:

```bash
cd ~/Projects/calorie-tracker
npm install
```

Requires internet access to the npm registry.

## See the UI (development)

```bash
npm run dev
```

Then open a browser to **http://localhost:3000**.

- Hot reload: saving a file under `app/` refreshes the page.
- Stop the server: `Ctrl+C` in the terminal.

## Production build (optional, later)

```bash
npm run build
npm start
```

## Environment variables (later)

Create `.env.local` in this folder for secrets (e.g. `OPENAI_API_KEY`). Never commit it; `.gitignore` already excludes `.env*.local`.
