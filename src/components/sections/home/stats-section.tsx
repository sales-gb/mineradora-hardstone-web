"use client";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/lang-context";

function Counter({ to, suffix = "", duration = 1600 }: { to: number; suffix?: string; duration?: number }) {
  const [v, setV] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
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

  return (
    <span ref={ref}>
      {v}
      <small style={{ display: "inline" }}>{suffix}</small>
    </span>
  );
}

export function StatsSection() {
  const t = useLang();
  const entries = [
    t.stats.a,
    t.stats.b,
    t.stats.c,
    t.stats.d,
  ] as const;

  return (
    <section className="section--tight">
      <div className="container">
        <div className="stats reveal">
          {entries.map((s, i) => (
            <div className="stat" key={i}>
              <div className="stat__num">
                <Counter to={s.n} suffix={s.suffix} />
              </div>
              <div className="stat__lbl">{s.lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
