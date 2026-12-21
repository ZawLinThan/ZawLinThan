import { StrictMode } from "react";
import { BrowserRouter } from "react-router-dom";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

if (root.hasChildNodes() && location.pathname === "/") {
  hydrateRoot(root, app);
} else {
  // Client-rendered routes replace the static metadata supplied to crawlers.
  document.head
    .querySelectorAll(
      'title, link[rel="canonical"], meta[name="description"], meta[property^="og:"], meta[name="twitter:card"]',
    )
    .forEach((tag) => tag.remove());
  createRoot(root).render(app);
}
