"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Container } from "@/components/ui/container";

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

interface Indicator {
  value: string;
  label: string;
}

const INDICATORS: Indicator[] = [
  {
    value: "0",
    label: "Autos de infração ambiental em catorze anos de operação contínua.",
  },
  {
    value: "100%",
    label: "Áreas com plano de recuperação executado durante a operação.",
  },
  {
    value: "187",
    label:
      "Pontos de monitoramento de água, fauna e solo no entorno de cada frente.",
  },
  {
    value: "6 meses",
    label: "Auditoria aberta ao MP — semestral, sem aviso prévio.",
  },
];

export function EnvIndicatorsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  return (
    <section
      ref={sectionRef}
      aria-label="Indicadores ambientais"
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
            Desempenho ambiental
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
            Indicadores ambientais.
          </h2>
        </motion.div>

        {/* Grid of 4 stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
          {INDICATORS.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={
                isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }
              }
              transition={{
                duration: 0.75,
                delay: 0.1 + index * 0.1,
                ease: EASE,
              }}
              className="flex flex-col gap-5 px-0 py-10 md:px-8"
              style={{
                borderTop: "1px solid var(--hs-line)",
                borderRight:
                  index < INDICATORS.length - 1
                    ? "0px"
                    : undefined,
              }}
            >
              {/* Big number */}
              <p
                style={{
                  fontFamily: "var(--ff-serif)",
                  color: "var(--hs-gold)",
                  fontSize: "clamp(3rem, 5vw, 5rem)",
                  lineHeight: 1,
                  letterSpacing: "-0.035em",
                  fontWeight: 400,
                }}
              >
                {item.value}
              </p>

              {/* Divider */}
              <div
                aria-hidden="true"
                style={{
                  width: "2rem",
                  height: "1px",
                  background: "var(--hs-line-strong)",
                }}
              />

              {/* Label */}
              <p
                className="font-sans text-sm leading-relaxed"
                style={{
                  color: "var(--hs-ink-soft)",
                  maxWidth: "24ch",
                }}
              >
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
