import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { LensMark } from "../components/Icons";
import { LensPortrait } from "../components/LensPortrait";
import { motionPaused } from "../components/MotionToggle";
import { Skyline } from "../components/Skyline";
import { Waves } from "../components/Waves";
import { closedNote, siteConfig } from "../siteConfig";
import { asset } from "../lib/asset";
import { PathArt } from "../components/PathArt";
import { ProjectMedia } from "../components/ProjectMedia";
import { PosterRow } from "../components/PosterRow";
import { ArticleRow } from "../components/ArticleRow";
import { homePosters, posters } from "../content/posters";
import { pillars } from "../content/services";
import { packages } from "../content/consultancy";
import { contentMonth } from "../content/contentMonth";
import { projects } from "../content/projects";
import { insights } from "../content/insights";

const words = [
  { id: "think", label: "Think.", line: "Find the real problem first" },
  { id: "create", label: "Create.", line: "Design and build the answer" },
  { id: "grow", label: "Grow.", line: "Put it in front of the right people" },
];

function Hero() {
  const [scene, setScene] = useState(null);
  const [held, setHeld] = useState(false);

  // The glasses keep changing until someone points at a word or pauses motion.
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const order = [null, "think", "create", "grow"];
    const timer = setInterval(() => {
      if (!motionPaused()) setScene((now) => order[(order.indexOf(now) + 1) % order.length]);
    }, 2400);
    return () => clearInterval(timer);
  }, [held]);

  const pick = (id) => {
    setHeld(true);
    setScene(id);
  };
  const release = () => setHeld(false);

  return (
    <section
      className="hero relative overflow-hidden"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const { style } = e.currentTarget;
        style.setProperty("--x", (e.clientX / window.innerWidth - 0.5).toFixed(3));
        style.setProperty("--y", (e.clientY / window.innerHeight - 0.5).toFixed(3));
      }}
    >
      <Waves className="absolute inset-0" />
      <span className="drift live light light-a left-[calc(50%-24rem)] top-0 h-[34rem] w-[48rem] lg:left-[calc(50%-61rem)] lg:h-[60rem] lg:w-[54rem]" style={{ "--far": "-36px" }} />
      <span className="live light light-b bottom-[-14rem] right-[-10rem] h-[34rem] w-[50rem]" />
      <span className="halftone absolute left-[calc(50%-24rem)] top-0 h-[34rem] w-[48rem] lg:left-[calc(50%-56rem)] lg:h-[60rem] lg:w-[54rem]" />
      <div className="drift absolute -inset-x-6 bottom-0 h-[60%] lg:h-[66%]" style={{ "--far": "-14px" }}>
        <Skyline className="h-full w-full text-crimson/45" />
      </div>
      <div className="portrait-in relative mx-auto -mb-28 w-[min(88vw,27rem)] sm:-mb-24 lg:absolute lg:bottom-0 lg:left-[max(-1rem,calc(50%-45rem))] lg:mx-0 lg:mb-0 lg:h-[calc(100%-6.5rem)]">
        <div className="drift lg:h-full" style={{ "--far": "22px" }}>
          <LensPortrait scene={scene} eager sizes="(min-width: 64rem) 42rem, 88vw" className="lg:h-full" />
        </div>
      </div>

      <div className="wrap relative flex flex-col pb-6 lg:min-h-[min(calc(100svh-5.75rem),54rem)] lg:pb-10">
        <div className="flex flex-1 flex-col justify-center lg:ml-[45%] lg:py-8">
          <h1 className="poster" style={{ "--worn": `url(${asset("images/worn.png")})` }}>
            <span className="word poster-small" style={{ animationDelay: "0.1s" }}>One mind for </span>
            <span className="word worn poster-a" style={{ animationDelay: "0.22s" }}>marketing, </span>
            <span className="relative z-10 -mb-[0.5em] -mt-[0.4em] ml-[34%] block text-[calc(var(--u)*0.32)] leading-none">
              <span className="tag tag-in">design and </span>
            </span>
            <span className="word worn poster-b" style={{ animationDelay: "0.36s" }}>software</span>
          </h1>
          <p className="lead mt-6 max-w-[46ch] text-blush">
            I&rsquo;m Dr. Mindtricks. I build websites, design posters and plan marketing for businesses in Kenya, South Korea and beyond.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {siteConfig.takingClients
              ? <Link to="/contact" className="btn btn-main max-[24rem]:px-4">Work with me <ArrowRight size={18} /></Link>
              : <Link to="/insights" className="btn btn-main max-[24rem]:px-4">Read the articles <ArrowRight size={18} /></Link>}
            <Link to="/projects" className="btn btn-line max-[24rem]:px-4">See my work</Link>
          </div>

        </div>

        <div className="glass mt-10 grid grid-cols-3 [--tint:var(--glass-dock)] rounded-3xl p-2 lg:mt-4" onMouseLeave={release} onBlur={release}>
            {words.map((w) => (
              <button
                key={w.id}
                type="button"
                onMouseEnter={() => pick(w.id)}
                onFocus={() => pick(w.id)}
                onClick={() => pick(w.id)}
                aria-pressed={scene === w.id}
                className={`flex flex-col rounded-2xl p-3 text-left transition-colors duration-300 sm:p-5 ${scene === w.id ? "bg-white/15" : ""}`}
              >
                <span className={`block text-[clamp(1.25rem,2.2vw,1.9rem)] font-semibold leading-tight tracking-[-0.02em] w-${w.id}`}>{w.label}</span>
                <span className="mt-1 block text-[0.93rem] leading-snug text-white">{w.line}</span>
              </button>
            ))}
        </div>
      </div>
    </section>
  );
}

function Ticker() {
  const names = pillars.flatMap((p) => p.services.map((s) => s.name));
  return (
    <div className="overflow-hidden bg-band py-4 text-band-ink" aria-hidden="true">
      <div className="live ticker flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0">
            {names.map((name) => (
              <li key={name} className="flex items-center whitespace-nowrap text-[clamp(1.15rem,1.8vw,1.5rem)] font-semibold tracking-[-0.015em]">
                {name}<LensMark className="mx-7 h-4" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

// "Business consultancy, digital marketing strategy and 6 more". Abbreviations
// such as UI/UX keep their capitals.
const summarise = (services) => {
  const shown = services.slice(0, 3).map(({ name }, i) =>
    i === 0 || /^[A-Z/]{2}/.test(name) ? name : name[0].toLowerCase() + name.slice(1));
  return `${shown.join(", ")} and ${services.length - shown.length} more`;
};

const offers = [
  {
    to: "/services/consultancy",
    name: "Business consultancy",
    text: "Bring one question. Leave with a clear next step, and get a one-page action plan within 3 working days.",
    price: siteConfig.takingClients ? `${packages[0].price} for a 90-minute session` : closedNote,
  },
  {
    to: "/services/content-month",
    name: contentMonth.name,
    text: "Short videos and designed posts for coaches, trainers and experts, made from your ideas without a filming day.",
    price: siteConfig.takingClients ? `${contentMonth.price} a month` : closedNote,
  },
];

function Offers() {
  return (
    <div className="mt-12 md:mt-16">
      <h3 className="title !text-[clamp(2rem,3.4vw,3rem)]">{siteConfig.takingClients ? "Two good places to start" : "Two services I’m getting ready"}</h3>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {offers.map((o) => (
          <Link key={o.to} to={o.to} className="group flex flex-col rounded-3xl border-[1.5px] border-paper-line p-7 transition-colors duration-300 hover:border-mark sm:p-8">
            <span className="heading decoration-2 underline-offset-[0.2em] group-hover:underline">{o.name}</span>
            <span className="mt-3 block grow text-pretty text-clay">{o.text}</span>
            <span className="mt-6 flex items-center justify-between gap-4 font-semibold text-mark">{o.price} <ArrowRight size={20} className="shrink-0" /></span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function Pillars() {
  return (
    <section className="on-paper section">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="title max-w-[16ch]">Three ways I can help</h2>
          <Link to="/services" className="link link-tap">See all services</Link>
        </div>
        <div className="mt-12 md:mt-16">
          {pillars.map((p) => (
            <div key={p.id}>
              <Link to={`/services#${p.id}`} className="rise group grid items-center gap-x-10 gap-y-4 border-t border-paper-line py-8 md:grid-cols-[1.05fr_1fr_auto] md:py-10">
                <span className={`text-[clamp(4rem,10.5vw,9.5rem)] font-semibold leading-[0.82] tracking-[-0.045em] widen transition-colors duration-300 group-hover:text-mark w-${p.id}`}>{p.name}</span>
                <span>
                  <span className="heading block">{p.title}</span>
                  <span className="mt-2 block text-pretty text-clay">{summarise(p.services)}</span>
                </span>
                <span className="hidden h-14 w-14 place-items-center rounded-full border-2 border-ink transition-colors duration-300 group-hover:bg-red group-hover:border-red group-hover:text-white md:grid">
                  <ArrowRight size={22} />
                </span>
              </Link>
            </div>
          ))}
        </div>
        <Offers />
      </div>
    </section>
  );
}

function PosterWall() {
  return (
    <section className="bg-deep">
      <div className="wrap section">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="title">Posters that stop the scroll</h2>
          <Link to="/services/posters#gallery" className="link link-tap">See all {posters.length} posters</Link>
        </div>
        <PosterRow files={homePosters} className="mt-12" />
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="section wrap">
      <div className="rise max-w-[62rem]">
        <p className="text-[clamp(1.6rem,3.1vw,2.75rem)] font-medium leading-[1.18] tracking-[-0.022em]">
          Many businesses hire one person for the website, another for the design and a third for the marketing, then spend their time translating between them. I do all three, so the idea stays whole from the first conversation to the launch.
        </p>
        <Link to="/about" className="link link-tap mt-6">More about me</Link>
      </div>
    </section>
  );
}

function Featured() {
  return (
    <section className="wrap pb-[clamp(4.5rem,10vw,9rem)]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="title">Selected work</h2>
        <Link to="/projects" className="link link-tap">All projects</Link>
      </div>
      <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-12">
        {projects.filter((p) => p.featured).slice(0, 4).map((p, i) => (
          <div key={p.slug} className={`rise-card ${i % 4 === 0 || i % 4 === 3 ? "md:col-span-7" : "md:col-span-5 md:pt-24"}`}>
            <Link to={`/projects/${p.slug}`} className="group block transition-transform duration-300 hover:-translate-y-1.5">
              <ProjectMedia project={p} className="aspect-[16/10] w-full object-cover" />
              <div className="glass glass-dark relative mx-4 -mt-14 rounded-2xl p-5 sm:mx-6 sm:p-6">
                <h3 className="heading decoration-peach decoration-2 underline-offset-[0.2em] group-hover:underline">{p.title}</h3>
                <p className="mt-2 max-w-[46ch] text-blush">{p.line}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

function SelftrickIntro() {
  return (
    <section className="overflow-hidden bg-deep">
      <div className="wrap section grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 className="title">Selftrick, one small step a day</h2>
          <p className="lead mt-6 max-w-[46ch] text-blush">
            My personal development app is live. Pick what feels hardest right now, get a nine-week journey for it and do a few short lessons a day.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href={siteConfig.selftrickAppUrl} target="_blank" rel="noopener noreferrer" className="btn btn-main">Open the app <ArrowRight size={18} /></a>
            <Link to="/selftrick" className="link link-tap">About Selftrick</Link>
          </div>
        </div>
        <PathArt className="w-full lg:w-[112%]" />
      </div>
    </section>
  );
}

function Writing() {
  return (
    <section className="on-paper section">
      <div className="wrap">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="title max-w-[18ch]">Notes on business, technology and thinking well</h2>
          <Link to="/insights" className="link link-tap">All insights</Link>
        </div>
        {insights.slice(0, 3).map((a) => <ArticleRow key={a.slug} article={a} />)}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Pillars />
      <PosterWall />
      <Intro />
      <Featured />
      <SelftrickIntro />
      <Writing />
    </>
  );
}
