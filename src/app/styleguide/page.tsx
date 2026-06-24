import { ArrowUpRight, Check, Lock, Sparkles, TrendingUp } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { formatPrice } from "@/lib/utils";

function Section({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-border/70 py-14">
      <div className="mb-7">
        <h2 className="font-display text-2xl">{title}</h2>
        {subtitle && (
          <p className="mt-1 max-w-xl text-sm text-muted-foreground">{subtitle}</p>
        )}
      </div>
      {children}
    </section>
  );
}

function Swatch({ name, varName }: { name: string; varName: string }) {
  return (
    <div className="space-y-2">
      <div
        className="h-16 rounded-lg border shadow-soft"
        style={{ background: `var(${varName})` }}
      />
      <div className="px-0.5">
        <p className="text-xs font-medium">{name}</p>
        <p className="font-mono text-[11px] text-muted-foreground">{varName}</p>
      </div>
    </div>
  );
}

const tiers = [
  { name: "Supporter", price: 500, benefits: ["Community access", "Monthly newsletter"], featured: false },
  { name: "Insider", price: 1500, benefits: ["Everything in Supporter", "Process breakdowns", "Source files"], featured: true },
  { name: "Studio", price: 4000, benefits: ["Everything in Insider", "1:1 monthly call", "Early access"], featured: false },
];

export default function StyleguidePage() {
  return (
    <div className="mx-auto max-w-5xl px-6 pb-24">
      {/* Header */}
      <header className="flex items-center justify-between py-8">
        <div className="flex items-center gap-2">
          <div className="grid size-8 place-items-center rounded-md bg-primary text-primary-foreground">
            <Sparkles className="size-4" />
          </div>
          <span className="font-display text-xl">Creatora</span>
          <Badge variant="brand" className="ml-1">
            Studio Amber
          </Badge>
        </div>
        <ThemeToggle />
      </header>

      <div className="rounded-xl bg-grain bg-card p-10 shadow-lift">
        <p className="text-sm font-medium uppercase tracking-widest text-brand-strong dark:text-brand">
          Design system
        </p>
        <h1 className="mt-3 font-display text-5xl leading-[1.05] sm:text-6xl">
          Editorial warmth,
          <br />
          dashboard precision.
        </h1>
        <p className="mt-5 max-w-lg text-lg text-muted-foreground">
          A warm-ink palette with a marigold signature, a serif display voice for
          the storefront, and a crisp sans for the product.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button variant="brand" size="lg">
            Become a member <ArrowUpRight />
          </Button>
          <Button variant="outline" size="lg">
            View components
          </Button>
        </div>
      </div>

      {/* Colors */}
      <Section
        title="Color"
        subtitle="Warm neutrals (not cold slate) with amber as the seasoning. Ink drives primary actions; amber carries brand moments."
      >
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
          <Swatch name="Background" varName="--background" />
          <Swatch name="Foreground" varName="--foreground" />
          <Swatch name="Card" varName="--card" />
          <Swatch name="Muted" varName="--muted" />
          <Swatch name="Primary" varName="--primary" />
          <Swatch name="Brand" varName="--brand" />
          <Swatch name="Brand strong" varName="--brand-strong" />
          <Swatch name="Accent" varName="--accent" />
          <Swatch name="Border" varName="--border" />
          <Swatch name="Destructive" varName="--destructive" />
          <Swatch name="Success" varName="--success" />
          <Swatch name="Chart · teal" varName="--chart-2" />
        </div>
      </Section>

      {/* Typography */}
      <Section
        title="Typography"
        subtitle="Fraunces (display, optical sizing) for editorial headlines · Geist for UI, body, and numbers."
      >
        <div className="space-y-6">
          <div className="border-b border-border/60 pb-6">
            <p className="mb-2 font-mono text-xs text-muted-foreground">
              Fraunces · Display
            </p>
            <p className="font-display text-6xl leading-none">Nova Studio</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="mb-2 font-mono text-xs text-muted-foreground">
                Fraunces · Heading
              </p>
              <p className="font-display text-3xl">Behind the redesign</p>
              <p className="font-display mt-2 text-xl text-muted-foreground">
                The full breakdown
              </p>
            </div>
            <div>
              <p className="mb-2 font-mono text-xs text-muted-foreground">
                Geist · Body & UI
              </p>
              <p className="text-base leading-relaxed">
                We rebuilt the entire design system from scratch — tokens, motion,
                the works.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Secondary copy uses muted foreground for calm hierarchy.
              </p>
              <p className="mt-2 font-mono text-sm tabular-nums">
                $1,500.00 · 248 members
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Buttons */}
      <Section
        title="Buttons & states"
        subtitle="Ink primary, amber reserved for the single key CTA. Hover lifts; focus rings are amber."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button variant="brand">Brand CTA</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Badge>Default</Badge>
          <Badge variant="brand">
            <Sparkles /> Featured
          </Badge>
          <Badge variant="success">
            <Check /> Active
          </Badge>
          <Badge variant="outline">Archived</Badge>
        </div>
      </Section>

      {/* Signature details */}
      <Section
        title="Signature moments"
        subtitle="Where the system earns its keep: tier cards, a revenue metric, and the tier-gated post teaser."
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Tier cards */}
          {tiers.map((t) => (
            <Card
              key={t.name}
              className={
                t.featured
                  ? "relative border-brand/40 ring-1 ring-brand/40 [box-shadow:var(--shadow-glow)]"
                  : ""
              }
            >
              {t.featured && (
                <Badge
                  variant="brand"
                  className="absolute -top-2.5 left-6 shadow-soft"
                >
                  <Sparkles /> Most popular
                </Badge>
              )}
              <CardHeader>
                <CardTitle className="font-display text-xl">{t.name}</CardTitle>
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-4xl">
                    {formatPrice(t.price)}
                  </span>
                  <span className="text-sm text-muted-foreground">/mo</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {t.benefits.map((b) => (
                  <div key={b} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand-strong dark:text-brand" />
                    <span>{b}</span>
                  </div>
                ))}
              </CardContent>
              <CardFooter>
                <Button
                  variant={t.featured ? "brand" : "outline"}
                  className="w-full"
                >
                  Choose {t.name}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {/* Metric card */}
          <Card>
            <CardHeader>
              <CardDescription>Revenue · this month</CardDescription>
              <div className="flex items-end justify-between">
                <CardTitle className="font-display text-3xl tabular-nums">
                  $4,820
                </CardTitle>
                <Badge variant="success">
                  <TrendingUp /> 12.4%
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <svg viewBox="0 0 200 48" className="h-12 w-full overflow-visible">
                <polyline
                  points="0,38 25,34 50,36 75,26 100,28 125,18 150,20 175,10 200,6"
                  fill="none"
                  stroke="var(--brand)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="200" cy="6" r="3.5" fill="var(--brand)" />
              </svg>
              <p className="mt-2 text-xs text-muted-foreground">
                vs. $4,290 last month
              </p>
            </CardContent>
          </Card>

          {/* Locked post teaser — the signature interaction */}
          <Card className="relative overflow-hidden lg:col-span-2">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Badge variant="brand">
                  <Lock /> Insider
                </Badge>
                <CardDescription>Members-only post</CardDescription>
              </div>
              <CardTitle className="font-display text-2xl">
                Behind the redesign: the full breakdown
              </CardTitle>
            </CardHeader>
            <CardContent className="relative">
              <div className="mask-fade-b max-h-24 overflow-hidden text-sm leading-relaxed text-muted-foreground">
                We rebuilt the entire design system from scratch — tokens, motion,
                the works. This post walks through every decision: how the warm-ink
                palette was tuned in OKLCH, why the storefront uses a serif display
                voice while the dashboard stays on a grotesque sans, and the spacing
                rhythm that keeps dense screens calm. Then we get into the hard part —
                the locked-content treatment you are looking at right now…
              </div>
              <div className="mt-4 flex items-center justify-between rounded-lg border border-brand/30 bg-brand/8 p-4">
                <div className="flex items-center gap-3">
                  <div className="grid size-9 place-items-center rounded-md bg-brand/15 text-brand-strong dark:text-brand">
                    <Lock className="size-4" />
                  </div>
                  <div className="text-sm">
                    <p className="font-medium">Unlock with Insider</p>
                    <p className="text-muted-foreground">
                      {formatPrice(1500)}/mo · cancel anytime
                    </p>
                  </div>
                </div>
                <Button variant="brand">Upgrade</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Loading states */}
      <Section
        title="Loading & empty states"
        subtitle="Shimmer skeletons match real layout; empty states have a voice."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-7 w-40" />
            </CardHeader>
            <CardContent className="space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-2/3" />
            </CardContent>
          </Card>
          <Card className="grid place-items-center p-10 text-center">
            <div className="max-w-xs">
              <div className="mx-auto mb-4 grid size-12 place-items-center rounded-xl bg-accent text-brand-strong dark:text-brand">
                <Sparkles />
              </div>
              <p className="font-display text-xl">No posts yet</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Publish your first post to start building your membership.
              </p>
              <Button variant="brand" className="mt-5">
                Write a post
              </Button>
            </div>
          </Card>
        </div>
      </Section>
    </div>
  );
}
