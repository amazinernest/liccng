# Lighthouse International Christian Centre (LICC) — website

Website for **Lighthouse International Christian Centre**, Light Cathedral, Samonda, Ibadan.
Designed and developed by [E65Web](https://www.e65web.com.ng/).

Built with Next.js 16, React 19, TypeScript and Tailwind CSS 4, with GSAP/Lenis motion. Hosted on Vercel.

## Pages
Home · About · Pastors · Ministries & departments · Sermons · Events · Plan a visit · Give · Contact · custom 404.
Old WordPress addresses (e.g. `/about-us`, `/our-team`, `/give-online`, `/contact-us`) redirect to the new pages.

## Updating content
Everything (service times, events, pastors, ministries, giving accounts, latest sermon, contacts) lives in
**`src/lib/content.ts`**. Edit it on GitHub and commit — Vercel redeploys in about two minutes.

- **Events:** add an entry to `EVENTS` (date as `YYYY-MM-DD`). Past events move to “Earlier this year” automatically.
- **Latest message:** change `LATEST_MESSAGE` (the `youtubeId` is the code after `v=` in the YouTube link).
- **Photos:** stored in `public/images` (copied from the old WordPress media library and resized for the web).
  To add or replace one, put the file in `public/images` and update its path in `IMG` or `PASTORS` in `content.ts`.

## Contact form
The form opens the visitor’s email app with the message addressed to info@liccng.org — no server or
email password needed.

## Development
```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```
Set `SITE_URL` (e.g. `https://liccng.org`) in Vercel so canonical links and the sitemap use the live domain.
