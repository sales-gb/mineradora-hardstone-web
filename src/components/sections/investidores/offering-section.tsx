"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Container } from "@/components/ui/container";

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

const OFFERINGS = [
  {
    num: "01",
    title: "Ouro físico certificado",
    body: "Entrega física de barras certificadas .9995. Pricing competitivo alinhado ao spot internacional. Documentação completa para devido processo regulatório.",
  },
  {
    num: "02",
    title: "Pedras ornamentais",
    body: "Extração e beneficiamento de pedras ornamentais com demanda crescente em mercados nacionais e internacionais. Portfolio disponível sob solicitação.",
  },
  {
    num: "03",
    title: "Contratos de longo prazo",
    body: "Cronograma de entregas físicas, exposição cambial, política de pricing e auditoria semestral aberta. Dossiê técnico sob NDA.",
  },
];

export function OfferingSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  return (
    <section
      ref={sectionRef}
      aria-label="O que oferecemos"
      style={{ backgroundColor: "var(--hs-cream)" }}
      className="py-28 md:py-36"
    >
      <Container>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mb-20 md:mb-24"
        >
          <p
            className="font-sans text-[0.65rem] tracking-[0.25em] uppercase mb-5"
            style={{ color: "var(--hs-ink-soft)" }}
          >
            Estrutura de oferta
          </p>
          <h2
            style={{
              fontFamily: "var(--ff-serif)",
              color: "var(--hs-green)",
              fontSize: "clamp(2.4rem, 5vw, 4.5rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            O que oferecemos.
          </h2>
        </motion.div>

        {/* Offering items */}
        <div className="flex flex-col">
          {OFFERINGS.map((item, index) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 20 }}
              animate={
                isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
              }
              transition={{
                duration: 0.72,
                delay: 0.1 + index * 0.12,
                ease: EASE,
              }}
              className="flex flex-col md:flex-row md:items-start gap-8 md:gap-16 py-10 md:py-12"
              style={{ borderTop: "1px solid var(--hs-line-strong)" }}
            >
              {/* Number */}
              <span
                className="font-sans text-xs tabular-nums flex-shrink-0 md:w-10 md:pt-1"
                style={{ color: "var(--hs-gold)" }}
              >
                {item.num}
              </span>

              {/* Content */}
              <div className="flex flex-col gap-4 flex-1">
                <h3
                  style={{
                    fontFamily: "var(--ff-serif)",
                    color: "var(--hs-green)",
                    fontSize: "clamp(1.3rem, 2.5vw, 1.75rem)",
                    lineHeight: 1.2,
                    letterSpacing: "-0.015em",
                    fontWeight: 400,
                  }}
                >
                  {item.title}
                </h3>
                <p
                  className="font-sans text-base leading-relaxed"
                  style={{ color: "var(--hs-ink-soft)", maxWidth: "56ch" }}
                >
                  {item.body}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Bottom border */}
          <div
            aria-hidden="true"
            style={{ borderTop: "1px solid var(--hs-line-strong)", height: 0 }}
          />
        </div>
      </Container>
    </section>
  );
}
