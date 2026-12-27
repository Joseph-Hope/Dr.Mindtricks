import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { blockers, buildPlan } from "./plan";

export function GoalTool() {
  const [goal, setGoal] = useState("");
  const [blocker, setBlocker] = useState("start");
  const [hours, setHours] = useState(3);
  const [plan, setPlan] = useState(null);
  const result = useRef(null);

  useEffect(() => {
    if (plan) result.current.focus();
  }, [plan]);

  const submit = (e) => {
    e.preventDefault();
    setPlan({ id: Date.now(), goal: goal.trim(), steps: buildPlan({ blocker, hours }) });
  };

  return (
    <div className="grid gap-x-20 gap-y-14 lg:grid-cols-2">
      <div>
        <h2 className="title">Try it with one goal</h2>
        <p className="lead mt-5 max-w-[46ch] text-slate">This small tool shows the idea behind MindGuide. It uses simple rules, not AI, and nothing you type leaves your browser.</p>
        <form onSubmit={submit} className="mt-10 space-y-8">
          <div>
            <label className="label" htmlFor="goal">What do you want to do?</label>
            <input id="goal" className="field placeholder:text-slate" required maxLength={90} value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="Learn to play three songs on the piano" />
          </div>
          <fieldset>
            <legend className="label">What usually gets in the way?</legend>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {blockers.map((b) => (
                <button key={b.id} type="button" className="chip" aria-pressed={blocker === b.id} onClick={() => setBlocker(b.id)}>{b.label}</button>
              ))}
            </div>
          </fieldset>
          <div>
            <label className="label" htmlFor="hours">Time you can give it: {hours} {hours === 1 ? "hour" : "hours"} a week</label>
            <input id="hours" type="range" min="1" max="10" value={hours} onChange={(e) => setHours(Number(e.target.value))} className="h-11 w-full max-w-md cursor-pointer accent-deep" />
          </div>
          <button type="submit" className="btn btn-gold">{plan ? "Update my plan" : "Make my plan"} <ArrowRight size={19} /></button>
        </form>
      </div>

      <div className="bg-navy p-7 text-white sm:p-10 lg:min-h-[36rem]">
        {plan ? (
          <div key={plan.id}>
            <h3 ref={result} tabIndex={-1} className="title break-words !text-[clamp(1.6rem,2.5vw,2.2rem)] !outline-none">{plan.goal}</h3>
            <ol className="relative mt-9 space-y-8 border-l-2 border-gold pl-7">
              {plan.steps.map((s, i) => (
                <motion.li key={s.when} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 * i, duration: 0.4 }} className="relative">
                  <span className="absolute -left-[37px] top-1.5 h-4 w-4 rounded-full bg-gold" aria-hidden="true" />
                  <p className="font-semibold text-gold">{s.when}</p>
                  <p className="mt-1">{s.text}</p>
                  {s.note && <p className="mt-1 text-mist">{s.note}</p>}
                </motion.li>
              ))}
            </ol>
          </div>
        ) : (
          <div className="flex h-full flex-col justify-between gap-10">
            <p className="heading max-w-[20ch]">Your plan will appear here.</p>
            <ol className="space-y-7 border-l-2 border-line pl-7 text-mist">
              {["Today", "This week", "This month", "In 30 days"].map((w) => (
                <li key={w} className="relative"><span className="absolute -left-[37px] top-1.5 h-4 w-4 rounded-full border-2 border-line bg-navy" aria-hidden="true" />{w}</li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}
