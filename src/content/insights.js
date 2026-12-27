// Articles are the .md files in ./insights, read by scripts/article.mjs.
const files = import.meta.glob("./insights/*.md", { import: "default", eager: true });

export const insights = Object.values(files)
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
