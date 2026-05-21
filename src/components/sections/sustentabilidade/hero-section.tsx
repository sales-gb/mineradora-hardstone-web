"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils/cn";
import { Container } from "@/components/ui/container";

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

const PILLS = [
  { code: "ISO 17025", detail: "Inmetro 2019" },
  { code: "LBMA", detail: "Em processo 2026" },
  { code: "IBAMA", detail: "Licença integral" },
  { code: "BLOCKCHAIN", detail: "Ledger 2023" },
];

export function HeroSection() {
  return (
    <section
      className="relative w-full h-dvh overflow-hidden flex items-end"
      aria-label="Sustentabilidade e certificações Hardstone"
    >
      {/* Background image */}
      <Image
        src="/images/drone-carregamento.webp"
        alt="Vista aérea da operação de lavra Hardstone"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      {/* Heavy overlay for legibility */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to bottom, oklch(0.13 0.025 145 / 0.55) 0%, oklch(0.13 0.025 145 / 0.75) 50%, oklch(0.13 0.025 145) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Content anchored to bottom */}
      <Container className="relative z-[2] pb-20 md:pb-28">
        <motion.span
          className={cn(
            "inline-block mb-8",
            "text-[0.65rem] tracking-[0.25em] uppercase font-sans",
            "text-[rgba(240,208,128,0.85)]",
            "border border-[rgba(240,208,128,0.35)]",
            "px-3 py-1 rounded-sm",
          )}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
        >
          Sustentabilidade &amp; Certificações
        </motion.span>

        <motion.h1
          className={cn(
            "font-serif font-normal",
            "text-[#fff]",
            "leading-[0.96] tracking-[-0.03em]",
            "max-w-[22ch]",
            "mb-8",
          )}
          style={{ fontSize: "clamp(2.8rem, 5.5vw, 5.5rem)" }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.2, ease: EASE }}
        >
          Sustentabilidade{" "}
          <em style={{ fontStyle: "italic", color: "var(--hs-gold-2)" }}>&amp; Certificações.</em>
        </motion.h1>

        <motion.p
          className={cn(
            "font-sans text-base md:text-lg leading-relaxed",
            "text-[rgba(255,255,255,0.72)]",
            "max-w-[62ch]",
            "mb-12",
          )}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
        >
          Não falamos em ESG genérico. Falamos em ISO 17025, LBMA Good
          Delivery, licenciamento integral IBAMA e blockchain do furo à barra.
        </motion.p>

        {/* Meta pills */}
        <motion.div
          className="flex flex-wrap gap-3"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
        >
          {PILLS.map(({ code, detail }) => (
            <div
              key={code}
              className={cn(
                "flex items-center gap-3",
                "border border-[rgba(240,208,128,0.22)]",
                "bg-[rgba(15,36,25,0.55)]",
                "px-4 py-2.5",
              )}
            >
              <span className="font-sans text-[0.6rem] tracking-[0.22em] uppercase text-[var(--hs-gold-2)]">
                {code}
              </span>
              <span
                aria-hidden="true"
                className="w-px h-3 bg-[rgba(240,208,128,0.28)]"
              />
              <span className="font-sans text-[0.6rem] tracking-[0.15em] uppercase text-[rgba(255,255,255,0.52)]">
                {detail}
              </span>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
