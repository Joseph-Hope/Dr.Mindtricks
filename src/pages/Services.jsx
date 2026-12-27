import { useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { pillars } from "../content/services";
import { getProject } from "../content/projects";

function Service({ service, pillar, startOpen }) {
  const [open, setOpen] = useState(startOpen);
  const project = service.project && getProject(service.project);
  const id = service.name.toLowerCase().replace(/[^a-z]+/g, "-");
  const enquiry = `/contact?type=${service.enquiry ?? pillar.enquiry}&service=${encodeURIComponent(service.name)}`;

  return (
    <div className="border-t border-paper-line">
      <h3>
        <button type="button" id={`${id}-button`} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="group flex w-full items-start justify-between gap-6 py-6 text-left">
          <span>
            <span className="heading block group-hover:text-deep">{service.name}</span>
            <span className="mt-1.5 block max-w-[60ch] text-slate">{service.summary}</span>
          </span>
          <Plus size={26} className={`mt-1 shrink-0 transition-transform duration-300 ${open ? "rotate-45" : ""}`} aria-hidden="true" />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            role="region"
            aria-labelledby={`${id}-button`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-8 pb-10 pt-2 sm:grid-cols-2">
              <div>
                <h4 className="font-semibold">The problem</h4>
                <p className="mt-1.5 max-w-[42ch] text-slate">{service.problem}</p>
              </div>
              <div>
                <h4 className="font-semibold">What you receive</h4>
                <ul className="mt-1.5 list-disc pl-5 text-slate">
                  {service.receives.map((r) => <li key={r}>{r}</li>)}
                </ul>
              </div>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-4 sm:col-span-2">
                <Link to={enquiry} className="btn btn-line min-h-12">Enquire about this <ArrowRight size={18} /></Link>
                {service.link && <Link to={service.link.to} className="link">{service.link.label}</Link>}
                {project && !service.link && <Link to={`/projects/${project.slug}`} className="link">Example: {project.title}</Link>}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Services() {
  return (
    <>
      <section className="wrap pb-16 pt-12 lg:pb-24 lg:pt-20">
        <h1 className="display max-w-[15ch]">Pick one service, or bring me the whole problem.</h1>
        <p className="lead mt-8 max-w-[54ch] text-mist">
          Everything here falls under three jobs: getting you found, building what people find, and deciding what is worth doing in the first place.
        </p>
        <nav aria-label="Service groups" className="mt-10 flex flex-wrap gap-3">
          {pillars.map((p) => <a key={p.id} href={`#${p.id}`} className="chip inline-flex items-center">{p.name}</a>)}
        </nav>
      </section>

      <div className="on-paper">
        {pillars.map((p, i) => (
          <section key={p.id} id={p.id} className={`section ${i ? "border-t-2 border-navy" : ""}`}>
            <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[0.8fr_1fr]">
              <div className="lg:sticky lg:top-32 lg:self-start">
                <Reveal>
                  <p className="font-semibold text-deep">{p.number}</p>
                  <h2 className={`mt-3 text-[clamp(4.5rem,9vw,8rem)] font-[680] leading-[0.85] tracking-[-0.045em] w-${p.id}`}>{p.name}</h2>
                  <p className="heading mt-6">{p.title}</p>
                  <p className="mt-2 max-w-[36ch] text-slate">{p.line}</p>
                </Reveal>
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
