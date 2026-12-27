import { useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ProjectMedia } from "../components/ProjectMedia";
import { categoryLabel, projectCategories, projects } from "../content/projects";

// A category appears once it has a project in it.
const used = projectCategories.filter((c) => projects.some((p) => p.categories.includes(c.id)));

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const shown = projects.filter((p) => filter === "all" || p.categories.includes(filter));

  return (
    <section className="wrap pb-12 pt-12 lg:pt-20">
      <h1 className="display max-w-[14ch]">Work, products and experiments</h1>
      <p className="lead mt-8 max-w-[52ch] text-mist">Each project covers the problem, what I did and what I used to do it.</p>

      <div role="group" aria-label="Filter projects" className="mt-10 flex flex-wrap gap-2.5">
        {[{ id: "all", label: "All" }, ...used].map((c) => (
          <button key={c.id} type="button" className="chip" aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>{c.label}</button>
        ))}
      </div>
      <p className="sr-only" role="status">{shown.length} {shown.length === 1 ? "project" : "projects"} shown</p>

      <div className="mt-14">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((p) => (
            <motion.article key={p.slug} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="border-t border-line py-10 md:py-14">
              <Link to={`/projects/${p.slug}`} className="group grid items-center gap-x-14 gap-y-7 lg:grid-cols-[1.35fr_1fr]">
                <div className="overflow-hidden">
                  <ProjectMedia project={p} className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
                </div>
                <div>
                  <h2 className="title decoration-cyan decoration-[3px] underline-offset-[0.14em] group-hover:underline">{p.title}</h2>
                  <p className="lead mt-4 max-w-[38ch] text-mist">{p.line}</p>
                  <p className="mt-6">{p.categories.map(categoryLabel).join(", ")}</p>
                  {p.status && <p className="mt-1 text-gold">{p.status}</p>}
                </div>
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
