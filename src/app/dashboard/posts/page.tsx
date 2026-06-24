"use client";

import { useState } from "react";
import Link from "next/link";
import { Lock, Pencil, Plus, Trash2 } from "lucide-react";
import { authJson, mutate } from "@/lib/auth";
import { cn, formatDate, formatPrice } from "@/lib/utils";
import { useAuthedQuery } from "@/hooks/use-authed-query";
import type { OwnPost, OwnProfile } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function PostsPage() {
  const [composing, setComposing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const query = useAuthedQuery(() =>
    Promise.all([
      authJson<OwnProfile>("/creators/me"),
      authJson<OwnPost[]>("/creators/me/posts"),
    ]).then(([profile, posts]) => ({ profile, posts })),
  );
  const profile = query.data?.profile ?? null;
  const posts = query.data?.posts ?? null;

  async function remove(id: string) {
    await mutate(`/creators/me/posts/${id}`, "DELETE");
    query.refetch();
  }

  if (query.notFound) {
    return (
      <div className="grid min-h-[70vh] place-items-center px-6 text-center">
        <div>
          <h1 className="font-display text-2xl">Set up your studio first</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Create your profile to start publishing posts.
          </p>
          <Link
            href="/dashboard/settings"
            className={cn(buttonVariants({ variant: "brand" }), "mt-5")}
          >
            Go to settings
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="px-6 py-8 sm:px-10">
      <header className="flex items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl">Posts</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Publish public or tier-gated content.
          </p>
        </div>
        {!composing && (
          <Button variant="brand" onClick={() => setComposing(true)}>
            <Plus /> New post
          </Button>
        )}
      </header>

      <div className="mt-8 max-w-2xl space-y-4">
        {composing && profile && (
          <PostEditor
            tiers={profile.tiers}
            onDone={() => {
              setComposing(false);
              query.refetch();
            }}
            onCancel={() => setComposing(false)}
          />
        )}

        {posts === null ? (
          Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full" />
          ))
        ) : posts.length === 0 && !composing ? (
          <p className="py-10 text-center text-sm text-muted-foreground">
            No posts yet.
          </p>
        ) : (
          posts.map((post) =>
            editingId === post.id && profile ? (
              <PostEditor
                key={post.id}
                tiers={profile.tiers}
                post={post}
                onDone={() => {
                  setEditingId(null);
                  query.refetch();
                }}
                onCancel={() => setEditingId(null)}
              />
            ) : (
              <Card
                key={post.id}
                className="flex items-center justify-between gap-3 p-4"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium">{post.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(post.createdAt)}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {post.minTierPrice > 0 ? (
                    <Badge variant="brand">
                      <Lock /> {formatPrice(post.minTierPrice)}
                    </Badge>
                  ) : (
                    <Badge variant="outline">Public</Badge>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Edit post"
                    onClick={() => setEditingId(post.id)}
                  >
                    <Pencil />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Delete post"
                    onClick={() => void remove(post.id)}
                  >
                    <Trash2 />
                  </Button>
                </div>
              </Card>
            ),
          )
        )}
      </div>
    </div>
  );
}

// Sentinel for the Access select when a post is gated by a tier that no longer
// matches any active tier (archived or its price changed). Selecting it leaves
// the post's price snapshot untouched on save.
const KEEP_GATE = "__keep__";

function PostEditor({
  tiers,
  post,
  onDone,
  onCancel,
}: {
  tiers: OwnProfile["tiers"];
  post?: OwnPost;
  onDone: () => void;
  onCancel: () => void;
}) {
  const isEdit = !!post;
  const activeTiers = tiers.filter((t) => t.active);

  // Posts store the snapshotted tier *price*, not the tier id, so we re-derive
  // the initial selection by matching that price to a current active tier.
  const initialTierId = !post
    ? ""
    : post.minTierPrice === 0
      ? ""
      : (activeTiers.find((t) => t.priceCents === post.minTierPrice)?.id ??
        KEEP_GATE);

  const [title, setTitle] = useState(post?.title ?? "");
  const [content, setContent] = useState(post?.content ?? "");
  const [imageUrl, setImageUrl] = useState(post?.imageUrl ?? "");
  const [minTierId, setMinTierId] = useState(initialTierId);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setError(null);
    try {
      if (isEdit) {
        const body: Record<string, unknown> = {
          title,
          content,
          imageUrl: imageUrl || null,
          // Optimistic-concurrency token: rejected with 409 if the post changed.
          expectedUpdatedAt: post.updatedAt,
        };
        // Only touch the gate when the selection actually changed, so an
        // unrelated edit never re-snapshots the tier's (possibly new) price.
        if (minTierId !== initialTierId) {
          body.minTierId = minTierId === "" ? null : minTierId;
        }
        await mutate(`/creators/me/posts/${post.id}`, "PATCH", body);
      } else {
        await mutate("/creators/me/posts", "POST", {
          title,
          content,
          imageUrl: imageUrl || undefined,
          minTierId: minTierId || undefined,
        });
      }
      onDone();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setPending(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">
          {isEdit ? "Edit post" : "New post"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} className="space-y-3">
          <Input
            required
            placeholder="Post title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Input
            type="url"
            placeholder="Cover image URL (optional)"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
          <Textarea
            required
            className="min-h-32"
            placeholder="Write your post…"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Access</label>
            <select
              value={minTierId}
              onChange={(e) => setMinTierId(e.target.value)}
              className="flex h-10 w-full rounded-md border bg-card px-3 text-sm shadow-soft focus-visible:border-brand/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
            >
              <option value="">Public: anyone can read</option>
              {initialTierId === KEEP_GATE && post && (
                <option value={KEEP_GATE}>
                  Members only — keep current gate (
                  {formatPrice(post.minTierPrice)})
                </option>
              )}
              {activeTiers.map((t) => (
                <option key={t.id} value={t.id}>
                  Members: {t.name} ({formatPrice(t.priceCents)}/mo) and up
                </option>
              ))}
            </select>
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <div className="flex gap-2">
            <Button type="submit" variant="brand" disabled={pending}>
              {pending
                ? isEdit
                  ? "Saving…"
                  : "Publishing…"
                : isEdit
                  ? "Save changes"
                  : "Publish"}
            </Button>
            <Button type="button" variant="ghost" onClick={onCancel}>
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
