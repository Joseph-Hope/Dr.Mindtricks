import { ArrowRight } from "lucide-react";
import { PathArt } from "../components/PathArt";
import { asset } from "../lib/asset";
import { siteConfig } from "../siteConfig";
import { GoalTool } from "./GoalTool";

const steps = [
  { title: "Pick", text: "Choose what feels hardest right now, such as money, stress or getting started. Or learn a skill instead." },
  { title: "Plan", text: "Decide what you will do when it gets difficult, and when you will do it." },
  { title: "Do", text: "Get a few short lessons each day. Some take two minutes. Then the feed ends." },
  { title: "Check", text: "Compare with your first week, and keep going until it happens by itself." },
];

const settings = [
  { title: "ADHD mode", text: "Tiny starts, body doubling and less on the screen." },
  { title: "Do not disturb", text: "Only your lessons, with no app sounds, movement, streak or videos." },
  { title: "Look, text and sound", text: "Choose the colours, letters, text size and movement." },
  { title: "Your pace", text: "Set how many lessons you see each day, and switch the streak off if it doesn't help." },
];

const promises = [
  "It is for adults, and it is not medical, therapy or financial advice.",
  "Without an account, what you do stays in your browser.",
  "You can download everything it holds about you, or delete it.",
];

const features = [
  { title: "Nine-week journeys", text: "One problem at a time, from a first plan to a habit that holds." },
  { title: "Skill paths", text: "Health, piano, investing, business and people, one lesson after another." },
  { title: "Video courses", text: "Short and long videos on business, speaking, fitness, law and more." },
  { title: "Flash cards", text: "Ready decks and your own cards. The ones you don't know come back sooner." },
];

const screens = [
  { file: "journey", alt: "A nine-week journey called Start before I feel ready, from Plan on day one to Keep in weeks 6 to 9" },
  { file: "today", alt: "A daily lesson called Do two minutes of it, with buttons for I did it and Not yet" },
  { file: "paths", alt: "My paths: a current journey, then Health, Piano, Investing, Business and People" },
];

/**
 * The page about Selftrick. The app itself lives at siteConfig.selftrickAppUrl.
 */
export default function Selftrick() {
  return (
    <>
      <section className="overflow-hidden bg-deep">
        <div className="wrap grid items-center gap-12 py-14 lg:min-h-[40rem] lg:grid-cols-[1.15fr_1fr] lg:py-20">
          <div>
            <p className="tag text-xl">Selftrick</p>
            <h1 className="display mt-6">Get a little better every day</h1>
            <p className="lead mt-7 max-w-[46ch] text-blush">A personal development app that works on one hard thing at a time, with short lessons that move up when you do. No account needed to start.</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a href={siteConfig.selftrickAppUrl} target="_blank" rel="noopener noreferrer" className="btn btn-main">Open the app <ArrowRight size={18} /></a>
              <a href="#try" className="link">Try the goal tool</a>
            </div>
          </div>
          <PathArt className="w-full lg:w-[115%]" />
        </div>
      </section>

      <section className="section wrap">
        <div>
          <p className="max-w-[26ch] text-[clamp(1.9rem,4.2vw,3.7rem)] font-medium leading-[1.1] tracking-[-0.028em]">
            Most advice tells you what worked for someone else. Selftrick begins by asking what feels hardest for you.
          </p>
        </div>
        <ul className="mt-14 grid max-w-[62rem] grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-8">
          {screens.map((s, i) => (
            <li key={s.file} className={`rise-card ${i === 2 ? "hidden sm:block" : ""}`}>
              <img src={asset(`images/selftrick-${s.file}.webp`)} alt={s.alt} width="780" height="1688" loading="lazy" className="h-auto w-full rounded-[1.4rem] outline outline-white/20 sm:rounded-[2rem]" />
            </li>
          ))}
        </ul>
      </section>

      <section id="try" className="on-paper section">
        <div className="wrap"><GoalTool /></div>
      </section>

      <section className="section wrap">
        <h2 className="title">How it works</h2>
        <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.title} className="rise relative border-t-2 border-peach pt-7">
              <span className="absolute -top-[9px] left-0 h-4 w-4 rounded-full bg-peach" aria-hidden="true" />
              <h3 className="heading">{s.title}</h3>
              <p className="mt-3 text-blush">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="on-paper section">
        <div className="wrap grid gap-x-20 gap-y-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="title max-w-[14ch]">It adjusts to you</h2>
            <p className="lead mt-6 max-w-[50ch] text-clay">People think, learn and organise their lives differently. These settings are yours to change at any time.</p>
            <dl className="mt-12 grid gap-x-12 gap-y-9 sm:grid-cols-2">
              {settings.map((s) => (
                <div key={s.title}>
                  <dt className="heading">{s.title}</dt>
                  <dd className="mt-2 text-clay">{s.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="rounded-3xl bg-red p-7 text-white sm:p-9 lg:self-end">
            <h3 className="heading">What it holds to</h3>
            <ul className="mt-5">
              {promises.map((p) => <li key={p} className="border-t border-white/30 py-4">{p}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-deep">
        <div className="wrap section grid gap-x-20 gap-y-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="title">What is inside</h2>
            <p className="lead mt-5 max-w-[36ch] text-blush">Less time circling the question, and more time on a step you chose for yourself.</p>
          </div>
          <dl>
            {features.map((f) => (
              <div key={f.title} className="rise border-t border-white/30 py-6">
                <dt className="heading">{f.title}</dt>
                <dd className="mt-2 max-w-[52ch] text-blush">{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
