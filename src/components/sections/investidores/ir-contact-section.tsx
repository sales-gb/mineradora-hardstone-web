"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Container } from "@/components/ui/container";

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

export function IrContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  return (
    <section
      ref={sectionRef}
      aria-label="Contato com a diretoria de IR"
      style={{ backgroundColor: "var(--hs-cream-2)" }}
      className="py-28 md:py-36 border-y border-[var(--hs-line)]"
    >
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-16">
          {/* Left — text */}
          <div className="lg:max-w-[52ch]">
            <motion.p
              className="font-sans text-[0.65rem] tracking-[0.25em] uppercase mb-5"
              style={{ color: "var(--hs-ink-soft)" }}
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.7, delay: 0.05, ease: EASE }}
            >
              Investor Relations
            </motion.p>

            <motion.h2
              style={{
                fontFamily: "var(--ff-serif)",
                color: "var(--hs-green)",
                fontSize: "clamp(2rem, 4vw, 3.75rem)",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                fontWeight: 400,
              }}
              className="mb-8"
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.85, delay: 0.12, ease: EASE }}
            >
              Fale com a diretoria de IR.
            </motion.h2>

            <motion.p
              className="font-sans text-base leading-relaxed mb-10"
              style={{ color: "var(--hs-ink-soft)", maxWidth: "52ch" }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.22, ease: EASE }}
            >
              O dossiê confidencial inclui cronograma de entregas físicas,
              exposição cambial, política de pricing competitivo e auditoria
              semestral aberta.
            </motion.p>

            {/* Contact person */}
            <motion.div
              className="flex flex-col gap-2 mb-10"
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.75, delay: 0.32, ease: EASE }}
            >
              <span
                className="font-sans text-[0.6rem] tracking-[0.22em] uppercase"
                style={{ color: "var(--hs-ink-soft)" }}
              >
                Responsável
              </span>
              <p
                style={{
                  fontFamily: "var(--ff-serif)",
                  color: "var(--hs-green)",
                  fontSize: "1.15rem",
                  letterSpacing: "-0.01em",
                  fontWeight: 400,
                }}
              >
                Helena Vasconcellos
              </p>
              <span
                className="font-sans text-sm"
                style={{ color: "var(--hs-ink-soft)" }}
              >
                Diretora de IR
              </span>
              <a
                href="mailto:ir@hardstone.com.br"
                className="font-sans text-sm transition-colors duration-300"
                style={{ color: "var(--hs-gold)" }}
              >
                ir@hardstone.com.br
              </a>
            </motion.div>

            {/* CTA button */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.7, delay: 0.42, ease: EASE }}
            >
              <Link
                href="/contato?perfil=investidor"
                className="inline-block font-sans text-sm tracking-[0.12em] uppercase px-8 py-4 transition-all duration-500"
                style={{
                  backgroundColor: "var(--hs-gold)",
                  color: "var(--hs-green)",
                  fontWeight: 500,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.backgroundColor =
                    "var(--hs-gold-2)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.backgroundColor =
                    "var(--hs-gold)";
                }}
              >
                Solicitar dossiê técnico
              </Link>
            </motion.div>
          </div>

          {/* Right — decorative divider card */}
          <motion.div
            className="lg:w-[280px] flex-shrink-0"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1.0, delay: 0.5, ease: EASE }}
          >
            <div
              className="flex flex-col gap-4 p-8"
              style={{ border: "1px solid var(--hs-line-strong)" }}
            >
              <span
                className="font-sans text-[0.6rem] tracking-[0.22em] uppercase"
                style={{ color: "var(--hs-ink-soft)" }}
              >
                Dossiê técnico inclui
              </span>
              {[
                "Cronograma de entregas",
                "Exposição cambial",
                "Política de pricing",
                "Auditoria semestral",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div
                    aria-hidden="true"
                    className="w-1 h-1 rounded-full flex-shrink-0"
                    style={{ background: "var(--hs-gold)" }}
                  />
                  <span
                    className="font-sans text-sm"
                    style={{ color: "var(--hs-ink-soft)" }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
