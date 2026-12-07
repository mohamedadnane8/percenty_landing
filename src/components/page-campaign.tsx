"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useDevice } from "@/components/store-buttons";
import { appStoreLink, type Campaign, site } from "@/lib/site";

// Which version of the home page is on screen, for the links the root layout draws around every page (the header's
// "Get the app" and the footer's App Store link). Both versions are served at `/`, so the address can't tell them apart,
// and the layout can't read the page's props: the page announces its campaign here while it is shown.
let current: Campaign | null = null;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function announce(campaign: Campaign | null) {
  current = campaign;
  listeners.forEach((listener) => listener());
}

// Rendered by the home page. Renders nothing.
export function PageCampaign({ campaign }: { campaign: Campaign }) {
  useEffect(() => {
    announce(campaign);
    return () => announce(null);
  }, [campaign]);
  return null;
}

// Null on the server, while the page hydrates, and on every page but the home page
function usePageCampaign() {
  return useSyncExternalStore(subscribe, () => current, () => null);
}

// The header's "Get the app". On the home page on an iPhone or iPad it opens the App Store under the version's campaign;
// on a computer or Android it scrolls to the page's last section, which has the version's QR code or the "Android is
// coming" line. On the other pages it opens that section of the home page.
//
// Plain links, not next/link: the router would fetch `/` again, even for `/#download` on the home page, and src/proxy.ts
// would split that request on its own, switching the visitor to the other version half the time.
export function HeaderGetApp({ className }: { className: string }) {
  const campaign = usePageCampaign();
  const device = useDevice();

  const href = !campaign ? "/#download" : device === "iphone" || device === "ipad" ? appStoreLink(campaign) : "#download";
  return (
    <a href={href} className={className}>
      Get the app
    </a>
  );
}

// The footer's App Store link, under the version's campaign on the home page
export function FooterAppStoreLink({ className }: { className: string }) {
  const campaign = usePageCampaign();
  return (
    <a href={campaign ? appStoreLink(campaign) : site.appStoreUrl} className={className}>
      App Store
    </a>
  );
}
