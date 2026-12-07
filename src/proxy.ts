import { NextResponse, type NextRequest } from "next/server";

// The home page's hero test (planning/projects/landing-page.md): each request for `/` gets version A (src/app/page.tsx)
// or, about half the time, version B (src/app/b/page.tsx), at random. The address stays `/`. No cookie and nothing
// stored, so a reload may switch versions. App Store Connect counts each version's downloads by its campaign.
//
// Crawlers are treated like everyone else: serving them one version on purpose would be cloaking. Both versions say
// the same thing below the hero, and B's canonical is `/`.
//
// Links to `/` are plain <a>, not next/link: the router fetches a page in several requests (its route tree, its segments,
// sometimes the same request twice), and each one is split on its own here. Pieces from both versions failed with a
// 404 or showed one version and then the other. A page load is one request, so one version.
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/b") {
    // Only someone who types `/b` gets here; the rewrite below doesn't run the proxy again. Kept out of search results by
    // a header, not by the page's metadata, which `/` also serves.
    const response = NextResponse.next();
    response.headers.set("X-Robots-Tag", "noindex");
    return response;
  }

  // The matcher also lets through `/index`, which isn't the home page
  if (request.nextUrl.pathname === "/" && Math.random() < 0.5) {
    return NextResponse.rewrite(new URL("/b", request.url));
  }
}

export const config = {
  // `/` alone (Next adds the forms the router fetches it by), and `/b`. Nothing else runs through the proxy: not the
  // other pages, the assets, the sitemap or robots.txt.
  matcher: ["/", "/b"],
};
