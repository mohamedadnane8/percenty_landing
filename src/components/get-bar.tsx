"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import logo from "@/assets/logo.png";
import { useDevice } from "@/components/store-buttons";
import { site } from "@/lib/site";

// The sticky header covers this much of the top of the screen
const headerHeight = 60;

// A way to the App Store that stays at hand through a long page. iPhone only: on Android it would lead nowhere, and a
// computer has the QR code. It shows from where the first button scrolls away until the last one comes up, and not
// while `clearOf` is on screen (version B's card, which it would cover while it is being filled in).
export function GetBar({ href, after, before, clearOf }: { href: string; after: string; before: string; clearOf?: string }) {
  const iPhone = useDevice() === "iphone";
  const [pastStart, setPastStart] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  const [overClear, setOverClear] = useState(false);

  useEffect(() => {
    if (!iPhone) return;
    const start = document.getElementById(after);
    const end = document.getElementById(before);
    if (!start || !end) return;

    const startWatcher = new IntersectionObserver(
      (entries) => {
        const { isIntersecting, boundingClientRect } = entries[entries.length - 1];
        // Out of sight can also mean not reached yet, so check it went off the top
        setPastStart(!isIntersecting && boundingClientRect.top < headerHeight);
      },
      { rootMargin: `-${headerHeight}px 0px 0px 0px` },
    );
    // The top margin reaches far above the screen, so this stays true after the section, all the way down the footer
    const endWatcher = new IntersectionObserver((entries) => setAtEnd(entries[entries.length - 1].isIntersecting), {
      rootMargin: "100000px 0px 0px 0px",
    });

    const clear = clearOf ? document.getElementById(clearOf) : null;
    const clearWatcher = new IntersectionObserver((entries) => setOverClear(entries[entries.length - 1].isIntersecting), {
      rootMargin: `-${headerHeight}px 0px 0px 0px`,
    });

    startWatcher.observe(start);
    endWatcher.observe(end);
    if (clear) clearWatcher.observe(clear);
    return () => {
      startWatcher.disconnect();
      endWatcher.disconnect();
      clearWatcher.disconnect();
    };
  }, [iPhone, after, before, clearOf]);

  if (!iPhone) return null;

  const shown = pastStart && !atEnd && !overClear;

  return (
    <div
      className={`fixed inset-x-3 bottom-[max(0.875rem,env(safe-area-inset-bottom))] z-30 mx-auto flex max-w-md items-center gap-3 rounded-[1.25rem] bg-white py-2.5 pr-2.5 pl-3 shadow-[0_10px_30px_-10px_rgb(27_74_37/0.45)] transition-[translate,visibility] duration-300 ${
        shown ? "visible translate-y-0" : "invisible translate-y-[calc(100%+3rem)]"
      }`}
    >
      <Image src={logo} alt="" className="size-10 rounded-[10px]" sizes="40px" />
      <p className="min-w-0 flex-1 leading-tight">
        <span className="block text-[0.95rem] font-black text-pine">{site.name}</span>
        <span className="block text-[0.8125rem] text-muted">Free on the App Store</span>
      </p>
      <a href={href} className="rounded-full bg-forest px-5 py-2.5 text-[0.95rem] font-black text-white">
        Get<span className="sr-only"> {site.name} on the App Store</span>
      </a>
    </div>
  );
}
