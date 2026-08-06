# FOUNDER OS — agent rules

Full project docs live in **CLAUDE.md** (same directory) — read it first.
This file exists so non-Claude agents (Codex, etc.) get the same house rules.

## Non-negotiables

- **Never commit or copy secrets.** Credentials live in `.env.local`
  (gitignored) and Alex's canonical files; `lib/creds.ts` resolves them.
  Never copy keys from `~/knowledge/.env.agents` into the repo.
- **Never push to any remote or touch `main` without Alex's explicit yes.**
  Commit locally on `founder-os`, small checkpoints, often.
- **Don't kill the dev server on 4100 or 4101** — other sessions use them.
  If your edit crashes the dev server's hot reload, fix it fast: a crash loop
  corrupts `.next` and breaks every session's page chunks (kill the port,
  `rm -rf .next`, restart).
- `/org` markup is frozen — do not restructure it.
- No em/en dashes in anything written for Alex.

## How to work

- TDD: failing test first (`tests/`, one file per module,
  `FOUNDER_OS_DB=:memory:`), then implement. `npm test` and
  `npm run typecheck` must be green before claiming done.
- Everything reads through the repo layer: `lib/db.ts` repos + `lib/schemas.ts`
  Zod validation + `lib/seed.ts` seeds. Never query SQLite from a page/route.
- Theme via CSS vars on `data-theme` (five themes in `app/globals.css`);
  Tailwind `os.*` tokens map to them. Keep `tailwind.config.ts` and
  `globals.css` in sync.
- Commands: `npm run dev` (port 4100) · `npm test` · `npm run typecheck` ·
  `npm run seed` · `npm run brain:docs`.

## Multi-agent etiquette

Multiple agent sessions (Claude, Codex) work this repo concurrently:
- `git log --oneline` to see where others are; commit small and often.
- Coordinate by surface: don't edit a page/component another session has
  uncommitted changes in (`git status` shows them).
- The Playwright browser is shared across sessions — expect interference.
- Leave handoff notes in `docs/` if you stop mid-feature.

## Cursor Cloud specific instructions

Dev-environment notes for cloud agents (the startup update script already runs
`npm install`). Standard commands live in the README and `package.json` scripts;
only the non-obvious bits are here.

- **Fully self-contained, no secrets needed.** The demo runs on seeded SQLite
  with zero credentials. `FOUNDER_OS_ACCESS_TOKEN` is unset in dev, so the app
  serves openly and the middleware gate stays off (a token is only required when
  `NODE_ENV=production`). Do not request secrets to run or test locally.
- **DB auto-seeds on first touch** (`lib/data.ts` `getDb()`); `data/*.db` is
  gitignored. `npm run seed` is idempotent if you want to force it. No migration
  step exists.
- **No ESLint.** `npm run typecheck` (tsc --noEmit) is the type gate and
  `npm test` is the full Vitest suite (~906 tests, in-memory SQLite, fast). Both
  must be green before claiming done.
- **Dev server binds to `127.0.0.1:4100`** (see the `dev` script), so it is only
  reachable from inside the VM — test with a browser on the VM itself, not an
  external URL. `npm run build && npm start` also uses 4100.
- **"Not configured" / "error" connector states are the honest, expected output
  in this environment, not bugs.** With no creds, `/integrations` and
  `/api/connections` correctly report `not_configured`/`error` (e.g. the
  `gbrain` CLI is absent so G-Brain shows `spawn ... gbrain ENOENT · local
  fallback active`). This is the intended "larp-first, real-ready" behavior.
- **Agent chat needs an LLM key.** `AgentChat`/`ConductorChat` (and
  `POST /api/agents/[id]/chat`) return HTTP 500 without `AI_GATEWAY_API_KEY` —
  expected. To exercise an agent without a key, use the MANAGE panel on an
  `/agents` card (adds tasks/crons, persists to SQLite) or
  `POST /api/agents/[id]/run` (persists a run; may report `ok:false` because the
  optional `gbrain` CLI is missing — still an honest run, not a failure of the
  app).
