"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { mutate } from "@/lib/auth";
import { Avatar } from "@/components/avatar";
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
import type { OwnProfile } from "@/lib/types";

const SOCIALS = ["twitter", "youtube", "instagram", "website"] as const;

function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium">{label}</label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function ProfileForm({
  profile,
  onSaved,
}: {
  profile: OwnProfile | null;
  onSaved: (p: OwnProfile) => void;
}) {
  const isNew = !profile;
  const [displayName, setDisplayName] = useState(profile?.displayName ?? "");
  const [bio, setBio] = useState(profile?.bio ?? "");
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatarUrl ?? "");
  const [social, setSocial] = useState<Record<string, string>>(() => {
    const base: Record<string, string> = {};
    for (const k of SOCIALS) base[k] = profile?.socialLinks?.[k] ?? "";
    return base;
  });
  const [pending, setPending] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setError(null);
    setSaved(false);

    const socialLinks = Object.fromEntries(
      Object.entries(social).filter(([, v]) => v.trim()),
    );

    try {
      const updated = await mutate<OwnProfile>(
        "/creators/me",
        isNew ? "POST" : "PATCH",
        {
          displayName,
          bio: bio || undefined,
          avatarUrl: avatarUrl || undefined,
          socialLinks,
        },
      );
      onSaved({ ...updated, tiers: profile?.tiers ?? updated.tiers ?? [] });
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setPending(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">
          {isNew ? "Create your profile" : "Profile"}
        </CardTitle>
        <CardDescription>
          {isNew
            ? "This opens your public storefront at /c/your-handle."
            : "How your storefront presents you to the world."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-5">
          <div className="flex items-center gap-4">
            <Avatar
              src={avatarUrl}
              name={displayName || "Creator"}
              className="size-16 shrink-0 rounded-xl"
            />
            <div className="flex-1">
              <Field label="Avatar URL">
                <Input
                  type="url"
                  placeholder="https://…"
                  value={avatarUrl}
                  onChange={(e) => setAvatarUrl(e.target.value)}
                />
              </Field>
            </div>
          </div>

          <Field
            label="Display name"
            hint={
              profile ? `Handle: /c/${profile.slug} (permanent)` : undefined
            }
          >
            <Input
              required
              minLength={2}
              placeholder="Nova Studio"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
            />
          </Field>

          <Field label="Bio">
            <Textarea
              placeholder="What your membership is about…"
              value={bio}
              maxLength={500}
              onChange={(e) => setBio(e.target.value)}
            />
          </Field>

          <div className="grid gap-3 sm:grid-cols-2">
            {SOCIALS.map((key) => (
              <Field key={key} label={key[0].toUpperCase() + key.slice(1)}>
                <Input
                  type="url"
                  placeholder="https://…"
                  value={social[key]}
                  onChange={(e) =>
                    setSocial((s) => ({ ...s, [key]: e.target.value }))
                  }
                />
              </Field>
            ))}
          </div>

          {error && (
            <p className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </p>
          )}

          <div className="flex items-center gap-3">
            <Button type="submit" variant="brand" disabled={pending}>
              {pending
                ? "Saving…"
                : isNew
                  ? "Create profile"
                  : "Save changes"}
            </Button>
            {saved && (
              <span className="flex items-center gap-1 text-sm text-success">
                <Check className="size-4" /> Saved
              </span>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
