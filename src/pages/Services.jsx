import { Link } from "react-router";
import { ArrowRight, Plus } from "lucide-react";
import { pillars } from "../content/services";
import { getProject } from "../content/projects";
import { closedNote, siteConfig } from "../siteConfig";

function Service({ service, pillar, startOpen }) {
  const project = service.project && getProject(service.project);
  const enquiry = `/contact?type=${service.enquiry ?? pillar.enquiry}&service=${encodeURIComponent(service.name)}`;

  return (
    <details open={startOpen} className="rise group border-t border-paper-line">
      <summary className="flex list-none items-start justify-between gap-6 py-6">
        <span>
          <h3 className="heading transition-colors group-hover:text-mark">{service.name}</h3>
          <span className="mt-2 block max-w-[60ch] text-pretty text-clay">{service.summary}</span>
        </span>
        <Plus size={24} strokeWidth={1.5} className="mt-1 shrink-0 transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
      </summary>
      <div className="answer grid gap-8 pb-10 pt-2 sm:grid-cols-2">
        <div>
          <h4 className="font-semibold">The problem</h4>
          <p className="mt-2 max-w-[42ch] text-clay">{service.problem}</p>
        </div>
        <div>
          <h4 className="font-semibold">What you receive</h4>
          <ul className="mt-2 list-disc pl-5 text-clay">
            {service.receives.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </div>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4 sm:col-span-2">
          {siteConfig.takingClients
            ? <Link to={enquiry} className="btn btn-line">Enquire about this <ArrowRight size={18} /></Link>
            : <p className="font-semibold text-mark">{closedNote}</p>}
          {service.link && <Link to={service.link.to} className="link">{service.link.label}</Link>}
          {project && !service.link && <Link to={`/projects/${project.slug}`} className="link">Example: {project.title}</Link>}
        </div>
      </div>
    </details>
  );
}

export default function Services() {
  return (
    <>
      <section className="wrap pb-16 pt-12 lg:pb-24 lg:pt-20">
        <h1 className="display max-w-[15ch]">{siteConfig.takingClients ? "Pick one service, or bring me the whole problem" : "What I do, in three parts"}</h1>
        <p className="lead mt-8 max-w-[54ch] text-blush">
          Everything here falls under three jobs: getting you found, building what people find, and deciding what is worth doing in the first place.
        </p>
        <nav aria-label="Service groups" className="mt-10 flex flex-wrap gap-3">
          {pillars.map((p) => <a key={p.id} href={`#${p.id}`} className="chip inline-flex items-center">{p.name}</a>)}
        </nav>
      </section>

      <div className="on-paper">
        {pillars.map((p, i) => (
          <section key={p.id} id={p.id} className={`section ${i ? "border-t-2 border-ink" : ""}`}>
            <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[0.8fr_1fr]">
              <div className="lg:sticky lg:top-32 lg:self-start">
                <div>
                  <p className="font-semibold text-mark">{p.number}</p>
                  <h2 className={`mt-3 text-[clamp(4.5rem,9vw,8rem)] font-semibold leading-[0.85] tracking-[-0.045em] widen w-${p.id}`}>{p.name}</h2>
                  <p className="heading mt-6">{p.title}</p>
                  <p className="mt-2 max-w-[36ch] text-clay">{p.line}</p>
                </div>
              </div>
              <div className="border-b border-paper-line">
                {p.services.map((s, n) => <Service key={s.name} service={s} pillar={p} startOpen={n === 0} />)}
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
