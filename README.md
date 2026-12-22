# INT499 StreamList — Week 3: LocalStorage and TMDB API

This version is built directly on the working Week 2 React/Vite application. It keeps the same styling and navigation and adds Week 3 functionality.

## What changed
- **StreamList (`/`)**: Add, edit, complete/undo, delete, filter, and clear movie titles. Every change automatically saves to browser `localStorage`; reload the page to confirm titles remain.
- **Movies (`/movies`)**: Search TMDB's `/3/search/movie` endpoint and display movie posters, titles, release years, ratings, and descriptions. Displays helpful errors for missing API key, network failure, or no results.
- **Cart and About**: Existing placeholders retained from Week 2. The cart is addressed in the separate Week 3 Assignment 2.

## Setup (VS Code terminal)
1. Install Node.js if needed. Open this folder in VS Code.
2. Run `npm install`.
3. Create `.env.local` next to `package.json` and put `VITE_TMDB_API_KEY=your_actual_v3_api_key` inside it. Get an API key from [TMDB API settings](https://www.themoviedb.org/settings/api). **Do not upload `.env.local` to GitHub.**
4. Run `npm run dev` and open the local URL shown in the terminal.

## Suggested 2–5-minute ScreenPal demo
1. On **StreamList**, add two titles, complete one, edit one, delete one, and show filtering.
2. **Refresh the browser** and point out that the remaining titles and completion statuses persist.
3. Select **Movies** in the navbar; search `Interstellar` and describe the returned TMDB poster/year/rating/overview. Search another title.
4. Briefly show `src/pages/Movies.jsx` (the fetch call) and `src/pages/StreamList.jsx` (the localStorage state/effect).
5. Mention the GitHub source link and that API credentials were excluded.

## GitHub
https://github.com/williambruner/INT499-StreamList

**Note:** This URL is the existing course repository; this ZIP does not upload itself. Commit the Week 3 files to GitHub before submission.

## API/security note
TMDB authorizes requests using a v3 key. Vite variables prefixed `VITE_` are included in client bundles, so this is a **classroom demonstration only**, not a way to hide private secrets. A production application should use an appropriate server-side proxy. `.env.local` and `.env` files are ignored by Git.

This product uses the TMDB API but is not endorsed or certified by TMDB.


## Week 4 — AI testing improvements

An AI-assisted code review of the Week 3 source led to two small improvements:

1. **Cross-tab localStorage updates.** `StreamList.jsx` now listens for the browser `storage` event to re-read the watchlist when another tab changes it. The listener is removed on unmount. This synchronizes tabs of the same origin within one browser profile; it does **not** synchronize devices or upload to a server.
2. **Accessible search feedback and stale-search handling.** `Movies.jsx` announces search progress and result counts via an accessible live region. It also checks if an old request was aborted before applying its parsed JSON response.

**Rejected for this assignment:** Rebuilding the movie-search application around a paid authentication backend and implementing OAuth sign-in. OAuth belongs in the Week 4 paper, but this prototype has no user accounts or login requirement. Also, `VITE_TMDB_API_KEY` is exposed to the client at runtime; hiding it in `.env.local` keeps it out of GitHub, not out of the browser. Production credential protection requires a server-side architecture.

### Test changes

- Open StreamList in two tabs. Add a title in tab A; confirm it appears in tab B without a refresh. Edit or delete in tab B; confirm tab A updates.
- Search for a movie and verify poster/details remain correct. Test an unlikely search string for the no-results message, then disconnect network for a failure message. Use a screen reader to verify the status announcements.
- Refresh and confirm changes persist. Run `npm run build` before committing.

See `WEEK4_AI_REVIEW.md` for the proposed findings, decisions, and video outline.


## Week 5 PWA features
- Desktop-installable manifest (`public/manifest.webmanifest`) and generated app icons.
- Versioned service worker with same-origin app-shell caching and network-first navigation fallback.
- PWA registration during built production preview, not Vite's development mode.
- See `WEEK5_PWA_TESTS.md` for validation steps and accurate feature limitations.
