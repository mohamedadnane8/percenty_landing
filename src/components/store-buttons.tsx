import { site } from "@/lib/site";

function AppleGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
      <path d="M16.37 1.43c.08 1.1-.32 2.2-.98 3-.68.82-1.78 1.45-2.86 1.37-.13-1.07.4-2.2 1.02-2.92.7-.8 1.87-1.4 2.82-1.45ZM20.1 17.1c-.5 1.16-.74 1.68-1.39 2.7-.9 1.43-2.18 3.2-3.76 3.22-1.4.01-1.76-.92-3.67-.9-1.9.01-2.3.92-3.7.9-1.58-.02-2.79-1.62-3.7-3.05C1.34 16 1.07 11.4 2.66 8.95c1.13-1.74 2.9-2.76 4.57-2.76 1.7 0 2.77.93 4.17.93 1.36 0 2.19-.93 4.15-.93 1.48 0 3.05.8 4.17 2.2-3.67 2.01-3.07 7.25.38 8.71Z" />
    </svg>
  );
}

function PlayGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
      <path d="M3.6 1.8a1.5 1.5 0 0 0-.6 1.2v18a1.5 1.5 0 0 0 .6 1.2L13.2 12 3.6 1.8Zm11 11.7-9.1 9.4 11.6-6.6-2.5-2.8Zm4.1-3.8-2.8-1.6-2.7 2.9 2.7 2.9 2.8-1.6c1.7-1 1.7-1.7 0-2.6ZM5.5 1.1l9.1 9.4 2.5-2.8L5.5 1.1Z" />
    </svg>
  );
}

interface StoreButtonProps {
  label: string;
  href: string;
  glyph: React.ReactNode;
  variant: "primary" | "secondary";
  onForest?: boolean;
}

function StoreButton({ label, href, glyph, variant, onForest }: StoreButtonProps) {
  const base =
    "inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-base font-extrabold whitespace-nowrap transition sm:w-auto sm:gap-2.5 sm:px-6 sm:text-[1.0625rem]";
  const look =
    variant === "primary"
      ? onForest
        ? "bg-cream text-pine"
        : "bg-pine text-cream"
      : onForest
        ? "bg-transparent text-cream ring-2 ring-cream/70"
        : "bg-white text-pine shadow-card ring-1 ring-pine/15";

  if (href) {
    return (
      <a href={href} className={`${base} ${look} hover:-translate-y-0.5 hover:shadow-lift`}>
        {glyph}
        {label}
      </a>
    );
  }

  // Not published yet: nothing to click, and no link that goes nowhere
  return (
    <span className={`${base} ${look} cursor-default`} aria-disabled="true">
      {glyph}
      {label}
      <span
        className={`ml-0.5 rounded-full px-2 py-0.5 text-xs font-bold ${
          // Primary is dark on the page and light on the forest panel, and secondary is the reverse
          (variant === "primary") !== Boolean(onForest) ? "bg-cream/20 text-cream" : "bg-pine/10 text-pine"
        }`}
      >
        Coming soon
      </span>
    </span>
  );
}

export function StoreButtons({ onForest, className = "" }: { onForest?: boolean; className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}>
      <StoreButton label="Download for iOS" href={site.appStoreUrl} glyph={<AppleGlyph />} variant="primary" onForest={onForest} />
      <StoreButton label="Get it on Google Play" href={site.googlePlayUrl} glyph={<PlayGlyph />} variant="secondary" onForest={onForest} />
    </div>
  );
}
