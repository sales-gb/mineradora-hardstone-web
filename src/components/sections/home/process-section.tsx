"use client";
import Link from "next/link";
import { useLang } from "@/lib/lang-context";

export function ProcessSection() {
  const t = useLang();
  return (
    <section className="section">
      <div className="container">
        <div className="sec-hd">
          <div className="sec-hd__num reveal">— 01 / 04</div>
          <h2 className="display h2 reveal" data-delay="1">
            {t.ops.title} <em>{t.ops.titleEm}</em>
          </h2>
          <Link className="sec-hd__more reveal" href="/operacoes" data-delay="2">
            {t.ops.more}
          </Link>
        </div>
        <div className="ops">
          {t.ops.cards.map((c, i) => (
            <div className="op reveal" key={i} data-delay={i + 1}>
              <div className="op__img">
                <span className="mono">{c.img}</span>
              </div>
              <div className="op__num">{c.num}</div>
              <h3 className="op__title">
                {c.title.replace(c.em, "")}
                <em>{c.em}</em>
              </h3>
              <p className="op__copy">{c.copy}</p>
              <div className="op__meta">
                <span>{c.meta}</span>
                <b>{c.capacity}</b>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
