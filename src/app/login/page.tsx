"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setPending(true);
    try {
      const user = await login(email, password);
      // Honor a relative ?next= return path (e.g. from a storefront checkout).
      const next = new URLSearchParams(window.location.search).get("next");
      const fallback = user.role === "CREATOR" ? "/dashboard" : "/feed";
      router.push(next?.startsWith("/") ? next : fallback);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setPending(false);
    }
  }

  return (
    <AuthShell
      heading={
        <>
          Welcome back to
          <br />
          your studio.
        </>
      }
      blurb="Manage members, publish tier-gated work, and watch your recurring revenue grow. All in one place."
    >
      <h2 className="font-display text-3xl">Sign in</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Enter your credentials to access your dashboard.
      </p>

      <form onSubmit={onSubmit} className="mt-8 space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@studio.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="password" className="text-sm font-medium">
            Password
          </label>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && (
          <p className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {error}
          </p>
        )}

        <Button
          type="submit"
          variant="brand"
          className="w-full"
          disabled={pending}
        >
          {pending ? "Signing in…" : "Sign in"}
          {!pending && <ArrowRight />}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        New to Creatora?{" "}
        <Link
          href="/signup"
          className="text-brand-strong hover:underline dark:text-brand"
        >
          Create an account
        </Link>
      </p>

      <div className="mt-8 rounded-lg border border-dashed bg-muted/40 p-3 text-center text-xs text-muted-foreground">
        Demo creator — <span className="font-mono">creator@creatora.dev</span> /{" "}
        <span className="font-mono">password123</span>
      </div>
    </AuthShell>
  );
}
