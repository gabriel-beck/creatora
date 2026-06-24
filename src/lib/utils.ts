import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Merge conditional class names, resolving Tailwind conflicts (last wins).
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Cents → display currency, e.g. 1500 → "$15".
export function formatPrice(cents: number, currency = "usd"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100);
}

// ISO date → "Jun 17, 2026" (omit the year with { year: false }).
export function formatDate(
  iso: string,
  opts: { year?: boolean } = { year: true },
): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    ...(opts.year === false ? {} : { year: "numeric" }),
  });
}
