# Week 4 — AI-Assisted Review and Test Record

Application: individual React StreamList (Week 3 source snapshot)
Review date: December 15, 2026

This records **suggestions made by an AI-assisted review** of the project's source code. The user must still run and validate the changes in VS Code. Do not describe unperformed manual tests as successful.

## Review findings and decisions

| Finding | Location | Decision | Rationale |
|---|---|---|---|
| Watchlist changes in another open tab are not reflected until refreshing | `src/pages/StreamList.jsx` | ACCEPTED | Browser `storage` event allows other open tabs to reload the updated localStorage value without a manual refresh. |
| Movie search feedback can be more accessible to assistive technology | `src/pages/Movies.jsx` | ACCEPTED | Status live region announces loading, errors, and result counts without moving keyboard focus. |
| An aborted request may reach the response parsing stage just before a newer search | `src/pages/Movies.jsx` | ACCEPTED (defensive) | Check `AbortController.signal.aborted` before committing parsed results. |
| Replace the entire prototype with OAuth login and a production server | Project architecture | NOT ACCEPTED | Outside the Week 4 AI-testing deliverable; would risk disrupting already working course features. |

## Test plan (user should record results)

- [ ] `npm install` and `npm run dev` succeed.
- [ ] Watchlist add/edit/complete/delete/filter still work.
- [ ] Refresh retains watchlist.
- [ ] Two-tab test keeps both watchlists updated without manually refreshing.
- [ ] TMDB search returns valid title/poster/rating/description.
- [ ] No-result and network-error messages appear appropriately.
- [ ] `npm run build` succeeds.
- [ ] Source committed to GitHub, excluding `.env.local` and `node_modules`.

## Suggested short video outline

1. Introduce AI-assisted review and show these identified issues.
2. Demonstrate the two-tab synchronization and TMDB search.
3. Show `storage` event listener and new accessible status announcement.
4. Explain rejected full authentication rewrite and why it's out of scope.
5. Reflect that AI review helps find edge cases, but recommendations require human review and tests.
