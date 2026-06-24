"use client";

import { Sparkles } from "lucide-react";
import { authJson } from "@/lib/auth";
import { useAuthedQuery } from "@/hooks/use-authed-query";
import type { OwnProfile } from "@/lib/types";
import { ProfileForm } from "@/components/settings/profile-form";
import { TiersManager } from "@/components/settings/tiers-manager";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function SettingsPage() {
  const {
    data: profile,
    loading,
    refetch,
  } = useAuthedQuery(() => authJson<OwnProfile>("/creators/me"));

  return (
    <div className="px-6 py-8 sm:px-10">
      <header>
        <h1 className="font-display text-3xl">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your storefront and membership tiers.
        </p>
      </header>

      <div className="mt-8 max-w-2xl space-y-6">
        {loading ? (
          <Card>
            <CardHeader className="gap-3">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-4 w-64" />
            </CardHeader>
            <CardContent className="space-y-4">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-20 w-full" />
            </CardContent>
          </Card>
        ) : (
          <>
            <ProfileForm profile={profile} onSaved={refetch} />

            {profile ? (
              <TiersManager tiers={profile.tiers} onChanged={refetch} />
            ) : (
              <Card>
                <CardContent className="flex items-center gap-3 py-6 text-sm text-muted-foreground">
                  <Sparkles className="size-4 text-brand" />
                  Create your profile first to start adding tiers.
                </CardContent>
              </Card>
            )}
          </>
        )}
      </div>
    </div>
  );
}
