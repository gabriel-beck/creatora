"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Compass } from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { authFetch, authJson } from "@/lib/auth";
import type { MySubscription, PostView } from "@/lib/types";
import { FullPageLoader } from "@/components/full-page-loader";
import { SubscriberHeader } from "@/components/subscriber-header";
import { MembershipCard } from "@/components/membership-card";
import { PostCard } from "@/components/post-card";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface FeedItem {
  post: PostView;
  creatorName: string;
  slug: string;
}

export default function FeedPage() {
  const router = useRouter();
  const { status } = useAuth();
  const [subs, setSubs] = useState<MySubscription[] | null>(null);
  const [feed, setFeed] = useState<FeedItem[] | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (status === "anonymous") router.replace("/login");
  }, [status, router]);

  useEffect(() => {
    if (status !== "authenticated") return;
    authJson<MySubscription[]>("/me/subscriptions")
      .then(async (mine) => {
        setSubs(mine);
        const active = mine.filter(
          (s) => s.status === "ACTIVE" || s.status === "TRIALING",
        );
        const byCreator = await Promise.all(
          active.map((s) =>
            authJson<PostView[]>(`/creators/${s.creator.slug}/posts`)
              .then((posts) =>
                posts.map<FeedItem>((post) => ({
                  post,
                  creatorName: s.creator.displayName,
                  slug: s.creator.slug,
                })),
              )
              .catch(() => [] as FeedItem[]),
          ),
        );
        const merged = byCreator
          .flat()
          .sort(
            (a, b) =>
              new Date(b.post.createdAt).getTime() -
              new Date(a.post.createdAt).getTime(),
          );
        setFeed(merged);
      })
      .catch(() => {
        setSubs([]);
        setFeed([]);
      });
  }, [status]);

  const onManage = useCallback(async () => {
    setNotice(null);
    try {
      const res = await authFetch("/billing/portal", { method: "POST" });
      if (res.ok) {
        const { url } = (await res.json()) as { url: string };
        window.location.href = url;
      } else {
        setNotice("Billing isn't configured in this environment.");
      }
    } catch {
      setNotice("Couldn't open the billing portal right now.");
    }
  }, []);

  if (status !== "authenticated") {
    return <FullPageLoader label="Loading your feed…" />;
  }

  return (
    <div className="min-h-dvh">
      <SubscriberHeader />
      <main className="mx-auto max-w-4xl px-6 py-10">
        <h1 className="font-display text-4xl">Your feed</h1>
        <p className="mt-1 text-muted-foreground">
          The latest from the creators you support.
        </p>

        {notice && (
          <p className="mt-4 rounded-md border border-border bg-muted/40 px-4 py-2 text-sm text-muted-foreground">
            {notice}
          </p>
        )}

        {/* Memberships */}
        <section className="mt-8">
          <h2 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
            Your memberships
          </h2>
          <div className="mt-3 space-y-3">
            {subs === null ? (
              <Skeleton className="h-20 w-full" />
            ) : subs.length > 0 ? (
              subs.map((s) => (
                <MembershipCard key={s.id} sub={s} onManage={onManage} />
              ))
            ) : (
              <Card className="flex flex-col items-center gap-3 p-10 text-center">
                <div className="grid size-12 place-items-center rounded-xl bg-accent text-brand-strong dark:text-brand">
                  <Compass />
                </div>
                <div>
                  <p className="font-display text-xl">No memberships yet</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Support a creator to unlock their members-only work.
                  </p>
                </div>
                <Link
                  href="/c/nova"
                  className={cn(buttonVariants({ variant: "brand" }))}
                >
                  Explore Nova Studio
                </Link>
              </Card>
            )}
          </div>
        </section>

        {/* Post feed */}
        {(feed === null || feed.length > 0) && (
          <section className="mt-10">
            <h2 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
              Latest posts
            </h2>
            <div className="mt-3 space-y-6">
              {feed === null
                ? Array.from({ length: 3 }).map((_, i) => (
                    <Skeleton key={i} className="h-44 w-full" />
                  ))
                : feed.map(({ post, creatorName, slug }) => (
                    <PostCard
                      key={post.id}
                      post={post}
                      creatorName={creatorName}
                      upgradeHref={`/c/${slug}`}
                      href={`/c/${slug}/posts/${post.id}`}
                    />
                  ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
