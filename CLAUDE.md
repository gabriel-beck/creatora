# CLAUDE.md — creatora (frontend)

## What Creatora is

A white-label SaaS membership platform (simplified Patreon) for content creators.
Creators manage subscribers, publish tier-gated content, and track metrics.
Subscribers pay via Stripe and consume content with per-tier access control.

## Two repositories

| Repo           | Role            | Stack                                               | Deploy  |
| -------------- | --------------- | --------------------------------------------------- | ------- |
| `creatora`     | Frontend (this) | Next.js 15 (App Router), TS, Tailwind v4, shadcn/ui | Vercel  |
| `creatora-api` | Backend         | NestJS, Prisma, PostgreSQL, JWT, Stripe             | Railway |

## Design system — "Studio Amber"

Defined in `src/app/globals.css` (tokens) and `src/components/ui/*`. Showcased at `/styleguide`.

- **Color:** warm-ink neutrals in OKLCH; marigold amber brand accent used sparingly. Dark mode is warm charcoal, not pure black.
- **Type:** Fraunces (display serif) for editorial headings; Geist sans for UI/body.
- **Components:** Button, Badge, Card, Skeleton — shadcn-style (cva + `cn`), re-skinned to tokens.

## API contract

Backend base URL: `/api` (local: `http://localhost:3000/api`).

- Access token: returned in login/register JSON body → send as `Authorization: Bearer <token>`.
- Refresh token: httpOnly cookie scoped to `/api/auth`. Call `POST /auth/refresh` with credentials to rotate.
- Roles: `CREATOR | SUBSCRIBER`.

## Conventions

- Next.js 15 App Router + TypeScript, Tailwind v4, shadcn/ui.
- Keep lint/build green; commit per logical unit.
- Do NOT create PRs unless explicitly asked.
