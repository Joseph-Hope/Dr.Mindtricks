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
    line: "Understand yourself, set a goal and plan the way there.",
    description:
      "A personal development and planning platform, designed for people who think, learn and organise their lives in different ways.",
    points: ["Guided self-reflection", "Goals broken into small steps", "Settings that adapt to how you think, including for ADHD and autism"],
    price: "A free plan is part of the design",
    status: "development",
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
