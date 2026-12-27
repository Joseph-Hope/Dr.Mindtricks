import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "@fontsource-variable/archivo/wdth.css";
import "./index.css";
import App from "./App";

const root = document.getElementById("root");
const basename = import.meta.env.BASE_URL.replace(/\/$/, "");
const app = (
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Built pages arrive with their HTML already in place; the dev server's do not.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
