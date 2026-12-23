import { flushSync } from "react-dom";
import { Link, useNavigate, type LinkProps } from "react-router-dom";
import type { MouseEvent } from "react";

function visible(element: Element) {
  const box = element.getBoundingClientRect();
  return (
    box.width > 0 &&
    box.height > 0 &&
    box.bottom > 0 &&
    box.top < innerHeight &&
    box.right > 0 &&
    box.left < innerWidth
  );
}

export default function ProjectLink({
  slug,
  ...props
}: Omit<LinkProps, "to" | "onClick"> & { slug: string }) {
  const navigate = useNavigate();
  const to = `/projects/${slug}`;

  function openProject(event: MouseEvent<HTMLAnchorElement>) {
    const root = document.documentElement;
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      (props.target && props.target !== "_self") ||
      props.reloadDocument ||
      !document.startViewTransition ||
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      root.hasAttribute("data-project-navigation") ||
      root.hasAttribute("data-theme-reveal") ||
      (CSS.supports("selector(:active-view-transition)") &&
        root.matches(":active-view-transition"))
    ) {
      return;
    }

    const source = event.currentTarget.closest("[data-project-card]");
    if (!source) return;

    const shared = ["title", "preview"].filter((part) => {
      const element = source.querySelector(`[data-project-${part}]`);
      return element && visible(element);
    });
    if (!shared.length) return;

    event.preventDefault();
    const marked: Element[] = [];
    const mark = (container: Element, part: string) => {
      const element = container.querySelector(`[data-project-${part}]`);
      if (element) {
        element.setAttribute("data-project-motion", part);
        marked.push(element);
      }
    };
    const cleanup = () => {
      marked.forEach((element) =>
        element.removeAttribute("data-project-motion"),
      );
      delete root.dataset.projectNavigation;
    };

    root.dataset.projectNavigation = "";
    shared.forEach((part) => mark(source, part));
    const from = location.href;

    try {
      const transition = document.startViewTransition(() => {
        // Do not override a different navigation that occurred before capture.
        if (location.href !== from) return;
        flushSync(() => navigate(to));
        const detail = document.querySelector(".project-detail-page");

        if (detail) shared.forEach((part) => mark(detail, part));
      });
      // A skipped snapshot must still allow navigation and clear the markers.
      void transition.ready.catch(() => {});
      void transition.finished.then(cleanup, cleanup);
    } catch {
      cleanup();
      navigate(to);
    }
  }

  return <Link {...props} to={to} onClick={openProject} />;
}
