"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Check, Lock } from "lucide-react";
import { API_URL } from "@/lib/api";
import { authFetch } from "@/lib/auth";
import type { CreatorPublic, PostView } from "@/lib/types";
import { Avatar } from "@/components/avatar";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn, formatDate, formatPrice } from "@/lib/utils";

// `undefined` = still loading, `null` = not found.
type Loadable<T> = T | null | undefined;

export default function PostPage() {
  const { slug, id } = useParams<{ slug: string; id: string }>();
  const [post, setPost] = useState<Loadable<PostView>>(undefined);
  const [creator, setCreator] = useState<CreatorPublic | null>(null);

  // The post is fetched with `authFetch`, so a logged-in member sees the
  // unlocked content while an anonymous visitor gets the teaser.
  useEffect(() => {
    let active = true;
    (async () => {
      const [c, res] = await Promise.all([
        fetch(`${API_URL}/creators/${slug}`, { cache: "no-store" })
          .then((r) => (r.ok ? (r.json() as Promise<CreatorPublic>) : null))
          .catch(() => null),
        authFetch(`/posts/${id}`),
      ]);
      if (!active) return;
      setCreator(c);
      setPost(res.ok ? ((await res.json()) as PostView) : null);
    })();
    return () => {
      active = false;
    };
  }, [slug, id]);

  useEffect(() => {
    if (post && creator) document.title = `${post.title} · ${creator.displayName}`;
  }, [post, creator]);

  return (
    <div className="min-h-dvh">
      <SiteHeader />

      <main className="mx-auto max-w-3xl px-6 py-10">
        <Link
          href={`/c/${slug}`}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          {creator ? creator.displayName : "Back"}
        </Link>

        {post === undefined ? (
          <PostSkeleton />
        ) : post === null ? (
          <NotFound slug={slug} />
        ) : (
          <article className="mt-6">
            {/* Meta row */}
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              {post.locked ? (
                <Badge variant="brand">
                  <Lock /> Members
                </Badge>
              ) : post.minTierPrice > 0 ? (
                <Badge variant="success">
                  <Check /> Included
                </Badge>
              ) : (
                <Badge variant="outline">Public</Badge>
              )}
              <span>·</span>
              <time>{formatDate(post.createdAt)}</time>
            </div>

            <h1 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
              {post.title}
            </h1>

            {/* Author row */}
            {creator && (
              <Link
                href={`/c/${slug}`}
                className="mt-5 inline-flex items-center gap-3"
              >
                <Avatar
                  src={creator.avatarUrl}
                  name={creator.displayName}
                  className="size-10"
                />
                <span className="text-sm font-medium">
                  {creator.displayName}
                </span>
              </Link>
            )}

            {/* Hero image — blurred behind a lock for members-only posts */}
            {post.imageUrl && (
              <div className="relative mt-8 overflow-hidden rounded-xl border shadow-lift">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.imageUrl}
                  alt=""
                  className={cn(
                    "aspect-video w-full object-cover",
                    post.locked && "scale-110 blur-2xl",
                  )}
                />
                {post.locked && (
                  <div className="absolute inset-0 flex items-center justify-center bg-background/40">
                    <div className="grid size-14 place-items-center rounded-full bg-background/70 text-brand-strong shadow-lift backdrop-blur-sm dark:text-brand">
                      <Lock className="size-6" />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Body */}
            {post.locked ? (
              <>
                <p className="mask-fade-b mt-8 max-h-32 overflow-hidden whitespace-pre-line leading-relaxed text-muted-foreground">
                  {post.teaser}
                </p>
                <Unlock slug={slug} minTierPrice={post.minTierPrice} />
              </>
            ) : (
              <div className="mt-8 whitespace-pre-line text-[15px] leading-relaxed text-foreground/90">
                {post.content}
              </div>
            )}
          </article>
        )}
      </main>
    </div>
  );
}

function Unlock({
  slug,
  minTierPrice,
}: {
  slug: string;
  minTierPrice: number;
}) {
  return (
    <div className="mt-6 flex flex-col items-center gap-4 rounded-xl border border-brand/30 bg-brand/8 p-8 text-center">
      <div className="grid size-12 place-items-center rounded-xl bg-brand/15 text-brand-strong dark:text-brand">
        <Lock className="size-5" />
      </div>
      <div>
        <p className="font-display text-xl">This post is for members</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Join from {formatPrice(minTierPrice)}/mo to read the rest and unlock
          the full archive.
        </p>
      </div>
      <Link
        href={`/c/${slug}`}
        className={cn(buttonVariants({ variant: "brand", size: "lg" }))}
      >
        Become a member
      </Link>
    </div>
  );
}

function PostSkeleton() {
  return (
    <div className="mt-6 space-y-4">
      <Skeleton className="h-6 w-24" />
      <Skeleton className="h-12 w-3/4" />
      <Skeleton className="aspect-video w-full rounded-xl" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
    </div>
  );
}

function NotFound({ slug }: { slug: string }) {
  return (
    <div className="mt-16 rounded-xl border border-dashed py-16 text-center">
      <p className="font-display text-2xl">Post not found</p>
      <p className="mt-1 text-sm text-muted-foreground">
        It may have been removed or never existed.
      </p>
      <Link
        href={`/c/${slug}`}
        className={cn("mt-6", buttonVariants({ variant: "outline" }))}
      >
        Back to storefront
      </Link>
    </div>
  );
}
