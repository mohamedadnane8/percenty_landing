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
