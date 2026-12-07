# Percenty website

The public website for the Percenty app: the landing page, the support page used as the App Store Support URL, the privacy policy, and account deletion instructions.

Built with Next.js, TypeScript, and Tailwind CSS. There is no backend, and every page is static.

## Run it

```bash
npm install
npm run dev
```

## Configure it

Copy `.env.example` to `.env.local`, and add the same values in the Vercel project settings.

| Variable | What it does | When empty |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical links, sitemap, social previews | `https://percenty.app` |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | The contact address on every page | The address in the published policies |
| `NEXT_PUBLIC_APP_STORE_URL` | The App Store buttons and links | The published App Store listing |
| `NEXT_PUBLIC_GOOGLE_PLAY_URL` | The Google Play button, shown to Android visitors | Android visitors read that Android is coming, and the footer says "Android version coming soon" |
| `NEXT_PUBLIC_APP_STORE_PT` | The provider token from App Store Connect's campaign links, so each version of the home page counts its downloads | The App Store links work but aren't tracked |
| `NEXT_PUBLIC_SHOW_CHALLENGES` | `true` adds the Challenges section to both versions of the home page. Set it with the challenges release, and update `legal.lastUpdated` and the date for `/` in `src/app/sitemap.ts` then | No Challenges section, since the site says only what the live app does |

These are read at build time, so redeploy after changing them.

## The home page test

The home page is an A/B test of its first screen. `src/proxy.ts` serves each request for `/` either version A (`src/app/page.tsx`) or, about half the time, version B (`src/app/b/page.tsx`, which adds the "try it first" card), with the address unchanged and no cookie. Each version's App Store links carry its own campaign (`ct=home-a` or `ct=home-b`), and App Store Connect compares their product page views and downloads. Both versions are built from `src/components/home-page.tsx`, so below the hero they say the same thing.

Visiting `/b` directly shows version B, marked `noindex` by a response header. Keep it out of the sitemap, and don't give it a robots meta tag: its HTML is also served at `/`.

Link to `/` with a plain `<a>`, not `next/link`. The router fetches a page in several requests and the proxy splits each one, so a router navigation to `/` can mix or switch versions.

## Before relying on the legal pages

`legal` in `src/lib/site.ts` holds the facts the policies state. An empty value shows a highlighted **[To confirm: ...]** note on the page. Filling in the value replaces the note everywhere it appears.

Still to fill in: `operatorName`, `hostingRegion`, `backupRetention`, `transferSafeguards`.

The privacy policy names Vercel as the website host. If you host somewhere else, change that line in `src/app/privacy/page.tsx`.

Update `lastUpdated` whenever the policy changes. When the app or backend changes what it collects, who it shares with, or how deletion works, update `/privacy` and `/delete-account` to match, since they describe real behavior.

## Where things come from

- **Colors and mascot:** taken from the mobile app (`src/themes/custom-theme.json`, `assets/`), and defined in `src/app/globals.css`.
- **Fonts:** Patrick Hand is the mascot's handwriting in the app. Nunito is used everywhere else. Both are served from this site.
- **App screens:** `src/assets/screens/`, captured from a real build of the app with demo data.
- **Words in the demos and speech bubbles:** the app's own strings, from `src/localization/translations/en.json`.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, import the repository. It detects Next.js with no extra settings.
3. Add the environment variables above.
4. Under Domains, add `percenty.app` and follow the DNS instructions. The API at `api.percenty.app` is a separate record and is not affected.

Then use these addresses in App Store Connect and Google Play:

- Support URL: `https://percenty.app/support`
- Privacy Policy URL: `https://percenty.app/privacy`
- Account deletion URL: `https://percenty.app/delete-account`
