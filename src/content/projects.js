// ------------------------------------------------------------------
//  To add a project, copy one block below and change the values.
//  - slug: the page address, /projects/<slug>
//  - categories: one or more ids from projectCategories
//  - cover: an image in /public/images. Add video: "/video/file.mp4"
//    to play a silent loop instead, with the cover as its first frame.
//  - outcome, links: leave out until they are real.
//  - featured: true shows it on the Home page.
// ------------------------------------------------------------------
export const projectCategories = [
  { id: "web", label: "Web development" },
  { id: "design", label: "UI/UX and graphic design" },
  { id: "marketing", label: "Digital marketing" },
  { id: "motion", label: "Video and motion graphics" },
  { id: "ai", label: "AI and automation" },
  { id: "personal", label: "Experimental and personal" },
];

export const projects = [
  {
    slug: "mindguide",
    title: "MindGuide",
    line: "A self-development app that turns a vague goal into a first step.",
    categories: ["design", "ai", "personal"],
    status: "In the making",
    cover: "/images/mindguide-cover.webp",
    coverAlt: "Branching lines spread out from one point, with a single path picked out in gold",
    featured: true,
    description:
      "MindGuide is a digital self-development and decision-support platform. It is being designed to help people understand themselves, clarify their goals, explore possibilities and make practical plans.",
    objective:
      "Advice about personal growth is everywhere, but it rarely starts from the person reading it. The aim is a tool that asks first, then helps you choose a direction and break it into steps you can act on.",
    role: ["Product idea and direction"],
    links: [{ label: "Explore MindGuide", to: "/mindguide" }],
  },
  {
    slug: "creative-labs-website",
    title: "Creative Labs website",
    line: "The site you are looking at, built as a home for services, products and writing.",
    categories: ["web", "design"],
    cover: "/images/site-cover.webp",
    coverAlt: "Home page of the Dr. Mindtricks Creative Labs website",
    featured: true,
    description:
      "A complete redesign of the Dr. Mindtricks portfolio. One scrolling page became a multi-page site that can keep growing with new projects, articles and products.",
    objective:
      "Bring marketing, creative work, software and MindGuide under one identity, and make it obvious what a visitor can do next.",
    role: ["Brand and content direction", "Requirements and structure", "Design and development with AI assistance"],
    tools: ["React", "Vite", "Tailwind CSS", "Motion", "Claude"],
    outcome:
      "A responsive site with its own page for every project and article, and an enquiry form that opens straight into WhatsApp.",
    links: [{ label: "View source code", href: "https://github.com/Joseph-Hope/Dr.Mindtricks" }],
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
export const categoryLabel = (id) => projectCategories.find((c) => c.id === id)?.label;
