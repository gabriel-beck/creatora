import { Brandmark } from "@/components/brandmark";

// Shared two-panel layout for the login and signup screens: an editorial brand
// panel (desktop) and the form column (children).
export function AuthShell({
  heading,
  blurb,
  children,
}: {
  heading: React.ReactNode;
  blurb: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      {/* Brand panel — full-bleed creator photo */}
      <div className="relative hidden overflow-hidden lg:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=900&h=1200&fit=crop&auto=format&q=85"
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
        {/* Overlay: dark at bottom (text), medium at top (brandmark) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/50" />
        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          <Brandmark />
          <div>
            <h1 className="font-display text-5xl leading-[1.05]">{heading}</h1>
            <p className="mt-5 max-w-sm text-white/65">{blurb}</p>
          </div>
          <p className="text-sm text-white/45">
            Membership infrastructure for independent creators.
          </p>
        </div>
      </div>

      {/* Form column. */}
      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <Brandmark />
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
