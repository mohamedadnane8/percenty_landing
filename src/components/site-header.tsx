import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.png";
import { HeaderGetApp } from "@/components/page-campaign";
import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        {/* A page load, not next/link: src/proxy.ts splits each request for `/` on its own, and the router's are several */}
        <a href="/" className="flex items-center gap-2.5 rounded-xl" aria-label={`${site.name} home`}>
          <Image src={logo} alt="" className="size-9 rounded-[11px]" sizes="36px" />
          <span className="text-xl font-black tracking-tight text-pine">{site.name}</span>
        </a>
        <nav aria-label="Main" className="flex items-center gap-0.5 sm:gap-2">
          <Link href="/support" className="rounded-full px-2 py-2 text-[0.95rem] font-bold text-pine transition hover:bg-sage sm:px-3 sm:text-base">
            Support
          </Link>
          <HeaderGetApp className="rounded-full bg-pine px-3.5 py-2 text-[0.95rem] font-extrabold whitespace-nowrap text-cream transition hover:bg-forest sm:px-4 sm:text-base" />
        </nav>
      </div>
    </header>
  );
}
