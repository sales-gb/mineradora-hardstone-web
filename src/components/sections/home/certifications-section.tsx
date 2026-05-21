"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useLang } from "@/lib/lang-context";

export function CertificationsSection() {
  const t = useLang();
  const [active, setActive] = useState(0);
  const [showing, setShowing] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    if (active === showing) return;
    setFade(false);
    const id = setTimeout(() => {
      setShowing(active);
      setFade(true);
    }, 220);
    return () => clearTimeout(id);
  }, [active, showing]);

  const cur = t.certs.items[showing] ?? t.certs.items[0];

  return (
    <section className="section" style={{ background: "var(--hs-cream-2)" }}>
      <div className="container">
        <div className="sec-hd">
          <div className="sec-hd__num reveal">— 03 / 04</div>
          <h2 className="display h2 reveal" data-delay="1">
            {t.certs.title}<em>{t.certs.titleEm}</em>
          </h2>
          <Link className="sec-hd__more reveal" href="/sustentabilidade" data-delay="2">
            {t.certs.more}
          </Link>
        </div>
        <div className="certs">
          <div
            className="cert-list"
          >
            {t.certs.items.map((c, i) => (
              <div
                className={"cert " + (showing === i ? "cert--active" : "")}
                key={i}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                tabIndex={0}
              >
                <div className="cert__code">{c.code}</div>
                <div className="cert__name">
                  {c.name.replace(c.em, "")}<em>{c.em}</em>
                </div>
                <div className="cert__year">{c.year}</div>
              </div>
            ))}
          </div>
          <div className="cert-aside reveal" data-delay="2">
            <div className={"cert-aside__copy " + (fade ? "in" : "")}>
              <div className="cert-aside__code">{cur.code}</div>
              <p className="lede">{cur.desc}</p>
            </div>
            <div className="cert-aside__hint mono">
              — {String(showing + 1).padStart(2, "0")} / {String(t.certs.items.length).padStart(2, "0")}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
