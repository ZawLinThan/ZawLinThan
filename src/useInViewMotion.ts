import { useEffect, useRef } from "react";

/** Plays a decorative animation once when the element becomes visible. */
export function useInViewMotion<T extends Element>(
  duration: number,
  enabled = true,
) {
  const ref = useRef<T>(null);
  const played = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!enabled || !element || played.current) return;

    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    if (!motion.matches || typeof IntersectionObserver === "undefined") return;

    let timer: number | undefined;
    let active = true;
    const observer = new IntersectionObserver(
      (entries) => {
        if (
          !active ||
          played.current ||
          !motion.matches ||
          !entries.some((entry) => entry.intersectionRatio >= 0.3)
        ) {
          return;
        }
        played.current = true;
        observer.disconnect();
        element.setAttribute("data-motion-active", "");
        timer = window.setTimeout(stop, duration);
      },
      { threshold: 0.3 },
    );

    function stop() {
      active = false;
      observer.disconnect();
      window.clearTimeout(timer);
      element?.removeAttribute("data-motion-active");
    }

    observer.observe(element);
    motion.addEventListener("change", stop);

    return () => {
      stop();
      motion.removeEventListener("change", stop);
    };
  }, [duration, enabled]);

  return ref;
}
