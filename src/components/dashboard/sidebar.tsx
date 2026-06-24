"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FileText, LayoutDashboard, LogOut, Settings } from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { Brandmark } from "@/components/brandmark";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/posts", label: "Posts", icon: FileText },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  async function onLogout() {
    await logout();
    router.push("/login");
  }

  return (
    <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r border-border/60 bg-card/40 p-4 lg:flex">
      <Brandmark href="/dashboard" className="px-2 py-2" />

      <nav className="mt-6 flex-1 space-y-0.5">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-brand/10 text-foreground dark:bg-brand/15"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground",
              )}
            >
              <Icon
                className={cn(
                  "size-4 shrink-0",
                  active ? "text-brand-strong dark:text-brand" : "",
                )}
              />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-1 border-t border-border/60 pt-4">
        <div className="flex items-center gap-2.5 rounded-md px-2 py-2">
          {/* Mini avatar — logo gradient + email initial */}
          <div
            className="grid size-7 shrink-0 place-items-center rounded-lg text-[11px] font-bold text-white"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.42 0.22 285), oklch(0.72 0.14 22))",
            }}
          >
            {(user?.email ?? "?")[0].toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium text-foreground">
              {user?.email}
            </p>
            <p className="text-[11px] leading-none text-muted-foreground">
              Creator
            </p>
          </div>
          <ThemeToggle />
        </div>
        <button
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <LogOut className="size-4" />
          Sign out
        </button>
      </div>
    </aside>
  );
}
