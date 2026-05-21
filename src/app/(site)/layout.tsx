"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Cursor } from "@/components/layout/cursor";
import { Preloader } from "@/components/layout/preloader";
import { Header } from "@/components/layout/header";
import { FullMenu } from "@/components/layout/full-menu";
import { i18n, type Lang } from "@/lib/i18n";
import { LangProvider } from "@/lib/lang-context";

const DARK_HERO_PATHS = ["/sobre", "/galeria", "/sustentabilidade", "/operacoes", "/investidores", "/contato"];

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState<Lang>("pt");
  const isDarkHeroPage = pathname === "/" || DARK_HERO_PATHS.includes(pathname);
  const [overVideo, setOverVideo] = useState(isDarkHeroPage);
  const [scrolled, setScrolled] = useState(false);
  const [curtain, setCurtain] = useState<"in" | "out" | null>(null);

  const t = i18n[lang];

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Global scroll tracker for header blur state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track whether header is over a dark hero section
  useEffect(() => {
    if (pathname === "/") {
      // Home: hero is sticky, use scrollY relative to viewport height to detect when sections cover it
      const onScroll = () => setOverVideo(window.scrollY < window.innerHeight * 0.85);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }
    if (DARK_HERO_PATHS.includes(pathname)) {
      // Sub-pages with dark full-viewport hero: track scroll past 85vh
      const onScroll = () => setOverVideo(window.scrollY < window.innerHeight * 0.85);
      onScroll(); // apply immediately on mount/route-change
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }
    // Legal / light pages
    setOverVideo(false);
  }, [pathname]);

  // Page transition curtain
  const prevPathRef = { current: pathname };
  useEffect(() => {
    if (prevPathRef.current !== pathname) {
      setCurtain("out");
      const id = setTimeout(() => setCurtain(null), 700);
      return () => clearTimeout(id);
    }
  }, [pathname]);

  // Global reveal observer — adds .in to .reveal and .lineClip on viewport entry
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    const observe = () => {
      document.querySelectorAll(".reveal:not(.in), .lineClip:not(.in)").forEach((el) => io.observe(el));
    };
    observe();
    // Re-scan after a short delay for client-rendered content
    const id = setTimeout(observe, 400);
    return () => { io.disconnect(); clearTimeout(id); };
  }, [pathname]);

  return (
    <>
      <Preloader />
      <Cursor />
      <Header
        t={t}
        menuOpen={menuOpen}
        overVideo={overVideo}
        scrolled={scrolled}
        onBurger={() => setMenuOpen((v) => !v)}
      />
      <FullMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        t={t}
        lang={lang}
        setLang={setLang}
      />
      {curtain && (
        <div
          className="curtain"
          data-in={curtain === "in" ? "1" : "0"}
          data-out={curtain === "out" ? "1" : "0"}
        />
      )}
      <LangProvider lang={lang}>{children}</LangProvider>
    </>
  );
}
