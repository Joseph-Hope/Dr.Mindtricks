import { Link } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MotionPoster } from "../components/MotionPoster";
import { Steps } from "../components/Steps";
import { audience, contentMonth, steps } from "../content/contentMonth";
import { asset } from "../lib/asset";
import { NotOpenYet } from "../components/NotOpenYet";
import { closedNote, siteConfig } from "../siteConfig";

const open = siteConfig.takingClients;

const enquiry = `/contact?type=marketing&service=${encodeURIComponent(contentMonth.name)}`;

export default function ContentMonth() {
  const { price, terms, includes, founding } = contentMonth;
  return (
    <>
      <section className="relative overflow-hidden">
        <span className="live light light-a -right-[12%] top-[-10rem] h-[50rem] w-[60rem] opacity-15 lg:opacity-80" />
        <div className="wrap relative grid items-center gap-x-16 gap-y-14 pb-20 pt-10 lg:grid-cols-[1.4fr_1fr] lg:pb-28 lg:pt-14">
          <div>
            <Link to="/services" className="inline-flex items-center gap-2 py-2 text-blush hover:text-white"><ArrowLeft size={18} /> Services</Link>
            <h1 className="display mt-6 max-w-[12ch]">{contentMonth.name}: your ideas, made into videos</h1>
            <p className="lead mt-8 max-w-[46ch] text-blush">A month of short videos and posts for coaches, trainers and experts, made from your ideas without a filming day.</p>
            {open ? <div className="mt-9 flex flex-wrap gap-3">
              <Link to={enquiry} className="btn btn-main">Ask about a month <ArrowRight size={18} /></Link>
              <a href="#price" className="btn btn-line">See the price</a>
            </div> : <NotOpenYet className="mt-9" />}
          </div>
          <figure className="mx-auto w-full max-w-[19rem]">
            <div className="relative overflow-hidden rounded-2xl shadow-[0_24px_60px_-18px_rgb(50_6_0/0.75)]">
              <img src={asset("images/content-month.webp")} alt="Still from a paper-style video: the words Real progress stays flat above two charts, by of Dr. Mindtricks" width="720" height="1280" className="h-auto w-full" />
              <MotionPoster src="video/content-month.mp4" soundSrc="video/content-month-sound.mp4" />
            </div>
            <figcaption className="mt-4 text-blush">From my own series on the book Atomic Habits.</figcaption>
          </figure>
        </div>
      </section>

      <section className="on-paper section">
        <div className="wrap">
          <h2 className="title max-w-[16ch]">For people who sell what they know</h2>
          <div className="mt-12 grid gap-x-10 gap-y-10 lg:grid-cols-3">
            {audience.map((a) => (
              <div key={a.title} className="rise border-t border-paper-line pt-6">
                <h3 className="heading text-mark">{a.title}</h3>
                <p className="lead mt-3 max-w-[34ch]">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="price" className="relative -scroll-mt-16 overflow-hidden">
        <span className="live light light-a left-[20%] top-[10%] h-[50rem] w-[70rem] opacity-70" />
        <div className="wrap section relative grid gap-x-20 gap-y-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="title">{open ? "One package, one price" : "What a month includes"}</h2>
            {open ? (<>
              <p className="mt-8 text-[clamp(3rem,6vw,5rem)] font-semibold leading-none tracking-[-0.03em]">{price}</p>
              <p className="lead mt-3 text-blush">a month. {terms}</p>
            </>) : <p className="lead mt-6 text-blush">{closedNote}</p>}
          </div>
          <div className="glass rounded-3xl p-7 sm:p-9">
            <h3 className="heading">What you receive each month</h3>
            <ul className="mt-6">
              {includes.map((i) => <li key={i} className="border-t border-white/25 py-3">{i}</li>)}
            </ul>
            {open && founding && (
              <div className="mt-6 border-l-2 border-white/60 pl-4">
                <p className="font-semibold">{founding.title}</p>
                <p className="mt-1 text-blush">{founding.text}</p>
              </div>
            )}
            {open && <Link to={enquiry} className="btn btn-main mt-8 w-full">Ask about a month <ArrowRight size={18} /></Link>}
          </div>
        </div>
      </section>

      <section className="on-paper section">
        <div className="wrap">
          <h2 className="title">How a month works</h2>
          <Steps steps={steps} className="mt-12 lg:grid-cols-4" />
        </div>
      </section>
    </>
  );
}
