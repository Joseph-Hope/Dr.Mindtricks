// Articles are the .md files in ./insights. The file name is the page address.
import { marked } from "marked";

export const insightCategories = [
  "Business and entrepreneurship",
  "Marketing strategies",
  "Artificial intelligence",
  "Technology and software",
  "Business breakdowns",
  "Book insights",
  "Personal development",
  "Kenya–South Korea",
];

const files = import.meta.glob("./insights/*.md", { query: "?raw", import: "default", eager: true });

function parse(path, raw) {
  const [, head, body] = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  const data = Object.fromEntries(
    head.split(/\r?\n/).filter(Boolean).map((line) => {
      const i = line.indexOf(":");
      return [line.slice(0, i).trim(), line.slice(i + 1).trim()];
    }),
  );
  return {
    ...data,
    slug: path.split("/").pop().replace(/\.md$/, ""),
    featured: data.featured === "true",
    minutes: Math.max(1, Math.round(body.split(/\s+/).length / 220)),
    text: body.toLowerCase(),
    html: marked.parse(body),
  };
}

export const insights = Object.entries(files)
  .map(([path, raw]) => parse(path, raw))
  .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

export const getInsight = (slug) => insights.find((a) => a.slug === slug);

export const relatedInsights = (article) =>
  insights
    .filter((a) => a.slug !== article.slug)
    .sort((a, b) => (b.category === article.category) - (a.category === article.category))
    .slice(0, 2);

export const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });
