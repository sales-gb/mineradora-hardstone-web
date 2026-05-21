"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils/cn";
import { Container } from "@/components/ui/container";

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

const META = [
  { label: "Sede", value: "Cuiabá MT" },
  { label: "Telefone", value: "+55 65 3000-0000" },
  { label: "E-mail", value: "diretoria@hardstone.com.br" },
];

export function HeroSection() {
  return (
    <section
      className="relative w-full flex items-end pt-40 pb-20 md:pb-28"
      style={{ backgroundColor: "oklch(0.13 0.025 145)" }}
      aria-label="Contato Hardstone Mineradora"
    >
      <Container>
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
          Fale conosco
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
          Contato{" "}
          <em style={{ fontStyle: "italic", color: "var(--hs-gold-2)" }}>direto.</em>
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
          transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
        >
          Falamos diretamente com investidores, parceiros e imprensa. Sem
          central, sem chatbot. Cinco linhas de triagem, atendimento em até
          24h úteis.
        </motion.p>

        {/* Meta pills */}
        <motion.div
          className="flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
        >
          {META.map(({ label, value }) => (
            <div
              key={label}
              className={cn(
                "flex items-center gap-3",
                "border border-[rgba(240,208,128,0.22)]",
                "bg-[rgba(15,36,25,0.5)]",
                "px-5 py-3",
              )}
            >
              <span className="text-[0.6rem] tracking-[0.18em] uppercase font-sans text-[rgba(255,255,255,0.5)]">
                {label}
              </span>
              <span
                aria-hidden="true"
                className="w-px h-3 bg-[rgba(240,208,128,0.25)]"
              />
              <span className="font-sans text-sm text-[rgba(255,255,255,0.88)]">
                {value}
              </span>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
