import { ArrowRight } from "lucide-react";
import { PathArt } from "../components/PathArt";
import { Reveal } from "../components/Reveal";
import { siteConfig } from "../siteConfig";
import { GoalTool } from "./GoalTool";

const steps = [
  { title: "Reflect", text: "Short questions help you put words to where you are, what matters to you and what keeps getting in the way." },
  { title: "Explore", text: "See different ways to approach the same goal, with what each one asks of you." },
  { title: "Plan", text: "Choose a direction and break it into steps small enough to start this week." },
  { title: "Adjust", text: "Check in, see your progress and change the plan when life changes." },
];

const features = [
  { title: "Goal planning", text: "Turn a wish into something with a first step and a review date." },
  { title: "Self-reflection", text: "Guided questions that build a clearer picture of you over time." },
  { title: "Different approaches", text: "Compare routes through a challenge before you commit to one." },
  { title: "Progress tracking", text: "See what you kept up with, and what needs to change." },
  { title: "AI guidance", text: "Suggestions shaped by your own answers, with the decision left to you." },
];

/**
 * Self-contained on purpose: everything MindGuide lives in this folder,
 * so it can move to its own app later.
 */
export default function MindGuide() {
  return (
    <>
      <section className="overflow-hidden bg-deep">
        <div className="wrap grid items-center gap-12 py-14 lg:min-h-[40rem] lg:grid-cols-[1.15fr_1fr] lg:py-20">
          <div>
            <p className="heading text-gold">MindGuide</p>
            <h1 className="display mt-4">Understand yourself, then plan the way.</h1>
            <p className="lead mt-7 max-w-[46ch] text-paper">A self-development and decision-support app in the making. It helps you clarify a goal, weigh the options and take the next step.</p>
            {siteConfig.mindguideAppUrl ? (
              <a href={siteConfig.mindguideAppUrl} className="btn btn-gold mt-9">Explore MindGuide <ArrowRight size={19} /></a>
            ) : (
              <a href="#try" className="btn btn-gold mt-9">Try the goal tool <ArrowRight size={19} /></a>
            )}
          </div>
          <Reveal><PathArt className="w-full lg:w-[115%]" /></Reveal>
        </div>
      </section>

      <section className="section wrap">
        <Reveal>
          <p className="max-w-[26ch] text-[clamp(1.9rem,4.2vw,3.7rem)] font-[520] leading-[1.1] tracking-[-0.028em]">
            Most advice tells you what worked for someone else. MindGuide begins by asking about you.
          </p>
        </Reveal>
      </section>

      <section id="try" className="on-paper section">
        <div className="wrap"><GoalTool /></div>
      </section>

      <section className="section wrap">
        <Reveal><h2 className="title">How it will work</h2></Reveal>
        <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <Reveal as="li" key={s.title} className="relative border-t-2 border-cyan pt-7">
              <span className="absolute -top-[9px] left-0 h-4 w-4 rounded-full bg-gold" aria-hidden="true" />
              <h3 className="heading">{s.title}</h3>
              <p className="mt-2.5 text-mist">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="bg-deep">
        <div className="wrap section grid gap-x-20 gap-y-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="title">What is planned</h2>
            <p className="lead mt-5 max-w-[36ch] text-paper">The benefit is simple: less time circling the question, and more time on a step you chose for yourself.</p>
          </Reveal>
          <dl>
            {features.map((f) => (
              <Reveal key={f.title} className="border-t border-white/30 py-6">
                <dt className="heading">{f.title}</dt>
                <dd className="mt-1.5 max-w-[52ch] text-paper">{f.text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
