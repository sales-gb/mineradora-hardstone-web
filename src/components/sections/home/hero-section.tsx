"use client";
import { useEffect, useRef } from "react";
import { useLang } from "@/lib/lang-context";

export function HeroSection({ goldSpot = "$ 3.018,40" }: { goldSpot?: string }) {
  const t = useLang();
  const videoWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = videoWrapRef.current;
    if (!wrap) return;
    const hero = wrap.closest(".hero") as HTMLElement | null;
    if (!hero) return;

    const onScroll = () => {
      const heroH = hero.offsetHeight || window.innerHeight;
      const progress = Math.min(1, window.scrollY / (heroH * 0.55));
      // Smooth cubic ease-out for luxury feel
      const eased = 1 - Math.pow(1 - progress, 3);
      wrap.style.opacity = String(1 - eased);
      wrap.style.transform = `scale(${1 + eased * 0.04})`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="hero">
      <div className="hero__bg" />
      <div className="hero__video" ref={videoWrapRef} style={{ willChange: "opacity, transform" }}>
        <video src="/videos/hero.mp4" autoPlay muted loop playsInline aria-hidden="true" />
      </div>
      <div className="hero__grain" />

      <div className="hero__live">
        <span className="dot" />
        <span>{t.common.live}</span>
        <b>{goldSpot}</b>
      </div>

      <div className="container">
        <div className="hero__grid">
          <div>
            <div className="hero__eyebrow reveal">{t.hero.eyebrow}</div>
            <h1 className="hero__title display h1">
              <span className="lineClip">
                <span>
                  {t.hero.titleA} <em>{t.hero.titleB}</em>
                </span>
              </span>
              <span className="lineClip">
                <span>{t.hero.titleC}</span>
              </span>
            </h1>
            <div className="hero__meta">
              <p className="hero__lede reveal" data-delay="3">
                {t.hero.lede}
              </p>
              <div className="hero__index reveal" data-delay="4">
                <b>{t.hero.indexLbl}</b>
                <span>{t.hero.index1}</span>
                <span>{t.hero.index2}</span>
              </div>
            </div>
          </div>
          <div />
        </div>
      </div>

      <div className="hero__scroll">
        <span>{t.common.scroll}</span>
      </div>
    </section>
  );
}
