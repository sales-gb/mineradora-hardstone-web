"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLang } from "@/lib/lang-context";

function Counter({ to, duration = 1600 }: { to: number; duration?: number }) {
  const [v, setV] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started.current) {
            started.current = true;
            const t0 = performance.now();
            const tick = (t: number) => {
              const p = Math.min(1, (t - t0) / duration);
              const eased = 1 - Math.pow(1 - p, 3);
              setV(Math.round(to * eased));
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);

  return <div ref={ref}>{v}</div>;
}

export function DandaraSection() {
  const t = useLang();
  return (
    <section className="dandara section">
      <div className="container">
        <div className="dan-grid">
          <div className="reveal">
            <div className="eyebrow">
              <span className="dot" />
              {t.dandara.eyebrow}
            </div>
            <h2 className="display h2" style={{ marginTop: 24 }}>
              {t.dandara.title}<em>{t.dandara.titleEm}</em>
            </h2>
            <p className="lede" style={{ marginTop: 28 }}>{t.dandara.lede}</p>
            <p className="body" style={{ marginTop: 18 }}>{t.dandara.body}</p>
            <Link
              href="/dandara"
              className="sec-hd__more"
              style={{ marginTop: 32, display: "inline-flex", color: "var(--hs-gold-2)" }}
            >
              {t.dandara.cta}
            </Link>
          </div>
          <div className="dan-img reveal" data-delay="2">
            <span className="mono">{t.dandara.img}</span>
          </div>
        </div>
        <div className="dan-stats reveal" data-delay="3">
          {t.dandara.stats.map((s, i) => (
            <div className="dan-stat" key={i}>
              <div className="dan-stat__n">
                <Counter to={s.n} />
              </div>
              <div className="dan-stat__l">{s.lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
