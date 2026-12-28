// Writes one ready-made HTML file per page, so search engines and link
// previews see real content and each page has its own title and description.
// With a site address it also writes the sitemap, robots.txt, llms.txt and the article feed.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { allPaths, feed, getMeta, lastChanged, llmsText, render, structuredData } from "../.ssr/entry-server.js";

const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || "";
const origin = host && (host.startsWith("http") ? host : `https://${host}`).replace(/\/$/, "");
const base = (process.env.BASE_PATH || "/").replace(/\/$/, "");

const root = origin + base;

const escape = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const template = await readFile("dist/index.html", "utf8");

for (const page of [...allPaths(), "/404"]) {
  const meta = getMeta(page);
  const title = escape(meta.title);
  const description = escape(meta.description);
  const tags = [
    `<meta name="description" content="${description}" />`,
    `<meta property="og:site_name" content="Dr. Mindtricks Creative Labs" />`,
    `<meta property="og:type" content="${meta.type || "website"}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (page === "/404") tags.push(`<meta name="robots" content="noindex" />`);
  if (origin && page !== "/404") {
    const url = root + page;
    tags.push(`<link rel="canonical" href="${url}" />`, `<meta property="og:url" content="${url}" />`);
    if (meta.type === "article") tags.push(`<meta property="article:published_time" content="${lastChanged(page)}" />`);
    tags.push(`<link rel="alternate" type="application/rss+xml" title="Insights" href="${root}/feed.xml" />`);
    // A "<" inside the data could close the script early, so it is written as \u003c.
    const data = JSON.stringify(structuredData(page, root)).replace(/</g, "\\u003c");
    tags.push(`<script type="application/ld+json">${data}</script>`);
  }
  if (origin) tags.push(`<meta property="og:image" content="${root}/images/share.jpg" />`);

  const html = template
    .replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`)
    .replace("<!--app-head-->", () => tags.join("\n    "))
    .replace("<!--app-html-->", () => render(page));

  const file =
    page === "/" ? "index.html" : page === "/404" ? "404.html" : path.join(page.slice(1), "index.html");
  await mkdir(path.dirname(path.join("dist", file)), { recursive: true });
  await writeFile(path.join("dist", file), html);
}

if (origin) {
  const urls = allPaths().map((p) => {
    const changed = lastChanged(p);
    return `  <url><loc>${root}${p}</loc>${changed ? `<lastmod>${changed}</lastmod>` : ""}</url>`;
  });
  await writeFile(
    "dist/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
  );
  await writeFile("dist/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${root}/sitemap.xml\n`);
  await writeFile("dist/llms.txt", llmsText(root));
  await writeFile("dist/feed.xml", feed(root, escape));
}

await rm(".ssr", { recursive: true, force: true });
console.log(`Prerendered ${allPaths().length + 1} pages${origin ? "" : " (set SITE_URL to add canonical links and a sitemap)"}`);
