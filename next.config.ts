import type { NextConfig } from "next";
import { site } from "./src/lib/site";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // 90 keeps the small text in app screens sharp
    qualities: [75, 90],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      // iOS reads this file to open the app from a link. It has no extension, so it must be told it is JSON.
      {
        source: "/.well-known/apple-app-site-association",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
      // Invite pages: a code in the address is a secret worth one use, so keep it out of search results and referrers
      ...["/i/:path*", "/fr/i/:path*"].map((source) => ({
        source,
        headers: [
          { key: "X-Robots-Tag", value: "noindex" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      })),
    ];
  },
  // One static page answers every invite code. The address in the browser stays /i/CODE and the page reads the code from it.
  async rewrites() {
    return [
      { source: "/i/:code", destination: "/i" },
      { source: "/fr/i/:code", destination: "/fr/i" },
    ];
  },
  async redirects() {
    return [
      // The address format the old policy pages used
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      // The Vercel project's own address served a full copy of the site, and the App Store listing links to it.
      // Sending it to the real address keeps search engines from indexing two copies.
      {
        source: "/:path*",
        has: [{ type: "host", value: "percenty-landing.vercel.app" }],
        destination: `${site.url}/:path*`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
