# INT499 StreamList — Week 2

Week 2 extends the working Week 1 StreamList application with a visible list and interactive item controls. Original navigation, styling, and component structure are retained.

## Getting started

1. Open this folder in VS Code.
2. In the VS Code terminal, run `npm install`.
3. Run `npm run dev` and open the URL displayed by Vite.

## Week 2 features
- Add a movie or show; the input is added to the list and logged to the browser console.
- The form field clears on submission.
- Edit and save a title, or cancel editing.
- Mark titles complete / not complete.
- Delete individual titles, or clear all with confirmation.
- Filter All, To watch, and Completed.
- Navigation remains StreamList, Movies, Cart, About. Remaining pages intentionally blank.
- Lucide icon library (`lucide-react`); Google Fonts (`DM Sans`, `Outfit`).

## Demo sequence (2–5 minutes)
1. Show the homepage and navigation.
2. Add two titles; demonstrate that the text field clears and items appear below.
3. Edit one title; mark it completed; filter by status.
4. Delete a title, return to All, and show the count update.
5. Briefly show VS Code components (`StreamList.jsx`, `StreamItem.jsx`, `StreamForm.jsx`) and mention `useState`.

## Notes
- This week's list lives in React state and resets on refresh. **Saving to localStorage is a Week 3 requirement**.
- Do not upload `node_modules`, `.env`, or `dist` to GitHub.
- The app uses a Vite React plugin configuration to avoid the JSX `React is not defined` issue encountered during Week 1.
