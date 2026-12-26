import { useLayoutEffect, useRef } from "react";

export function useScrollReveals() {
  const page = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    if (!motion.matches || typeof IntersectionObserver === "undefined") return;

    // Modern browsers scrub both directions in CSS. Keep a timed entrance elsewhere.
    if (
      CSS.supports("animation-timeline: view(block 80px 0px)") &&
      CSS.supports("animation-range: cover 0% cover min(24svh, 210px)")
    )
      return;

    const targets = page.current!.querySelectorAll<HTMLElement>(
      ".intro > div:first-child > *, .map-panel, .work-list > article, .block-section > :not(.work-list, .career-list), .career-list > li",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        let index = 0;
        for (const entry of entries) {
          if (entry.intersectionRatio < 0.08) continue;
          const item = entry.target as HTMLElement;
          observer.unobserve(item);
          item.style.setProperty("--stagger", Math.min(index++, 3) * 60 + "ms");
          item.classList.replace("reveal-pending", "reveal-in");
        }
      },
      { threshold: 0.08 },
    );

    // Never hide content that already painted while the app was loading.
    const pending = Array.from(targets).filter((item) => {
      const box = item.getBoundingClientRect();
      return box.top >= innerHeight && box.height * 0.08 <= innerHeight;
    });
    function clear(item: HTMLElement) {
      observer.unobserve(item);
      item.classList.remove("reveal-pending", "reveal-in");
      item.style.removeProperty("--stagger");
    }
    function finish(event: Event) {
      if (event.type === "focusin" || event.target === event.currentTarget)
        clear(event.currentTarget as HTMLElement);
    }
    for (const item of pending) {
      item.classList.add("reveal-pending");
      item.addEventListener("focusin", finish);
      item.addEventListener("animationend", finish);
      observer.observe(item);
    }
    function cleanup() {
      observer.disconnect();
      for (const item of pending) {
        clear(item);
        item.removeEventListener("focusin", finish);
        item.removeEventListener("animationend", finish);
      }
      motion.removeEventListener("change", cleanup);
    }
    motion.addEventListener("change", cleanup);
    return cleanup;
  }, []);
  return page;
}
