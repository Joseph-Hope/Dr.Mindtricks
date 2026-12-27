import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { LensPortrait } from "../components/LensPortrait";
import { Reveal } from "../components/Reveal";
import { PathArt } from "../components/PathArt";
import { ProjectMedia } from "../components/ProjectMedia";
import { ArticleRow } from "../components/ArticleRow";
import { pillars } from "../content/services";
import { projects } from "../content/projects";
import { insights } from "../content/insights";

const words = [
  { id: "think", label: "Think.", line: "Find the real problem first." },
  { id: "create", label: "Create.", line: "Design and build the answer." },
  { id: "grow", label: "Grow.", line: "Put it in front of the right people." },
];

function Hero() {
  const [scene, setScene] = useState(null);
  const [touched, setTouched] = useState(false);

  // Play the three scenes once, then hand control to the visitor.
  useEffect(() => {
    if (touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const steps = ["think", "create", "grow", null];
    const timers = steps.map((s, i) => setTimeout(() => setScene(s), 1900 + i * 2300));
    return () => timers.forEach(clearTimeout);
  }, [touched]);

  const pick = (id) => {
    setTouched(true);
    setScene(id);
  };

  return (
    <section className="relative overflow-hidden lg:min-h-[min(calc(100svh-4.75rem),54rem)]">
      <div className="portrait-in relative mx-auto -mb-28 w-[min(88vw,27rem)] sm:-mb-24 lg:absolute lg:bottom-0 lg:left-[max(-1rem,calc(50%-45rem))] lg:mx-0 lg:mb-0 lg:h-full lg:w-auto">
        <LensPortrait scene={scene} eager sizes="(min-width: 64rem) 42rem, 88vw" className="lg:h-full" />
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-navy to-transparent lg:hidden" />
      </div>

      <div className="wrap relative grid lg:min-h-[min(calc(100svh-4.75rem),54rem)] lg:grid-cols-[0.82fr_1fr]">
        <div className="flex flex-col justify-center pb-14 lg:col-start-2 lg:py-12">
          <h1 className="display">One mind for marketing, design and software.</h1>
          <p className="lead mt-6 max-w-[42ch] text-mist">
            I&rsquo;m Dr. Mindtricks, a software developer and creative professional. I build digital products and help businesses grow, across Kenya, South Korea and beyond.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="btn btn-gold">Work with me <ArrowRight size={19} /></Link>
            <Link to="/projects" className="btn btn-line">Explore my work</Link>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-3 sm:gap-6 lg:mt-14" onMouseLeave={() => touched && setScene(null)}>
            {words.map((w) => (
              <button
                key={w.id}
                type="button"
                onMouseEnter={() => pick(w.id)}
                onFocus={() => pick(w.id)}
                onClick={() => pick(w.id)}
                aria-pressed={scene === w.id}
                className={`border-t-2 pt-3 text-left transition-colors duration-300 ${scene === w.id ? "border-gold" : "border-line"}`}
              >
                <span className={`block text-[clamp(1.25rem,2.2vw,1.9rem)] font-[640] leading-tight tracking-[-0.02em] w-${w.id}`}>{w.label}</span>
                <span className="mt-1 block text-[0.93rem] leading-snug text-mist">{w.line}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Pillars() {
  return (
    <section className="on-paper section">
      <div className="wrap">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="title max-w-[16ch]">Three ways I can help</h2>
          <Link to="/services" className="link">See all services</Link>
        </Reveal>
        <div className="mt-12 md:mt-16">
          {pillars.map((p) => (
            <Reveal key={p.id}>
              <Link to={`/services#${p.id}`} className="group grid items-center gap-x-10 gap-y-4 border-t border-paper-line py-8 md:grid-cols-[1.05fr_1fr_auto] md:py-10">
                <span className={`text-[clamp(4rem,10.5vw,9.5rem)] font-[680] leading-[0.82] tracking-[-0.045em] transition-colors duration-300 group-hover:text-deep w-${p.id}`}>{p.name}</span>
                <span>
                  <span className="heading block">{p.title}</span>
                  <span className="mt-2 block text-slate">{p.services.slice(0, 4).map((s) => s.name).join(", ")} and more.</span>
                </span>
                <span className="hidden h-14 w-14 place-items-center rounded-full border-2 border-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-white md:grid">
                  <ArrowRight size={22} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="section wrap">
      <Reveal className="max-w-[62rem]">
        <p className="text-[clamp(1.6rem,3.1vw,2.75rem)] font-[480] leading-[1.18] tracking-[-0.022em]">
          Many businesses hire one person for the website, another for the design and a third for the marketing, then spend their time translating between them. I do all three, so the idea stays whole from the first conversation to the launch.
        </p>
        <Link to="/about" className="link mt-9 inline-block">More about me</Link>
      </Reveal>
    </section>
  );
}

function Featured() {
  return (
    <section className="wrap pb-[clamp(4.5rem,10vw,9rem)]">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="title">Selected work</h2>
        <Link to="/projects" className="link">All projects</Link>
      </Reveal>
      <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-12">
        {projects.filter((p) => p.featured).slice(0, 4).map((p, i) => (
          <Reveal key={p.slug} className={i % 4 === 0 || i % 4 === 3 ? "md:col-span-7" : "md:col-span-5 md:pt-24"}>
            <Link to={`/projects/${p.slug}`} className="group block">
              <div className="overflow-hidden">
                <ProjectMedia project={p} className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
              </div>
              <h3 className="heading mt-5 decoration-cyan decoration-2 underline-offset-[0.2em] group-hover:underline">{p.title}</h3>
              <p className="mt-1.5 max-w-[46ch] text-mist">{p.line}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function MindGuideIntro() {
  return (
    <section className="overflow-hidden bg-deep">
      <div className="wrap section grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <h2 className="title">Meet MindGuide, a clearer way to plan what comes next</h2>
          <p className="lead mt-6 max-w-[46ch] text-paper">
            My self-development app is in the making. It helps you understand where you are, look at your options and turn one goal into steps you can take.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link to="/mindguide" className="btn btn-gold">Explore MindGuide <ArrowRight size={19} /></Link>
            <Link to="/mindguide#try" className="link">Try the goal tool</Link>
          </div>
        </Reveal>
        <Reveal><PathArt className="w-full lg:w-[112%]" /></Reveal>
      </div>
    </section>
  );
}

function Writing() {
  return (
    <section className="on-paper section">
      <div className="wrap">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="title max-w-[18ch]">Notes on business, technology and thinking well</h2>
          <Link to="/insights" className="link">All insights</Link>
        </Reveal>
        {insights.slice(0, 3).map((a) => <ArticleRow key={a.slug} article={a} />)}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Pillars />
      <Intro />
      <Featured />
      <MindGuideIntro />
      <Writing />
    </>
  );
}
