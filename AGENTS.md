# AGENTS.md

Purpose
-------
This file helps AI coding agents and contributors quickly understand how to work with this repository (a Vite + TypeScript React app) and where to find important files, commands, and conventions.

Quick setup
-----------
- Install: `npm install`
- Dev server: `npm run dev` (Vite)
- Build: `npm run build`
- Preview production build: `npm run preview`

Key files & locations
---------------------
- Source root: `src/` — main app entry is `src/main.tsx` and core component is `src/App.tsx`.
- Configs: `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`.
- Static assets: `public/` and `src/assets/`.
- Docs / overview: `README.md` (see setup and deployment notes there).

Conventions & guidance for agents
---------------------------------
- Project type: React + TypeScript using Vite. Prefer TypeScript-first changes.
- Styling: CSS files live alongside components in `src/` (e.g., `App.css`, `index.css`).
- Tests: None present by default — search for `test` scripts in `package.json` before adding test infra.
- When modifying build or config files, run `npm run build` and `npm run dev` to validate local behavior.
- Link to existing docs instead of copying them. If adding new instructions, keep them minimal and focused.

Where to look for common tasks
------------------------------
- Add components: `src/` (follow existing file structure and naming).
- Update types/config: `tsconfig.*.json` and `vite.config.ts`.
- Dependency changes: update `package.json` and run `npm install`.

Contact / context
-----------------
Refer to `README.md` for high-level project purpose. If anything is unclear, open an issue describing the ambiguity.
