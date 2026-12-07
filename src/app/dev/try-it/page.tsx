import type { Metadata } from "next";
import { TryItCard } from "@/components/try-it-card";
import { site } from "@/lib/site";

// Temporary: shows the try-it card on its own while the hero is built elsewhere. Step 3 of the landing plan deletes this page.
// Not in the sitemap (sitemap.ts lists its pages by hand) and kept out of search results.
export const metadata: Metadata = {
  title: "Try it card (preview)",
  robots: { index: false, follow: false },
};

export default function TryItPreviewPage() {
  return (
    <div className="mx-auto max-w-6xl px-3 pt-6 pb-16 md:grid md:grid-cols-[1fr_470px] md:items-start md:gap-12 md:px-8 md:pt-12">
      <p className="hidden pt-4 text-lg text-muted md:block">
        A preview of the &ldquo;try it first&rdquo; card, at the width of the hero&apos;s right column. This page is temporary.
      </p>
      <TryItCard storeHref={site.appStoreUrl} />
    </div>
  );
}
