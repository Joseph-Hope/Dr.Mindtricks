import { Link } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Steps } from "../components/Steps";
import { Skyline } from "../components/Skyline";
import { areas, packages, steps } from "../content/consultancy";
import { siteConfig } from "../siteConfig";

export default function Consultancy() {
  return (
    <>
      <section className="relative overflow-hidden">
        <span className="live light light-a -left-[14%] top-[-8rem] h-[46rem] w-[56rem] opacity-15 lg:opacity-60" />
        <Skyline className="absolute inset-x-0 bottom-0 h-[70%] w-full text-crimson/45" />
        <div className="wrap relative pb-24 pt-10 lg:pb-36 lg:pt-14">
          <Link to="/services" className="inline-flex items-center gap-2 py-2 text-blush hover:text-white"><ArrowLeft size={18} /> Services</Link>
          <h1 className="display mt-6 max-w-[13ch]">Find what is holding the business back</h1>
          <p className="lead mt-8 max-w-[50ch] text-blush">Business and digital growth consultancy for startups, small businesses and companies entering a new market.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/contact?type=consultancy" className="btn btn-main">Send an enquiry <ArrowRight size={18} /></Link>
            {siteConfig.bookingUrl ? (
              <a href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">Book a consultation</a>
            ) : (
              <Link to="/contact?type=consultation" className="btn btn-line">Book a consultation</Link>
            )}
          </div>
        </div>
      </section>

      <section className="on-paper section">
        <div className="wrap">
          <h2 className="title max-w-[16ch]">Four areas I can help with</h2>
          <div className="mt-14">
            {areas.map((a) => (
              <div key={a.title} className="rise grid gap-x-16 gap-y-4 border-t border-paper-line py-9 lg:grid-cols-[1fr_1.3fr]">
                <div>
                  <h3 className="title !text-[clamp(2rem,3.4vw,3rem)] text-mark">{a.title}</h3>
                  <p className="mt-3 max-w-[36ch] text-clay">{a.line}</p>
                </div>
                <ul className="lead grid content-start gap-x-10 gap-y-2 sm:grid-cols-2">
                  {a.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <span className="live light light-a left-[20%] top-[10%] h-[50rem] w-[70rem] opacity-70" />
        <div className="wrap section relative">
          <h2 className="title">Three ways to work together</h2>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {packages.map((p) => (
              <article key={p.name} className="glass flex flex-col rounded-3xl p-7 sm:p-8">
                <h3 className="heading">{p.name}</h3>
                <p className="mt-3 text-blush">{p.fits}</p>
                <ul className="mt-7 grow">
                  {p.includes.map((i) => <li key={i} className="border-t border-white/25 py-2.5">{i}</li>)}
                </ul>
                <p className={`mt-6 font-semibold ${p.price ? "text-[1.75rem] leading-tight" : ""}`}>{p.price || "Priced after we talk"}</p>
                {p.terms && <p className="mt-2 text-blush">{p.terms}</p>}
                {p.promise && <p className="mt-4 border-l-2 border-white/60 pl-4">{p.promise}</p>}
                <Link to={`/contact?type=consultancy&service=${encodeURIComponent(p.name)}`} className="btn btn-line mt-5">Ask about this<span className="sr-only">: {p.name}</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="on-paper section">
        <div className="wrap">
          <h2 className="title">What happens after you write</h2>
          <Steps steps={steps} className="mt-12 lg:grid-cols-4" />
        </div>
      </section>
    </>
  );
}
