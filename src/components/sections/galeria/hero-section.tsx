"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils/cn";
import { Container } from "@/components/ui/container";

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

const META = [
  { value: "420+", label: "Fotos em arquivo" },
  { value: "2026", label: "Atualização contínua" },
];

export function HeroSection() {
  return (
    <section
      className="relative w-full overflow-hidden flex items-end pt-40 pb-20 md:pb-28"
      aria-label="Galeria de ativos Hardstone"
    >
      <Image
        src="/images/drone-carregamento.webp"
        alt="Vista aérea das operações Hardstone"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(15,36,25,0.45) 0%, rgba(15,36,25,0.7) 50%, rgba(15,36,25,0.95) 100%)",
        }}
        aria-hidden="true"
      />
      <Container className="relative z-[2]">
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
          Ambiente visual
        </motion.span>

        <motion.h1
          className={cn(
            "font-serif font-normal",
            "text-[#fff]",
            "leading-[0.96] tracking-[-0.03em]",
            "max-w-[18ch]",
            "mb-8",
          )}
          style={{ fontSize: "clamp(2.8rem, 5.5vw, 5.5rem)" }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.2, ease: EASE }}
        >
          Galeria{" "}
          <em style={{ fontStyle: "italic", color: "var(--hs-gold-2)" }}>de ativos.</em>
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
          Ambiente visual da operação Hardstone. Frentes de lavra, logística e
          operação — todas as fotos em alta resolução.
        </motion.p>

        {/* Meta pills */}
        <motion.div
          className="flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
        >
          {META.map(({ value, label }) => (
            <div
              key={label}
              className={cn(
                "flex items-center gap-3",
                "border border-[rgba(240,208,128,0.22)]",
                "bg-[rgba(15,36,25,0.5)]",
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
