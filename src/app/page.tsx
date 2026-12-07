import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { campaignBanner } from "@/lib/metadata";

// Version A of the home page, the control: the tidied page. About half the visits to `/` get version B instead
// (src/proxy.ts, src/app/b/page.tsx).
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  ...campaignBanner("home-a"),
};

export default function Page() {
  return <HomePage campaign="home-a" />;
}
