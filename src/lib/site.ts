// Everything that changes between deployments lives here, so no page hard-codes a URL or an address.
// Set the NEXT_PUBLIC_* values in .env.local or in the Vercel project. See .env.example.
const env = (value: string | undefined) => value?.trim() || "";

export const site = {
  name: "Percenty",
  tagline: "Small steps. Lasting change.",
  description:
    "Percenty helps you build habits by starting small, become who you want to be, and grow alongside friends who cheer you on.",
  url: (env(process.env.NEXT_PUBLIC_SITE_URL) || "https://percenty.app").replace(/\/$/, ""),
  // The address in the published policies and the app's Contact screen until a support@ mailbox replaces it
  supportEmail: env(process.env.NEXT_PUBLIC_SUPPORT_EMAIL) || "adnanealk@gmail.com",
  // Empty means not published yet. The buttons then read "Coming soon" instead of linking anywhere.
  // No country in the App Store link, so Apple sends each visitor to their own country's store.
  appStoreUrl: env(process.env.NEXT_PUBLIC_APP_STORE_URL) || "https://apps.apple.com/app/percenty-habit-tracker/id6829891736",
  googlePlayUrl: env(process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL),
};

// Facts the legal pages state. An empty value shows a highlighted "To confirm" note on the page instead
// of a guess, and filling it in here replaces that note everywhere it appears.
export const legal = {
  lastUpdated: "December 1, 2026",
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
