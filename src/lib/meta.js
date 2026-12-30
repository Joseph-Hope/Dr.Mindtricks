import { projects, getProject } from "../content/projects";
import { insights, getInsight } from "../content/insights";

import { siteConfig } from "../siteConfig";

const open = siteConfig.takingClients;
const studio = "Dr. Mindtricks Creative Labs";
const maker = "Dr. Mindtricks";

// title and description are what Google shows. name is the short label used in
// breadcrumbs and llms.txt, for pages whose title is written as a longer phrase.
const pages = {
  "/": {
    title: `Marketing, websites and AI for business | ${maker}`,
    description:
      open
        ? "One person for your marketing, design, website and AI automation. Working with businesses in Kenya, South Korea and worldwide. Tell me what you need."
        : "Practical lessons on marketing, design, websites and AI for small businesses, with posters, projects and Selftrick by Dr. Mindtricks.",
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
    name: "Business consultancy",
    title: open ? `Business consultancy in Kenya, from US$60 | ${maker}` : `Business consultancy | ${maker}`,
    description: open
      ? "Start with a 90-minute session and get a one-page action plan within 3 working days, for US$60. For businesses in Kenya, South Korea and beyond."
      : "Business strategy, marketing, technology and international business: the four areas Dr. Mindtricks covers. Not taking clients yet.",
  },
  "/services/content-month": {
    name: "Content Month",
    title: open ? `Short videos and posts for coaches, US$300 a month | ${maker}` : `Short videos and posts for coaches | ${maker}`,
    description: open
      ? "4 short videos and 8 designed posts a month for coaches, trainers and experts, with captions and scheduling. US$300 a month, with no filming day."
      : "A month of short videos and designed posts for coaches, trainers and experts, made without a filming day. Not taking clients yet.",
  },
  "/services/posters": {
    name: "Poster and advertising design",
    title: `Poster, flyer and social media ad design | ${maker}`,
    description: `Advertising posters, event posters, flyers and social media adverts. See finished work, the sizes and how it works${open ? ", then send me your brief" : ""}.`,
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
    name: "Selftrick",
    title: "Selftrick: personal development app with an ADHD mode",
    description: "Pick what feels hardest and work on it with short daily lessons over nine weeks. Open Selftrick on your phone, with no account needed to start.",
  },
  "/insights": {
    title: `Insights | ${studio}`,
    description: "Practical writing on business, marketing, AI, technology, personal development and Kenya–South Korea opportunities.",
  },
  "/contact": {
    title: `${open ? "Work with me" : "Say hello"} | ${studio}`,
    description: open
      ? "Start a project, ask about a service, book a consultation or propose a collaboration."
      : "Ask a question about an article, a video or Selftrick. Not taking clients yet.",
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
  if (article)
    return {
      name: article.title,
      title: article.searchTitle || `${article.title} | ${studio}`,
      description: article.searchDescription || article.summary,
      type: "article",
    };
  return { title: `Page not found | ${studio}`, description: "This page does not exist." };
}
