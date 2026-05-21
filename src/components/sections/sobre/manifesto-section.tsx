"use client";

import { motion } from "framer-motion";
import { useElementProgress } from "@/lib/hooks/use-scroll-progress";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils/cn";

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

const QUOTE_LINES = [
  "Mineração não é, e nunca foi,",
  "uma indústria de pressa.",
  "É indústria de paciência,",
  "de equipe leal, de governo respeitado.",
  "Quem entender isso, fica.",
];

const PARAGRAPHS = [
  "Em 2011, a Hardstone nasceu de um escritório de 32 m² no centro de Cuiabá e de uma concessão no Vale do Araguaia, conquistada depois de três anos de mapeamento geológico e negociação com a ANM. Carlos Andrade e dois sócios apostaram em uma premissa simples: verticalizar toda a cadeia, do furo à barra, sem terceirizar etapas críticas.",
  "Em 2017, com sete frentes de lavra ativas e a fundição em Cuiabá já operando em capacidade plena, a empresa criou o Projeto Dandara — programa de atenção integral a crianças em situação de vulnerabilidade no entorno das operações. Hoje o programa atende 312 crianças em quatro municípios, com 187 colaboradores diretos.",
  "Em 2023, a Hardstone tornou-se a primeira mineradora brasileira de médio porte a implementar rastreabilidade blockchain ponta a ponta — do furo de sondagem à entrega da barra ao comprador final. A LBMA Good Delivery está em auditoria final para 2026.",
];

const lineVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      delay: i * 0.1,
      ease: EASE,
    },
  }),
};

export function ManifestoSection() {
  const { ref, isVisible } = useElementProgress<HTMLQuoteElement>({ threshold: 0.15 });

  return (
    <section
      className={cn(
        "relative z-[2]",
        "w-full py-32 md:py-48",
        "bg-[var(--hs-cream-2)]",
      )}
      aria-label="Manifesto"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-20 lg:gap-32">
          {/* Left: quote */}
          <div>
            <motion.div
              className="w-10 h-px bg-[var(--hs-gold)] mb-10"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              style={{ transformOrigin: "left" }}
              transition={{ duration: 1.0, ease: EASE }}
              aria-hidden="true"
            />

            <blockquote
              ref={ref}
              className={cn(
                "font-serif italic font-normal",
                "text-[var(--hs-green)]",
                "leading-[1.5] tracking-[-0.01em]",
                "mb-8",
              )}
              style={{ fontSize: "clamp(1.5rem, 2.8vw, 2.25rem)" }}
            >
              {QUOTE_LINES.map((line, i) => (
                <motion.span
                  key={i}
                  className="block"
                  custom={i}
                  initial="hidden"
                  animate={isVisible ? "visible" : "hidden"}
                  variants={lineVariants}
                >
                  {line}
                </motion.span>
              ))}
            </blockquote>

            <motion.p
              className={cn(
                "font-sans text-[0.7rem] tracking-[0.18em] uppercase",
                "text-[var(--hs-ink-soft)]",
                "max-w-none",
              )}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 1.0,
                delay: QUOTE_LINES.length * 0.1 + 0.4,
                ease: EASE,
              }}
            >
              — Carlos R. Andrade · Fundador <span className="text-[var(--hs-ink-soft)] opacity-60">[CONFIRMAR]</span>
            </motion.p>
          </div>

          {/* Right: history paragraphs */}
          <div className="flex flex-col gap-8 pt-2">
            <motion.span
              className="text-[0.65rem] tracking-[0.25em] uppercase font-sans text-[var(--hs-ink-soft)] block mb-2"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              História
            </motion.span>

            {PARAGRAPHS.map((text, i) => (
              <motion.p
                key={i}
                className={cn(
                  "font-sans text-sm md:text-base leading-[1.75]",
                  "text-[var(--hs-ink-soft)]",
                  "max-w-none",
                )}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.85, delay: i * 0.12, ease: EASE }}
              >
                {text}
              </motion.p>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
