"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2, ShieldCheck } from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { authFetch } from "@/lib/auth";
import { cn, formatPrice } from "@/lib/utils";
import type { Tier } from "@/lib/types";

type ButtonVariant = "brand" | "outline" | "default" | "secondary" | "ghost";

export function SubscribeDialog({
  tiers,
  slug,
  creatorName,
  initialTierId,
  triggerLabel,
  triggerVariant = "outline",
  triggerSize = "md",
  triggerClassName,
}: {
  tiers: Tier[];
  slug: string;
  creatorName?: string;
  initialTierId?: string;
  triggerLabel: string;
  triggerVariant?: ButtonVariant;
  triggerSize?: "sm" | "md" | "lg";
  triggerClassName?: string;
}) {
  const router = useRouter();
  const { status, user } = useAuth();
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(
    initialTierId ?? tiers[0]?.id ?? "",
  );
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const selected = useMemo(
    () => tiers.find((t) => t.id === selectedId) ?? tiers[0],
    [tiers, selectedId],
  );

  function openDialog() {
    setNotice(null);
    setSelectedId(initialTierId ?? tiers[0]?.id ?? "");
    setOpen(true);
  }

  async function checkout() {
    if (!selected) return;
    setNotice(null);

    if (status === "anonymous") {
      // Send them to sign in, then back to this storefront.
      router.push(`/login?next=/c/${slug}`);
      return;
    }
    if (user?.role === "CREATOR") {
      setNotice("You're signed in as a creator. Use a subscriber account to join.");
      return;
    }

    setPending(true);
    try {
      const res = await authFetch("/billing/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tierId: selected.id }),
      });
      if (res.ok) {
        const { url } = (await res.json()) as { url: string };
        window.location.href = url;
        return;
      }
      if (res.status === 503) {
        setNotice(
          "Stripe checkout isn't enabled in this demo environment — but the flow is wired up end to end.",
        );
      } else {
        const data = (await res.json().catch(() => null)) as {
          message?: string | string[];
        } | null;
        const msg = Array.isArray(data?.message) ? data?.message[0] : data?.message;
        setNotice(msg ?? "Couldn't start checkout right now.");
      }
    } catch {
      setNotice("Couldn't reach the billing service. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <Button
        variant={triggerVariant}
        size={triggerSize}
        className={cn("w-full", triggerClassName)}
        onClick={openDialog}
      >
        {triggerLabel}
      </Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        label="Choose a membership tier"
      >
        <div className="p-6">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Membership
          </p>
          <h2 className="mt-1 font-display text-2xl">
            {creatorName ? `Join ${creatorName}` : "Choose your tier"}
          </h2>

          {/* Tier picker — only shown when there's more than one option. */}
          {tiers.length > 1 && (
            <div className="mt-5 space-y-2">
              {tiers.map((tier) => {
                const active = tier.id === selectedId;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedId(tier.id)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left transition-colors",
                      active
                        ? "border-brand/50 bg-brand/8 ring-1 ring-brand/40"
                        : "hover:border-foreground/20 hover:bg-accent",
                    )}
                  >
                    <span className="font-medium">{tier.name}</span>
                    <span className="text-sm tabular-nums text-muted-foreground">
                      {formatPrice(tier.priceCents)}/mo
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Selected tier summary */}
          {selected && (
            <div className="mt-5 rounded-lg border bg-muted/30 p-4">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-lg">{selected.name}</span>
                <span className="font-display text-2xl">
                  {formatPrice(selected.priceCents)}
                  <span className="text-sm text-muted-foreground">/mo</span>
                </span>
              </div>
              {selected.description && (
                <p className="mt-1 text-sm text-muted-foreground">
                  {selected.description}
                </p>
              )}
              {selected.benefits.length > 0 && (
                <div className="mt-3 space-y-2">
                  {selected.benefits.map((b) => (
                    <div key={b} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-brand-strong dark:text-brand" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {notice && (
            <p className="mt-4 rounded-md border border-border bg-muted/40 px-3 py-2 text-sm text-muted-foreground">
              {notice}
            </p>
          )}

          <Button
            variant="brand"
            size="lg"
            className="mt-5 w-full"
            disabled={pending || status === "loading"}
            onClick={checkout}
          >
            {pending ? (
              <>
                <Loader2 className="animate-spin" /> Starting checkout…
              </>
            ) : status === "anonymous" ? (
              "Sign in to continue"
            ) : (
              `Continue · ${selected ? formatPrice(selected.priceCents) : ""}/mo`
            )}
          </Button>

          <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck className="size-3.5" />
            Secure checkout via Stripe · Cancel anytime
          </p>
        </div>
      </Modal>
    </>
  );
}
