// Everything on /services/consultancy.
export const areas = [
  { title: "Business strategy", line: "Decide where to grow, and what to leave alone.", items: ["Business analysis", "Business models", "Market and competitor research", "Growth opportunities", "Digital transformation"] },
  { title: "Marketing", line: "Reach the right people with a message they remember.", items: ["Brand positioning", "Marketing strategy", "Social media growth", "SEO and Google Ads", "Campaign planning"] },
  { title: "Technology", line: "Choose tools that remove work instead of adding it.", items: ["Website and app planning", "AI integration", "Business automation", "Digital workflow design", "Technology recommendations"] },
  { title: "International business", line: "Look at Kenya and South Korea with both in view.", items: ["Kenya–South Korea opportunities", "International market research", "Digital market entry", "Distributor and partnership strategy"] },
];

// price: leave "" to show "Priced after we talk", or write one, such as "US$50".
// terms: how it is paid. promise: what the client can hold you to. Leave either "" to hide it.
// The Starter Consultation price is also in the page title and description in src/lib/meta.js.
export const packages = [
  {
    name: "Starter Consultation",
    fits: "You have a question and want a clear next step.",
    includes: ["A 90-minute working session", "A first look at your business and online presence", "Your best digital growth opportunities, in order", "A one-page action plan within 3 working days"],
    price: "US$60",
    terms: "Taken off the price of Growth Strategy if you go ahead within 30 days.",
    promise: "If the session gives you no clear next step, tell me that day and I refund you in full.",
  },
  {
    name: "Growth Strategy",
    fits: "You are ready to grow and need a plan to follow.",
    includes: ["Business, marketing and competitor analysis", "A digital strategy with your main channels chosen", "One campaign planned and ready to run", "A 90-day growth roadmap", "A check-in call 30 days later"],
    price: "US$500",
    terms: "Half to start, half when you receive the roadmap.",
    promise: "I show you the analysis first. If you don’t want to continue, stop there and the second half is never charged.",
  },
  {
    name: "Digital Transformation",
    fits: "The way you work needs better tools behind it.",
    includes: ["A review of how work gets done today", "A new or rebuilt business website", "One AI or workflow automation", "Training for your team", "30 days of support after launch"],
    price: "From US$1,400",
    terms: "Paid in stages, with a fixed price agreed before work starts.",
    promise: "You see each stage working before you pay for the next one.",
  },
];

export const steps = [
  { title: "You tell me what is happening", text: "Send a short enquiry. Rough notes are fine." },
  { title: "We talk it through", text: "I ask questions until we agree on the real problem." },
  { title: "You get a proposal", text: "It says what I will do, what you receive, how long it takes and what it costs." },
  { title: "We work and review", text: "You see progress as it happens, and we adjust before anything is final." },
];
