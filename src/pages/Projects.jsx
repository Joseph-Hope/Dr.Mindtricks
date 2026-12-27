import { useState } from "react";
import { Link } from "react-router";
import { ProjectMedia } from "../components/ProjectMedia";
import { categoryLabel, projectCategories, projectKinds, projects } from "../content/projects";
import { statuses } from "../content/status";

// A category appears once it has a project in it.
const used = projectCategories.filter((c) => projects.some((p) => p.categories.includes(c.id)));

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const shown = projects.filter((p) => filter === "all" || p.categories.includes(filter));

  return (
    <section className="wrap pb-12 pt-12 lg:pt-20">
      <h1 className="display max-w-[14ch]">Work, products and experiments</h1>
      <p className="lead mt-8 max-w-[52ch] text-blush">Each case study covers the problem, how I approached it and what I did. The label tells you how far along it really is.</p>

      <div role="group" aria-label="Filter projects" className="mt-10 flex flex-wrap gap-2">
        {[{ id: "all", label: "All" }, ...used].map((c) => (
          <button key={c.id} type="button" className="chip" aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>{c.label}</button>
        ))}
      </div>
      <p className="sr-only" role="status">{shown.length} {shown.length === 1 ? "project" : "projects"} shown</p>

      <div className="mt-14">
          {shown.map((p) => (
            <article key={p.slug} className="rise border-t border-white/25 py-10 md:py-14">
              <Link to={`/projects/${p.slug}`} className="group grid items-center gap-x-14 gap-y-7 lg:grid-cols-[1.35fr_1fr]">
                <ProjectMedia project={p} className="aspect-[16/10] w-full object-cover" />
                <div>
                  <h2 className="title decoration-peach decoration-[3px] underline-offset-[0.14em] group-hover:underline">{p.title}</h2>
                  <p className="lead mt-4 max-w-[38ch] text-blush">{p.line}</p>
                  <p className="mt-6">{p.categories.map(categoryLabel).join(", ")}</p>
                  <p className="text-blush">{projectKinds[p.kind]}</p>
                  <p className="tag mt-5">{statuses[p.status].label}</p>
                </div>
              </Link>
            </article>
          ))}
      </div>
    </section>
  );
}
