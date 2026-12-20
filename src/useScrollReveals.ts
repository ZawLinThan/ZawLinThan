import { useLayoutEffect, useRef } from "react";

export function useScrollReveals() {
  const page = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    if (!motion.matches || typeof IntersectionObserver === "undefined") return;

    const targets = page.current!.querySelectorAll<HTMLElement>(
      ".work-list > article, :scope > .block-section:not(#projects)",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        let index = 0;
        for (const entry of entries) {
          if (entry.intersectionRatio < 0.15) continue;
          const item = entry.target as HTMLElement;
          observer.unobserve(item);
          item.style.setProperty("--stagger", Math.min(index++, 3) * 60 + "ms");
          item.classList.replace("reveal-pending", "reveal-in");
        }
      },
      { threshold: 0.15 },
    );

    // Never hide content that already painted while the app was loading.
    const pending = Array.from(targets).filter((item) => {
      const box = item.getBoundingClientRect();
      return box.top >= innerHeight && box.height * 0.15 <= innerHeight;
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
