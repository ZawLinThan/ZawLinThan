import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import VersionNotice from "./VersionNotice";
const SiteLayout = () => {
  const { pathname, hash, key } = useLocation();
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView({
        block: hash === "#terminal" ? "center" : "start",
      });
      target.focus({ preventScroll: true });
      return;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    main.current?.focus({ preventScroll: true });
  }, [pathname, hash, key]);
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
};

export default SiteLayout;
