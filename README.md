# EZTechMovie — INT499 Week 3 Assignment 2, Part 1

This cart prototype preserves the Week 3 StreamList and TMDB Movies pages and adds `/subscriptions` and `/cart`. The application is a *classroom prototype*, not a real checkout service.

## Exact university catalog included

The user-supplied UAGC `data.js` is preserved in `src/data/courseData.js` (unchanged). The small adapter in `src/data/Data.js` maps its `service`, `serviceInfo`, `price`, `img`, and numeric `id` fields to the UI catalog without altering the course's prices or descriptions. Products in the official data file are:

| Item | Price |
| --- | ---: |
| Basic Subscription | $4.99 |
| Gold Subscription | $9.99 |
| Premium Subscription | $12.99 |
| Social Media Sharing Subscription | $2.99 |
| EZ Tech T-Shirt | $25.99 |
| EZ Techplosion | $25.99 |
| EZ Techmerizing | $25.99 |
| EZ Tech Case | $20.99 |

The source file also includes an `amount` field. Its purpose is not specified in the supplied file; the app does **not** interpret it as a cart quantity. Each Add click adds one item. All subscription IDs (1–4) are limited to quantity 1 per plan; merchandise IDs (5–8) can have multiple quantities, up to 99 in this course demo. Attempting to add the same subscription twice displays a warning.

## Run

```bash
npm install
npm run dev
```

Open the Vite localhost address. Optionally, for the existing Movies page, copy `.env.example` to `.env.local` and enter your TMDB v3 API key. **Do not upload `.env.local` or `node_modules` to GitHub.** The cart works without TMDB credentials.

## Demonstrate in your 2–5 minute ScreenPal video

1. Navigate to **Subscriptions** and show the eight official items and prices.
2. Add the Basic Subscription; attempt to add it again and show the warning (quantity stays 1).
3. Add the EZ Tech T-Shirt twice. Open **Cart** and show quantity 2 and price calculation.
4. Increase or decrease merchandise quantities; show updated order total and cart count in navigation.
5. Refresh the page and confirm the cart, quantities, and totals persist through `localStorage`.
6. Remove a line item, then use Clear cart to demonstrate deletion and the empty state.
7. Briefly show `src/data/courseData.js`, `src/context/CartContext.jsx`, and your GitHub repository (without showing `.env.local`).

## Files and responsibilities

- `src/data/courseData.js` — actual UAGC `Data.js` source (provided by student)
- `src/data/Data.js` — application-friendly mapping; categories by ID
- `src/context/CartContext.jsx` — cart state, duplicate-subscription warning, quantity rules, persistent localStorage
- `src/pages/Subscriptions.jsx` — product catalog and add buttons
- `src/pages/Cart.jsx` — cart detail, removal, quantity adjustments, totals
- `src/styles.css` — layout and responsive styling

Project is completed as an instructor-authorized individual capstone. The proposed production system would require server-side enforcement of product prices, authorization, and a payment provider. This prototype processes no payments.
