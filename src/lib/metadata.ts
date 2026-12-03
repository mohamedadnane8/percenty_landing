import type { Metadata } from "next";
import { site } from "./site";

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
