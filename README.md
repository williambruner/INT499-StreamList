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
