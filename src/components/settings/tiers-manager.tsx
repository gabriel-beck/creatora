"use client";

import { useState } from "react";
import { Archive, ArchiveRestore, Pencil, Plus } from "lucide-react";
import { mutate } from "@/lib/auth";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { OwnTier } from "@/lib/types";

function TierEditor({
  tier,
  onDone,
  onCancel,
}: {
  tier?: OwnTier;
  onDone: () => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState(tier?.name ?? "");
  const [description, setDescription] = useState(tier?.description ?? "");
  const [price, setPrice] = useState(
    tier ? (tier.priceCents / 100).toString() : "",
  );
  const [benefits, setBenefits] = useState((tier?.benefits ?? []).join("\n"));
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setError(null);
    const body = {
      name,
      description: description || undefined,
      priceCents: Math.round(parseFloat(price || "0") * 100),
      benefits: benefits
        .split("\n")
        .map((b) => b.trim())
        .filter(Boolean),
    };
    try {
      if (tier) await mutate(`/creators/me/tiers/${tier.id}`, "PATCH", body);
      else await mutate("/creators/me/tiers", "POST", body);
      onDone();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save tier");
      setPending(false);
    }
  }

  return (
    <form
      onSubmit={save}
      className="space-y-3 rounded-lg border border-brand/30 bg-brand/5 p-4"
    >
      <div className="grid gap-3 sm:grid-cols-[1fr_140px]">
        <Input
          required
          placeholder="Tier name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Input
          required
          type="number"
          min="1"
          step="0.01"
          placeholder="Price (USD)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
      </div>
      <Input
        placeholder="Short description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <Textarea
        placeholder="One benefit per line"
        value={benefits}
        onChange={(e) => setBenefits(e.target.value)}
      />
      {error && <p className="text-sm text-destructive">{error}</p>}
      <div className="flex gap-2">
        <Button type="submit" variant="brand" size="sm" disabled={pending}>
          {pending ? "Saving…" : tier ? "Save tier" : "Add tier"}
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

export function TiersManager({
  tiers,
  onChanged,
}: {
  tiers: OwnTier[];
  onChanged: () => void;
}) {
  const [editing, setEditing] = useState<string | "new" | null>(null);

  async function toggleArchive(tier: OwnTier) {
    await mutate(
      `/creators/me/tiers/${tier.id}/${tier.active ? "archive" : "unarchive"}`,
      "PATCH",
    );
    onChanged();
  }

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <CardTitle className="text-base">Tiers</CardTitle>
          <CardDescription>
            What members get, and what it costs per month.
          </CardDescription>
        </div>
        {editing !== "new" && (
          <Button size="sm" onClick={() => setEditing("new")}>
            <Plus /> Add tier
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        {editing === "new" && (
          <TierEditor
            onCancel={() => setEditing(null)}
            onDone={() => {
              setEditing(null);
              onChanged();
            }}
          />
        )}

        {tiers.length === 0 && editing !== "new" ? (
          <p className="py-6 text-center text-sm text-muted-foreground">
            No tiers yet. Add your first one.
          </p>
        ) : (
          tiers.map((tier) =>
            editing === tier.id ? (
              <TierEditor
                key={tier.id}
                tier={tier}
                onCancel={() => setEditing(null)}
                onDone={() => {
                  setEditing(null);
                  onChanged();
                }}
              />
            ) : (
              <div
                key={tier.id}
                className="flex items-center justify-between gap-3 rounded-lg border p-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{tier.name}</span>
                    <span className="text-sm text-muted-foreground tabular-nums">
                      {formatPrice(tier.priceCents)}/mo
                    </span>
                    {!tier.active && (
                      <Badge variant="outline">Archived</Badge>
                    )}
                  </div>
                  {tier.benefits.length > 0 && (
                    <p className="truncate text-xs text-muted-foreground">
                      {tier.benefits.join(" · ")}
                    </p>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Edit tier"
                    onClick={() => setEditing(tier.id)}
                  >
                    <Pencil />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={tier.active ? "Archive tier" : "Restore tier"}
                    onClick={() => void toggleArchive(tier)}
                  >
                    {tier.active ? <Archive /> : <ArchiveRestore />}
                  </Button>
                </div>
              </div>
            ),
          )
        )}
      </CardContent>
    </Card>
  );
}
