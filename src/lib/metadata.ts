import type { Metadata } from "next";
import { appStoreId, appStoreProviderToken, type Campaign, site } from "./site";

// Safari's Smart App Banner for a page with a campaign, so downloads started from the banner count for it. Next's
// `itunes` field has no room for the tokens, so it is cleared and the tag written whole. Without a token this adds
// nothing, and the page keeps the root layout's plain tag.
export function campaignBanner(campaign: Campaign): Pick<Metadata, "itunes" | "other"> {
  if (!appStoreId || !appStoreProviderToken) return {};
  return {
    itunes: null,
    other: { "apple-itunes-app": `app-id=${appStoreId}, affiliate-data=pt=${appStoreProviderToken}&ct=${campaign}` },
  };
}

// The root layout's Open Graph values would otherwise describe the homepage on every page.
// Setting openGraph here also drops the inherited share image, so it is named again.
const shareImage = "/opengraph-image.png";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: `${title} | ${site.longName}`,
      description,
      url: path,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.longName}`,
      description,
      images: [shareImage],
    },
  };
}
