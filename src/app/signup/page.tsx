"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Sparkles, Users } from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { signup as doSignup } from "@/lib/auth";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { Role } from "@/lib/types";

export default function SignupPage() {
  const router = useRouter();
  const { setUser } = useAuth();
  const [role, setRole] = useState<Role>("CREATOR");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setPending(true);
    try {
      const user = await doSignup(email, password, role);
      setUser(user);
      router.push(user.role === "CREATOR" ? "/dashboard" : "/feed");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setPending(false);
    }
  }

  return (
    <AuthShell
      heading={
        <>
          Start your
          <br />
          membership.
        </>
      }
      blurb="Launch tiers, publish tier-gated work, and turn an audience into recurring revenue in minutes."
    >
      <h2 className="font-display text-3xl">Create your account</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Choose how you want to start.
      </p>

      {/* Role toggle. */}
      <div className="mt-6 grid grid-cols-2 gap-2">
        <RoleOption
          active={role === "CREATOR"}
          onClick={() => setRole("CREATOR")}
          icon={<Sparkles className="size-4" />}
          title="I'm a creator"
          desc="Build a membership"
        />
        <RoleOption
          active={role === "SUBSCRIBER"}
          onClick={() => setRole("SUBSCRIBER")}
          icon={<Users className="size-4" />}
          title="I'm a fan"
          desc="Support creators"
        />
      </div>

      <form onSubmit={onSubmit} className="mt-6 space-y-4">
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
            autoComplete="new-password"
            placeholder="At least 8 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={8}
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
          {pending ? "Creating account…" : "Create account"}
          {!pending && <ArrowRight />}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-brand-strong hover:underline dark:text-brand"
        >
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}

function RoleOption({
  active,
  onClick,
  icon,
  title,
  desc,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-lg border p-3 text-left transition-all duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)]",
        active
          ? "border-brand/50 bg-brand/8 ring-1 ring-brand/40"
          : "hover:border-foreground/20 hover:bg-accent/50",
      )}
    >
      <span
        className={cn(
          "grid size-7 place-items-center rounded-md",
          active
            ? "bg-brand/15 text-brand-strong dark:text-brand"
            : "bg-muted text-muted-foreground",
        )}
      >
        {icon}
      </span>
      <p className="mt-2 text-sm font-medium">{title}</p>
      <p className="text-xs text-muted-foreground">{desc}</p>
    </button>
  );
}
