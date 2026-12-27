import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { ProjectMedia } from "../components/ProjectMedia";
import { categoryLabel, getProject, projects } from "../content/projects";
import NotFound from "./NotFound";

function Fact({ title, items }) {
  if (!items?.length) return null;
  return (
    <div className="border-t border-paper-line py-5">
      <h2 className="font-semibold">{title}</h2>
      <ul className="mt-2 text-clay">{items.map((i) => <li key={i}>{i}</li>)}</ul>
    </div>
  );
}

export default function Project() {
  const project = getProject(useParams().slug);
  if (!project) return <NotFound />;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article>
      <header className="wrap pb-12 pt-10 lg:pt-14">
        <Link to="/projects" className="inline-flex items-center gap-2 py-2 text-blush hover:text-white"><ArrowLeft size={18} /> Projects</Link>
        <h1 className="display mt-6">{project.title}</h1>
        <p className="lead mt-5 max-w-[50ch] text-blush">{project.line}</p>
      </header>
      <div className="wrap pb-16"><ProjectMedia project={project} loading="eager" className="w-full" /></div>

      <div className="on-paper section">
        <div className="wrap grid gap-x-20 gap-y-12 lg:grid-cols-[1.7fr_1fr]">
          <div className="max-w-[44rem] space-y-12">
            <p className="text-[clamp(1.3rem,2vw,1.7rem)] leading-[1.38]">{project.description}</p>
            <section>
              <h2 className="heading">The objective</h2>
              <p className="lead mt-3 text-clay">{project.objective}</p>
            </section>
            {project.outcome && (
              <section>
                <h2 className="heading">The outcome</h2>
                <p className="lead mt-3 text-clay">{project.outcome}</p>
              </section>
            )}
            {project.links?.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {project.links.map((l) =>
                  l.to ? (
                    <Link key={l.label} to={l.to} className="btn btn-line">{l.label} <ArrowRight size={18} /></Link>
                  ) : (
                    <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn-line">{l.label} <ArrowUpRight size={18} /></a>
                  ),
                )}
              </div>
            )}
          </div>
          <aside className="border-b border-paper-line lg:self-start">
            <Fact title="My role" items={project.role} />
            <Fact title="Tools" items={project.tools} />
            <Fact title="Type" items={project.categories.map(categoryLabel)} />
            <Fact title="Status" items={project.status && [project.status]} />
          </aside>
        </div>
      </div>

      {next !== project && (
        <Link to={`/projects/${next.slug}`} className="group block bg-crimson">
          <div className="wrap flex items-center justify-between gap-6 py-12 md:py-16">
            <p><span className="block text-blush">Next project</span><span className="title mt-1 block">{next.title}</span></p>
            <ArrowRight size={40} className="shrink-0 transition-transform duration-300 group-hover:translate-x-2" />
          </div>
        </Link>
      )}
    </article>
  );
}
