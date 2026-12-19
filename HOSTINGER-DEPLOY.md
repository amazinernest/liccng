# How the LICC website runs on Hostinger

## Setup (December 2026)
- The Next.js site is built on Hostinger as a **Node.js Web App** on the website
  `modern-yellow-horse-24.hostingersite.com` (same hosting account, u880288764).
- **liccng.org** (and www) serve that same app: `domains/liccng.org/public_html/.htaccess` points
  Passenger at `domains/modern-yellow-horse-24.hostingersite.com/hbuilds/current/nodejs`.
  This is deliberate: a Node.js build on liccng.org itself would empty its public_html folder,
  which also holds the subdomains below.
- Subdomains stay in `domains/liccng.org/public_html/<folder>` and opt out of the app with
  `PassengerEnabled off` in their own `.htaccess`:
  - webview.liccng.org → `webview/` (MightyWeb app admin, PHP)
  - app.liccng.org → `app/`
  - radio.liccng.org → `radio/`
  - live.liccng.org → `watchonline/` (redirects to https://www.youtube.com/@liccng/live)
  Never delete those `.htaccess` lines, or the subdomain will show the main website instead.
- The old WordPress files were moved out of the public folder to `~/old-wordpress-liccng`
  (not reachable from the web). Its database was left untouched.

## Publishing an update
1. Push the change to GitHub (`amazinernest/liccng`, branch `main`).
2. In hPanel open the website **modern-yellow-horse-24.hostingersite.com** and redeploy it
   (Node.js → upload a zip of the repository, or connect GitHub under Advanced → Git for
   automatic deploys). Settings: Next.js, Node 22, build script `build`, output `.next`.
3. liccng.org picks up the new build automatically. Clear the cache for liccng.org in hPanel
   if a change doesn't show straight away.

## Optional: full sermon archive
The Sermons page groups videos by year and month. Without a key it can only see the latest ~15
uploads (YouTube's public feed). To show every sermon ever uploaded, add an environment variable
`YOUTUBE_API_KEY` (a YouTube Data API v3 key) to the Node.js app on
modern-yellow-horse-24.hostingersite.com and redeploy.
