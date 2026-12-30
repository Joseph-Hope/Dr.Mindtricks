// What search engines and AI tools read about the site: structured data for
// every page, llms.txt and the article feed. Everything comes from src/content
// and siteConfig.js, so it can only say what the pages already say.
// Used during the build, never sent to visitors.
import { areas, packages } from "../content/consultancy";
import { contentMonth } from "../content/contentMonth";
import { insights, getInsight } from "../content/insights";
import { products } from "../content/products";
import { getProject, projects } from "../content/projects";
import { pillars } from "../content/services";
import { closedNote, instagramLink, siteConfig } from "../siteConfig";
import { getMeta } from "./meta";

const latestArticle = insights[0]?.date;
const pageName = (path) => getMeta(path).name ?? getMeta(path).title.split(" | ")[0];
const aboutStudio =
  "Dr. Mindtricks combines marketing, design, software and AI to build digital solutions and help businesses grow. Kenya, South Korea and worldwide.";

/** The day a page last changed, where the content records one. */
export function lastChanged(path) {
  if (path === "/" || path === "/insights") return latestArticle;
  return path.startsWith("/insights/") ? getInsight(path.split("/")[2])?.date : undefined;
}

// "US$60" is a fixed price and "From US$1,400" is a starting price. Any other wording is left out.
export function offer(price) {
  const [, from, amount] = price.match(/^(From )?US\$([\d,]+)$/) ?? [];
  if (!amount) return undefined;
  const value = Number(amount.replace(/,/g, ""));
  return from
    ? { "@type": "Offer", priceSpecification: { "@type": "PriceSpecification", minPrice: value, priceCurrency: "USD" } }
    : { "@type": "Offer", price: value, priceCurrency: "USD" };
}

/** Structured data (schema.org) for one page. `root` is the site address with no slash at the end. */
export function structuredData(path, root) {
  const meta = getMeta(path);
  const url = root + path;
  const id = (name) => ({ "@id": `${root}/#${name}` });
  const [, section, slug] = path.split("/");

  const studio = {
    "@type": "Organization",
    ...id("studio"),
    name: siteConfig.studio,
    alternateName: siteConfig.name,
    url: `${root}/`,
    description: aboutStudio,
    slogan: "Think. Create. Grow.",
    logo: `${root}/favicon.svg`,
    image: `${root}/images/share.jpg`,
    founder: id("maker"),
    areaServed: ["Kenya", "South Korea", "Worldwide"],
    knowsAbout: pillars.flatMap((p) => p.services.map((s) => s.name)),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: siteConfig.takingClients ? "sales" : "general",
      url: `${root}/contact`,
      ...(siteConfig.email && { email: siteConfig.email }),
    },
    ...(siteConfig.instagramHandle && { sameAs: [instagramLink] }),
  };
  const maker = {
    "@type": "Person",
    ...id("maker"),
    name: siteConfig.name,
    url: `${root}/about`,
    image: `${root}/images/portrait.webp`,
    jobTitle: "Software engineer and creative designer",
    worksFor: id("studio"),
    ...(siteConfig.instagramHandle && { sameAs: [instagramLink] }),
  };
  const website = {
    "@type": "WebSite",
    ...id("website"),
    name: siteConfig.studio,
    url: `${root}/`,
    description: aboutStudio,
    inLanguage: "en",
    publisher: id("studio"),
  };
  const changed = lastChanged(path);
  const page = {
    "@type": { "/about": "ProfilePage", "/contact": "ContactPage", "/insights": "CollectionPage" }[path] ?? "WebPage",
    "@id": `${url}#page`,
    url,
    name: meta.title,
    description: meta.description,
    inLanguage: "en",
    isPartOf: id("website"),
    ...(changed && { dateModified: changed }),
    ...(path === "/" && { about: id("studio") }),
    ...(path === "/about" && { mainEntity: id("maker") }),
  };
  const graph = [studio, maker, website, page];

  const parts = path.split("/").filter(Boolean);
  if (parts.length) {
    const trail = ["/", ...parts.map((_, i) => `/${parts.slice(0, i + 1).join("/")}`)];
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: trail.map((p, i) => ({
        "@type": "ListItem", position: i + 1, name: i ? pageName(p) : "Home", item: root + p,
      })),
    });
  }

  const service = (name, description, more) => ({ "@type": "Service", name, description, provider: id("studio"), ...more });
  if (path === "/services")
    for (const pillar of pillars)
      for (const s of pillar.services)
        graph.push(service(s.name, s.summary, { url: s.link ? root + s.link.to : `${url}#${pillar.id}` }));
  if (path === "/services/consultancy") {
    graph.push(service("Business consultancy", meta.description, { url, serviceType: areas.map((a) => a.title) }));
    for (const p of packages) {
      const offers = siteConfig.takingClients && offer(p.price);
      graph.push(service(p.name, `${p.fits} Includes: ${p.includes.join("; ")}.`, { url, ...(offers && { offers }) }));
    }
  }
  if (path === "/services/content-month")
    graph.push(service(contentMonth.name, meta.description, {
      url,
      ...(siteConfig.takingClients && { offers: {
        "@type": "Offer",
        priceSpecification: { "@type": "UnitPriceSpecification", price: Number(contentMonth.price.replace(/\D/g, "")), priceCurrency: "USD", unitText: "month" },
      } }),
    }));
  if (path === "/services/posters") graph.push(service("Poster and advertising design", meta.description, { url }));

  if (path === "/products" || path === "/selftrick")
    for (const p of products.filter((p) => path === "/products" || p.id === "selftrick"))
      graph.push({
        "@type": "WebApplication",
        name: p.name,
        description: p.description,
        url: p.id === "selftrick" ? siteConfig.selftrickAppUrl : root + p.link.to,
        applicationCategory: "LifestyleApplication",
        operatingSystem: "Any, in a web browser",
        featureList: p.points,
        creator: id("maker"),
        ...(p.price === "Free" && { offers: { "@type": "Offer", price: 0, priceCurrency: "USD" } }),
      });

  const project = section === "projects" && slug && getProject(slug);
  if (project)
    graph.push({
      "@type": "CreativeWork",
      name: project.title,
      description: project.description,
      url,
      image: root + project.cover,
      creator: id("maker"),
    });

  const article = section === "insights" && slug && getInsight(slug);
  if (article)
    graph.push({
      "@type": "BlogPosting",
      headline: article.title,
      description: article.summary,
      articleSection: article.category,
      datePublished: article.date,
      dateModified: article.date,
      inLanguage: "en",
      image: `${root}/images/share.jpg`,
      mainEntityOfPage: { "@id": `${url}#page` },
      author: id("maker"),
      publisher: id("studio"),
    });

  return { "@context": "https://schema.org", "@graph": graph };
}

/** A short map of the site for AI tools. See llmstxt.org. */
export function llmsText(root) {
  const line = (name, path, text) => `- [${name}](${root}${path}): ${text}`;
  const main = (path) => line(pageName(path), path, getMeta(path).description);
  return `# ${siteConfig.studio}

> ${aboutStudio}

${siteConfig.studio} is the one-person studio of ${siteConfig.name}, a software engineer and creative designer who builds websites, designs posters and plans marketing.

## Services

${["/services", "/services/consultancy", "/services/content-month", "/services/posters"].map(main).join("\n")}

## Consultancy packages${siteConfig.takingClients ? "" : ` (${closedNote.toLowerCase()})`}

${packages.map((p) => `- ${p.name}${siteConfig.takingClients ? `, ${p.price || "priced after we talk"}` : ""}: ${p.fits} Includes: ${p.includes.join("; ")}.`).join("\n")}

## Products and projects

${products.map((p) => line(p.name, p.link.to, p.description)).join("\n")}
${projects.map((p) => line(`${p.title} case study`, `/projects/${p.slug}`, p.line)).join("\n")}

## Articles

${insights.map((a) => line(a.title, `/insights/${a.slug}`, a.summary)).join("\n")}

## About and contact

${["/about", "/contact"].map(main).join("\n")}
`;
}

/** The newest articles as an RSS feed. `escape` makes text safe inside XML. */
export function feed(root, escape) {
  const day = (iso) => new Date(`${iso}T00:00:00Z`).toUTCString();
  const items = insights.map((a) => {
    const url = `${root}/insights/${a.slug}`;
    return `    <item>
      <title>${escape(a.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${day(a.date)}</pubDate>
      <category>${escape(a.category)}</category>
      <description>${escape(a.summary)}</description>
    </item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(`Insights | ${siteConfig.studio}`)}</title>
    <link>${root}/insights</link>
    <atom:link href="${root}/feed.xml" rel="self" type="application/rss+xml" />
    <description>${escape(getMeta("/insights").description)}</description>
    <language>en</language>
${items.join("\n")}
  </channel>
</rss>
`;
}
