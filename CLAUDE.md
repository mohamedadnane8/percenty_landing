# Percenty website

A static Next.js 16 site, live at `percenty.app`: `/`, `/support`, `/privacy`, `/delete-account`. No backend.

`/` is an A/B test: `src/proxy.ts` serves `/b` (version B) to about half the visits, at the same address. See "The home page test" in `README.md` before changing the home page, the proxy or the sitemap.

@AGENTS.md

## Commands

```bash
npx tsc --noEmit      # typecheck, about 2 s
npm run build         # run before anything goes live
```

To see it, start the `percenty-website` preview from the workspace's `.claude/launch.json` (port 3100) instead of running `npm run dev` in a shell.

## Rules

- **`src/lib/site.ts` holds everything that varies:** URLs, the support address, and every fact the legal pages state. A page never hard-codes one.
- **`/privacy` and `/delete-account` describe real behavior.** Change them only to match what the app and backend do, checked in the code, and update `legal.lastUpdated` when you do. An empty `legal` value shows a visible "To confirm" note on the page. Leave it empty rather than guess.
- **Legal wording is Adnane's to approve.** Draft it and show the diff. Don't push it.
- **The words in demos and speech bubbles are the app's own strings**, from `OnePercent_MobileApp/src/localization/translations/en.json`. If the app's string changes, change it here.
- **Colors and the mascot come from the app.** Patrick Hand is the mascot's voice; Nunito is everything else.
- **Screens in `src/assets/screens/`** are captures from a real build with demo data. Don't mock one up.
- **Treat a push to `main` as a production release.** The site is on Vercel, which normally deploys `main` on push.
