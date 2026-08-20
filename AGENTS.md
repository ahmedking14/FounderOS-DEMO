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

Dev-environment notes for cloud agents (startup update script runs `npm install`).
Standard commands live in the README and `package.json`; only non-obvious bits here.

- **No secrets required for the demo.** Seeded SQLite + Monolith UI work with
  zero credentials. `FOUNDER_OS_ACCESS_TOKEN` unset keeps the middleware open
  in development.
- **Bring the app up fully in this VM** with a local `.env.local` (gitignored):

  ```
  LLM_PROVIDER=stub
  GBRAIN_STORE=/workspace/data/brain-store
  BRAIN_DOCS_DIR=/workspace/data/brain-store
  ```

  Then `npm run brain:docs` (writes ~112 org markdown pages) and `npm run dev`
  (binds `127.0.0.1:4100` — open via Desktop pane, not your laptop browser).
  Stub LLM makes agent/Conductor chat return deterministic `stub-reply: …`
  responses. G-Brain stays honest-`error` without the CLI, but local fallback
  search over the brain-store works.
- **DB auto-seeds on first touch**; `npm run seed` is idempotent. No migrations.
- **No ESLint.** Gates are `npm run typecheck` and `npm test` (~907 tests).
- **"Not configured" connectors are expected** without keys — never fake green.
  Only Local Stack + stub LLM typically show `connected` here.
- Operator identity is Ahmed King via `lib/operator.ts`.

