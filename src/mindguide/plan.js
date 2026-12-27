// The goal breakdown behind the demo. It is a plain set of rules, not AI.
export const blockers = [
  { id: "start", label: "I don't know where to start" },
  { id: "time", label: "I never have enough time" },
  { id: "momentum", label: "I start, then lose momentum" },
  { id: "options", label: "I have too many options" },
];

const byBlocker = {
  start: {
    first: "Find one person who has already done this and ask what they did first.",
    week: "Try the smallest version of it once, even badly.",
    month: "Repeat what worked, and drop one thing that didn't.",
    review: "Are you clearer about the next step than you were a month ago?",
  },
  time: {
    first: "Choose something you will pause this month to make room.",
    week: "Put your sessions in the calendar before anything else gets there.",
    month: "Protect the same slots every week, so you stop having to decide.",
    review: "Which sessions did you keep, and what got in the way of the rest?",
  },
  momentum: {
    first: "Decide the minimum that still counts on a bad day. Make it almost too easy.",
    week: "Do the minimum on the days you planned, and stop while it still feels good.",
    month: "Tell one person what you are doing and send them an update every week.",
    review: "When you missed a session, how quickly did you come back?",
  },
  options: {
    first: "Write down every option, then cross out all but two.",
    week: "Spend half your time on each of the two. Note which one you look forward to.",
    month: "Commit to one and put the other away until your review date.",
    review: "Knowing what you know now, would you choose the same one again?",
  },
};

export function buildPlan({ blocker, hours }) {
  const steps = byBlocker[blocker];
  const sessions = Math.min(5, Math.max(1, Math.round(hours / 1.5)));
  const minutes = Math.round((hours * 60) / sessions / 5) * 5;
  const rhythm = `${sessions} ${sessions === 1 ? "session" : "sessions"} of about ${minutes} minutes`;
  return [
    { when: "Today", text: steps.first },
    { when: "This week", text: steps.week, note: rhythm },
    { when: "This month", text: steps.month, note: `About ${hours * 4} hours in total` },
    { when: "In 30 days", text: steps.review },
  ];
}
