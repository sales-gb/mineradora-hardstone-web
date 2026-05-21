"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Container } from "@/components/ui/container";

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

interface Channel {
  acronym: string;
  name: string;
  role: string;
  email: string;
  phone: string;
}

const CHANNELS: Channel[] = [
  {
    acronym: "IR",
    name: "Helena Vasconcellos",
    role: "Diretora de Investor Relations",
    email: "ir@hardstone.com.br",
    phone: "+55 65 3000-0001",
  },
  {
    acronym: "OPS",
    name: "Marcos Tibúrcio",
    role: "Diretor de Operações",
    email: "operacoes@hardstone.com.br",
    phone: "+55 65 3000-0002",
  },
  {
    acronym: "IMP",
    name: "Assessoria de Imprensa",
    role: "Comunicação corporativa",
    email: "imprensa@hardstone.com.br",
    phone: "+55 65 3000-0003",
  },
  {
    acronym: "DAN",
    name: "Projeto Dandara",
    role: "Responsabilidade social",
    email: "dandara@hardstone.com.br",
    phone: "+55 65 3000-0004",
  },
];

export function ChannelsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  return (
    <section
      ref={sectionRef}
      aria-label="Canais diretos de contato"
      style={{ backgroundColor: "var(--hs-cream-2)" }}
      className="py-28 md:py-36 border-y border-[var(--hs-line)]"
    >
      <Container>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mb-16 md:mb-20"
        >
          <motion.span
            className="inline-block mb-6 font-sans text-[0.6rem] tracking-[0.25em] uppercase px-3 py-1"
            style={{
              border: "1px solid var(--hs-line-strong)",
              color: "var(--hs-ink-soft)",
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.7, delay: 0.05, ease: EASE }}
          >
            Fale com a equipe certa
          </motion.span>

          <h2
            style={{
              fontFamily: "var(--ff-serif)",
              color: "var(--hs-green)",
              fontSize: "clamp(2.4rem, 5vw, 4.5rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            Canais diretos, sem triagem automática.
          </h2>
        </motion.div>

        {/* Channel cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-px"
          style={{ background: "var(--hs-line)" }}
        >
          {CHANNELS.map((channel, index) => (
            <motion.div
              key={channel.acronym}
              initial={{ opacity: 0, y: 20 }}
              animate={
                isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
              }
              transition={{
                duration: 0.7,
                delay: 0.1 + index * 0.08,
                ease: EASE,
              }}
              className="flex flex-col gap-5 p-8 md:p-10"
              style={{ backgroundColor: "var(--hs-cream-2)" }}
            >
              {/* Acronym */}
              <span
                className="font-sans text-[0.65rem] tracking-[0.28em] uppercase"
                style={{ color: "var(--hs-gold)" }}
              >
                {channel.acronym}
              </span>

              {/* Name */}
              <h3
                style={{
                  fontFamily: "var(--ff-serif)",
                  color: "var(--hs-green)",
                  fontSize: "clamp(1rem, 1.8vw, 1.2rem)",
                  lineHeight: 1.3,
                  letterSpacing: "-0.01em",
                  fontWeight: 400,
                }}
              >
                {channel.name}
              </h3>

              {/* Role */}
              <p
                className="font-sans text-xs"
                style={{ color: "var(--hs-ink-soft)" }}
              >
                {channel.role}
              </p>

              {/* Divider */}
              <div
                aria-hidden="true"
                style={{ height: "1px", background: "var(--hs-line)" }}
              />

              {/* Contact info */}
              <div className="flex flex-col gap-2 mt-auto">
                <a
                  href={`mailto:${channel.email}`}
                  className="font-sans text-sm transition-colors duration-300 hover:text-[var(--hs-gold-2)]"
                  style={{ color: "var(--hs-gold)" }}
                >
                  {channel.email}
                </a>
                <a
                  href={`tel:${channel.phone.replace(/\s/g, "")}`}
                  className="font-sans text-sm"
                  style={{ color: "var(--hs-ink-soft)" }}
                >
                  {channel.phone}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
