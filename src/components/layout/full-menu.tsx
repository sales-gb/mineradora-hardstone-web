"use client";
import Link from "next/link";
import type { Lang, Translations } from "@/lib/i18n";

type MenuItem = [string, string];

interface FullMenuProps {
  open: boolean;
  onClose: () => void;
  t: Translations;
  lang: Lang;
  setLang: (l: Lang) => void;
}

export function FullMenu({ open, onClose, t, lang, setLang }: FullMenuProps) {
  const items: MenuItem[] = [
    ["/", t.nav.home],
    ["/sobre", t.nav.sobre],
    ["/operacoes", t.nav.operacoes],
    ["/galeria", t.nav.galeria],
    ["/investidores", t.nav.ir],
    ["/sustentabilidade", t.nav.sustentabilidade],
    ["/dandara", t.nav.dandara],
    ["/contato", t.nav.contato],
  ];

  return (
    <div className="menu" data-open={open ? "1" : "0"} aria-hidden={!open}>
      <div className="menu__panel" />
      <button className="menu__close" onClick={onClose} aria-label="Fechar menu">
        <span />
        <span />
        <em>FECHAR</em>
      </button>
      <div className="menu__inner">
        <ul className="menu__nav">
          {items.map(([href, name], i) => {
            const parts = name.split(" ");
            return (
              <li key={href} onClick={onClose}>
                <Link href={href} style={{ display: "contents" }}>
                  <span className="menu__nav-num">— {String(i + 1).padStart(2, "0")}</span>
                  <span className="menu__nav-name">
                    {parts.length > 1 ? (
                      <>{parts[0]} <em>{parts.slice(1).join(" ")}</em></>
                    ) : name}
                  </span>
                  <span className="menu__nav-arr">→</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="menu__side">
          <div>
            <div className="eyebrow" style={{ color: "rgba(240,208,128,0.7)", marginBottom: 18 }}>
              <span className="dot" />Contato Direto
            </div>
            <div className="menu__contact">
              Cuiabá · MT · Brasil<br />
              <a href="mailto:diretoria@hardstone.com.br">diretoria@hardstone.com.br</a><br />
              <a href="tel:+556530000000">+55 65 3000-0000</a>
            </div>
          </div>
          <div>
            <div className="eyebrow" style={{ color: "rgba(240,208,128,0.7)", marginBottom: 12 }}>
              Idioma
            </div>
            <div className="menu__lang">
              {(["pt", "en", "es"] as Lang[]).map((l) => (
                <button
                  key={l}
                  aria-pressed={lang === l}
                  onClick={() => setLang(l)}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <div className="menu__meta" style={{ marginTop: 28 }}>
              <span>Cuiabá · MT · Brasil</span>
              <span>ANM · IBAMA · Receita Federal</span>
              <span>© 2026 Hardstone Mineradora</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
