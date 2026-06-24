import { notFound } from "next/navigation";
import { FileText, Layers } from "lucide-react";
import { api } from "@/lib/api";
import { Avatar } from "@/components/avatar";
import { SiteHeader } from "@/components/site-header";
import { SocialLinks } from "@/components/social-links";
import { TierCard } from "@/components/tier-card";
import { PostCard } from "@/components/post-card";
import { SubscribeDialog } from "@/components/subscribe-dialog";
import { Button } from "@/components/ui/button";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const creator = await api.creator(slug);
  if (!creator) return { title: "Creator not found · Creatora" };
  return {
    title: `${creator.displayName} · Creatora`,
    description: creator.bio ?? undefined,
  };
}

// Highlight the middle tier as "most popular" when there are 3+.
function featuredIndex(count: number): number {
  return count >= 3 ? Math.floor(count / 2) : -1;
}

export default async function CreatorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [creator, posts] = await Promise.all([
    api.creator(slug),
    api.creatorPosts(slug),
  ]);
  if (!creator) notFound();

  const featured = featuredIndex(creator.tiers.length);

  return (
    <div className="min-h-full">
      <SiteHeader />

      <main className="mx-auto max-w-6xl px-6">
        {/* Creator hero — cover band + overlapping avatar */}
        <section className="mt-8 overflow-hidden rounded-xl border bg-card shadow-lift">
          {/* Cover photo area — gradient drawn from logo palette */}
          <div
            className="relative h-52"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.42 0.22 285), oklch(0.72 0.14 22))",
            }}
          >
            <div className="bg-grain absolute inset-0" />
          </div>

          {/* Profile — Avatar overlaps the cover via negative top margin */}
          <div className="px-8 pb-8">
            <div className="-mt-14">
              <Avatar
                src={creator.avatarUrl}
                name={creator.displayName}
                className="size-28 shrink-0 ring-4 ring-card shadow-lift sm:size-32"
              />
            </div>
            <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="font-display text-4xl leading-tight sm:text-5xl">
                  {creator.displayName}
                </h1>
                {creator.bio && (
                  <p className="mt-3 max-w-xl text-base text-muted-foreground sm:text-lg">
                    {creator.bio}
                  </p>
                )}
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <div className="flex items-center gap-4 text-sm">
                    <span className="flex items-center gap-1.5">
                      <Layers className="size-4 text-muted-foreground" />
                      <strong className="font-semibold tabular-nums">
                        {creator.tiers.length}
                      </strong>
                      <span className="text-muted-foreground">tiers</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FileText className="size-4 text-muted-foreground" />
                      <strong className="font-semibold tabular-nums">
                        {creator.postCount}
                      </strong>
                      <span className="text-muted-foreground">posts</span>
                    </span>
                  </div>
                  <SocialLinks links={creator.socialLinks} />
                </div>
              </div>
              <div className="shrink-0 sm:w-auto">
                {creator.tiers.length > 0 ? (
                  <SubscribeDialog
                    tiers={creator.tiers}
                    slug={creator.slug}
                    creatorName={creator.displayName}
                    initialTierId={
                      featured >= 0 ? creator.tiers[featured].id : undefined
                    }
                    triggerLabel="Become a member"
                    triggerVariant="brand"
                    triggerSize="lg"
                    triggerClassName="sm:w-auto"
                  />
                ) : (
                  <Button variant="brand" size="lg" className="w-full sm:w-auto">
                    Become a member
                  </Button>
                )}
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-12 py-12 lg:grid-cols-[1fr_360px] lg:gap-10">
          {/* Posts feed */}
          <section className="order-2 lg:order-1">
            <h2 className="font-display text-2xl">Latest posts</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Public posts are free. Members unlock everything.
            </p>
            <div className="mt-6 space-y-6">
              {posts && posts.length > 0 ? (
                posts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    href={`/c/${slug}/posts/${post.id}`}
                  />
                ))
              ) : (
                <div className="rounded-lg border border-dashed py-16 text-center">
                  <p className="font-display text-xl">No posts yet</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Check back soon.
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* Membership tiers (sticky on desktop) */}
          <aside className="order-1 lg:order-2">
            <div className="lg:sticky lg:top-24">
              <h2 className="font-display text-2xl">Membership</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Pick a tier and start supporting.
              </p>
              <div className="mt-6 space-y-5">
                {creator.tiers.map((tier, i) => (
                  <TierCard
                    key={tier.id}
                    tier={tier}
                    featured={i === featured}
                    slug={creator.slug}
                    creatorName={creator.displayName}
                  />
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>

      <footer className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-muted-foreground">
          Powered by <span className="font-display text-foreground">Creatora</span>
        </div>
      </footer>
    </div>
  );
}
