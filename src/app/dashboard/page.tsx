"use client";

import Link from "next/link";
import {
  ExternalLink,
  FileText,
  Lock,
  Plus,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";
import { authJson } from "@/lib/auth";
import { cn, formatDate, formatPrice } from "@/lib/utils";
import { useAuthedQuery } from "@/hooks/use-authed-query";
import type { DashboardOverview, OwnPost, OwnProfile } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { MetricCard } from "@/components/dashboard/metric-card";

export default function DashboardOverviewPage() {
  const query = useAuthedQuery(() =>
    Promise.all([
      authJson<DashboardOverview>("/dashboard"),
      authJson<OwnPost[]>("/creators/me/posts"),
      authJson<OwnProfile>("/creators/me").catch(() => null),
    ]).then(([overview, posts, profile]) => ({ overview, posts, profile })),
  );
  const data = query.data?.overview ?? null;
  const posts = query.data?.posts ?? null;
  const profile = query.data?.profile ?? null;
  const error = query.error;

  // Brand-new creator — no profile yet.
  if (query.notFound) {
    return (
      <div className="grid min-h-[70vh] place-items-center px-6">
        <div className="max-w-md text-center">
          <div
            className="mx-auto mb-5 grid size-16 place-items-center rounded-2xl"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.42 0.22 285), oklch(0.72 0.14 22))",
            }}
          >
            <Sparkles className="size-7 text-white" />
          </div>
          <h1 className="font-display text-3xl">Welcome to Creatora</h1>
          <p className="mt-2 text-muted-foreground">
            Set up your creator profile with a name, a handle, and your story to
            open your storefront and start publishing.
          </p>
          <Link
            href="/dashboard/settings"
            className={cn(buttonVariants({ variant: "brand" }), "mt-6")}
          >
            Set up your studio <Plus />
          </Link>
        </div>
      </div>
    );
  }

  const maxTier = data
    ? Math.max(1, ...data.subscribers.byTier.map((t) => t.count))
    : 1;

  return (
    <div className="px-6 py-8 sm:px-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl">Overview</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Your membership at a glance this month.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {profile && (
            <a
              href={`/c/${profile.slug}`}
              target="_blank"
              rel="noreferrer"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
            >
              <ExternalLink className="size-3.5" />
              View storefront
            </a>
          )}
          <Link
            href="/dashboard/posts"
            className={cn(buttonVariants({ variant: "brand" }))}
          >
            <Plus /> New post
          </Link>
        </div>
      </header>

      {error && (
        <p className="mt-6 rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </p>
      )}

      {/* Metrics — Revenue is the featured card (spans 2 cols) */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data ? (
          <>
            {/* Featured Revenue */}
            <Card className="h-full border-brand/25 bg-gradient-to-br from-brand/10 via-transparent to-transparent sm:col-span-2 lg:col-span-2">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    Revenue · this month
                  </p>
                  {data.revenue.changePct !== 0 && (
                    <Badge
                      variant={
                        data.revenue.changePct >= 0 ? "success" : "default"
                      }
                      className={cn(
                        data.revenue.changePct < 0 &&
                          "bg-destructive/12 text-destructive",
                      )}
                    >
                      {data.revenue.changePct >= 0 ? (
                        <TrendingUp />
                      ) : (
                        <TrendingDown />
                      )}
                      {Math.abs(data.revenue.changePct)}%
                    </Badge>
                  )}
                </div>
                <p className="font-display text-4xl tabular-nums">
                  {formatPrice(data.revenue.currentCents)}
                </p>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-xs text-muted-foreground">
                  vs {formatPrice(data.revenue.previousCents)} last month
                </p>
              </CardContent>
            </Card>

            <MetricCard
              label="Active members"
              value={String(data.subscribers.activeTotal)}
              sublabel={`across ${data.subscribers.byTier.length} tiers`}
            />
            <MetricCard
              label="Churn · this month"
              value={`${(data.churn.rate * 100).toFixed(1)}%`}
              sublabel={`${data.churn.canceledThisMonth} canceled`}
            />
          </>
        ) : (
          Array.from({ length: 3 }).map((_, i) => (
            <Card
              key={i}
              className={cn(
                i === 0 && "sm:col-span-2 lg:col-span-2",
              )}
            >
              <CardHeader className="gap-3 pb-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className={cn("h-8", i === 0 ? "w-36" : "w-28")} />
              </CardHeader>
              <CardContent className="pt-0">
                <Skeleton className="h-3 w-32" />
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Posts summary bar */}
      {data && (
        <div className="mt-4 flex items-center gap-2.5 rounded-lg border bg-muted/50 px-4 py-2.5 text-sm text-muted-foreground">
          <FileText className="size-4 shrink-0 text-brand-strong dark:text-brand" />
          <span>
            <strong className="font-medium text-foreground">
              {data.posts.thisMonth}
            </strong>{" "}
            {data.posts.thisMonth === 1 ? "post" : "posts"} published this
            month
          </span>
        </div>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        {/* Members by tier */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Users className="size-4 text-muted-foreground" /> Members by
              tier
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {data ? (
              data.subscribers.byTier.length > 0 ? (
                data.subscribers.byTier.map((t, i) => (
                  <div key={t.tierId} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{t.name}</span>
                      <span className="text-muted-foreground">
                        {t.count} ·{" "}
                        <span className="tabular-nums">
                          {formatPrice(t.priceCents)}
                        </span>
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${(t.count / maxTier) * 100}%`,
                          background:
                            i === 0
                              ? "var(--brand)"
                              : `color-mix(in oklch, var(--brand), var(--foreground) ${i * 22}%)`,
                        }}
                      />
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No members yet.</p>
              )
            ) : (
              Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-9 w-full" />
              ))
            )}
          </CardContent>
        </Card>

        {/* Recent posts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <FileText className="size-4 text-muted-foreground" /> Recent
              posts
            </CardTitle>
          </CardHeader>
          <CardContent>
            {posts ? (
              posts.length > 0 ? (
                <ul className="divide-y divide-border/60">
                  {posts.slice(0, 5).map((p) => (
                    <li
                      key={p.id}
                      className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{p.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {formatDate(p.createdAt, { year: false })}
                        </p>
                      </div>
                      {p.minTierPrice > 0 ? (
                        <Badge variant="brand">
                          <Lock /> {formatPrice(p.minTierPrice)}
                        </Badge>
                      ) : (
                        <Badge variant="outline">Public</Badge>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">No posts yet.</p>
              )
            ) : (
              <div className="space-y-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-10 w-full" />
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
