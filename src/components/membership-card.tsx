"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { Avatar } from "@/components/avatar";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn, formatDate, formatPrice } from "@/lib/utils";
import type { MySubscription } from "@/lib/types";

export function MembershipCard({
  sub,
  onManage,
}: {
  sub: MySubscription;
  onManage: () => void;
}) {
  const active = sub.status === "ACTIVE" || sub.status === "TRIALING";
  const date = sub.currentPeriodEnd
    ? formatDate(sub.currentPeriodEnd, { year: false })
    : null;

  return (
    <Card className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-4">
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <Avatar
          src={sub.creator.avatarUrl}
          name={sub.creator.displayName}
          className="size-12 shrink-0 rounded-xl"
        />
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <p className="truncate font-medium">{sub.creator.displayName}</p>
            {active ? (
              <Badge variant="success">
                <Check /> Active
              </Badge>
            ) : (
              <Badge variant="outline">{sub.status.toLowerCase()}</Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            {sub.tier.name} · {formatPrice(sub.tier.priceCents)}/mo
            {date && active ? ` · renews ${date}` : ""}
          </p>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2 max-sm:w-full">
        <Button
          variant="ghost"
          size="sm"
          onClick={onManage}
          className="max-sm:flex-1"
        >
          Manage
        </Button>
        <Link
          href={`/c/${sub.creator.slug}`}
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "max-sm:flex-1",
          )}
        >
          View
        </Link>
      </div>
    </Card>
  );
}
