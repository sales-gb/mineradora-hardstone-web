"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils/cn";

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

interface Value {
  number: string;
  title: string;
  description: string;
}

const VALUES: Value[] = [
  {
    number: "01",
    title: "Verticalização",
    description:
      "Da sondagem à fundição, cada etapa é executada pela própria equipe Hardstone. Nenhuma etapa crítica é terceirizada.",
  },
  {
    number: "02",
    title: "Rastreio total",
    description:
      "Cada grama tem um endereço imutável no blockchain. Da coleta à entrega, nada se perde.",
  },
  {
    number: "03",
    title: "Compromisso local",
    description:
      "Parte do ouro e das pedras extraídas permanece nos territórios onde foram encontradas. O Projeto Dandara é a expressão concreta desse compromisso.",
  },
  {
    number: "04",
    title: "Conformidade ativa",
    description:
      "Não apenas cumprimos as exigências da ANM e do IBAMA: antecipamos padrões. ISO 17025, LBMA, blockchain — postura proativa em relação à regulação.",
  },
];

export function ValuesSection() {
  return (
    <section
      className={cn(
        "relative z-[2]",
        "w-full py-32 md:py-48",
        "bg-[var(--hs-cream)]",
        "border-t border-[var(--hs-line)]",
      )}
      aria-label="Valores operacionais"
    >
      <Container>
        {/* Header */}
        <div className="mb-16 md:mb-24">
          <motion.span
            className="block mb-5 text-[0.65rem] tracking-[0.25em] uppercase font-sans text-[var(--hs-ink-soft)]"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            Princípios
          </motion.span>

          <motion.h2
            className={cn(
              "font-serif font-normal",
              "text-[var(--hs-green)]",
              "leading-[1.12] tracking-[-0.03em]",
              "max-w-[22ch]",
            )}
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
          >
            Valores operacionais.
          </motion.h2>
        </div>

        {/* Values grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[var(--hs-line)]">
          {VALUES.map((value, i) => (
            <motion.div
              key={value.number}
              className={cn(
                "relative",
                "bg-[var(--hs-cream)]",
                "p-10 md:p-12 lg:p-14",
                "value-card",
              )}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.85, delay: i * 0.1, ease: EASE }}
            >
              {/* Number */}
              <span
                className={cn(
                  "font-serif font-normal",
                  "text-[var(--hs-gold)]",
                  "text-[0.875rem] tracking-[0.12em]",
                  "mb-7 block",
                )}
              >
                {value.number}
              </span>

              {/* Title */}
              <h3
                className={cn(
                  "font-serif font-normal",
                  "text-[var(--hs-green)]",
                  "leading-[1.2] tracking-[-0.02em]",
                  "mb-5",
                )}
                style={{ fontSize: "clamp(1.2rem, 2.2vw, 1.625rem)" }}
              >
                {value.title}
              </h3>

              {/* Description */}
              <p
                className={cn(
                  "font-sans text-sm leading-[1.75]",
                  "text-[var(--hs-ink-soft)]",
                  "max-w-[48ch]",
                )}
              >
                {value.description}
              </p>

              {/* Corner accent */}
              <div
                className="absolute bottom-0 right-0 w-12 h-px bg-[var(--hs-gold-line)]"
                aria-hidden="true"
              />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
