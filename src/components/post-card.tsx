import Link from "next/link";
import { Check, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn, formatDate, formatPrice } from "@/lib/utils";
import type { PostView } from "@/lib/types";

export function PostCard({
  post,
  creatorName,
  upgradeHref,
  href,
}: {
  post: PostView;
  creatorName?: string;
  upgradeHref?: string;
  /** When set, the image and title link to the full post. */
  href?: string;
}) {
  const media = post.imageUrl && (
    <div className="relative overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={post.imageUrl}
        alt=""
        className={cn(
          "aspect-video w-full object-cover transition-transform duration-500",
          // Members-only images are obscured behind a blur + lock so the
          // composition teases without giving the frame away.
          post.locked
            ? "scale-110 blur-2xl"
            : href && "group-hover:scale-[1.02]",
        )}
      />
      {post.locked && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/40">
          <div className="grid size-12 place-items-center rounded-full bg-background/70 text-brand-strong shadow-lift backdrop-blur-sm dark:text-brand">
            <Lock className="size-5" />
          </div>
        </div>
      )}
    </div>
  );

  return (
    <Card className="group overflow-hidden">
      {media &&
        (href ? (
          <Link href={href} className="block" aria-label={post.title}>
            {media}
          </Link>
        ) : (
          media
        ))}
      <CardHeader>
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
          {creatorName && (
            <>
              <span>·</span>
              <span className="font-medium text-foreground">{creatorName}</span>
            </>
          )}
          <span>·</span>
          <time>{formatDate(post.createdAt)}</time>
        </div>
        <CardTitle className="font-display text-2xl">
          {href ? (
            <Link
              href={href}
              className="transition-colors hover:text-brand-strong dark:hover:text-brand"
            >
              {post.title}
            </Link>
          ) : (
            post.title
          )}
        </CardTitle>
      </CardHeader>

      <CardContent>
        {post.locked ? (
          <>
            <p className="mask-fade-b max-h-20 overflow-hidden text-sm leading-relaxed text-muted-foreground">
              {post.teaser}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-brand/30 bg-brand/8 p-4">
              <div className="flex items-center gap-3">
                <div className="grid size-9 place-items-center rounded-md bg-brand/15 text-brand-strong dark:text-brand">
                  <Lock className="size-4" />
                </div>
                <div className="text-sm">
                  <p className="font-medium">Members-only post</p>
                  <p className="text-muted-foreground">
                    Unlock from {formatPrice(post.minTierPrice)}/mo
                  </p>
                </div>
              </div>
              {upgradeHref ? (
                <Link
                  href={upgradeHref}
                  className={cn(buttonVariants({ variant: "brand" }))}
                >
                  Upgrade
                </Link>
              ) : (
                <Button variant="brand">Upgrade</Button>
              )}
            </div>
          </>
        ) : (
          <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
            {post.content}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
