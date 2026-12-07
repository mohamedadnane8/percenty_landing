import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { TryItCard } from "@/components/try-it-card";
import { campaignBanner } from "@/lib/metadata";
import { appStoreLink } from "@/lib/site";

// Version B of the home page: version A plus the "try it first" card. src/proxy.ts serves it at `/` to about half the
// visits, with the address unchanged, so this HTML is read as the home page's: its canonical is `/`, and it carries no
// robots tag, since a noindex here would be read as the home page's. The proxy marks only a direct request for `/b`
// noindex, with an X-Robots-Tag header. Not in the sitemap.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  ...campaignBanner("home-b"),
};

export default function Page() {
  return <HomePage campaign="home-b" aside={<TryItCard storeHref={appStoreLink("home-b")} besideQr />} />;
}
