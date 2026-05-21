"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils/cn";

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

interface TeamMember {
  role: string;
  name: string;
  bio: string;
}

const TEAM: TeamMember[] = [
  {
    role: "CEO & Fundador",
    name: "Carlos R. Andrade",
    bio: "Geólogo de formação, com 28 anos de experiência em mineração aurífera no Centro-Oeste brasileiro.",
  },
  {
    role: "Diretora de IR",
    name: "Helena Vasconcellos",
    bio: "Economista pela USP com MBA em Mercados de Capitais pela FGV. Responsável por relações com investidores.",
  },
  {
    role: "Diretor Operacional",
    name: "Marcos Tibúrcio",
    bio: "Engenheiro de minas com 22 anos de atuação em lavra céu aberto e subterrânea.",
  },
];

const CONFIRM_NOTE = "[CONFIRMAR]";

export function TeamSection() {
  return (
    <section
      className={cn(
        "relative z-[2]",
        "w-full py-32 md:py-48",
        "bg-[var(--hs-cream-2)]",
      )}
      aria-label="Direção executiva"
    >
      <Container>
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <motion.span
            className="block mb-5 text-[0.65rem] tracking-[0.25em] uppercase font-sans text-[var(--hs-ink-soft)]"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            Pessoas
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
            Direção executiva.
          </motion.h2>
        </div>

        {/* Team grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[var(--hs-line)]">
          {TEAM.map((member, i) => (
            <motion.article
              key={member.name}
              className={cn(
                "flex flex-col",
                "bg-[var(--hs-cream)]",
                "p-8 md:p-10 lg:p-12",
                "sobre-card",
              )}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.85, delay: i * 0.12, ease: EASE }}
            >
              {/* Role */}
              <span
                className={cn(
                  "text-[0.62rem] tracking-[0.22em] uppercase font-sans",
                  "text-[var(--hs-ink-soft)]",
                  "mb-5 block",
                )}
              >
                {member.role}
              </span>

              {/* Rule */}
              <div
                className="w-6 h-px bg-[var(--hs-gold)] mb-6"
                aria-hidden="true"
              />

              {/* Name */}
              <h3
                className={cn(
                  "font-serif font-normal",
                  "text-[var(--hs-green)]",
                  "leading-[1.2] tracking-[-0.02em]",
                  "mb-2",
                )}
                style={{ fontSize: "clamp(1.15rem, 2vw, 1.5rem)" }}
              >
                {member.name}
              </h3>

              {/* Confirm note */}
              <span className="text-[0.6rem] tracking-[0.15em] uppercase font-sans text-[var(--hs-ink-soft)] opacity-50 mb-5 block">
                {CONFIRM_NOTE}
              </span>

              {/* Bio */}
              <p
                className={cn(
                  "font-sans text-sm leading-[1.7]",
                  "text-[var(--hs-ink-soft)]",
                  "max-w-none",
                )}
              >
                {member.bio}
              </p>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
