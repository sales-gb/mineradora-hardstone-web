"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils/cn";
import { Container } from "@/components/ui/container";

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

const METADATA = [
  { value: "12", label: "Frentes ativas" },
  { value: "7", label: "Estados" },
  { value: "81 t/ano", label: "capacidade" },
  { value: ".9995", label: "Pureza certificada" },
];

export function HeroSection() {
  return (
    <section
      className="relative w-full h-dvh overflow-hidden flex items-end"
      aria-label="Operações Hardstone"
    >
      {/* Background image */}
      <Image
        src="/images/maquinas-por-do-sol-1.webp"
        alt="Máquinas em operação ao pôr do sol"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      {/* Dark overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to bottom, oklch(0.13 0.025 145 / 0.2) 0%, oklch(0.13 0.025 145 / 0.55) 45%, oklch(0.13 0.025 145) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <Container className="relative z-[2] pb-20 md:pb-28">
        <motion.h1
          className={cn(
            "font-serif font-normal",
            "text-[oklch(0.97_0.005_80)]",
            "leading-[1.08] tracking-[-0.03em]",
            "max-w-[16ch]",
            "mb-7",
          )}
          style={{ fontSize: "clamp(3rem, 6.5vw, 6.5rem)" }}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.15, ease: EASE }}
        >
          Nossas operações.
        </motion.h1>

        <motion.p
          className={cn(
            "font-sans text-base md:text-lg leading-relaxed",
            "text-[rgba(255,255,255,0.72)]",
            "max-w-[60ch]",
            "mb-12",
          )}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
        >
          Lavra verticalizada em sete estados brasileiros. Da rocha à barra e
          do corte de pedra ao acabamento, em etapas auditáveis, sob equipe
          própria e cadeia de custódia rastreada.
        </motion.p>

        {/* Metadata bar */}
        <motion.div
          className="flex flex-wrap gap-0 border border-[rgba(240,208,128,0.3)] w-fit"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
        >
          {METADATA.map(({ value, label }, i) => (
            <div
              key={label}
              className={cn(
                "flex flex-col",
                "px-6 py-4",
                i < METADATA.length - 1
                  ? "border-r border-[rgba(240,208,128,0.22)]"
                  : "",
                "bg-[rgba(15,36,25,0.65)]",
              )}
            >
              <span
                className={cn(
                  "font-serif font-normal",
                  "text-[oklch(0.75_0.12_82)]",
                  "leading-none tracking-[-0.02em]",
                  "mb-1",
                )}
                style={{ fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)" }}
              >
                {value}
              </span>
              <span className="text-[0.6rem] tracking-[0.18em] uppercase font-sans text-[rgba(255,255,255,0.5)]">
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
