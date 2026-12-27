import { Link } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Steps } from "../components/Steps";
import { asset } from "../lib/asset";
import { kinds, posters, sizes, steps } from "../content/posters";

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
        <div className="wrap relative pb-20 pt-10 lg:pb-28 lg:pt-14">
          <Link to="/services" className="inline-flex items-center gap-2 py-2 text-blush hover:text-white"><ArrowLeft size={18} /> Services</Link>
          <h1 className="display worn mt-6 max-w-[11ch] !text-[clamp(4rem,12vw,11rem)]" style={{ "--worn": `url(${asset("images/worn.png")})` }}>Posters that stop the scroll</h1>
          <p className="lead mt-8 max-w-[48ch] text-blush">Advertising for brands, products and events, designed so the message lands in a second or two.</p>
          <Link to="/contact?type=poster" className="btn btn-main mt-9">Send a poster brief <ArrowRight size={18} /></Link>
        </div>
      </section>

      {posters.length > 0 && (
        <section className="bg-crimson">
          <div className="wrap section">
            <h2 className="title">Recent posters</h2>
            <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {posters.map((p) => (
                <li key={p.src} className="rise-card">
                  <a href={asset(p.src)} target="_blank" rel="noopener noreferrer" className="group block">
                    <img src={asset(p.src)} alt={p.alt} width={p.width} height={p.height} loading="lazy" className="w-full rounded-xl transition-transform duration-300 group-hover:-translate-y-1.5" />
                    <span className="mt-4 block font-semibold">{p.title}</span>
                    <span className="block text-blush">{p.note}</span>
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

      <section className="bg-crimson">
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
