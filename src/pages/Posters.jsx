import { Link } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MotionPoster } from "../components/MotionPoster";
import { PosterImage } from "../components/PosterImage";
import { Steps } from "../components/Steps";
import { asset } from "../lib/asset";
import { closedNote, siteConfig } from "../siteConfig";
import { kinds, posters, sizes, steps } from "../content/posters";

// How the three posters at the top are fanned out.
const fan = ["-rotate-[9deg] -translate-x-[36%] translate-y-[5%]", "rotate-[9deg] translate-x-[36%] translate-y-[5%]", ""];

function Fan() {
  const [front, left, right] = posters.filter((p) => p.hero);
  if (!right) return null;
  return (
    <div className="relative mx-auto mt-14 aspect-[1/0.82] w-full max-w-[34rem] lg:mt-0" aria-hidden="true">
      {[left, right, front].map((p, i) => (
        <span key={p.file} className={`absolute inset-y-0 left-1/2 w-[62%] -ml-[31%] ${fan[i]}`}>
          <PosterImage poster={{ ...p, alt: "" }} sizes="(min-width: 64rem) 21rem, 60vw" className="portrait-in w-full rounded-lg shadow-[0_24px_60px_-18px_rgb(50_6_0/0.75)]" style={{ animationDelay: `${i * 0.12}s` }} />
        </span>
      ))}
    </div>
  );
}

const widest = Math.max(...sizes.map((s) => s.width));

/** The real sizes, all drawn to one scale so they can be compared. */
function Sizes() {
  return (
    <ul className="grid grid-cols-2 items-end gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
      {sizes.map((s) => (
        <li key={s.name}>
          <span className="rise-card halftone-fill block rounded-lg bg-red" style={{ width: `${(s.width / widest) * 100}%`, aspectRatio: `${s.width} / ${s.height}` }} aria-hidden="true" />
          <p className="mt-4 font-semibold leading-snug">{s.name}</p>
          <p className="text-clay">{s.width} × {s.height}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Posters() {
  return (
    <>
      <section className="relative overflow-hidden">
        <span className="live light light-a -right-[12%] top-[-10rem] h-[50rem] w-[60rem] opacity-15 lg:opacity-80" />
        <span className="halftone absolute -right-[8%] hidden lg:block top-0 h-[40rem] w-[48rem]" />
        <div className="wrap relative grid items-center gap-x-12 pb-20 pt-10 lg:grid-cols-[1.15fr_1fr] lg:pb-28 lg:pt-14">
          <div>
          <Link to="/services" className="inline-flex items-center gap-2 py-2 text-blush hover:text-white"><ArrowLeft size={18} /> Services</Link>
          <h1 className="display worn mt-6 max-w-[11ch] !text-[clamp(4rem,9.4vw,8.6rem)]" style={{ "--worn": `url(${asset("images/worn.png")})` }}>Posters that stop the scroll</h1>
          <p className="lead mt-8 max-w-[48ch] text-blush">Advertising for brands, products and events, designed so the message lands in a second or two.</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
            {siteConfig.takingClients
              ? <Link to="/contact?type=poster" className="btn btn-main">Send a poster brief <ArrowRight size={18} /></Link>
              : <p className="text-[1.35rem] font-semibold">{closedNote}</p>}
            {posters.length > 0 && <a href="#gallery" className="btn btn-line">See the posters</a>}
          </div>
          </div>
          <Fan />
        </div>
      </section>

      {posters.length > 0 && (
        <section id="gallery" className="-scroll-mt-16 bg-deep">
          <div className="wrap section">
            <h2 className="title">Recent posters</h2>
            <p className="lead mt-5 max-w-[48ch] text-blush">I started with my own studio as the client. These were designed for Creative Labs, with AI assistance.</p>
            <ul className="mt-12 grid grid-cols-2 items-start gap-x-4 gap-y-9 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-8">
              {posters.map((p) => (
                <li key={p.file} className="rise-card">
                  <a href={asset(`images/posters/${p.file}.webp`)} target="_blank" rel="noopener noreferrer" className="group block">
                    <span className="relative block overflow-hidden rounded-xl transition-transform duration-300 group-hover:-translate-y-1.5">
                      <PosterImage poster={p} sizes="(min-width: 64rem) 26rem, 45vw" loading="lazy" className="w-full" />
                      {p.motion && <MotionPoster src={`video/posters/${p.file}.mp4`} />}
                    </span>
                    <span className="mt-4 block font-semibold leading-snug group-hover:underline">{p.title}</span>
                    <span className="block text-blush">{p.width} × {p.height}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="on-paper section">
        <div className="wrap">
          <h2 className="title max-w-[16ch]">Made for the place it will be seen</h2>
          <p className="lead mt-6 max-w-[52ch] text-clay">These are the usual sizes, drawn to scale. Web banners, print and other formats are possible too.</p>
          <div className="mt-14"><Sizes /></div>
        </div>
      </section>

      <section className="bg-deep">
        <div className="wrap section grid gap-x-20 gap-y-10 lg:grid-cols-[1fr_1.5fr]">
          <h2 className="title">What I can design</h2>
          <ul className="lead grid gap-x-12 sm:grid-cols-2">
            {kinds.map((k) => <li key={k} className="border-t border-white/30 py-3">{k}</li>)}
          </ul>
        </div>
      </section>

      <section className="on-paper section">
        <div className="wrap">
          <h2 className="title">From brief to finished file</h2>
          <Steps steps={steps} className="mt-12 lg:grid-cols-3" />
        </div>
      </section>
    </>
  );
}
