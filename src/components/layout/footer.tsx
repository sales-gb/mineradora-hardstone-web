"use client";
import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/lib/lang-context";

export function Footer() {
  const t = useLang();

  const cols = [
    {
      h: t.foot.col1,
      items: [
        ["/sobre", t.nav.sobre],
        ["/operacoes", t.nav.operacoes],
        ["/dandara", t.nav.dandara],
      ],
    },
    {
      h: t.foot.col2,
      items: [
        ["/operacoes", t.nav.operacoes],
        ["/galeria", t.nav.galeria],
        ["/sustentabilidade", t.nav.sustentabilidade],
      ],
    },
    {
      h: t.foot.col3,
      items: [
        ["/investidores", t.nav.ir],
        ["/contato", t.nav.contato],
      ],
    },
    {
      h: t.foot.col4,
      items: [
        ["/privacidade", t.nav.privacidade],
        ["/termos", t.nav.termos],
        ["/compliance", t.nav.compliance],
        ["/lgpd", t.nav.lgpd],
      ],
    },
  ];

  return (
    <footer className="ft">
      <div className="container">
        <div className="ft__big">{t.foot.bigWord}</div>
        <div className="ft__grid">
          <div className="ft__brand">
            <Image src="/logo-marca.png" alt="Hardstone" width={56} height={56} />
            <div style={{ marginTop: 18 }}>{t.foot.brand}</div>
            <div className="ft__socials">
              <a
                className="ft__soc"
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Zm.02 6.5h0c.55 0 1 .45 1 1v9.5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1h2Zm6 0h2a1 1 0 0 1 1 1v1.05c.7-1.05 1.85-1.55 3.15-1.55 2.6 0 4.85 1.6 4.85 5.05V20.5a1 1 0 0 1-1 1H19a1 1 0 0 1-1-1v-4.4c0-1.45-.55-2.2-1.7-2.2-1.25 0-1.8.8-1.8 2.2v4.4a1 1 0 0 1-1 1H11a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1Z" />
                </svg>
              </a>
              <a
                className="ft__soc"
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                className="ft__soc"
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M21.6 7.2c-.23-.86-.9-1.53-1.76-1.76C18.28 5 12 5 12 5s-6.28 0-7.84.44c-.86.23-1.53.9-1.76 1.76C2 8.76 2 12 2 12s0 3.24.4 4.8c.23.86.9 1.53 1.76 1.76C5.72 19 12 19 12 19s6.28 0 7.84-.44a2.49 2.49 0 0 0 1.76-1.76C22 15.24 22 12 22 12s0-3.24-.4-4.8ZM10 15.5v-7l5.5 3.5L10 15.5Z" />
                </svg>
              </a>
            </div>
          </div>
          {cols.map((col) => (
            <div className="ft__col" key={col.h}>
              <h4>{col.h}</h4>
              <ul>
                {col.items.map(([href, name]) => (
                  <li key={href}>
                    <Link href={href}>{name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="ft__bot">
          <span>{t.foot.rights}</span>
          <span>ANM · IBAMA · Receita Federal · LBMA</span>
        </div>
      </div>
    </footer>
  );
}
