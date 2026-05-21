"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils/cn";

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

interface TimelineItem {
  year: string;
  title: string;
  body: string;
  isFuture?: boolean;
}

const TIMELINE: TimelineItem[] = [
  {
    year: "2011",
    title: "Primeira concessão · Vale do Araguaia",
    body: "Escritório de 32 m² em Cuiabá. Dois sócios, equipe de seis pessoas e a primeira área de lavra em Mato Grosso.",
  },
  {
    year: "2014",
    title: "Expansão para Goiás e Tocantins",
    body: "Aquisição de concessões em Crixás (GO) e Almas (TO). Equipe chega a 80 colaboradores e inicia custódia centralizada.",
  },
  {
    year: "2017",
    title: "Fundição própria · Projeto Dandara",
    body: "Inauguração da fundição em Cuiabá e criação do Projeto Dandara.",
  },
  {
    year: "2019",
    title: "Acreditação ISO 17025",
    body: "Laboratório analítico recebe acreditação ISO 17025 pelo INMETRO. Resultados com validade internacional.",
  },
  {
    year: "2023",
    title: "Blockchain do furo à barra",
    body: "Primeira mineradora brasileira de médio porte a implementar rastreabilidade blockchain ponta a ponta.",
  },
  {
    year: "2026",
    title: "LBMA Good Delivery · auditoria final",
    body: "Credencial máxima do mercado internacional de ouro físico em auditoria final.",
    isFuture: true,
  },
];

function TimelineEntry({
  item,
  index,
  isLast,
}: {
  item: TimelineItem;
  index: number;
  isLast: boolean;
}) {
  return (
    <motion.div
      className="relative grid grid-cols-[80px_1fr] md:grid-cols-[120px_1fr] gap-6 md:gap-10"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.85, delay: index * 0.08, ease: EASE }}
    >
      {/* Year column */}
      <div className="flex flex-col items-end pt-1">
        <span
          className={cn(
            "font-serif font-normal leading-none tracking-[-0.02em]",
            item.isFuture
              ? "text-[var(--hs-ink-soft)]"
              : "text-[var(--hs-gold)]",
          )}
          style={{ fontSize: "clamp(1.1rem, 2vw, 1.5rem)" }}
        >
          {item.year}
        </span>
      </div>

      {/* Line + content column */}
      <div className="relative pl-6 pb-12">
        {/* Vertical connector line */}
        {!isLast && (
          <div
            className="absolute left-0 top-2 bottom-0 w-px bg-[var(--hs-line-strong)]"
            aria-hidden="true"
          />
        )}

        {/* Dot on the line */}
        <div
          className={cn(
            "absolute left-0 top-[0.45rem] -translate-x-[calc(50%-0.5px)]",
            "w-2 h-2 rounded-full",
            item.isFuture
              ? "border border-[var(--hs-line-strong)] bg-[var(--hs-cream)]"
              : "bg-[var(--hs-gold)]",
          )}
          aria-hidden="true"
        />

        <h3
          className={cn(
            "font-serif font-normal",
            "text-[var(--hs-green)]",
            "leading-[1.2] tracking-[-0.02em]",
            "mb-3",
            item.isFuture && "opacity-60",
          )}
          style={{ fontSize: "clamp(1rem, 1.8vw, 1.3rem)" }}
        >
          {item.title}
          {item.isFuture && (
            <span className="ml-2 text-[0.6rem] tracking-[0.2em] uppercase font-sans text-[var(--hs-ink-soft)] align-middle">
              em curso
            </span>
          )}
        </h3>

        <p
          className={cn(
            "font-sans text-sm leading-[1.7]",
            "text-[var(--hs-ink-soft)]",
            "max-w-[55ch]",
            item.isFuture && "opacity-60",
          )}
        >
          {item.body}
        </p>
      </div>
    </motion.div>
  );
}

export function TimelineSection() {
  return (
    <section
      className={cn(
        "relative z-[2]",
        "w-full py-32 md:py-48",
        "bg-[var(--hs-cream)]",
        "border-y border-[var(--hs-line)]",
      )}
      aria-label="Linha do tempo"
    >
      <Container>
        {/* Header */}
        <div className="mb-16 md:mb-24">
          <motion.span
            className="block mb-5 text-[0.65rem] tracking-[0.25em] uppercase font-sans text-[var(--hs-ink-soft)]"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            Linha do tempo
          </motion.span>

          <motion.h2
            className={cn(
              "font-serif font-normal",
              "text-[var(--hs-green)]",
              "leading-[1.12] tracking-[-0.03em]",
              "max-w-[20ch]",
            )}
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
          >
            Linha do tempo, quinze anos.
          </motion.h2>
        </div>

        {/* Timeline entries */}
        <div className="max-w-[720px]">
          {TIMELINE.map((item, i) => (
            <TimelineEntry
              key={item.year}
              item={item}
              index={i}
              isLast={i === TIMELINE.length - 1}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
