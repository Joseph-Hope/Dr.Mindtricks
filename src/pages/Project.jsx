import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { ProjectMedia } from "../components/ProjectMedia";
import { Steps } from "../components/Steps";
import { categoryLabel, getProject, projectKinds, projects } from "../content/projects";
import { statuses } from "../content/status";
import { asset } from "../lib/asset";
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

function Part({ title, children }) {
  return (
    <section>
      <h2 className="heading">{title}</h2>
      <div className="lead mt-3 text-clay">{children}</div>
    </section>
  );
}

const Bullets = ({ items }) => <ul className="list-disc space-y-1.5 pl-5">{items.map((i) => <li key={i}>{i}</li>)}</ul>;

export default function Project() {
  const project = getProject(useParams().slug);
  if (!project) return <NotFound />;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const status = statuses[project.status];

  return (
    <article>
      <header className="wrap pb-12 pt-10 lg:pt-14">
        <Link to="/projects" className="inline-flex items-center gap-2 py-2 text-blush hover:text-white"><ArrowLeft size={18} /> Projects</Link>
        <h1 className="display mt-6">{project.title}</h1>
        <p className="lead mt-5 max-w-[50ch] text-blush">{project.line}</p>
        <p className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3"><span className="tag">{status.label}</span> {status.meaning}</p>
      </header>
      <div className="wrap pb-16"><ProjectMedia project={project} loading="eager" className="w-full" /></div>

      <div className="on-paper section">
        <div className="wrap grid gap-x-20 gap-y-12 lg:grid-cols-[1.7fr_1fr]">
          <div className="max-w-[44rem] space-y-12">
            <p className="text-[clamp(1.3rem,2vw,1.7rem)] leading-[1.38]">{project.description}</p>
            <Part title="The problem"><p>{project.problem}</p></Part>
            <Part title="Who it is for"><p>{project.audience}</p></Part>
            <Part title="Objectives"><Bullets items={project.objectives} /></Part>
            <Part title="Features">
              <Bullets items={project.features} />
              {project.featuresNote && <p className="mt-4 font-medium text-ink">{project.featuresNote}</p>}
            </Part>
          </div>
          <aside className="border-b border-paper-line lg:self-start">
            <Fact title="My role" items={project.role} />
            <Fact title="Technology" items={project.tools} />
            <Fact title="Kind of project" items={[projectKinds[project.kind]]} />
            <Fact title="Fields" items={project.categories.map(categoryLabel)} />
            {project.links?.length > 0 && (
              <div className="flex flex-wrap gap-3 border-t border-paper-line py-6">
                {project.links.map((l) =>
                  l.to ? (
                    <Link key={l.label} to={l.to} className="btn btn-line">{l.label} <ArrowRight size={18} /></Link>
                  ) : (
                    <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn-line">{l.label} <ArrowUpRight size={18} /></a>
                  ),
                )}
              </div>
            )}
          </aside>
        </div>
      </div>

      {project.process?.length > 0 && (
        <section className="section wrap">
          <h2 className="title">The process so far</h2>
          <Steps steps={project.process} className={`mt-12 ${project.process.length % 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`} />
        </section>
      )}

      {project.screens?.length > 0 && (
        <section className="wrap space-y-14 pb-[clamp(4.5rem,10vw,9rem)]">
          <h2 className="sr-only">Screenshots</h2>
          {project.screens.map((s) => (
            <figure key={s.src}>
              <img src={asset(s.src)} alt={s.alt} width={s.width} height={s.height} loading="lazy" className="w-full rounded-2xl outline outline-white/15" />
              <figcaption className="mt-4 text-blush">{s.caption}</figcaption>
            </figure>
          ))}
        </section>
      )}

      {project.outcome && (
        <section className="on-paper section">
          <div className="wrap">
            <h2 className="title">Where it stands</h2>
            <p className="mt-6 max-w-[40ch] text-[clamp(1.3rem,2.2vw,1.9rem)] leading-[1.35]">{project.outcome}</p>
          </div>
        </section>
      )}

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
