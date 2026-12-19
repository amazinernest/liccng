# Uploading the LICC website to Hostinger

This is a Next.js website. It must be added as a **Node.js Web App**, not uploaded into
`public_html`, so that the "Live now" banner and the automatic YouTube sermons keep working.

## Steps (hPanel)
1. Log in to hPanel → **Websites** → **Add Website** → **Node.js Web App**.
2. Choose **Upload your files** and upload `liccng-website.zip` (do not unzip it).
3. Check the build settings Hostinger detects. They should be:
   - Application type / framework: **Next.js** (`next`)
   - Node.js version: **20 or newer** (22 recommended)
   - Build script: **build**
   - Output directory: **.next**
4. Click **Deploy** and wait for the build to finish (a few minutes).
5. Connect the domain **liccng.org** to the web app when Hostinger asks (or later under the website's
   Domains settings).

No environment variables are required. The site assumes it lives at https://liccng.org; if you use a
different address, add an environment variable `SITE_URL` with that address (e.g. `https://www.liccng.org`).

## Important before switching the domain
The church photos are currently loaded from the old WordPress site (liccng.org/wp-content/uploads/...).
If liccng.org is pointed at this new site, keep a copy of the old WordPress media library reachable,
or move the photos into `public/images` and update the addresses in `src/lib/content.ts` first —
otherwise the photos will stop showing.

## Updating later
Edit `src/lib/content.ts` (service times, events, pastors, giving accounts), zip the project again
(without `node_modules`, `.next` and `.git`) and redeploy — or connect Hostinger to the GitHub repository
`amazinernest/liccng` so every change deploys automatically.
