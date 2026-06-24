"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth-provider";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Brandmark } from "@/components/brandmark";
import { ThemeToggle } from "@/components/theme-toggle";
import { FullPageLoader } from "@/components/full-page-loader";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { status, user } = useAuth();

  useEffect(() => {
    if (status === "anonymous") router.replace("/login");
    else if (status === "authenticated" && user?.role !== "CREATOR") {
      router.replace("/");
    }
  }, [status, user, router]);

  if (status !== "authenticated" || user?.role !== "CREATOR") {
    return <FullPageLoader label="Loading your studio…" />;
  }

  return (
    <div className="flex min-h-dvh">
      <Sidebar />
      <div className="min-w-0 flex-1">
        {/* Mobile top bar (sidebar is desktop-only). */}
        <div className="flex items-center justify-between border-b border-border/60 px-5 py-3 lg:hidden">
          <Brandmark href="/dashboard" size="sm" />
          <ThemeToggle />
        </div>
        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
