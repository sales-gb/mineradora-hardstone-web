"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Container } from "@/components/ui/container";

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

const DETAILS = [
  {
    label: "Endereço",
    value:
      "Rua das Esmeraldas, 1450 · Cuiabá · MT · Brasil · CEP 78.000-000",
  },
  { label: "Telefone", value: "+55 65 3000-0000" },
  { label: "E-mail", value: "diretoria@hardstone.com.br" },
  { label: "Horário", value: "Segunda a sexta · 08h – 18h · UTC-4" },
];

export function LocationSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  return (
    <section
      ref={sectionRef}
      aria-label="Localização Hardstone"
      style={{ backgroundColor: "var(--hs-cream-2)" }}
      className="py-28 md:py-36 border-t border-[var(--hs-line)]"
    >
      <Container>
        <div className="flex flex-col lg:flex-row lg:gap-20">
          {/* Left — heading */}
          <div className="lg:w-[38%] mb-14 lg:mb-0">
            <motion.p
              className="font-sans text-[0.65rem] tracking-[0.25em] uppercase mb-5"
              style={{ color: "var(--hs-ink-soft)" }}
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.7, delay: 0.05, ease: EASE }}
            >
              Sede administrativa
            </motion.p>

            <motion.h2
              style={{
                fontFamily: "var(--ff-serif)",
                color: "var(--hs-green)",
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                fontWeight: 400,
              }}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.85, delay: 0.12, ease: EASE }}
            >
              Localização.
            </motion.h2>
          </div>

          {/* Right — address details */}
          <div className="lg:w-[62%] flex flex-col">
            {DETAILS.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
                }
                transition={{
                  duration: 0.65,
                  delay: 0.2 + index * 0.08,
                  ease: EASE,
                }}
                className="flex flex-col sm:flex-row sm:items-baseline sm:gap-8 py-6"
                style={{ borderTop: "1px solid var(--hs-line)" }}
              >
                {/* Label */}
                <span
                  className="font-sans text-[0.6rem] tracking-[0.22em] uppercase flex-shrink-0 sm:w-28 mb-2 sm:mb-0"
                  style={{ color: "var(--hs-ink-soft)" }}
                >
                  {item.label}
                </span>

                {/* Value */}
                {item.label === "E-mail" ? (
                  <a
                    href={`mailto:${item.value}`}
                    className="font-sans text-sm transition-colors duration-300 hover:text-[var(--hs-gold-2)]"
                    style={{ color: "var(--hs-gold)" }}
                  >
                    {item.value}
                  </a>
                ) : item.label === "Telefone" ? (
                  <a
                    href={`tel:${item.value.replace(/\s/g, "")}`}
                    className="font-sans text-sm"
                    style={{ color: "var(--hs-ink-soft)" }}
                  >
                    {item.value}
                  </a>
                ) : (
                  <span
                    className="font-sans text-sm"
                    style={{ color: "var(--hs-ink-soft)" }}
                  >
                    {item.value}
                  </span>
                )}
              </motion.div>
            ))}

            {/* Bottom border */}
            <div
              aria-hidden="true"
              style={{ borderTop: "1px solid var(--hs-line)", height: 0 }}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
