import ControlHint from "./ControlHint";
import { useId, useRef, useSyncExternalStore, type MouseEvent } from "react";
import { flushSync } from "react-dom";

function subscribeTheme(update: () => void) {
  const observer = new MutationObserver(update);
  observer.observe(document.documentElement, {
    attributeFilter: ["data-cream"],
  });
  return () => observer.disconnect();
}

const ThemeToggle = () => {
  const maskId = useId();
  const reveal = useRef<ViewTransition | null>(null);
  const cream = useSyncExternalStore(
    subscribeTheme,
    () => document.documentElement.hasAttribute("data-cream"),
    () => true,
  );

  const switchTheme = () => {
    const next = document.documentElement.toggleAttribute("data-cream");
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute(
        "content",
        getComputedStyle(document.documentElement)
          .getPropertyValue("--background")
          .trim(),
      );

    try {
      localStorage.setItem("portfolio-theme", next ? "cream" : "dark");
    } catch {
      // The toggle still works when storage is unavailable.
    }
  };

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;

    if (
      !document.startViewTransition ||
      root.hasAttribute("data-project-navigation") ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      switchTheme();
      return;
    }

    const { left, top, width, height } =
      event.currentTarget.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.ceil(
      Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)),
    );
    reveal.current?.skipTransition();
    root.style.setProperty("--wipe-origin", `${x}px ${y}px`);
    root.style.setProperty("--wipe-radius", `${radius}px`);
    root.dataset.themeReveal =
      typeof CSS.registerProperty === "function" &&
      CSS.supports("mask-image", "radial-gradient(circle, black, transparent)")
        ? "soft"
        : "hard";

    const clear = () => {
      delete root.dataset.themeReveal;
      root.style.removeProperty("--wipe-origin");
      root.style.removeProperty("--wipe-radius");
    };

    try {
      const transition = document.startViewTransition(() =>
        flushSync(switchTheme),
      );
      reveal.current = transition;

      const finish = () => {
        // An earlier, interrupted reveal must not clear the newer one's mask.
        if (reveal.current !== transition) return;
        reveal.current = null;
        clear();
      };

      void transition.ready.catch(() => {});
      void transition.finished.then(finish, finish);
    } catch {
      reveal.current = null;
      clear();
      switchTheme();
    }
  };

  return (
    <ControlHint>
      <button
        type="button"
        className="theme-toggle"
        aria-label={cream ? "Switch to dark mode" : "Switch to light mode"}
        onClick={toggle}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <defs>
            <mask
              id={maskId}
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="24"
              height="24"
              stroke="none"
            >
              <rect width="24" height="24" fill="white" />
              <circle
                className="moon-cutout"
                cx="16"
                cy="8"
                r="8"
                fill="black"
              />
            </mask>
          </defs>
          <circle
            className="theme-disc"
            cx="12"
            cy="12"
            r="8.5"
            fill="currentColor"
            mask={`url(#${maskId})`}
          />
          <path
            className="sun-rays"
            d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"
          />
        </svg>
      </button>
    </ControlHint>
  );
};

export default ThemeToggle;
