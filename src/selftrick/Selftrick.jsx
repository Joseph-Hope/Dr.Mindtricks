import { ArrowRight } from "lucide-react";
import { PathArt } from "../components/PathArt";
import { siteConfig } from "../siteConfig";
import { GoalTool } from "./GoalTool";

const steps = [
  { title: "Reflect", text: "Short questions help you put words to where you are, what matters to you and what keeps getting in the way." },
  { title: "Explore", text: "See different ways to approach the same goal, with what each one asks of you." },
  { title: "Plan", text: "Choose a direction and break it into steps small enough to start this week." },
  { title: "Adjust", text: "Check in, see your progress and change the plan when life changes." },
];

const settings = [
  { title: "Less on the screen", text: "A low-distraction mode, adjustable text density and reduced motion." },
  { title: "Clear next steps", text: "Short instructions, visual task breakdowns and navigation that stays put." },
  { title: "Flexible time", text: "Reminders and schedules that bend, with optional timers for focus." },
  { title: "Your way of talking", text: "Choose how Selftrick speaks to you, and how you record progress." },
];

const promises = [
  "It never assumes that everyone with ADHD or autism needs the same thing.",
  "It does not diagnose, and it does not replace therapy or healthcare.",
  "You will decide what it stores about you, and you can remove it.",
];

const features = [
  { title: "Goal planning", text: "Turn a wish into something with a first step and a review date." },
  { title: "Self-reflection", text: "Guided questions that build a clearer picture of you over time." },
  { title: "Different approaches", text: "Compare routes through a challenge before you commit to one." },
  { title: "Progress tracking", text: "See what you kept up with, and what needs to change." },
  { title: "AI guidance", text: "Suggestions shaped by your own answers, with the decision left to you." },
];

/**
 * Self-contained on purpose: everything Selftrick lives in this folder,
 * so it can move to its own app later.
 */
export default function Selftrick() {
  return (
    <>
      <section className="overflow-hidden bg-crimson">
        <div className="wrap grid items-center gap-12 py-14 lg:min-h-[40rem] lg:grid-cols-[1.15fr_1fr] lg:py-20">
          <div>
            <p className="tag text-xl">Selftrick</p>
            <h1 className="display mt-6">Understand yourself, then plan the way</h1>
            <p className="lead mt-7 max-w-[46ch] text-blush">A personal development and planning platform, being designed now. It will help you clarify a goal, weigh the options and take the next step.</p>
            {siteConfig.selftrickAppUrl ? (
              <a href={siteConfig.selftrickAppUrl} className="btn btn-main mt-9">Explore Selftrick <ArrowRight size={18} /></a>
            ) : (
              <a href="#try" className="btn btn-main mt-9">Try the goal tool <ArrowRight size={18} /></a>
            )}
          </div>
          <PathArt className="w-full lg:w-[115%]" />
        </div>
      </section>

      <section className="section wrap">
        <div>
          <p className="max-w-[26ch] text-[clamp(1.9rem,4.2vw,3.7rem)] font-medium leading-[1.1] tracking-[-0.028em]">
            Most advice tells you what worked for someone else. Selftrick begins by asking about you.
          </p>
        </div>
      </section>

      <section id="try" className="on-paper section">
        <div className="wrap"><GoalTool /></div>
      </section>

      <section className="section wrap">
        <h2 className="title">How it will work</h2>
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
            <h2 className="title max-w-[14ch]">It should adjust to you</h2>
            <p className="lead mt-6 max-w-[50ch] text-clay">People think, learn and organise their lives differently. Selftrick is being designed with ADHD and autism in mind, and every setting is a choice.</p>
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
            <h3 className="heading">What it will hold to</h3>
            <ul className="mt-5">
              {promises.map((p) => <li key={p} className="border-t border-white/30 py-4">{p}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-crimson">
        <div className="wrap section grid gap-x-20 gap-y-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="title">What is planned</h2>
            <p className="lead mt-5 max-w-[36ch] text-blush">The benefit is simple: less time circling the question, and more time on a step you chose for yourself.</p>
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
