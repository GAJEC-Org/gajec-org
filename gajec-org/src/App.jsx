import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Members from "./components/Members/Members";
import Works from "./components/Works/Works";
import Awards from "./components/Awards/Awards";
import Certifications from "./components/Certifications/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CodeFab from "./components/CodeFab";
import CertificatePage from "./pages/CertificatePage";
import CertificateSearch from "./pages/CertificateSearch";
import CodeWithUs from "./pages/CodeWithUs";
import useScrollPosition from "./hooks/useScrollPosition";
import {
  SECTION_IDS,
  scrollToSection,
  sectionFromPath,
  sectionPath,
} from "./lib/sections";

// Pages outside the one-page home. nginx serves index.html for these paths.
const route = (path) => {
  const cert = path.match(/^\/certificate\/([^/]+)\/?$/);
  if (cert) return { page: "certificate", id: cert[1] };
  if (/^\/certificates\/?$/.test(path)) return { page: "certificates" };
  if (/^\/code-with-us\/?$/.test(path)) return { page: "code-with-us" };
  return { page: "home" };
};

const upgradeHashUrl = () => {
  const id = decodeURIComponent(window.location.hash.slice(1));
  if (window.location.pathname === "/" && (id === "top" || SECTION_IDS.includes(id))) {
    window.history.replaceState(null, "", sectionPath(id === "top" ? "" : id));
  }
};

const App = () => {
  const [current] = useState(() => {
    upgradeHashUrl();
    return route(window.location.pathname);
  });
  const home = current.page === "home";
  const { scrollY, activeId } = useScrollPosition(home ? SECTION_IDS : []);

  useEffect(() => {
    const id = home ? sectionFromPath(window.location.pathname) : null;
    if (!id) return undefined;

    const go = () => scrollToSection(id);
    const raf = requestAnimationFrame(go);
    let userScrolled = false;
    const onUserScroll = () => {
      userScrolled = true;
    };
    const onLoad = () => {
      const el = document.getElementById(id);
      if (!userScrolled && el) {
        const offset = parseFloat(getComputedStyle(el).scrollMarginTop || 0);
        if (Math.abs(el.getBoundingClientRect().top - offset) > 4) go();
      }
    };
    window.addEventListener("wheel", onUserScroll, { passive: true, once: true });
    window.addEventListener("touchmove", onUserScroll, { passive: true, once: true });
    window.addEventListener("keydown", onUserScroll, { once: true });
    if (document.readyState === "complete") requestAnimationFrame(onLoad);
    else window.addEventListener("load", onLoad, { once: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", onLoad);
      window.removeEventListener("wheel", onUserScroll);
      window.removeEventListener("touchmove", onUserScroll);
      window.removeEventListener("keydown", onUserScroll);
    };
  }, [home]);

  useEffect(() => {
    if (!home) return undefined;

    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest("a[href]");
      if (!link || link.target === "_blank" || link.origin !== window.location.origin) return;
      const id = sectionFromPath(link.pathname);
      if (id === null) return;

      e.preventDefault();
      if (link.pathname !== window.location.pathname) {
        window.history.pushState(null, "", sectionPath(id));
      }
      scrollToSection(id);
    };
    const onPopState = () => {
      const id = sectionFromPath(window.location.pathname);
      if (id !== null) scrollToSection(id);
      else window.location.reload();
    };

    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPopState);
    };
  }, [home]);

  return (
    <>
      <Navbar
        scrollY={scrollY}
        activeId={home ? activeId : current.page}
      />
      <main>
        {current.page === "certificate" && <CertificatePage id={current.id} />}
        {current.page === "certificates" && <CertificateSearch />}
        {current.page === "code-with-us" && <CodeWithUs />}
        {home && (
          <>
            <Hero />
            <About />
            <Members />
            <Works />
            <Awards />
            <Certifications />
            <Contact />
          </>
        )}
      </main>
      <Footer />
      {current.page !== "code-with-us" && <CodeFab />}
    </>
  );
};

export default App;
