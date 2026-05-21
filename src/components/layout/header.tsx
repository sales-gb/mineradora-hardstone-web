"use client";
import Image from "next/image";
import Link from "next/link";
import type { Translations } from "@/lib/i18n";

interface HeaderProps {
  t: Translations;
  menuOpen: boolean;
  overVideo: boolean;
  scrolled: boolean;
  onBurger: () => void;
}

export function Header({ t, menuOpen, overVideo, scrolled, onBurger }: HeaderProps) {
  const cls = [
    "hd",
    overVideo ? "hd--over-video" : "",
    !overVideo && scrolled ? "hd--scrolled" : "",
  ].filter(Boolean).join(" ");
  return (
    <header className={cls}>
      <Link href="/" className="hd__logo">
        <Image
          className="hd__logoMark"
          src="/logo-marca.png"
          alt="Hardstone"
          width={38}
          height={38}
          priority
        />
        <div className="hd__logoWord">
          Hardstone
          <small>{t.common.since}</small>
        </div>
      </Link>
      <div className="hd__nav">
        <Link href="/investidores" className="hd__cta">
          {t.hero.cta}
        </Link>
        <button
          className="burger"
          data-open={menuOpen ? "1" : "0"}
          onClick={onBurger}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
