# Week 5 PWA testing and demo guide

## Run the production PWA

1. `npm install`
2. Copy your local Week 4 `.env.local` into this folder if you want live TMDB searching. Do not commit it.
3. `npm run build`
4. `npm run preview`
5. Visit the displayed `localhost` preview URL in Chrome or Edge. Service workers are registered for production preview, **not** `npm run dev`.

## Demonstrate the final PWA

1. Open DevTools > Application > Manifest: check name, icons, start URL, display mode.
2. Open DevTools > Application > Service Workers: verify `/sw.js` activated and controlling the page. Refresh once if needed.
3. Use browser's Install app control if offered. Browser install UI differs by browser/version.
4. Add titles to StreamList and refresh. Watchlist data persists via localStorage (same browser, not cloud sync).
5. In DevTools > Network, switch **Offline** and refresh the installed/preview app after a prior successful online load. The cached application shell and watchlist should be available.
6. While offline, TMDB results will **not** fetch fresh information. This is intentional; third-party API data and API credentials are not cached in the service worker.
7. In DevTools > Lighthouse, run an audit and save actual performance/accessibility results. Do not claim a score before running it. Chromium Lighthouse options can vary; also use Application panel for installability/service-worker checks.
8. Verify `npm run build` and inspect browser console for errors.

## Scope and limits

- This is a classroom PWA prototype with an offline application shell, local list persistence, manifest, and service worker.
- Push notifications, background server sync, payment processing, licensed streaming, and full authentication have not been implemented in this *individual* StreamList project.
- Because `VITE_` environment variables are available to client code, do not treat the TMDB API key as a private server-side secret.
- Never upload `node_modules`, `dist`, `.env.local`, passwords, or real card data.
