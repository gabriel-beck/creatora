import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle,
  Globe,
  Lock,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Creatora",
  description:
    "Sell tiers, publish tier-gated content, and grow recurring revenue. A white-label membership platform built with Next.js, NestJS, Prisma, and Stripe.",
};

// ─── Creator spotlight data ───────────────────────────────────────────────────

const CREATORS = [
  {
    name: "Nova Chen",
    category: "Illustration",
    members: "847",
    photo:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&auto=format&q=80",
  },
  {
    name: "Lucas Ray",
    category: "Music",
    members: "1.2k",
    photo:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&auto=format&q=80",
  },
  {
    name: "Ana Bell",
    category: "Writing",
    members: "532",
    photo:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&auto=format&q=80",
  },
  {
    name: "Matt Costa",
    category: "Podcast",
    members: "2.1k",
    photo:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&auto=format&q=80",
  },
  {
    name: "Camila Reyes",
    category: "Photography",
    members: "673",
    photo:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&auto=format&q=80",
  },
  {
    name: "Rafael Stone",
    category: "Video",
    members: "945",
    photo:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&auto=format&q=80",
  },
] as const;

// ─── CSS product mockups ──────────────────────────────────────────────────────

function StorefrontMockup() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[oklch(0.20_0.01_70)] shadow-[0_32px_64px_oklch(0_0_0/0.5)]">
      <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-4 py-3">
        <span className="size-3 rounded-full bg-white/10" />
        <span className="size-3 rounded-full bg-white/10" />
        <span className="size-3 rounded-full bg-white/10" />
        <div className="ml-3 flex-1 rounded bg-white/[0.06] px-3 py-1 text-xs text-white/30">
          creatora.app/c/nova-chen
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&auto=format&q=80"
            alt="Nova Chen"
            className="size-14 flex-shrink-0 rounded-2xl object-cover"
          />
          <div>
            <div className="font-display text-lg text-white">Nova Chen</div>
            <div className="text-sm text-white/50">
              Visual artist &amp; illustrator
            </div>
            <div className="mt-0.5 text-xs text-white/30">847 members</div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {(
            [
              { name: "Community", price: "$9/mo", featured: false },
              { name: "Supporter", price: "$19/mo", featured: true },
              { name: "Patron", price: "$49/mo", featured: false },
            ] as const
          ).map((tier) => (
            <div
              key={tier.name}
              className={cn(
                "rounded-xl border p-2.5 text-center",
                tier.featured
                  ? "border-brand/50 bg-brand/10"
                  : "border-white/[0.07] bg-white/[0.03]",
              )}
            >
              <div className="text-xs text-white/60">{tier.name}</div>
              <div
                className={cn(
                  "mt-0.5 text-sm font-medium",
                  tier.featured ? "text-brand" : "text-white/80",
                )}
              >
                {tier.price}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex gap-3 rounded-xl bg-white/[0.04] p-3">
            <div className="size-12 flex-shrink-0 rounded-lg bg-gradient-to-br from-[oklch(0.55_0.22_285_/_0.4)] to-[oklch(0.72_0.14_22_/_0.3)]" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium text-white/90">
                Behind the scenes: process video
              </div>
              <div className="mt-1 text-xs text-white/40">Nov 12 · Supporter</div>
            </div>
          </div>

          <div className="relative flex gap-3 overflow-hidden rounded-xl bg-white/[0.04] p-3">
            <div className="size-12 flex-shrink-0 rounded-lg bg-white/[0.07]" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium text-white/90">
                Full illustration breakdown
              </div>
              <div className="mt-1 text-xs text-white/40">Nov 8</div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center bg-[oklch(0.20_0.01_70_/_0.85)]">
              <div className="flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-xs font-medium text-white">
                <Lock className="size-3" />
                Unlock with Supporter
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function GatedContentMockup() {
  return (
    <div className="overflow-hidden rounded-2xl border bg-card shadow-lift">
      <div
        className="relative h-44 bg-gradient-to-br"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.55 0.22 285 / 0.18), oklch(0.72 0.14 22 / 0.15))",
        }}
      >
        <div className="bg-grain absolute inset-0" />
        <div className="absolute bottom-3 left-3">
          <span className="rounded-full bg-black/40 px-2.5 py-1 text-xs text-white backdrop-blur-sm">
            Supporter+
          </span>
        </div>
      </div>

      <div className="relative p-5">
        <div className="font-display text-lg text-foreground">
          Full illustration breakdown
        </div>
        <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">
          In this post I walk through every step of my process, from initial
          sketch to final render. Tools, time spent, and what I&apos;d do differently.
        </p>

        <div className="absolute bottom-[4.5rem] left-0 right-0 h-10 bg-gradient-to-t from-card to-transparent" />

        <div className="mt-4 flex items-center gap-3 rounded-xl border bg-brand/5 p-3">
          <div className="grid size-8 flex-shrink-0 place-items-center rounded-lg bg-brand/10">
            <Lock className="size-4 text-brand-strong dark:text-brand" />
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-foreground">
              Supporter access required
            </div>
            <div className="text-xs text-muted-foreground">From $19/mo</div>
          </div>
          <div className="rounded-lg bg-brand px-3 py-1.5 text-xs font-medium text-white">
            Subscribe
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardMockup() {
  const bars = [42, 55, 62, 70, 74, 82, 90];
  return (
    <div className="overflow-hidden rounded-2xl border bg-card shadow-lift">
      <div className="flex items-center gap-1.5 border-b bg-muted/60 px-4 py-3">
        <span className="size-3 rounded-full bg-muted-foreground/20" />
        <span className="size-3 rounded-full bg-muted-foreground/20" />
        <span className="size-3 rounded-full bg-muted-foreground/20" />
        <div className="ml-3 flex-1 rounded bg-muted px-3 py-1 text-xs text-muted-foreground">
          creatora.app/dashboard
        </div>
      </div>

      <div className="p-5">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border bg-background p-4">
            <div className="text-xs text-muted-foreground">Monthly revenue</div>
            <div className="mt-1.5 font-display text-2xl text-foreground">
              $3,420
            </div>
            <div className="mt-1 flex items-center gap-1 text-xs text-success">
              <span>↑</span>
              <span>+18% vs last month</span>
            </div>
          </div>
          <div className="rounded-xl border bg-background p-4">
            <div className="text-xs text-muted-foreground">Active members</div>
            <div className="mt-1.5 font-display text-2xl text-foreground">
              247
            </div>
            <div className="mt-1 flex items-center gap-1 text-xs text-success">
              <span>↑</span>
              <span>+12 this month</span>
            </div>
          </div>
        </div>

        <div className="mt-5 flex h-20 items-end gap-1.5">
          {bars.map((h, i) => (
            <div
              key={i}
              className={cn(
                "flex-1 rounded-sm transition-all",
                i === bars.length - 1 ? "bg-brand" : "bg-brand/20",
              )}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <div className="mt-1.5 flex items-center justify-between text-xs text-muted-foreground">
          <span>May</span>
          <span>Nov</span>
        </div>

        <div className="mt-4 space-y-2">
          {[
            { tier: "Supporter", members: 148, pct: 60 },
            { tier: "Patron", members: 61, pct: 25 },
            { tier: "Community", members: 38, pct: 15 },
          ].map((row) => (
            <div key={row.tier} className="flex items-center gap-3">
              <div className="w-20 text-xs text-muted-foreground">{row.tier}</div>
              <div className="flex-1 rounded-full bg-muted h-1.5 overflow-hidden">
                <div
                  className="h-full rounded-full bg-brand"
                  style={{ width: `${row.pct}%` }}
                />
              </div>
              <div className="w-8 text-right text-xs text-muted-foreground">
                {row.members}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Feature pill ─────────────────────────────────────────────────────────────

function FeaturePill({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/5 px-3 py-1 text-sm text-brand-strong dark:text-brand">
      <Icon className="size-3.5" />
      {label}
    </div>
  );
}

// ─── Check list ───────────────────────────────────────────────────────────────

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-2.5 text-sm text-muted-foreground"
        >
          <CheckCircle className="size-4 flex-shrink-0 text-brand-strong dark:text-brand" />
          {item}
        </li>
      ))}
    </ul>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <div className="min-h-dvh">
      <SiteHeader />

      <main>
        {/* ── Hero ──────────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden border-b border-border/60">
          {/* Ambient glows — logo gradient echoed, tuned for light bg */}
          <div className="pointer-events-none absolute -left-40 -top-40 size-[500px] rounded-full bg-brand/[0.07] blur-[130px]" />
          <div className="pointer-events-none absolute -bottom-32 -right-20 size-[420px] rounded-full bg-[oklch(0.72_0.14_22)]/[0.08] blur-[110px]" />

          <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-24 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:py-32">
            {/* Copy */}
            <div>
              <Badge variant="brand" className="mb-6">
                Membership platform for creators
              </Badge>

              <h1 className="font-display text-5xl leading-[1.05] text-foreground sm:text-6xl lg:text-[4.25rem]">
                Turn your audience into{" "}
                <span className="text-brand-strong dark:text-brand">recurring revenue.</span>
              </h1>

              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
                Creatora gives you a public storefront, membership tiers, tier‑gated
                content, and a live revenue dashboard. A focused, self‑hosted
                alternative to Patreon.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/signup"
                  className={cn(buttonVariants({ variant: "brand", size: "lg" }))}
                >
                  Start free <ArrowRight />
                </Link>
                <Link
                  href="/c/nova"
                  className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
                >
                  See a live creator
                </Link>
              </div>

              <p className="mt-5 text-sm text-muted-foreground">
                Demo login:{" "}
                <span className="font-mono text-foreground">
                  creator@creatora.dev
                </span>{" "}
                /{" "}
                <span className="font-mono text-foreground">password123</span>
              </p>
            </div>

            {/* Creator photo collage */}
            <div className="hidden lg:flex items-start gap-3">
              {/* Left — tall portrait */}
              <div className="relative w-[48%] mt-10 overflow-hidden rounded-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=480&h=620&fit=crop&crop=faces&auto=format&q=80"
                  alt="Nova Chen"
                  className="h-[380px] w-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <p className="text-sm font-semibold text-white">Nova Chen</p>
                  <p className="text-xs text-white/70">Illustration</p>
                </div>
              </div>
              {/* Right — two stacked */}
              <div className="flex w-[48%] flex-col gap-3">
                <div className="relative overflow-hidden rounded-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=260&fit=crop&crop=faces&auto=format&q=80"
                    alt="Camila Reyes"
                    className="h-[178px] w-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                    <p className="text-xs font-semibold text-white">Camila Reyes</p>
                    <p className="text-[11px] text-white/70">Photography</p>
                  </div>
                </div>
                <div className="relative overflow-hidden rounded-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=260&fit=crop&crop=faces&auto=format&q=80"
                    alt="Rafael Stone"
                    className="h-[178px] w-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                    <p className="text-xs font-semibold text-white">Rafael Stone</p>
                    <p className="text-[11px] text-white/70">Video</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Creator spotlight ─────────────────────────────────────────────── */}
        <section className="border-b border-border/60 py-14">
          <div className="mx-auto max-w-6xl px-6">
            <p className="text-center text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Creators building on Creatora
            </p>
            <div className="mt-10 grid grid-cols-3 gap-6 sm:grid-cols-6">
              {CREATORS.map((c) => (
                <div
                  key={c.name}
                  className="group flex flex-col items-center gap-2 text-center"
                >
                  <div className="size-20 overflow-hidden rounded-full ring-2 ring-border ring-offset-2 ring-offset-background transition-transform duration-300 group-hover:-translate-y-1">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={c.photo}
                      alt={c.name}
                      className="size-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.category}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground/60 tabular-nums">
                      {c.members} members
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Feature 1: Storefront ─────────────────────────────────────────── */}
        <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <FeaturePill icon={Globe} label="Public storefront" />
            <h2 className="font-display text-4xl leading-tight lg:text-5xl">
              A page that sells
              <br className="hidden lg:block" /> for you, 24/7.
            </h2>
            <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">
              Your storefront is public from day one. Anyone can discover you,
              browse your membership tiers, and subscribe, all without you
              lifting a finger.
            </p>
            <CheckList
              items={[
                "Custom slug (creatora.app/c/you)",
                "Tier cards with Stripe checkout",
                "Bio, social links, and cover image",
              ]}
            />
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute inset-0 -z-10 scale-105 rounded-full bg-brand/8 blur-3xl" />
            <StorefrontMockup />
          </div>
        </section>

        {/* ── Feature 2: Gated content ──────────────────────────────────────── */}
        <section className="bg-muted/40">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
            <div className="order-2 lg:order-1">
              <GatedContentMockup />
            </div>
            <div className="order-1 lg:order-2">
              <FeaturePill icon={Lock} label="Tier-gated content" />
              <h2 className="font-display text-4xl leading-tight lg:text-5xl">
                Your best work,
                <br className="hidden lg:block" /> for members only.
              </h2>
              <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">
                Publish posts that are visible only to the right tier.
                Non-members see a teaser and a targeted upgrade prompt, never
                the full post.
              </p>
              <CheckList
                items={[
                  "Per-tier access control on every post",
                  "Gradient teaser for non-members",
                  "Inline upgrade CTA that converts",
                ]}
              />
            </div>
          </div>
        </section>

        {/* ── Feature 3: Dashboard ──────────────────────────────────────────── */}
        <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <FeaturePill icon={BarChart3} label="Creator dashboard" />
            <h2 className="font-display text-4xl leading-tight lg:text-5xl">
              Know your numbers,
              <br className="hidden lg:block" /> every day.
            </h2>
            <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">
              Revenue, member count, churn, and publishing cadence. All in one
              place, updated in real time. No spreadsheets.
            </p>
            <CheckList
              items={[
                "MRR with month-over-month delta",
                "Active members per tier + breakdown",
                "Revenue chart (rolling 6 months)",
              ]}
            />
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute inset-0 -z-10 scale-105 rounded-full bg-brand/6 blur-3xl" />
            <DashboardMockup />
          </div>
        </section>

        {/* ── How it works ──────────────────────────────────────────────────── */}
        <section className="bg-muted/40">
          <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
            <div className="mx-auto max-w-lg text-center">
              <h2 className="font-display text-4xl">
                Three steps to launch.
              </h2>
              <p className="mt-3 text-muted-foreground">
                From signup to your first subscriber in minutes.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {(
                [
                  {
                    step: "01",
                    title: "Create your page",
                    body: "Sign up, pick a slug, write a bio, and add a cover image. Your storefront is live immediately.",
                  },
                  {
                    step: "02",
                    title: "Define your tiers",
                    body: "Name your tiers, set monthly prices, and describe what subscribers receive at each level.",
                  },
                  {
                    step: "03",
                    title: "Publish & earn",
                    body: "Post content, gate it by tier, and watch your subscriber count and revenue grow.",
                  },
                ] as const
              ).map(({ step, title, body }) => (
                <div
                  key={step}
                  className="relative rounded-xl border bg-card p-6 shadow-soft"
                >
                  <div className="font-display text-5xl text-muted-foreground/20">
                    {step}
                  </div>
                  <h3 className="mt-4 font-display text-xl">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Testimonial ───────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden" style={{ minHeight: "520px" }}>
          {/* Full-bleed creator photo */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1600&h=800&fit=crop&auto=format&q=85"
            alt=""
            className="absolute inset-0 size-full object-cover object-top"
          />
          {/* Overlay — heavy on left for text, lighter on right */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/20" />

          <div className="relative mx-auto max-w-6xl px-6 py-24 lg:py-32">
            <blockquote className="max-w-xl">
              <p className="font-display text-3xl leading-snug text-white lg:text-4xl">
                &ldquo;I published my first paid post in fifteen minutes. By the end of the week, I had paying members.&rdquo;
              </p>
              <footer className="mt-8 flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&h=96&fit=crop&crop=faces&auto=format&q=80"
                  alt="Lucas Ray"
                  className="size-12 rounded-full object-cover ring-2 ring-white/30"
                />
                <div>
                  <p className="text-sm font-semibold text-white">Lucas Ray</p>
                  <p className="text-xs text-white/60">Music · 1.2k members</p>
                </div>
              </footer>
            </blockquote>
          </div>
        </section>

        {/* ── Final CTA ─────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-brand">
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="size-[700px] rounded-full bg-white/10 blur-[120px]" />
          </div>

          <div className="relative mx-auto max-w-6xl px-6 py-24 text-center lg:py-32">
            <h2 className="font-display text-5xl text-white lg:text-6xl">
              Your membership
              <br className="hidden sm:block" /> starts here.
            </h2>
            <p className="mx-auto mt-5 max-w-sm text-lg text-white/75">
              Free to start. No credit card required.
              <br />
              Ship your storefront today.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/signup"
                className={cn(buttonVariants({ variant: "default", size: "lg" }))}
              >
                Get started free <ArrowRight />
              </Link>
              <Link
                href="/login"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "border border-white/25 bg-transparent text-white/80 shadow-none hover:-translate-y-0.5 hover:bg-white/15 hover:text-white",
                )}
              >
                Sign in
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground">
          <span>
            <span className="font-display text-foreground">Creatora</span>,
            portfolio project.
          </span>
          <div className="flex items-center gap-5">
            <Link
              href="/styleguide"
              className="transition-colors hover:text-foreground"
            >
              Design system
            </Link>
            <a
              href="https://github.com/gbavn/creatora"
              target="_blank"
              rel="noreferrer noopener"
              className="transition-colors hover:text-foreground"
            >
              Frontend repo
            </a>
            <a
              href="https://github.com/gbavn/creatora-api"
              target="_blank"
              rel="noreferrer noopener"
              className="transition-colors hover:text-foreground"
            >
              API repo
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
