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
| `NEXT_PUBLIC_APP_STORE_URL` | The App Store buttons | They read "Coming soon" and link nowhere |
| `NEXT_PUBLIC_GOOGLE_PLAY_URL` | The Google Play buttons | They read "Coming soon" and link nowhere |

These are read at build time, so redeploy after changing them.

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
