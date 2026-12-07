# Astra Agents — Vercel site (free)

Public HTTPS site for Astra Agents. Free on Vercel, no card needed.
It does 3 jobs Meta and Google both require:

1. **Homepage** — `/` — a real public homepage.
2. **Privacy Policy / Terms / Data Deletion** — `/privacy.html`, `/terms.html`, `/data-deletion.html`.
3. **OAuth callback relay** — `/api/oauth/{platform}/callback` — Meta/Google redirect here over HTTPS, this function immediately redirects the user's own browser back to Astra on their PC at `http://127.0.0.1:8791/api/oauth/{platform}/callback`, preserving `code` and `state`. It stores nothing, logs nothing, and never exchanges the code.

## Before you deploy — fill this in (2 minutes)

Search this folder for `FILL IN BEFORE DEPLOY` and replace it with your real support email address in `privacy.html`, `terms.html`, and `data-deletion.html`. Meta and Google reviewers may use that email. Do not deploy with the placeholder still in it.

## Deploy (free, ~5 minutes)

1. Push this folder to a new public GitHub repo, e.g. `astra-agents-site`.
2. Go to vercel.com → Add New → Project → Import that repo → Deploy. No build command, no environment variables.
3. Your site will be at `https://<your-project-name>.vercel.app` — note the exact URL Vercel gives you. Example: `https://astra-agents.vercel.app`
4. Open every page once and check it loads over HTTPS: `/`, `/privacy.html`, `/terms.html`, `/data-deletion.html`.

## URLs to paste (replace `<your-site>` with your real Vercel URL)

- Homepage: `https://<your-site>/`
- Privacy Policy URL: `https://<your-site>/privacy.html`
- Terms of Service URL: `https://<your-site>/terms.html`
- Data Deletion URL: `https://<your-site>/data-deletion.html`

Paste those into:
- Meta: developers.facebook.com → your app → Settings → Basic → Privacy Policy URL, Terms of Service URL, User Data Deletion.
- Google Cloud Console → your project → OAuth consent screen → App domain → Application home page, Application privacy policy link.
- Meta Business Verification → website field: `https://<your-site>/`

## OAuth redirect URIs to register in Meta

Register these exact HTTPS URIs under Facebook Login → Settings → Valid OAuth Redirect URIs:

- `https://<your-site>/api/oauth/facebook_page/callback`
- `https://<your-site>/api/oauth/instagram/callback`

Google / YouTube: keep the existing Desktop OAuth client. Desktop clients use the loopback redirect `http://127.0.0.1:8791/api/oauth/youtube/callback` directly — no redirect URI to register in Google Cloud, and no change needed.

## How the relay works (for App Review)

1. Client taps "Connect with Facebook" in Astra on their PC.
2. Astra sends them to facebook.com to log in and pick a Page.
3. Facebook redirects their browser to `https://<your-site>/api/oauth/facebook_page/callback?code=...&state=...`
4. This Vercel function 302-redirects that same browser to `http://127.0.0.1:8791/api/oauth/facebook_page/callback?code=...&state=...`
5. Astra on their PC verifies the state, exchanges the code server-side, and shows "Connected".

LinkedIn is parked — there is no LinkedIn relay in this site, by design.

## Files

- `index.html` — homepage
- `privacy.html` — Privacy Policy
- `terms.html` — Terms of Service
- `data-deletion.html` — Data Deletion instructions
- `api/oauth/[platform]/callback.js` — the relay (one file, handles facebook_page, instagram, youtube)
- `vercel.json` — clean URLs only
