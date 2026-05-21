import Link from "next/link";
import { Footer } from "@/components/layout/footer";

interface LegalSection {
  h: string;
  p: string[];
}

interface LegalPageProps {
  num: string;
  eyebrow: string;
  title: string;
  em: string;
  lede: string;
  sections: LegalSection[];
}

export function LegalPage({ num, eyebrow, title, em, lede, sections }: LegalPageProps) {
  return (
    <main className="page" data-ready="1">
      <div className="legal">
        <div className="container">
          <Link href="/" className="ph__back" style={{ position: "static", display: "inline-flex", marginBottom: 32, color: "var(--hs-ink-soft)" }}>
            Voltar ao início
          </Link>
          <div className="legal__hd">
            <div>
              <div className="eyebrow">
                <span className="dot" />— {num} · {eyebrow}
              </div>
              <h1 className="display h2">{title} <em>{em}</em></h1>
            </div>
            <div className="reveal">
              <p className="lede">{lede}</p>
              <p className="mono" style={{ marginTop: 24, color: "var(--hs-ink-soft)" }}>
                Atualizado · 10 de maio de 2026
              </p>
            </div>
          </div>
          <div className="legal__body">
            <aside className="legal__toc">
              {sections.map((s, i) => (
                <a key={i} href={"#sec-" + i}>
                  {String(i + 1).padStart(2, "0")} · {s.h}
                </a>
              ))}
            </aside>
            <div className="reveal">
              {sections.map((s, i) => (
                <div className="legal__sec" key={i} id={"sec-" + i}>
                  <h2>{s.h}</h2>
                  {s.p.map((para, j) => <p key={j}>{para}</p>)}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
