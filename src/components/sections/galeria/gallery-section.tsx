"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  title: string;
  desc: string;
  location: string;
  year: string;
  category: "lavra" | "logistica" | "all";
  imgWidth: number;
  imgHeight: number;
}

const IMAGES: GalleryImage[] = [
  {
    src: "/images/drone-carregamento.webp",
    alt: "Vista aérea de carregamento na operação Hardstone",
    caption: "Vista aérea · Carregamento",
    title: "Carregamento aéreo",
    desc: "Vista tomada por drone durante operação de carregamento de terra na frente de lavra em Mato Grosso. Capacidade de 81 toneladas anuais.",
    location: "Mato Grosso",
    year: "2026",
    category: "logistica",
    imgWidth: 1200,
    imgHeight: 800,
  },
  {
    src: "/images/maquinas-por-do-sol-1.webp",
    alt: "Máquinas ao pôr do sol na frente de lavra",
    caption: "Frente de lavra · Pôr do sol",
    title: "Frente de lavra ao entardecer",
    desc: "Equipamentos de grande porte ao final de um turno produtivo. A operação funciona em ciclos contínuos, com equipe própria de manutenção.",
    location: "Mato Grosso",
    year: "2025",
    category: "lavra",
    imgWidth: 900,
    imgHeight: 1200,
  },
  {
    src: "/images/maquinas-por-do-sol-2.webp",
    alt: "Maquinário Hardstone em operação",
    caption: "Maquinário · Operação",
    title: "Maquinário em operação",
    desc: "Frota própria de equipamentos pesados, mantida e operada pela equipe Hardstone. Zero terceirização no núcleo de extração.",
    location: "Pará",
    year: "2025",
    category: "lavra",
    imgWidth: 1200,
    imgHeight: 900,
  },
  {
    src: "/images/mineradora-1.webp",
    alt: "Operação Hardstone 2026",
    caption: "Operação · 2026",
    title: "Operação principal",
    desc: "Visão geral da operação integrada da Hardstone. Da perfuração à fundição, toda a cadeia de custódia é rastreada em blockchain.",
    location: "Cuiabá, MT",
    year: "2026",
    category: "lavra",
    imgWidth: 800,
    imgHeight: 1100,
  },
  {
    src: "/images/mineradora-2.webp",
    alt: "Frente de lavra em Mato Grosso",
    caption: "Lavra · Mato Grosso",
    title: "Frente de lavra principal",
    desc: "Uma das 12 frentes ativas da Hardstone, operando em turno contínuo. Pureza certificada de .9995 a partir desta etapa.",
    location: "Mato Grosso",
    year: "2026",
    category: "lavra",
    imgWidth: 1200,
    imgHeight: 680,
  },
];

type FilterKey = "all" | "lavra" | "logistica";

function galCountClass(n: number) {
  return n <= 5 ? `gal--${n}` : "";
}

function getSizes(index: number, total: number) {
  if (index === 0 && total >= 4) return "(max-width: 600px) 100vw, (max-width: 1000px) 100vw, 66vw";
  if (index === 3 && total === 4) return "100vw";
  return "(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw";
}

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "Tudo" },
  { key: "lavra", label: "Lavra & Frentes" },
  { key: "logistica", label: "Logística" },
];

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [drawerIndex, setDrawerIndex] = useState<number | null>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const filtered =
    activeFilter === "all"
      ? IMAGES
      : IMAGES.filter((img) => img.category === activeFilter);

  const openDrawer = (index: number) => setDrawerIndex(index);
  const closeDrawer = () => setDrawerIndex(null);

  // Close drawer on Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const active = drawerIndex !== null ? filtered[drawerIndex] : null;

  return (
    <>
      <section
        className="section"
        style={{ background: "var(--hs-cream)" }}
        aria-label="Galeria de imagens"
      >
        <div className="container">
          {/* Section header */}
          <div className="gal__head">
            <div>
              <div className="sec-hd__num reveal">— 01 / 01</div>
              <h2 className="display h3 reveal" data-delay="1" style={{ marginTop: 12 }}>
                Da rocha à barra,{" "}
                <em className="gold">fotografado.</em>
              </h2>
            </div>
            <div className="gal__filters reveal" data-delay="2">
              {FILTERS.map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setActiveFilter(key)}
                  className="gal__filter"
                  aria-pressed={activeFilter === key}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Masonry */}
          <div className={`gal ${galCountClass(filtered.length)}`} role="list" aria-label="Imagens da galeria">
            {filtered.map((img, index) => (
              <div
                key={img.src}
                className="gal__item"
                role="listitem"
                onClick={() => openDrawer(index)}
                aria-label={`Ver detalhes: ${img.title}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.imgWidth}
                  height={img.imgHeight}
                  sizes={getSizes(index, filtered.length)}
                />
                <div className="gal__overlay" aria-hidden="true">
                  <div className="gal__caption">
                    <b>{img.title}</b>
                    {img.location}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="mono reveal" style={{ marginTop: 40 }}>
            Mais fotos disponíveis mediante solicitação.
          </p>
        </div>
      </section>

      {/* Drawer */}
      <div
        className="drw"
        data-open={drawerIndex !== null ? "1" : "0"}
        role="dialog"
        aria-modal="true"
        aria-label="Detalhes da imagem"
      >
        {/* backdrop */}
        <div className="drw__bg" onClick={closeDrawer} aria-hidden="true" />

        <div className="drw__panel" ref={drawerRef}>
          {active && (
            <>
              <div className="drw__img">
                <Image
                  src={active.src}
                  alt={active.alt}
                  fill
                  className="object-cover"
                  sizes="520px"
                  priority
                />
              </div>

              <button
                className="drw__close"
                onClick={closeDrawer}
                aria-label="Fechar"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>

              <div className="drw__body">
                <div className="drw__cat">
                  {active.category === "lavra" ? "Lavra & Frentes" : "Logística"}
                </div>
                <h3 className="drw__title">{active.title}</h3>
                <p className="drw__desc">{active.desc}</p>

                <div className="drw__meta">
                  <div className="drw__meta-row">
                    <span>Localização</span>
                    <b>{active.location}</b>
                  </div>
                  <div className="drw__meta-row">
                    <span>Ano</span>
                    <b>{active.year}</b>
                  </div>
                  <div className="drw__meta-row">
                    <span>Categoria</span>
                    <b>{active.category === "lavra" ? "Lavra & Frentes" : "Logística"}</b>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
