import type { Metadata } from "next";
import { Nunito, Patrick_Hand } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { appStoreId, site } from "@/lib/site";
import "./globals.css";

const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });
// The mascot's handwriting in the app
const patrickHand = Patrick_Hand({ subsets: ["latin"], weight: "400", variable: "--font-patrick", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.longName}`,
  },
  description: site.description,
  applicationName: site.name,
  // Safari on iPhone shows a banner to open or get the app
  ...(appStoreId ? { itunes: { appId: appStoreId } } : {}),
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/opengraph-image.png"],
  },
};

// Who makes Percenty and what this site is, on every page. The home page adds the app itself, linked by its @id.
const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: `${site.url}/`,
      logo: `${site.url}/icon.png`,
      // The store listings are the same Percenty, so engines join them to this site
      sameAs: [site.appStoreUrl, site.googlePlayUrl].filter(Boolean),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      alternateName: site.longName,
      url: `${site.url}/`,
      inLanguage: "en",
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${nunito.variable} ${patrickHand.variable}`}>
      <body>
        <script
          type="application/ld+json"
          // Static, and built only from the values in lib/site.ts
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd).replace(/</g, "\\u003c") }}
        />
        <a
          href="#main"
          className="sr-only rounded-full bg-pine px-4 py-2 font-bold text-cream focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
