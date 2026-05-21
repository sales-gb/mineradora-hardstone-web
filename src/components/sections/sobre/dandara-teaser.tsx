"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils/cn";

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

const STATS = [
  { value: "312", label: "crianças atendidas" },
  { value: "9", label: "anos ininterruptos" },
  { value: "47", label: "atletas federados" },
];

export function DandaraTeaser() {
  return (
    <section
      className="relative z-[2] w-full py-32 md:py-48 overflow-hidden"
      aria-label="Projeto Dandara"
    >
      {/* Flat dark background */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "var(--hs-green-deep)" }}
        aria-hidden="true"
      />

      {/* Subtle top border in gold */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "rgba(201,168,76,0.3)" }}
        aria-hidden="true"
      />

      <Container className="relative z-[1]">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-16 lg:gap-24 items-start">
          {/* Left content */}
          <div>
            <motion.span
              className={cn(
                "inline-block mb-8",
                "text-[0.65rem] tracking-[0.25em] uppercase font-sans",
                "text-[var(--hs-gold-2)]",
                "border border-[rgba(240,208,128,0.32)]",
                "px-3 py-1",
              )}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              Projeto social · Apoio Hardstone
            </motion.span>

            <motion.h2
              className={cn(
                "font-serif font-normal",
                "text-[var(--hs-cream)]",
                "leading-[1.15] tracking-[-0.03em]",
                "max-w-[22ch]",
                "mb-8",
              )}
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
            >
              Cada barra de ouro paga crianças na escola.
            </motion.h2>

            <motion.p
              className={cn(
                "font-sans text-sm md:text-base leading-[1.75]",
                "text-[rgba(255,255,255,0.72)]",
                "max-w-[58ch]",
                "mb-6",
              )}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, delay: 0.2, ease: EASE }}
            >
              O Projeto Dandara existe para tirar crianças do entorno das nossas
              operações da vulnerabilidade. Não é marketing — é obrigação de
              quem extrai a riqueza de uma terra. Atendemos 312 crianças entre 6
              e 14 anos com aulas de jiu-jitsu, reforço escolar e duas refeições
              por dia.
            </motion.p>

            <motion.p
              className={cn(
                "font-sans text-sm md:text-base leading-[1.75]",
                "text-[rgba(255,255,255,0.72)]",
                "max-w-[58ch]",
              )}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, delay: 0.3, ease: EASE }}
            >
              O programa é coordenado por psicólogos, professores da rede
              pública e atletas faixa-preta. A Hardstone banca toda a estrutura
              desde 2017.
            </motion.p>
          </div>

          {/* Right: stats */}
          <div className="flex flex-col divide-y divide-[rgba(240,208,128,0.18)]">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="py-8 flex items-baseline gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
              >
                <span
                  className={cn(
                    "font-serif font-normal",
                    "text-[var(--hs-gold)]",
                    "leading-none tracking-[-0.03em]",
                  )}
                  style={{ fontSize: "clamp(3rem, 5vw, 4rem)" }}
                >
                  {stat.value}
                </span>
                <span
                  className={cn(
                    "font-sans text-xs md:text-sm tracking-[0.06em] uppercase",
                    "text-[rgba(255,255,255,0.6)]",
                    "max-w-[16ch] leading-[1.4]",
                  )}
                >
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>

      {/* Bottom border */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px bg-[rgba(255,255,255,0.08)]"
        aria-hidden="true"
      />
    </section>
  );
}
