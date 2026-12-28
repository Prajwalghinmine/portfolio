# Portfolio of Prajwal Ghinmine

Static site built with Astro. No database, no tracking, no cookies.

| Task | Where |
|---|---|
| Change any text, link, project, skill or date | `src/data/site.js` |
| Replace the resume | `public/Prajwal-Ghinmine-Resume.pdf` (keep your phone number out of it) |
| Replace the demo clips | `public/video/` (MP4, 1280x800, no sound) |
| Replace images | `public/images/` (WebP; same file names and widths) |
| Colours and fonts | top of `src/styles/global.css` |

    npm install
    npm run dev       # http://localhost:4321
    npm run build     # writes dist/
    npm run preview   # serves dist/

## Deploy on Vercel
1. Put this folder in its own GitHub repository.
2. On vercel.com choose Add New > Project and import that repository. Astro is detected; keep the defaults.
3. Using your own domain? Add it in Vercel, set the environment variable `SITE_URL` to it (with https://) and redeploy.
