import { Link } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Steps } from "../components/Steps";
import { Skyline } from "../components/Skyline";
import { CardBody, CardContainer, CardItem } from "../components/ui/3d-card";
import { areas, packages, steps } from "../content/consultancy";
import { NotOpenYet } from "../components/NotOpenYet";
import { closedNote, siteConfig } from "../siteConfig";

const open = siteConfig.takingClients;

export default function Consultancy() {
  return (
    <>
      <section className="relative overflow-hidden">
        <span className="live light light-a -left-[14%] top-[-8rem] h-[46rem] w-[56rem] opacity-15 lg:opacity-60" />
        <Skyline className="absolute inset-x-0 bottom-0 h-[70%] w-full text-crimson/45" />
        <div className="wrap relative pb-24 pt-10 lg:pb-36 lg:pt-14">
          <Link to="/services" className="inline-flex items-center gap-2 py-2 text-blush hover:text-white"><ArrowLeft size={18} /> Services</Link>
          <h1 className="display mt-6 max-w-[15ch] lg:max-w-[22ch]">Business consultancy that finds what is holding you back</h1>
          <p className="lead mt-8 max-w-[50ch] text-blush">Business and digital growth consultancy for startups, small businesses and companies entering a new market.</p>
          {open ? <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/contact?type=consultancy" className="btn btn-main">Send an enquiry <ArrowRight size={18} /></Link>
            {siteConfig.bookingUrl ? (
              <a href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">Book a consultation</a>
            ) : (
              <Link to="/contact?type=consultation" className="btn btn-line">Book a consultation</Link>
            )}
          </div> : <NotOpenYet className="mt-9" />}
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
          <h2 className="title">{open ? "Three ways to work together" : "Three packages I’m getting ready"}</h2>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {packages.map((p) => (
              <article key={p.name}>
                <CardContainer containerClassName="h-full items-stretch py-0" className="w-full items-stretch">
                  <CardBody className="relative flex h-auto w-full flex-col p-7 sm:p-8">
                    {/* The glass is its own layer: a blurred background on the card itself would flatten the depth. */}
                    <div className="glass absolute inset-0 rounded-3xl" aria-hidden="true" />
                    <CardItem as="h3" translateZ={40} className="heading w-full">{p.name}</CardItem>
                    <CardItem as="p" translateZ={30} className="mt-3 w-full text-blush">{p.fits}</CardItem>
                    <CardItem as="ul" translateZ={20} className="mt-7 w-full grow">
                      {p.includes.map((i) => <li key={i} className="border-t border-white/25 py-2.5">{i}</li>)}
                    </CardItem>
                    <CardItem as="p" translateZ={50} className={`mt-6 w-full font-semibold ${open && p.price ? "text-[1.75rem] leading-tight" : ""}`}>{open ? p.price || "Priced after we talk" : closedNote}</CardItem>
                    {open && p.terms && <CardItem as="p" translateZ={30} className="mt-2 w-full text-blush">{p.terms}</CardItem>}
                    {open && p.promise && <CardItem as="p" translateZ={30} className="mt-4 w-full border-l-2 border-white/60 pl-4">{p.promise}</CardItem>}
                    {open && <CardItem translateZ={40} className="mt-5 w-full">
                      <Link to={`/contact?type=consultancy&service=${encodeURIComponent(p.name)}`} className="btn btn-line w-full">Ask about this<span className="sr-only">: {p.name}</span></Link>
                    </CardItem>}
                  </CardBody>
                </CardContainer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {open && <section className="on-paper section">
        <div className="wrap">
          <h2 className="title">What happens after you write</h2>
          <Steps steps={steps} className="mt-12 lg:grid-cols-4" />
        </div>
      </section>}
    </>
  );
}
