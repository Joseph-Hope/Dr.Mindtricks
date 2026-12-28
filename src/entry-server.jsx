import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App";

export { feed, lastChanged, llmsText, structuredData } from "./lib/discovery";
export { allPaths, getMeta } from "./lib/meta";

export function render(path) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return renderToString(
    <StrictMode>
      <StaticRouter basename={base} location={base + path}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
