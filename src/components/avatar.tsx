import { cn } from "@/lib/utils";

function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

// A branded monogram is always rendered as the base; the image is overlaid on
// top. If the image is missing, slow, or fails to load, the monogram shows
// through — so the hero never displays a broken or empty avatar.
export function Avatar({
  src,
  name,
  className,
}: {
  src?: string | null;
  name: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative grid place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-brand to-brand-strong ring-1 ring-border",
        className,
      )}
    >
      <span className="font-display text-3xl font-semibold text-brand-foreground sm:text-4xl">
        {initials(name)}
      </span>
      {src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={name}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
}
