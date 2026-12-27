import { projects, getProject } from "../content/projects";
import { insights, getInsight } from "../content/insights";

const studio = "Dr. Mindtricks Creative Labs";

const pages = {
  "/": {
    title: `${studio} | Marketing, design and software`,
    description:
      "Dr. Mindtricks combines marketing, design, software and AI to build digital solutions and help businesses grow. Kenya, South Korea and worldwide.",
  },
  "/about": {
    title: `About | ${studio}`,
    description: "A software engineer and creative designer working across code, design, marketing and AI. Think. Create. Grow.",
  },
  "/services": {
    title: `Services | ${studio}`,
    description: "Consultancy, marketing, website development, UI/UX, poster design, video, automation and strategy. See what each service solves and what you receive.",
  },
  "/services/consultancy": {
    title: `Business consultancy | ${studio}`,
    description: "Business, marketing and technology consultancy for growing businesses in Kenya, South Korea and beyond. See the areas, packages and process.",
  },
  "/services/posters": {
    title: `Poster and advertising design | ${studio}`,
    description: "Advertising posters, product adverts, flyers and social media designs. See the sizes, the process and how to send a brief.",
  },
  "/products": {
    title: `Products | ${studio}`,
    description: "Digital products by Dr. Mindtricks Creative Labs, each with its real stage: Selftrick and a free goal breakdown tool.",
  },
  "/projects": {
    title: `Projects | ${studio}`,
    description: "Websites, products and creative work by Dr. Mindtricks.",
  },
  "/selftrick": {
    title: "Selftrick | Understand yourself, then plan the way",
    description: "Selftrick is a personal development and planning platform being designed for people who think in different ways. Try the goal breakdown tool.",
  },
  "/insights": {
    title: `Insights | ${studio}`,
    description: "Practical writing on business, marketing, AI, technology, personal development and Kenya–South Korea opportunities.",
  },
  "/contact": {
    title: `Work with me | ${studio}`,
    description: "Start a project, ask about a service, book a consultation or propose a collaboration.",
  },
};

export const allPaths = () => [
  ...Object.keys(pages),
  ...projects.map((p) => `/projects/${p.slug}`),
  ...insights.map((a) => `/insights/${a.slug}`),
];

export function getMeta(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (pages[path]) return pages[path];
  const [, section, slug] = path.split("/");
  const project = section === "projects" && getProject(slug);
  if (project) return { title: `${project.title} | ${studio}`, description: project.line };
  const article = section === "insights" && getInsight(slug);
  if (article) return { title: `${article.title} | ${studio}`, description: article.summary, type: "article" };
  return { title: `Page not found | ${studio}`, description: "This page does not exist." };
}
