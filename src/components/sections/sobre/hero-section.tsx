"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils/cn";
import { Container } from "@/components/ui/container";

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

const PILLS = [
  { label: "Fundação", value: "2011" },
  { label: "Estados ativos", value: "7" },
  { label: "Crianças no Dandara", value: "312" },
];

export function HeroSection() {
  return (
    <section
      className="relative w-full min-h-dvh overflow-hidden flex items-end"
      aria-label="Sobre a Hardstone"
    >
      {/* Background image */}
      <Image
        src="/images/mineradora-1.webp"
        alt="Operação de lavra Hardstone"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      {/* Overlay layers */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to bottom, oklch(0.13 0.025 145 / 0.25) 0%, oklch(0.13 0.025 145 / 0.60) 50%, oklch(0.13 0.025 145) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Content — anchored to bottom */}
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
          Sobre a Hardstone · desde 2011
        </motion.span>

        <motion.h1
          className={cn(
            "font-serif font-normal",
            "text-[#fff]",
            "leading-[0.96] tracking-[-0.03em]",
            "max-w-[18ch]",
            "mb-8",
          )}
          style={{ fontSize: "clamp(3rem, 6vw, 6rem)" }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.2, ease: EASE }}
        >
          Quinze anos extraindo{" "}
          <em style={{ fontStyle: "italic", color: "var(--hs-gold-2)" }}>com método.</em>
        </motion.h1>

        <motion.p
          className={cn(
            "font-sans text-base md:text-lg leading-relaxed",
            "text-[rgba(255,255,255,0.72)]",
            "max-w-[58ch]",
            "mb-12",
          )}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
        >
          A Hardstone começou em 2011 com uma única frente de lavra em Mato
          Grosso. Hoje opera em sete estados, mantém fundição própria em Cuiabá
          e financia integralmente o Projeto Dandara desde 2017.
        </motion.p>

        {/* Metadata pills */}
        <motion.div
          className="flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
        >
          {PILLS.map(({ label, value }) => (
            <div
              key={label}
              className={cn(
                "flex items-center gap-3",
                "border border-[rgba(240,208,128,0.22)]",
                "bg-[rgba(15,36,25,0.55)]",
                "px-5 py-3",
              )}
            >
              <span
                className={cn(
                  "font-serif font-normal text-xl",
                  "text-[var(--hs-gold-2)]",
                )}
              >
                {value}
              </span>
              <span className="text-[0.65rem] tracking-[0.18em] uppercase font-sans text-[rgba(255,255,255,0.52)]">
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
