import { Check, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SubscribeDialog } from "@/components/subscribe-dialog";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn, formatPrice } from "@/lib/utils";
import type { Tier } from "@/lib/types";

export function TierCard({
  tier,
  featured = false,
  slug,
  creatorName,
}: {
  tier: Tier;
  featured?: boolean;
  /** Storefront slug — enables the subscribe flow when provided. */
  slug?: string;
  creatorName?: string;
}) {
  return (
    <Card
      className={cn(
        "flex flex-col transition-all duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-1",
        featured
          ? "relative border-brand/40 ring-1 ring-brand/40 [box-shadow:var(--shadow-glow)]"
          : "hover:shadow-lift",
      )}
    >
      {featured && (
        <Badge
          variant="brand"
          // Solid (opaque) fill so the card's top border doesn't show through
          // the pill where it straddles the edge.
          className="absolute -top-2.5 left-6 border-transparent bg-brand text-brand-foreground shadow-soft dark:text-brand-foreground"
        >
          <Sparkles /> Most popular
        </Badge>
      )}
      <CardHeader>
        <CardTitle className="font-display text-xl">{tier.name}</CardTitle>
        <div className="flex items-baseline gap-1">
          <span className="font-display text-4xl">
            {formatPrice(tier.priceCents)}
          </span>
          <span className="text-sm text-muted-foreground">/mo</span>
        </div>
        {tier.description && (
          <p className="text-sm text-muted-foreground">{tier.description}</p>
        )}
      </CardHeader>
      <CardContent className="flex-1 space-y-2.5">
        {tier.benefits.map((b) => (
          <div key={b} className="flex items-start gap-2 text-sm">
            <Check className="mt-0.5 size-4 shrink-0 text-brand-strong dark:text-brand" />
            <span>{b}</span>
          </div>
        ))}
      </CardContent>
      <CardFooter>
        {slug ? (
          <SubscribeDialog
            tiers={[tier]}
            slug={slug}
            creatorName={creatorName}
            initialTierId={tier.id}
            triggerLabel={`Choose ${tier.name}`}
            triggerVariant={featured ? "brand" : "outline"}
          />
        ) : (
          <Button variant={featured ? "brand" : "outline"} className="w-full">
            Choose {tier.name}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
