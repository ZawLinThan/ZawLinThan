import { useLayoutEffect, useRef } from "react";
import { Outlet, useLocation, useNavigationType } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import VersionNotice from "./VersionNotice";

export default function SiteLayout() {
  const { pathname, hash, key } = useLocation();
  const action = useNavigationType();
  const main = useRef<HTMLElement>(null);
  const positions = useRef(new Map<string, number>());
  useLayoutEffect(() => {
    const old = history.scrollRestoration;
    history.scrollRestoration = "manual";
    return () => {
      history.scrollRestoration = old;
    };
  }, []);
  useLayoutEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) {
      const smooth =
        action === "PUSH" &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({
        block: hash === "#terminal" ? "center" : "start",
        behavior: smooth ? "smooth" : "instant",
      });
      target.focus({ preventScroll: true });
      return;
    }

    // Anchor history follows the section, even when responsive reflow moves it.
    // Pages without a fragment return to the last reading position.
    const saved = action === "POP" ? positions.current.get(key) : undefined;
    window.scrollTo({ top: saved ?? 0, behavior: "instant" });
    main.current?.focus({ preventScroll: true });
    const remember = () => positions.current.set(key, window.scrollY);
    window.addEventListener("scroll", remember, { passive: true });
    return () => window.removeEventListener("scroll", remember);
  }, [pathname, hash, key, action]);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" ref={main} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <VersionNotice />
    </>
  );
}
