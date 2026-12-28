import { useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import SiteLayout from "./components/SiteLayout";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage/AboutPage";
import ProjectsPage from "./pages/ProjectsPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import NotFoundPage from "./pages/NotFoundPage/NotFoundPage";

const App = () => {
  useEffect(() => {
    const { dataset } = document.documentElement;
    if (!dataset.loading) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      delete dataset.loading;
      return;
    }
    const root = document.documentElement;
    const finish = () => {
      delete dataset.loading;
      cleanup();
    };
    const onRevealEnd = (event: AnimationEvent) => {
      if (event.target === root && event.animationName === "reveal-page") {
        finish();
      }
    };
    // Fall back if the browser suppresses the animation.
    const timer = window.setTimeout(finish, 1200);
    const cleanup = () => {
      window.clearTimeout(timer);
      root.removeEventListener("animationend", onRevealEnd);
      root.removeEventListener("animationcancel", onRevealEnd);
    };
    root.addEventListener("animationend", onRevealEnd);
    root.addEventListener("animationcancel", onRevealEnd);
    dataset.loading = "ready";
    return cleanup;
  }, []);

  return (
    <>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="skills" element={<Navigate replace to="/#skills" />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="projects/:slug" element={<ProjectDetailPage />} />
          <Route
            path="experience"
            element={<Navigate replace to="/#experience" />}
          />
          <Route path="contact" element={<Navigate replace to="/#contact" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      <Analytics />
    </>
  );
};

export default App;
