import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { parseArticle } from "./scripts/article.mjs";

// BASE_PATH is only needed when the site is served from a sub-folder,
// for example "/Dr.Mindtricks/" on GitHub Pages.
export default defineConfig({
  base: process.env.BASE_PATH || "/",
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "articles",
      transform: (raw, id) =>
        id.endsWith(".md") ? { code: `export default ${JSON.stringify(parseArticle(raw, id))}`, map: null } : null,
    },
  ],
});
