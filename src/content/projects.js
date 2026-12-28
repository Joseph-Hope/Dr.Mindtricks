// ------------------------------------------------------------------
//  To add a project, copy one block below and change the values.
//  - slug: the page address, /projects/<slug>
//  - categories: one or more ids from projectCategories
//  - kind: an id from projectKinds
//  - status: an id from status.js
//  - cover: an image in /public/images. Add video: "/video/file.mp4"
//    to play a silent loop instead, with the cover as its first frame.
//  - screens: more images, each with src, alt, caption, width, height
//  - outcome, screens, tools, links: leave out until they are real.
//  - featured: true shows it on the Home page.
// ------------------------------------------------------------------
export const projectCategories = [
  { id: "web", label: "Web development" },
  { id: "design", label: "UI/UX and graphic design" },
  { id: "posters", label: "Posters and advertising" },
  { id: "marketing", label: "Digital marketing" },
  { id: "motion", label: "Video and motion graphics" },
  { id: "ai", label: "AI and automation" },
];

export const projectKinds = {
  personal: "Personal project",
  commercial: "Commercial project",
  client: "Client work",
  prototype: "Experimental prototype",
  product: "Own product",
};

export const projects = [
  {
    slug: "selftrick",
    title: "Selftrick",
    line: "A personal development app that turns a hard problem into one small step a day.",
    categories: ["web", "design", "ai"],
    kind: "product",
    status: "live",
    cover: "/images/selftrick-cover.webp",
    coverAlt: "Branching lines spread out from one point, with a single path picked out in orange",
    featured: true,
    description:
      "Selftrick is a personal development app that runs in the browser. You pick what feels hardest right now, get a nine-week journey for it and do a few short lessons a day.",
    problem:
      "Advice about personal growth is everywhere, but it rarely starts from the person reading it. Most planning apps also assume that everyone thinks, learns and organises their life in the same way.",
    audience:
      "Anyone who wants to change something and is unsure where to begin. That includes people with ADHD and autism, who can choose the settings that suit them.",
    objectives: [
      "Ask about the person before suggesting anything",
      "Break a large goal into steps small enough to start",
      "Let each person choose how much structure, detail and motion they want",
      "Keep people in control of their own information",
    ],
    features: ["Nine-week journeys", "Short daily lessons", "Video courses", "Flash cards", "ADHD mode", "Do not disturb"],
    featuresNote: "All of these are in the app today.",
    process: [
      { title: "Name the problem", text: "The idea started as MindGuide: planning help that begins with the person instead of the advice." },
      { title: "Test one small piece", text: "The goal breakdown tool shows the core idea. It asks what gets in the way and how much time there is, then answers with four steps." },
      { title: "Set the scope", text: "The modules and the accessibility principles were written down first, so the first version could stay small." },
      { title: "Build and publish", text: "The app went live with journeys and daily lessons. Courses, flash cards and quieter settings followed." },
    ],
    screens: [
      { src: "/images/selftrick-app.webp", alt: "Three Selftrick screens: a nine-week journey, a two-minute lesson and the list of paths", caption: "The live app: a journey, a daily lesson and the paths", width: 1600, height: 1000 },
      { src: "/images/selftrick-tool.webp", alt: "The goal breakdown tool with a finished plan for learning three piano songs", caption: "The goal breakdown tool, the first small piece", width: 1600, height: 1000 },
    ],
    role: ["Product idea and direction", "Requirements", "Design and development with AI assistance"],
    links: [
      { label: "Open the app", href: "https://selftrick.vercel.app" },
      { label: "Explore Selftrick", to: "/selftrick" },
    ],
  },
  {
    slug: "creative-labs-website",
    title: "Creative Labs website",
    line: "The site you are looking at, built as a home for services, products and writing.",
    categories: ["web", "design"],
    kind: "personal",
    status: "live",
    cover: "/images/site-cover.webp",
    coverAlt: "Home page of the Dr. Mindtricks Creative Labs website",
    featured: true,
    description:
      "A complete redesign of the Dr. Mindtricks portfolio. One scrolling page became a multi-page site that can keep growing with new projects, articles and products.",
    problem:
      "The old portfolio was a single page built on a template. It had no room for services, writing or products, and it was hard to tell what a visitor should do next.",
    audience: "Businesses looking for marketing, design or software help, and people curious about the products and writing.",
    objectives: [
      "Bring services, creative work and products under one identity",
      "Give every project, service and article a page of its own",
      "Make contact possible in one step",
      "Stay fast and usable on a phone",
    ],
    features: [
      "Case-study pages with an honest status",
      "Enquiry form that opens in WhatsApp or email",
      "Articles written as simple text files",
      "Live animation with a pause button",
      "Dark mode in black and purple",
      "Support for reduced motion and keyboard use",
    ],
    process: [
      { title: "Keep what was good", text: "The portrait, the facts and the Think, Create, Grow idea stayed. Everything borrowed from the template went." },
      { title: "Find the look", text: "The first version was navy with glass panels. The second kept the glass and moved to red, orange, black and white, with headlines that feel like printed posters." },
      { title: "Let the portrait do the work", text: "The glasses became the main idea. Their reflections change with Think, Create and Grow, and they return as clocks for New York, Nairobi and Seoul." },
      { title: "Check it like a visitor", text: "Pages were tested on phone, tablet and desktop sizes, with the forms, the motion settings and slow devices in mind." },
    ],
    screens: [
      { src: "/images/site-about.webp", alt: "About page with a large red headline beside the portrait", caption: "About, designed like a poster", width: 1600, height: 1000 },
      { src: "/images/site-posters.webp", alt: "Poster design page with a large worn-print headline beside three fanned posters", caption: "Poster design, with type that looks printed", width: 1600, height: 1000 },
    ],
    role: ["Brand and content direction", "Requirements and structure", "Design and development with AI assistance"],
    tools: ["React", "Vite", "Tailwind CSS", "Motion", "Claude", "Vercel"],
    outcome:
      "The site is live. It has a page for every project and article, and updates publish on their own once they are approved.",
    links: [{ label: "View source code", href: "https://github.com/Joseph-Hope/Dr.Mindtricks" }],
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
export const categoryLabel = (id) => projectCategories.find((c) => c.id === id)?.label;
