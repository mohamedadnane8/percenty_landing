"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/lib/site";

type Device = "iphone" | "ipad" | "android" | "computer";

// Uses nothing from outside itself: its source is also written into the page, to run before the first paint
function readDevice(): Device {
  const agent = navigator.userAgent;
  if (/Android/i.test(agent)) return "android";
  if (/iPhone|iPod/.test(agent)) return "iphone";
  // An iPad asks for pages with a Mac's user agent. The touch screen gives it away.
  if (/iPad/.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1)) return "ipad";
  return "computer";
}

const never = () => () => {};

// Null on the server and while the page hydrates, since the HTML is the same for everyone
export function useDevice() {
  return useSyncExternalStore<Device | null>(never, readDevice, () => null);
}

// Marks the buttons' box with the device as the browser reads the page, so a button that is about to be swapped out is
// never seen. Inert on the client, where React doesn't run scripts anyway:
// node_modules/next/dist/docs/01-app/02-guides/preventing-flash-before-hydration.md
function MarkDevice() {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: `document.currentScript.parentElement.dataset.device=(${readDevice})()` }}
    />
  );
}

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

// What Android visitors read where an iPhone gets the App Store button, until the Google Play link is set
export function AndroidComing({ className = "" }: { className?: string }) {
  return (
    <p className={className}>
      {/* A line break, if there is one, falls between the two sentences */}
      <span>
        <span className="inline-block">{site.name} is on iPhone for now.</span> <span className="inline-block">Android is coming.</span>
      </span>
    </p>
  );
}

function StoreButton({ label, href, glyph, onForest }: { label: string; href: string; glyph: React.ReactNode; onForest?: boolean }) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full px-6 py-3 text-[1.0625rem] font-extrabold whitespace-nowrap transition hover:-translate-y-0.5 hover:shadow-lift sm:w-auto ${
        onForest ? "bg-cream text-pine" : "bg-pine text-cream"
      }`}
    >
      {glyph}
      {label}
    </a>
  );
}

interface StoreButtonsProps {
  appStoreHref: string;
  // Shown on computers in place of the button
  qr: React.ReactNode;
  onForest?: boolean;
  id?: string;
  className?: string;
}

// Only what this device can use: the App Store button on an iPhone or iPad, a QR code on a computer, and on Android
// the Google Play button once there is one. The server sends the App Store button, which is also what crawlers and
// visitors without JavaScript get.
export function StoreButtons({ appStoreHref, qr, onForest, id, className = "" }: StoreButtonsProps) {
  const device = useDevice();

  let content: React.ReactNode;
  if (device === "computer") {
    content = qr;
  } else if (device === "android") {
    content = site.googlePlayUrl ? (
      <StoreButton label="Get it on Google Play" href={site.googlePlayUrl} glyph={<PlayGlyph />} onForest={onForest} />
    ) : (
      <AndroidComing
        className={`flex min-h-14 items-center justify-center text-center text-lg font-bold sm:justify-start sm:text-left ${onForest ? "text-cream" : "text-pine"}`}
      />
    );
  } else {
    content = (
      <div className="group-data-[device=android]:invisible group-data-[device=computer]:invisible">
        <StoreButton label="Download for iPhone" href={appStoreHref} glyph={<AppleGlyph />} onForest={onForest} />
      </div>
    );
  }

  return (
    // The QR card's tallest usual height is set aside on computers from the first paint, so nothing below moves when it appears
    <div id={id} data-device={device ?? undefined} suppressHydrationWarning className={`group data-[device=computer]:min-h-[10.0625rem] ${className}`}>
      <MarkDevice />
      {content}
    </div>
  );
}
