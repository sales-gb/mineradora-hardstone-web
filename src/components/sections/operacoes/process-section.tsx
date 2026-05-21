"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils/cn";

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

interface Step {
  number: string;
  title: string;
  description: string;
}

const STEPS: Step[] = [
  {
    number: "01",
    title: "Prospecção",
    description:
      "Mapeamento geológico, sondagem rotativa e análise química pelo laboratório ISO 17025.",
  },
  {
    number: "02",
    title: "Lavra",
    description:
      "Equipes próprias em campo, sem terceirização. Controle de volume, pureza e conformidade ambiental contínuos.",
  },
  {
    number: "03",
    title: "Beneficiamento",
    description:
      "Concentração gravimétrica nas plantas próprias. Concentrado de alta pureza transportado sob escolta para fundição em Cuiabá.",
  },
  {
    number: "04",
    title: "Fundição",
    description:
      "Barras numeradas com certificado de pureza .9995, pesadas e lacradas em ambiente monitorado por câmera e blockchain.",
  },
  {
    number: "05",
    title: "Custódia",
    description:
      "Transporte blindado com escolta própria. Cada barra com endereço blockchain único, auditável por qualquer parte autorizada.",
  },
];

export function ProcessSection() {
  return (
    <section
      className={cn(
        "relative z-[2]",
        "w-full py-32 md:py-48",
        "bg-[var(--hs-cream)]",
      )}
      aria-label="Processo produtivo"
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
            Processo
          </motion.span>

          <motion.h2
            className={cn(
              "font-serif font-normal",
              "text-[var(--hs-green)]",
              "leading-[1.12] tracking-[-0.03em]",
              "max-w-[20ch]",
            )}
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
          >
            Cinco etapas, vertical.
          </motion.h2>
        </div>

        {/* Steps */}
        <div className="flex flex-col">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              className={cn(
                "grid grid-cols-1 md:grid-cols-[100px_1fr] lg:grid-cols-[140px_1fr]",
                "gap-6 md:gap-10",
                "py-10 md:py-12",
                i < STEPS.length - 1
                  ? "border-b border-[var(--hs-line)]"
                  : "",
              )}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.85, delay: i * 0.08, ease: EASE }}
            >
              {/* Number */}
              <div className="flex items-start gap-4 md:block">
                <span
                  className={cn(
                    "font-serif font-normal",
                    "text-[var(--hs-gold)]",
                    "text-[0.875rem] tracking-[0.15em]",
                    "pt-1",
                  )}
                >
                  {step.number}
                </span>
              </div>

              {/* Content */}
              <div>
                <h3
                  className={cn(
                    "font-serif font-normal",
                    "text-[var(--hs-green)]",
                    "leading-[1.2] tracking-[-0.02em]",
                    "mb-4",
                  )}
                  style={{ fontSize: "clamp(1.2rem, 2.5vw, 1.75rem)" }}
                >
                  {step.title}
                </h3>

                <p
                  className={cn(
                    "font-sans text-sm md:text-base leading-[1.75]",
                    "text-[var(--hs-ink-soft)]",
                    "max-w-[58ch]",
                  )}
                >
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
