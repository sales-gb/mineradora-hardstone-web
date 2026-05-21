"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils/cn";
import { Container } from "@/components/ui/container";

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

export function HeroSection() {
  return (
    <section
      className="relative w-full h-dvh overflow-hidden flex items-end"
      aria-label="Relações com investidores Hardstone"
    >
      {/* Background image */}
      <Image
        src="/images/maquinas-por-do-sol-2.webp"
        alt="Maquinário Hardstone ao pôr do sol"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      {/* Overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to bottom, oklch(0.13 0.025 145 / 0.40) 0%, oklch(0.13 0.025 145 / 0.65) 50%, oklch(0.13 0.025 145) 100%)",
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
          Relações com investidores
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
          Para quem investe em tonelada,{" "}
          <em style={{ fontStyle: "italic", color: "var(--hs-gold-2)" }}>não em narrativa.</em>
        </motion.h1>

        <motion.p
          className={cn(
            "font-sans text-base md:text-lg leading-relaxed",
            "text-[rgba(255,255,255,0.72)]",
            "max-w-[60ch]",
          )}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
        >
          Trabalhamos com fundos, family offices e importadores internacionais
          sob contratos de longo prazo. Pricing competitivo, entrega física
          certificada e dossiê técnico disponível sob NDA.
        </motion.p>
      </Container>
    </section>
  );
}
