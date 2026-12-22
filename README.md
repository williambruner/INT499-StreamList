# EZTechMovie — INT499 Week 5 Final Security & Checkout Prototype

This extends **the user's Week 3 EZTechMovie shopping cart**. It retains subscription restrictions, product catalog, quantity controls, watchlist, and TMDB search. New: login gate, server-verified Google ID login (when configured), demo-only login, checkout route, formatted test card entry, and masked test-card localStorage.

## Run the project

1. Extract the ZIP and open the folder in VS Code.
2. Run `npm install`.
3. Copy `.env.example` to `.env`, set `DEMO_MODE=true` for the classroom video. Leave `GOOGLE_CLIENT_ID` blank until registering a Google OAuth web client ID. Put your existing TMDB key into `VITE_TMDB_API_KEY` (if you want to demonstrate movie search).
4. Run `npm run dev:all` in one terminal. (Alternatively run `npm run server` and `npm run dev` in separate terminals.)
5. Visit **http://localhost:5173**. If you try `/cart` while logged out, you will be redirected to `/login`. Choose the clearly labeled **Enter test application** button for the classroom demonstration.

## Enable real Google sign-in

Create a Google Cloud **OAuth client ID**, application type **Web application**. Add `http://localhost:5173` (and if needed `http://127.0.0.1:5173`) to **Authorized JavaScript origins**. Add the client ID (not a client secret) to `GOOGLE_CLIENT_ID` in `.env`, then restart the server and Vite. The front-end loads the official Google Identity Services button; the Express backend verifies the ID token signature, audience, and issuer with `google-auth-library` and requires a verified email before it creates a server session and sends an HttpOnly session cookie. Do NOT commit secrets or the `.env` file. This is a classroom implementation, not a production identity platform.

## Video demonstration (around 2–4 minutes)

1. While signed out, attempt to navigate to `/cart`; show that login is required.
2. Click **Enter test application** (explicitly state this is the demo alternative, *not* Google sign-in). If configured, optionally demonstrate real Google sign-in instead.
3. Open Subscriptions; add a subscription and merchandise. Try adding the same subscription again and show the warning.
4. Open Cart; modify merchandise quantity and show the total; click **Proceed to checkout**.
5. Enter **4242 4242 4242 4242**, an expiration in the future, a made-up name, and test CVV `123`. Save the method. Show the masked record and optional simulated order.
6. Sign out and show the application is gated again.

## Security note — important for the assignment

The assignment asks students to save credit-card information in localStorage. Saving **raw PAN/CVV** there would be inappropriate for any real application. This course demonstration **accepts only well-known dummy/test PANs**, formats input in four-digit groups, and stores **only cardholder label, brand, expiration, and last four digits** in localStorage. It never stores full PAN or CVV. No payments are processed. A real checkout would use a PCI-compliant, tokenized hosted provider; backend authorization, CSRF protections, hardened sessions, rate limits, and a security review would be needed before deployment.

## Submit to GitHub

Commit the source files, including `server/`, `src/`, `package.json`, and `package-lock.json` if generated. Do **not** upload `.env`, `.env.local`, `dist/`, or `node_modules/`. **This is the EZTechMovie cart repository**, not your separate StreamList PWA repository.
