import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// When a page's words last changed. Move the date when you change what a page says, not on every deploy:
// a date that moves without a change teaches search engines to ignore it.
const pages: { path: string; lastModified: string }[] = [
  { path: "", lastModified: "2026-12-03" },
  { path: "/support", lastModified: "2026-12-03" },
  { path: "/privacy", lastModified: "2026-12-03" },
  { path: "/delete-account", lastModified: "2026-12-03" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, lastModified }) => ({ url: `${site.url}${path}`, lastModified }));
}
