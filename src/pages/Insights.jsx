import { useState } from "react";
import { Link } from "react-router";
import { Search } from "lucide-react";
import { ArticleRow } from "../components/ArticleRow";
import { insightCategories, insights } from "../content/insights";

// A category appears once it has an article in it.
const used = insightCategories.filter((c) => insights.some((a) => a.category === c));
const featured = insights.find((a) => a.featured) ?? insights[0];

export default function Insights() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const browsing = category === "All" && terms.length === 0;
  const results = insights.filter((a) => {
    if (browsing) return a !== featured;
    const text = `${a.title} ${a.summary} ${a.category} ${a.text}`.toLowerCase();
    return (category === "All" || a.category === category) && terms.every((t) => text.includes(t));
  });

  return (
    <>
      <section className="wrap pb-14 pt-12 lg:pb-20 lg:pt-20">
        <h1 className="display max-w-[14ch]">Ideas you can put to work</h1>
        <p className="lead mt-8 max-w-[52ch] text-mist">Business, marketing, AI, technology and the habits behind good decisions.</p>
      </section>

      <Link to={`/insights/${featured.slug}`} className="group block bg-deep">
        <div className="wrap grid gap-x-16 gap-y-6 py-14 md:py-20 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <h2 className="title decoration-gold decoration-[3px] underline-offset-[0.14em] group-hover:underline">{featured.title}</h2>
          <div>
            <p className="lead">{featured.summary}</p>
            <p className="mt-4 text-paper">{featured.category}, {featured.minutes} min read</p>
          </div>
        </div>
      </Link>

      <section className="on-paper section">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-[1fr_20rem] lg:items-start">
            <div role="group" aria-label="Filter articles" className="flex flex-wrap gap-2.5">
              {["All", ...used].map((c) => (
                <button key={c} type="button" className="chip" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>
              ))}
            </div>
            <label className="relative order-first lg:order-none">
              <span className="sr-only">Search articles</span>
              <Search size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate" />
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search articles" className="field pl-12 placeholder:text-slate" />
            </label>
          </div>
          <p className="sr-only" role="status">{results.length} {results.length === 1 ? "article" : "articles"} shown</p>
          <h2 className="sr-only">Articles</h2>
          <div className="mt-12">
            {results.map((a) => <ArticleRow key={a.slug} article={a} />)}
            {results.length === 0 && (
              <div className="border-t border-paper-line py-12">
                <p className="heading">No articles match that yet.</p>
                <button type="button" className="link mt-3" onClick={() => { setQuery(""); setCategory("All"); }}>Show all articles</button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

