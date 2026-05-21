"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Container } from "@/components/ui/container";

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

interface Cert {
  code: string;
  name: string;
  status: string;
}

const CERTS: Cert[] = [
  {
    code: "ISO 17025",
    name: "Laboratório de ensaio metalúrgico",
    status: "Acreditação 2019",
  },
  {
    code: "LBMA",
    name: "Refinaria sob padrão Good Delivery",
    status: "Em processo 2026",
  },
  {
    code: "ANM",
    name: "Concessões de lavra em sete estados",
    status: "Renovação 2024",
  },
  {
    code: "IBAMA",
    name: "Licenciamento ambiental integral",
    status: "Vigente 2026",
  },
  {
    code: "BLOCKCHAIN",
    name: "Rastreio do furo à barra, em ledger privado",
    status: "Implantado 2023",
  },
];

function StatusBadge({ status }: { status: string }) {
  const isActive =
    status.toLowerCase().includes("vigente") ||
    status.toLowerCase().includes("implantado") ||
    status.toLowerCase().includes("acreditação") ||
    status.toLowerCase().includes("renovação");

  return (
    <span
      className="inline-block font-sans text-[0.6rem] tracking-[0.2em] uppercase px-2.5 py-1"
      style={{
        border: `1px solid ${isActive ? "rgba(201,168,76,0.4)" : "var(--hs-line-strong)"}`,
        color: isActive ? "var(--hs-gold)" : "var(--hs-ink-soft)",
        background: isActive ? "rgba(201,168,76,0.07)" : "transparent",
      }}
    >
      {status}
    </span>
  );
}

export function CertificationsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  return (
    <section
      ref={sectionRef}
      aria-label="Certificações nominais"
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
          <p
            className="font-sans text-[0.65rem] tracking-[0.25em] uppercase mb-5"
            style={{ color: "var(--hs-ink-soft)" }}
          >
            Credenciais verificadas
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
            Certificações nominais.
          </h2>
        </motion.div>

        {/* Cert cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-px"
          style={{ background: "var(--hs-line)" }}
        >
          {CERTS.map((cert, index) => (
            <motion.div
              key={cert.code}
              initial={{ opacity: 0, y: 20 }}
              animate={
                isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
              }
              transition={{
                duration: 0.7,
                delay: 0.08 + index * 0.08,
                ease: EASE,
              }}
              className="flex flex-col gap-6 p-8 md:p-10"
              style={{ backgroundColor: "var(--hs-cream-2)" }}
            >
              {/* Code in gold small caps */}
              <span
                className="font-sans text-[0.65rem] tracking-[0.28em] uppercase"
                style={{ color: "var(--hs-gold)", fontVariant: "small-caps" }}
              >
                {cert.code}
              </span>

              {/* Name in Georgia */}
              <h3
                style={{
                  fontFamily: "var(--ff-serif)",
                  color: "var(--hs-green)",
                  fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
                  lineHeight: 1.25,
                  letterSpacing: "-0.01em",
                  fontWeight: 400,
                }}
              >
                {cert.name}
              </h3>

              {/* Status badge */}
              <div className="mt-auto">
                <StatusBadge status={cert.status} />
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
