"use client";
import Link from "next/link";
import { useLang } from "@/lib/lang-context";

export function InvestorsSection() {
  const t = useLang();
  return (
    <section className="section">
      <div className="container">
        <div className="ir">
          <div className="reveal">
            <div className="eyebrow">
              <span className="dot" />
              {t.irCta.eyebrow}
            </div>
            <h2 className="display h2" style={{ marginTop: 24 }}>
              {t.irCta.title}<em>{t.irCta.titleEm}</em>{t.irCta.titleC}
            </h2>
          </div>
          <div className="reveal" data-delay="1">
            <p className="lede" style={{ marginBottom: 36 }}>{t.irCta.lede}</p>
            <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
              <Link href="/contato" className="ir__btn">
                <span>{t.irCta.primary}</span>
                <span className="arr" />
              </Link>
              <Link href="/investidores" className="ir__sec">
                {t.irCta.secondary}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
