// Everything that changes between deployments lives here, so no page hard-codes a URL or an address.
// Set the NEXT_PUBLIC_* values in .env.local or in the Vercel project. See .env.example.
const env = (value: string | undefined) => value?.trim() || "";

// MissService.CheckInAfterDays in the backend: a partner is prompted to check in after this many missed days in a row.
// Listed in .claude/rules/user-facing-copy.md, so it changes with the backend.
const checkInAfterDays = 2;

// Empty means not published yet. Android visitors then read that it's coming, instead of getting a button.
const googlePlayUrl = env(process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL);

export const site = {
  name: "Percenty",
  // The name with what it is, everywhere a search engine or an assistant reads it. "Percenty" alone is also a Korean
  // seller tool, and search engines read it as a typo for "percent".
  longName: "Percenty Habit Tracker",
  // The home page's title, built from what people type: App Store and Google both suggest "habit tracker with friends",
  // and Google suggests "habit tracker free" and "habit tracker app for iphone" (checked 2026-12-03). Not "tiny habit":
  // Google reads that as BJ Fogg's book or a band, and TINY HABITS is a trademark.
  title: `Percenty: Habit Tracker With Friends – Free for ${googlePlayUrl ? "iPhone and Android" : "iPhone"}`,
  tagline: "Small steps. Lasting change.",
  // The meta description: what a search result shows under the title. Keep it under about 155 characters.
  description: `Free iPhone habit tracker. Each habit has a tiny version for busy days, and an accountability partner checks in after ${checkInAfterDays} missed days in a row.`,
  // What Percenty is, in one plain paragraph an assistant can quote. Shown on the home page and in the structured data.
  // Only what the current build does: no Android, no features that are off in production.
  summary: `Percenty is a free habit tracker for iPhone, in English and French. Every habit has a tiny version that still counts on a busy day, and you can invite a friend as your accountability partner: they see your streak, cheer you on, and check in after ${checkInAfterDays} missed days in a row. No leaderboards, no public feed.`,
  checkInAfterDays,
  url: (env(process.env.NEXT_PUBLIC_SITE_URL) || "https://percenty.app").replace(/\/$/, ""),
  // The address in the published policies and the app's Contact screen until a support@ mailbox replaces it
  supportEmail: env(process.env.NEXT_PUBLIC_SUPPORT_EMAIL) || "adnanealk@gmail.com",
  // No country in the App Store link, so Apple sends each visitor to their own country's store.
  appStoreUrl: env(process.env.NEXT_PUBLIC_APP_STORE_URL) || "https://apps.apple.com/app/percenty-habit-tracker/id6829891736",
  googlePlayUrl,
  // The API the invite page asks for the sender's first name. Pass NEXT_PUBLIC_API_BASE_URL on the command line to point it
  // at a local API, for example http://localhost:5059/api/v1/. Always ends with a slash.
  apiBaseUrl: `${(env(process.env.NEXT_PUBLIC_API_BASE_URL) || "https://api.percenty.app/api/v1").replace(/\/+$/, "")}/`,
};

// The home page's Challenges section. The site says only what the live app does, and challenges aren't in it yet, so
// the section isn't rendered unless NEXT_PUBLIC_SHOW_CHALLENGES is "true". Switch it on with the challenges release,
// together with legal.lastUpdated and the home page's date in app/sitemap.ts.
export const showChallenges = env(process.env.NEXT_PUBLIC_SHOW_CHALLENGES) === "true";

// The number in the App Store link, for Safari's Smart App Banner. Empty when the app isn't published.
export const appStoreId = site.appStoreUrl.match(/\/id(\d+)/)?.[1] ?? "";

// The provider token from App Store Connect (Analytics, Acquisition, Campaigns). Empty means no link is tracked.
export const appStoreProviderToken = env(process.env.NEXT_PUBLIC_APP_STORE_PT);

// One campaign for each version of the home page, so App Store Connect can compare their downloads
export type Campaign = "home-a" | "home-b";

export function appStoreLink(campaign: Campaign) {
  if (!appStoreProviderToken) return site.appStoreUrl;
  const link = new URL(site.appStoreUrl);
  link.searchParams.set("pt", appStoreProviderToken);
  link.searchParams.set("ct", campaign);
  link.searchParams.set("mt", "8");
  return link.toString();
}

// Facts the legal pages state. An empty value shows a highlighted "To confirm" note on the page instead
// of a guess, and filling it in here replaces that note everywhere it appears.
export const legal = {
  lastUpdated: "December 8, 2026",
  // Who is legally responsible for the data, such as your full name or a registered company
  operatorName: "Mohamed Adnane Al Khaiti",
  // From the published privacy policy
  operatorLocation: "Casablanca, Morocco",
  // Optional. The DigitalOcean region of the production server, such as "London, United Kingdom". Read it off the droplet in the
  // DigitalOcean dashboard. Empty means the policy just says "hosted by DigitalOcean".
  hostingRegion: "",
  // From scripts/deploy.sh in the backend: a dump before each deploy, newest 10 kept. If DigitalOcean's own droplet backups are on, say so here.
  backupRetention:
    "when we update our server we normally take a database backup first, and we keep the 10 most recent ones. An account you delete can remain in those backups until newer ones replace them.",
  // Optional. A full sentence about the legal safeguard for sending data abroad, added after checking each provider's data processing terms.
  // Empty means the policy states no safeguard, which is the honest default until it is verified.
  transferSafeguards: "",
  // How long an email invite to someone without an account is kept if nobody answers it. From the backend:
  // DataRetentionService.UnclaimedInviteKeptFor (30 days), which deletes it on its hourly pass.
  unclaimedInviteKeptFor: "30 days",
  // How fast a privacy request by email is answered. GDPR allows one month. A manual process, so keep it to what you can really do.
  requestResponseTime: "within one month",
  // From the published deletion policy. This is a manual process, so keep it to what you can really do.
  emailDeletionTimeline: "within 30 days of confirming your identity, unless a different timeline is required by law",
  // The copy of a person's own data the app keeps on the phone, to open with no connection. From the app:
  // LOG_WINDOW_DAYS (41 days) in src/context/habits/dayView.ts, and ANSWERS_KEPT_MS (30 days) in src/lib/answerStore.ts.
  phoneCopyLogWindow: "six weeks",
  phoneCopyMaxAge: "30 days",
  // Logs not sent yet when a session ends by itself, kept for the same person to send. From the app:
  // KEPT_AFTER_SESSION_END_MS (14 days) in src/features/offline/logic/outbox.ts.
  unsentLogsKeptFor: "14 days",
};
