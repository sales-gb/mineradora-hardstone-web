"use client";
import { useLang } from "@/lib/lang-context";

function MtMark({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={Math.round(size * 0.62)} viewBox="0 0 100 62" fill="none" aria-hidden="true">
      <path d="M2 50 L 38 12 L 50 32 L 64 18 L 98 50" stroke="var(--hs-gold)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M30 50 L 38 22 L 46 50" stroke="var(--hs-gold)" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function ManifestoSection() {
  const t = useLang();
  return (
    <section className="section">
      <div className="container">
        <div className="intro">
          <div className="reveal">
            <div className="eyebrow">
              <span className="dot" />
              {t.intro.eyebrow}
            </div>
            <div className="intro__sig" style={{ marginTop: 32 }}>
              <MtMark size={48} />
              <span>{t.intro.sigName}</span>
              <span style={{ color: "var(--hs-gold)" }}>{t.intro.sigRole}</span>
            </div>
          </div>
          <p className="intro__copy reveal" data-delay="1">
            {t.intro.copyA} <em>{t.intro.copyB}</em>{t.intro.copyC}
          </p>
        </div>
      </div>
    </section>
  );
}
