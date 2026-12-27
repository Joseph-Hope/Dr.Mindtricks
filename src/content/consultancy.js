// Everything on /services/consultancy.
export const areas = [
  { title: "Business strategy", line: "Decide where to grow, and what to leave alone.", items: ["Business analysis", "Business models", "Market and competitor research", "Growth opportunities", "Digital transformation"] },
  { title: "Marketing", line: "Reach the right people with a message they remember.", items: ["Brand positioning", "Marketing strategy", "Social media growth", "SEO and Google Ads", "Campaign planning"] },
  { title: "Technology", line: "Choose tools that remove work instead of adding it.", items: ["Website and app planning", "AI integration", "Business automation", "Digital workflow design", "Technology recommendations"] },
  { title: "International business", line: "Look at Kenya and South Korea with both in view.", items: ["Kenya–South Korea opportunities", "International market research", "Digital market entry", "Distributor and partnership strategy"] },
];

// price: leave "" to show "Priced after we talk", or write one, such as "From KSh 5,000".
export const packages = [
  {
    name: "Starter Consultation",
    fits: "You have a question and want a clear next step.",
    includes: ["A first look at your business", "Digital growth opportunities", "Recommended actions"],
    price: "",
  },
  {
    name: "Growth Strategy",
    fits: "You are ready to grow and need a plan to follow.",
    includes: ["Business and marketing analysis", "Digital strategy", "Campaign planning", "A growth roadmap"],
    price: "",
  },
  {
    name: "Digital Transformation",
    fits: "The way you work needs better tools behind it.",
    includes: ["Website and software solutions", "AI automation", "Workflow improvements", "Support while it is put in place"],
    price: "",
  },
];

export const steps = [
  { title: "You tell me what is happening", text: "Send a short enquiry. Rough notes are fine." },
  { title: "We talk it through", text: "I ask questions until we agree on the real problem." },
  { title: "You get a proposal", text: "It says what I will do, what you receive, how long it takes and what it costs." },
  { title: "We work and review", text: "You see progress as it happens, and we adjust before anything is final." },
];
