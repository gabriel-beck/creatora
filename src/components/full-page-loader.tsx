import { Sparkles } from "lucide-react";

// Centered loading state for guarded pages while auth/data resolves.
export function FullPageLoader({ label = "Loading…" }: { label?: string }) {
  return (
    <div className="grid min-h-dvh place-items-center">
      <div className="flex items-center gap-2 text-muted-foreground">
        <Sparkles className="size-5 animate-pulse text-brand" />
        <span className="text-sm">{label}</span>
      </div>
    </div>
  );
}
