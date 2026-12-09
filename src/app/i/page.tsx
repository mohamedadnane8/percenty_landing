import type { Metadata } from "next";
import { InvitePage } from "@/components/invite-page";
import { inviteText } from "@/lib/invite";
import { site } from "@/lib/site";

const t = inviteText.en;
const picture = "/invite/og.png";

// One picture and one set of words for every invite, naming nobody. The sender's name is only ever shown by the page itself.
export const metadata: Metadata = {
  title: t.ogTitle,
  description: t.ogDesc,
  robots: { index: false, follow: false },
  referrer: "no-referrer",
  openGraph: {
    type: "website",
    siteName: site.name,
    title: t.ogTitle,
    description: t.ogDesc,
    locale: "en_US",
    images: [{ url: picture, width: 1200, height: 630, alt: "" }],
  },
  twitter: { card: "summary_large_image", title: t.ogTitle, description: t.ogDesc, images: [picture] },
};

export default function Page() {
  return <InvitePage lang="en" />;
}
