import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import logo from "@/assets/logo.png";
import { FooterAppStoreLink } from "@/components/page-campaign";
import { site } from "@/lib/site";

async function CurrentYear() {
  "use cache";
  cacheLife("weeks");
  return <>{new Date().getFullYear()}</>;
}

// "soon" is what shows until the store link exists. It names the platform, so "coming soon" can't be read as being about
// the store listed above it.
function StoreLink({ href, label, soon }: { href: string; label: string; soon: string }) {
  if (href) {
    return (
      <a href={href} className="font-semibold text-muted hover:text-pine">
        {label}
      </a>
    );
  }
  return <span className="font-semibold text-muted">{soon}</span>;
}

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-cream-deep">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          {/* A page load, not next/link, as in the header */}
          <a href="/" className="inline-flex items-center gap-2.5 rounded-xl">
            <Image src={logo} alt="" className="size-9 rounded-[11px]" sizes="36px" />
            <span className="text-xl font-black tracking-tight text-pine">{site.name}</span>
          </a>
          <p className="mt-3 font-hand text-2xl text-pine">{site.tagline}</p>
          <p className="mt-2 max-w-xs text-muted">{site.name}, the habit tracker you keep with a friend.</p>
        </div>

        <nav aria-label="Help and legal">
          <h2 className="text-sm font-extrabold tracking-wide text-pine uppercase">Help</h2>
          <ul className="mt-3 space-y-2">
            <li>
              <Link href="/support" className="font-semibold text-muted hover:text-pine">
                Support
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="font-semibold text-muted hover:text-pine">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/delete-account" className="font-semibold text-muted hover:text-pine">
                Account Deletion
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-extrabold tracking-wide text-pine uppercase">Get the app</h2>
          <ul className="mt-3 space-y-2">
            <li>
              {/* Always set (site.ts falls back to the published listing). On the home page it carries the version's campaign. */}
              <FooterAppStoreLink className="font-semibold text-muted hover:text-pine" />
            </li>
            <li>
              <StoreLink href={site.googlePlayUrl} label="Google Play" soon="Android version coming soon" />
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-6xl border-t border-pine/10 px-5 py-6 text-sm text-muted md:px-8">
        <p>
          © <CurrentYear /> {site.name}. Inspired by the ideas in Atomic Habits by James Clear. Percenty is not affiliated with James
          Clear or Atomic Habits.
        </p>
      </div>
    </footer>
  );
}
