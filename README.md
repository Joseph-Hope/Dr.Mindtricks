# Dr. Mindtricks Creative Labs

The website for Dr. Mindtricks Creative Labs. Built with React, Vite, Tailwind CSS, Motion and Lucide icons.

```bash
npm install
npm run dev      # work on the site
npm run build    # create the finished site in /dist
npm test         # check the forms, the goal tool and article files
```

## Change things

| To change | Edit |
| --- | --- |
| Email, WhatsApp, Instagram, booking link, Selftrick app link | `src/siteConfig.js` |
| Open or closed to clients (prices, enquiry form and booking buttons) | `takingClients` in `src/siteConfig.js` |
| Projects | `src/content/projects.js` |
| Services | `src/content/services.js` |
| Consultancy areas, packages and prices | `src/content/consultancy.js` |
| Poster sizes, process, gallery and the ones shown on Home and Projects | `src/content/posters.js` |
| Products | `src/content/products.js` |
| Stages, such as Concept or Live | `src/content/status.js` |
| Articles | `src/content/insights/` |
| Colours and type | `src/index.css`. Day colours are in `@theme`, night colours in `.dark` |

### Add a project

Put a cover image in `public/images` (1600 x 1000 works well), then copy a block in `src/content/projects.js` and change the values. The project gets its own page, and its category appears in the filter. Leave out `outcome`, `screens` and `links` until they are real.

### Add an article

Create a file in `src/content/insights/`. The file name becomes the address, so `my-article.md` is published at `/insights/my-article`.

```md
---
title: My article
summary: One or two sentences.
category: Marketing strategies
date: 2027-01-15
featured: true
youtube: VIDEO_ID
---

Write the article here in Markdown.
```

`featured` and `youtube` are optional. So are `searchTitle` and `searchDescription`, which replace the title and summary in Google results only. The filter is built from the categories in use, so spell them the same way each time:

Business and entrepreneurship, Marketing strategies, Artificial intelligence, Technology and software, Business breakdowns, Book insights, Personal development, Kenya–South Korea.

## How it is organised

- `src/pages` has one file per page, and `src/components` has the shared parts.
- `src/selftrick` holds the Selftrick page and its goal tool. The app itself is a separate website.
- `src/lib/enquiry.js` prepares every enquiry. Connect a form service or API here.
- `src/lib/discovery.js` describes the site to search engines and AI tools: structured data on every page, `/llms.txt` and the article feed at `/feed.xml`. It reads the content files, so it updates by itself.
- `scripts/prerender.mjs` writes a finished HTML file for every page during the build, for search engines and link previews.

## Publishing

The site is live at https://drmindtricks.com, hosted on Vercel. The settings are in `vercel.json`. `www.drmindtricks.com` redirects to it, and https://dr-mindtrickscom.vercel.app still opens the site because posters and scheduled posts use it. The domain and its DNS records are at Cloudflare; keep both records on "DNS only", because the orange-cloud proxy stops the site from opening.

The Vercel project should be connected to this repository (Settings, then Git). Each merge into `main` then publishes the site, and each pull request gets its own preview address. If neither happens, check that the Vercel app on GitHub has access to this repository. After adding a custom domain, redeploy once so canonical links, share images and the sitemap use it.

| Build variable | Use |
| --- | --- |
| `SITE_URL` | Your domain, for example `https://example.com`. Adds canonical links, share images, structured data, a sitemap, `llms.txt` and the article feed. Vercel fills this in by itself. |
| `BASE_PATH` | Only for hosting in a sub-folder, for example `/Dr.Mindtricks/` on GitHub Pages. |
