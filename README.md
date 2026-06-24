<h1 align="center">Creatora</h1>

<p align="center">
  A white-label membership platform for content creators — a focused take on
  Patreon. Creators sell tiers and publish tier-gated content; subscribers pay
  through Stripe and unlock work according to the tier they hold.
</p>

<p align="center">
  <a href="#screens">Screens</a> ·
  <a href="#tech-stack">Stack</a> ·
  <a href="#design-system">Design system</a> ·
  <a href="#running-locally">Run locally</a> ·
  <a href="#project-structure">Structure</a>
</p>

<p align="center">
  <strong>Backend repo:</strong> <a href="https://github.com/gbavn/creatora-api">gbavn/creatora-api</a>
  &nbsp;·&nbsp;
  <strong>Live demo:</strong> <a href="https://creatora-one.vercel.app">creatora-one.vercel.app</a>
</p>

> **Live demo status.** The app is deployed (Vercel + a Railway API), but it is an
> active portfolio project under visual polish. The public storefront and the
> design system render without a session; signing in depends on the production
> API's CORS being pointed at the deployed origin. To see every screen exactly as
> below — populated with real data — run it locally (one command per repo, see
> [Running locally](#running-locally)).

---

This is the **frontend** — a Next.js App Router app that consumes the
[`creatora-api`](https://github.com/gbavn/creatora-api) backend. It was built
**design-system-first**: a palette, type scale, and motion language were defined
before any screen, so every surface shares one identity. The quality bar is
Linear / Vercel Dashboard / Stripe — deliberately not generic tutorial UI.

## Screens

### Landing — `/`

The product pitch in one view: editorial serif headline, a creator-spotlight
strip, and the single key call to action. Sign-in credentials for the demo are
shown inline.

![Creatora landing page](./docs/screenshots/landing.png)

### Public storefront — `/c/[slug]`

A creator's shopfront: gradient hero, membership tiers, and a post feed where
locked posts show a teaser and an upgrade CTA. Public and SSR-rendered, so it
works with no session.

![Creator storefront](./docs/screenshots/storefront.png)

### Creator dashboard — `/dashboard`

Revenue month-over-month with delta, active members, churn, a members-by-tier
breakdown, and recent posts (with their public / locked state). The post manager
at `/dashboard/posts` supports create and edit.

![Creator dashboard](./docs/screenshots/dashboard.png)

### Subscriber feed — `/feed`

Your memberships plus a merged feed. Posts you can access render in full; higher
tiers stay locked behind an upgrade CTA. Each membership card links back to the
creator and to billing management.

![Subscriber feed](./docs/screenshots/feed.png)

### Settings & auth

Profile + tier management on the left, and a split editorial auth screen
(shown here in dark mode).

<p>
  <img src="./docs/screenshots/settings.png" width="49%" alt="Creator settings" />
  <img src="./docs/screenshots/login-dark.png" width="49%" alt="Auth screen (dark)" />
</p>

> The full design system — every primitive and signature moment, in light **and**
> dark — lives at **`/styleguide`**.

## Tech stack

| Choice                           | Why                                                              |
| -------------------------------- | --------------------------------------------------------------- |
| **Next.js 16 (App Router) + TS** | Server components for public pages, client islands for the app  |
| **Tailwind CSS v4**              | Token-driven styling via `@theme`; colors authored in OKLCH     |
| **shadcn-style primitives**      | Hand-built on `cva` + `cn`, re-skinned so it isn't stock shadcn  |
| **Fraunces + Geist** (next/font) | Editorial serif display + precise UI sans — the type decision   |
| **lucide-react**                 | Icons (the brandmark is inline SVG with a gradient)             |

No heavyweight state or data library: a small typed API client, a `useAuthedQuery`
hook for authenticated reads, and React context for auth.

## Design system

An in-house system, defined in `src/app/globals.css` and `src/components/ui/*`:

- **Color** authored in **OKLCH**: warm-paper neutrals (not cold slate) on a
  **violet** brand accent, with a **violet→coral gradient** as the signature
  moment (hero banners, the avatar tile, the brandmark). Primary actions are
  high-contrast ink; dark mode is a warm charcoal, not pure black. Dark mode is
  class-based, so both themes can be toggled and captured.
- **Type:** **Fraunces** (display serif, optical sizing) for editorial headings,
  **Geist** for UI, body, and numbers — the deliberate typographic split.
- **Motion/form:** a `swift` easing token, warm layered shadows, shimmer
  skeletons, a signature radius, a paper-grain texture, and the gradient-masked
  locked-post teaser.

## Auth & access control

- Login/register hit the API; the **access token** is kept in memory (mirrored to
  `localStorage`) and the **refresh token** rides an httpOnly cookie. `authFetch`
  transparently refreshes once on a 401 and retries.
- Routes are guarded client-side by role: `/dashboard*` is creator-only, `/feed`
  requires a session. Posts render their unlock state from the API
  (`public` / `included` / `locked`), so access control is enforced **server-side**
  and merely reflected here.

## Running locally

The app needs the API running. Start
[`creatora-api`](https://github.com/gbavn/creatora-api) first (it boots on
`http://localhost:3333/api` and ships a seed with a populated demo creator), then:

```bash
npm install
cp .env.local.example .env.local   # optional — defaults to the local API
npm run dev                        # http://localhost:3000
```

Sign in with a seeded account (password `password123`):
`creator@creatora.dev` (creator) or `subscriber@creatora.dev` (subscriber). The
demo creator's storefront is at `/c/nova`.

### Environment

| Variable              | Default                       | Notes                          |
| --------------------- | ----------------------------- | ------------------------------ |
| `NEXT_PUBLIC_API_URL` | `http://localhost:3333/api`   | Base URL of the creatora-api   |

> `NEXT_PUBLIC_*` is baked in at **build** time — a deploy must be rebuilt after
> changing it. The API's CORS allows `http://localhost:3000` by default, so run
> the web app on port 3000 locally.

### Scripts

| Script          | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Dev server               |
| `npm run build` | Production build         |
| `npm start`     | Serve the build          |
| `npm run lint`  | ESLint                   |

## Project structure

```
src/
  app/
    page.tsx                 # marketing landing page (hero + creator spotlight)
    layout.tsx               # fonts (Fraunces/Geist), AuthProvider
    globals.css              # design tokens (@theme), dark mode, utilities
    styleguide/              # the living design system (light + dark)
    c/[slug]/                # public creator storefront (SSR)
      posts/[id]/            # public, access-aware single post page
    login/ · signup/         # editorial auth screens (AuthShell)
    feed/                    # subscriber feed (access-aware)
    dashboard/
      layout.tsx             # app shell + creator-only route guard
      page.tsx               # overview metrics
      posts/ · settings/     # post manager (create/edit) · profile + tiers
  components/
    ui/                      # Button, Card, Badge, Input, Textarea, Skeleton
    dashboard/               # Sidebar, MetricCard
    settings/                # ProfileForm, TiersManager
    brandmark · avatar · post-card · tier-card · membership-card ·
    subscribe-dialog · theme-toggle · …
    auth-provider.tsx        # access-token + user context
  hooks/
    use-authed-query.ts      # authenticated read: loading/data/error/refetch
  lib/
    api.ts                   # public (server) fetchers
    auth.ts                  # token store, login/refresh, authFetch, mutate
    types.ts                 # API response shapes
    utils.ts                 # cn, formatPrice, formatDate
docs/screenshots/            # images used in this README
```

## Status

Built in sequential phases. The design system and every screen — landing,
storefront, auth, creator dashboard (overview, post manager, settings), and the
subscriber feed — are complete and consume the live API, in light and dark. The
app is deployed; ongoing work is visual polish. See
[`CLAUDE.md`](./CLAUDE.md) for the roadmap and conventions.
