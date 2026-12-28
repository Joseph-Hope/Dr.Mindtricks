// ------------------------------------------------------------------
//  Products made by Dr. Mindtricks Creative Labs.
//  - status: an id from status.js
//  - project: slug of its case study in projects.js, if it has one
//  - hidden: true keeps an idea in this file and off the website
// ------------------------------------------------------------------
const all = [
  {
    id: "selftrick",
    name: "Selftrick",
    line: "Pick what feels hardest and work on it one small step a day.",
    description:
      "A personal development app with nine-week journeys, short daily lessons, video courses and flash cards. It works in your phone's browser.",
    points: ["A plan for the moment it gets hard", "A few short lessons a day, with no endless scroll", "ADHD mode, do not disturb and adjustable text, colour and movement"],
    price: "No account needed to start",
    status: "live",
    link: { to: "/selftrick", label: "Explore Selftrick" },
    project: "selftrick",
  },
  {
    id: "goal-tool",
    name: "Goal breakdown tool",
    line: "Type one goal and get steps for today, this week and this month.",
    description:
      "The first small piece of Selftrick. It runs in your browser, uses simple rules instead of AI, and keeps nothing you type.",
    points: ["No account needed", "Fits the hours you have", "Works around what usually stops you"],
    price: "Free",
    status: "live",
    link: { to: "/selftrick#try", label: "Use the tool" },
  },
];

export const products = all.filter((p) => !p.hidden);
