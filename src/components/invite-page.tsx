"use client";

import { useEffect, useState } from "react";
import { InviteQr } from "@/components/invite-qr";
import { Mascot } from "@/components/mascot";
import { SpeechBubble } from "@/components/speech-bubble";
import { appStoreId, site } from "@/lib/site";
import { formatCode, inviteText, normalizeCode, type Kind, type Lang } from "@/lib/invite";

// "loading" and "unreachable" read the same: the page without a name
type Who = { state: "nameless" } | { state: "known"; name: string; kind: Kind } | { state: "gone" };

// The invite is on the page's own address, /i/CODE or /fr/i/CODE
function readCode() {
  const last = window.location.pathname.replace(/\/+$/, "").split("/").pop() ?? "";
  try {
    return normalizeCode(last);
  } catch {
    return null;
  }
}

// Development only: ?stub=partner|challenge|gone|nameless stands in for the API, which does not exist yet, and ?ua=android or ?ua=ios
// forces the Android note on or off. NODE_ENV is replaced at build time, so a production build drops this branch entirely.
function devStub(): { who: Who | null; android: boolean | null } {
  if (process.env.NODE_ENV === "production") return { who: null, android: null };
  const q = new URLSearchParams(window.location.search);
  const stub = q.get("stub");
  const ua = q.get("ua");
  const android = ua === "android" ? true : ua === "ios" ? false : null;
  if (stub === "partner" || stub === "challenge") return { who: { state: "known", name: "Sara", kind: stub }, android };
  if (stub === "gone") return { who: { state: "gone" }, android };
  if (stub === "nameless") return { who: { state: "nameless" }, android };
  return { who: null, android };
}

export function InvitePage({ lang }: { lang: Lang }) {
  const t = inviteText[lang];
  const [who, setWho] = useState<Who>({ state: "nameless" });
  const [code, setCode] = useState<string | null>(null);
  const [address, setAddress] = useState("");
  const [android, setAndroid] = useState(false);

  useEffect(() => {
    const c = readCode();
    const here = window.location.origin + window.location.pathname;
    setCode(c);
    setAddress(here);
    setAndroid(/android/i.test(navigator.userAgent));

    // Safari's banner opens the app with this address. The code is only known in the browser, so it is set here.
    if (appStoreId) {
      let meta = document.querySelector<HTMLMetaElement>('meta[name="apple-itunes-app"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.name = "apple-itunes-app";
        document.head.appendChild(meta);
      }
      meta.content = `app-id=${appStoreId}, app-argument=${here}`;
    }

    const stub = devStub();
    if (stub.android !== null) setAndroid(stub.android);
    if (stub.who) {
      setWho(stub.who);
      return;
    }
    if (!c) {
      setWho({ state: "gone" });
      return;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    fetch(`${site.apiBaseUrl}invite-links/${c}/preview`, { signal: controller.signal, referrerPolicy: "no-referrer", credentials: "omit" })
      .then(async (res) => {
        if (res.ok) {
          const body = (await res.json()) as { kind?: string; from_first_name?: string };
          const name = body.from_first_name?.trim();
          if (name) setWho({ state: "known", name, kind: body.kind === "challenge" ? "challenge" : "partner" });
          return;
        }
        if (res.status === 404) {
          const body = (await res.json().catch(() => ({}))) as { code?: string };
          if (body.code === "invite_gone") setWho({ state: "gone" });
        }
        // Anything else (too many attempts, a server error) leaves the page without a name
      })
      .catch(() => {})
      .finally(() => clearTimeout(timeout));
    return () => {
      controller.abort();
      clearTimeout(timeout);
    };
  }, []);

  const fill = (text: string) => text.replace("{name}", who.state === "known" ? who.name : "");
  const challenge = who.state === "known" && who.kind === "challenge";
  const bubble = who.state === "known" ? fill(challenge ? t.bubbleChallenge : t.bubble) : t.bubbleNameless;
  const h1 = who.state === "known" ? fill(challenge ? t.h1Challenge : t.h1) : t.h1Nameless;
  const desktopSub = who.state === "known" ? fill(challenge ? t.desktopSubChallenge : t.desktopSub) : t.desktopSubNameless;
  const shownCode = code ? formatCode(code) : null;

  if (who.state === "gone") {
    return (
      <div lang={lang} className="mx-auto flex max-w-md flex-col items-center px-5 pt-10 text-center md:pt-20">
        <SpeechBubble tail="left">{t.goneBubble}</SpeechBubble>
        <Mascot mood="rest" className="mt-3 w-40" sizes="160px" />
        <p className="mt-6 text-lg text-muted">{t.goneBody}</p>
      </div>
    );
  }

  return (
    <div lang={lang} className="mx-auto max-w-md px-5 pt-6 md:grid md:max-w-4xl md:grid-cols-2 md:items-center md:gap-16 md:pt-16">
      <div className="text-center md:text-left">
        <div className="flex flex-col items-center md:flex-row md:items-end md:gap-3">
          <SpeechBubble tail="left" className="md:order-2 md:mb-4">
            {bubble}
          </SpeechBubble>
          <Mascot mood="happy" className="mt-3 w-40 md:mt-0 md:w-32" sizes="160px" preload />
        </div>
        <h1 className="mt-5 text-3xl leading-9 font-black tracking-tight text-ink md:hidden">{h1}</h1>
        <h1 className="mt-5 hidden text-4xl leading-tight font-black tracking-tight text-ink md:block">{t.desktopH1}</h1>
        <p className="mt-2 text-muted md:hidden">{t.sub}</p>
        <p className="mt-3 hidden text-lg text-muted md:block">{desktopSub}</p>
      </div>

      {/* Phone: the two steps and the buttons. Computer: the QR code on the right instead. */}
      <div className="md:hidden">
        {android ? (
          <p className="mt-6 rounded-2xl bg-white p-5 text-center text-lg text-ink shadow-card">{t.android}</p>
        ) : (
          <>
            <ol className="mt-6 space-y-3 rounded-2xl bg-white p-4 shadow-card">
              {[t.step1, t.step2].map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-ink">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-leaf-soft text-sm font-extrabold text-forest">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <div className="mt-5 flex justify-center">
              <a
                href={site.appStoreUrl}
                className="inline-flex items-center gap-2.5 rounded-xl bg-black px-5 py-2 text-white"
                hrefLang={lang}
              >
                <svg viewBox="0 0 24 24" className="size-7" fill="currentColor" aria-hidden="true">
                  <path d="M16.37 1.43c.08 1.1-.32 2.2-.98 3-.68.82-1.78 1.45-2.86 1.37-.13-1.07.4-2.2 1.02-2.92.7-.8 1.87-1.4 2.82-1.45ZM20.1 17.1c-.5 1.16-.74 1.68-1.39 2.7-.9 1.43-2.18 3.2-3.76 3.22-1.4.01-1.76-.92-3.67-.9-1.9.01-2.3.92-3.7.9-1.58-.02-2.79-1.62-3.7-3.05C1.34 16 1.07 11.4 2.66 8.95c1.13-1.74 2.9-2.76 4.57-2.76 1.7 0 2.77.93 4.17.93 1.36 0 2.19-.93 4.15-.93 1.48 0 3.05.8 4.17 2.2-3.67 2.01-3.07 7.25.38 8.71Z" />
                </svg>
                <span className="flex flex-col leading-none">
                  <span className="text-[0.7rem] font-semibold">{t.storeSmall}</span>
                  <span className="text-xl font-extrabold">{t.store}</span>
                </span>
              </a>
            </div>
            {code && (
              <p className="mt-4 text-center text-muted">
                {t.have}{" "}
                <a href={`percenty://i/${code}`} className="font-extrabold text-forest underline">
                  {t.open}
                </a>
              </p>
            )}
          </>
        )}
        {shownCode && (
          <p className="mt-5 text-center text-sm text-muted">
            {t.codeLabel}
            <span className="mt-1 block text-xl font-extrabold tracking-widest text-ink">{shownCode}</span>
          </p>
        )}
      </div>

      <div className="mt-0 hidden flex-col items-center md:flex">
        {address && (
          <div className="size-64 overflow-hidden rounded-3xl bg-white p-3 shadow-lift">
            <InviteQr value={address} label={t.desktopH1} />
          </div>
        )}
        {shownCode && (
          <p className="mt-4 text-center text-sm text-muted">
            {t.codeLabel}
            <span className="mt-1 block text-xl font-extrabold tracking-widest text-ink">{shownCode}</span>
          </p>
        )}
      </div>
    </div>
  );
}
