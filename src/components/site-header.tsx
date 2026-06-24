import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Brandmark } from "@/components/brandmark";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

// Public marketing/storefront header. Sticky, with a subtle blur.
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Brandmark href="/" />
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/login"
            className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className={cn(buttonVariants({ variant: "brand", size: "sm" }))}
          >
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}
