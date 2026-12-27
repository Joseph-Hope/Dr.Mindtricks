import { marked } from "marked";

/** Turns one Markdown article into the data its page needs. */
export function parseArticle(raw, file) {
  const slug = file.split("/").pop().replace(/\.md$/, "");
  const parts = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!parts) throw new Error(`${slug}.md must start with its details between two --- lines`);

  const data = {};
  for (const line of parts[1].split(/\r?\n/).filter(Boolean)) {
    const colon = line.indexOf(":");
    data[line.slice(0, colon).trim()] = line.slice(colon + 1).trim();
  }
  for (const key of ["title", "summary", "category", "date"])
    if (!data[key]) throw new Error(`${slug}.md is missing "${key}"`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date)) throw new Error(`${slug}.md needs a date like 2027-01-15`);

  const body = parts[2];
  return {
    ...data,
    slug,
    featured: data.featured === "true",
    minutes: Math.max(1, Math.round(body.split(/\s+/).length / 220)),
    html: marked.parse(body),
  };
}
