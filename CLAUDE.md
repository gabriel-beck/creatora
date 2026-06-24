# CLAUDE.md — creatora (frontend)

Context for AI sessions working on this repo. Read this first.

> **Status: Phases 1–7 done; deployed.** Backend (Railway) and frontend (Vercel)
> are both live. The design system, all screens, and the README are complete.
> The current focus is **visual polish** — see the "Deploy status & pending
> actions" section at the bottom before starting.

## What Creatora is

A white-label SaaS membership platform (simplified Patreon) for content creators.
Creators manage subscribers, publish tier-gated content, and track metrics.
Subscribers pay via Stripe and consume content with per-tier access control.

It is a **portfolio project** with two audiences kept in mind for every decision:

1. **Technical recruiters** — clean architecture, justified decisions, readable
   code, two separate repos, a real deploy, quality READMEs.
2. **Upwork clients** — must understand the product in 10 seconds. For them the
   **product visual sells on its own.** The quality bar is **Linear, Vercel
   Dashboard, Stripe** — never generic tutorial UI.

## Anti-generic rule (permanent, for this repo)

Do not ship the default tutorial look: grey card with a soft shadow, predictable
layout, default typography. Creatora needs its own identity. **Every screen must
have at least one detail a designer would notice.** If a visual choice feels "too
safe", propose something better.

## Two repositories

| Repo           | Role           | Stack                                                | Deploy  |
| -------------- | -------------- | ---------------------------------------------------- | ------- |
| `creatora`     | Frontend (this)| Next.js 15 (App Router), TS, Tailwind v4, shadcn/ui  | Vercel  |
| `creatora-api` | Backend        | NestJS, Prisma, PostgreSQL, JWT, Stripe, Cloudinary  | Railway |

> This repo was originally named `creatora-web`; it is now just `creatora`.
> See `creatora-api/CLAUDE.md` for the API contract, auth model, and data model.

## How the human wants us to work — IMPORTANT

Work in **sequential phases**. For each phase, BEFORE writing code:

1. Analyze current state + the phase goal.
2. Propose the best technical approach (with alternatives + justification).
3. **Wait for confirmation.** Only then execute.
4. At the end, summarize, flag implicit decisions worth reviewing, and describe
   what comes next.

Do not skip steps or anticipate future phases.

## Design system — "Studio Amber" (Phase 5)

Defined in `src/app/globals.css` (tokens) and `src/components/ui/*`. Showcased at
`/styleguide` (light + dark). The anti-generic rule is baked in here.

- **Color:** warm-ink neutrals (not cold slate) authored in **OKLCH**; a marigold
  **amber** brand accent used sparingly (focus, highlights, locked content, the
  single key CTA). Primary actions are high-contrast **ink** (Vercel/Stripe move).
  Dark mode is a **warm charcoal**, not pure black. Tokens: `--background`,
  `--foreground`, `--primary`, `--brand`, `--brand-strong`, `--accent`, `--muted`,
  `--border`, `--ring`, `--destructive`, `--success`, `--chart-1..5`.
- **Type:** **Fraunces** (display serif, optical sizing) via `.font-display` for
  editorial/storefront headings; **Geist** sans for UI/body/numbers. This split is
  the deliberate "strong typographic decision".
- **Form/motion:** radii 6/10/14/20px (`--radius-*`, the xl is the signature);
  easing `--ease-swift`; warm layered shadows (`--shadow-soft/lift/glow`);
  `.skeleton` shimmer; `.bg-grain`; `.mask-fade-b` for locked-post teasers.
- **Dark mode** is class-based (`@custom-variant dark`) — toggle the `dark` class
  on `<html>`.
- **Components** (`src/components/ui`): Button (variants incl. `brand`), Badge,
  Card, Skeleton — shadcn-style (cva + `cn`), re-skinned to the tokens so it does
  NOT look like stock shadcn. Add new primitives the same way.
- **Signature moments** demonstrated: tier cards (featured = amber glow ring),
  metric card (delta + amber sparkline), and the tier-gated **locked post teaser**
  (gradient mask + amber unlock CTA).

## Phase roadmap (frontend portion)

- [x] **Phase 5 — Design system FIRST.** ✅ "Studio Amber" (see section above) +
      `/styleguide`.
- [x] **Phase 6 — Screens** ✅ (all consume the real API, responsive, light+dark):
      storefront `/c/[slug]`, creator dashboard `/dashboard` (+ posts, settings),
      subscriber feed `/feed`, auth `/login` + `/signup`. A `useAuthedQuery` hook +
      `authFetch`/`mutate` in `lib/auth` back the authenticated screens.
- [x] **Phase 7 — README with screenshots** ✅ (`docs/screenshots/*`, folder
      structure, run steps). ⏳ **The Vercel deploy is pending** the human (set
      `NEXT_PUBLIC_API_URL` to the deployed API). Fill the live link after deploy.

## API contract (so far)

Backend base URL: `/api` (local: `http://localhost:3333/api`).

- Access token: returned in the login/register JSON body → send as
  `Authorization: Bearer <token>`.
- Refresh token: **httpOnly cookie** scoped to `/api/auth`. Call `POST /auth/refresh`
  with credentials to rotate; the browser handles the cookie. CORS allows
  credentials, so fetches must use `credentials: 'include'`.
- Roles: `CREATOR | SUBSCRIBER`.
- Endpoints live in `creatora-api` (`/auth/register|login|refresh|logout|me`,
  `/health`). More arrive with Phases 2–3.

## Conventions (to establish when scaffolding)

- Next.js 15 App Router + TypeScript, Tailwind v4, shadcn/ui as the component base.
- Keep lint/build green; commit per logical unit on the branch the human specifies.
- Do NOT create PRs unless explicitly asked.

## Deploy status & pending actions

**Live (as of 2026-06-21):**

- **Frontend (Vercel):** `https://creatora-one.vercel.app` — Production Branch is
  `main`; `NEXT_PUBLIC_API_URL=https://creatora-api-production.up.railway.app/api`
  is set (remember: `NEXT_PUBLIC_*` is baked at **build** time → a redeploy is
  required after changing it).
- **Backend (Railway):** `https://creatora-api-production.up.railway.app/api`
  (health: `/api/health`).
- The home route `/` is now a real landing page (was a `redirect("/styleguide")`
  placeholder); the design system stays at `/styleguide`.

**Pending / next session — visual polish:**

- [ ] **Visual pass** is the next focus (the reason for the new session).
- [ ] **Finalize CORS on Railway** if login ever fails cross-site: set both
      `CORS_ORIGINS` and `WEB_APP_URL` to `https://creatora-one.vercel.app` (no
      trailing slash, `https://`). The API splits `CORS_ORIGINS` on commas.
- [ ] **Onboarding flow gotcha (expected, not a bug):** a fresh creator account
      has **no `CreatorProfile`**, so `GET /creators/me` and `/dashboard` return
      **404** until the storefront is created. The correct order is **create
      storefront → create a tier → create posts**. The dashboard shows an
      onboarding state on `useAuthedQuery`'s `notFound`. If the visual work
      touches the empty/onboarding states, keep this flow intact.
- [ ] **Optional:** seed the production DB for a populated demo (run the API's
      `db:seed` against Railway's `DATABASE_PUBLIC_URL`).
- [ ] Fill the **Live demo** link in `README.md` (currently "pending deploy").
