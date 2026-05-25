"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils/cn";

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

interface Frente {
  estado: string;
  nome: string;
  tipo: string;
  capacidade: string;
}

const FRENTES: Frente[] = [
  {
    estado: "MT",
    nome: "Nova Xavantina · Vale do Araguaia",
    tipo: "Céu aberto",
    capacidade: "18 t/ano",
  },
  {
    estado: "MT",
    nome: "Peixoto de Azevedo · planta gravimétrica",
    tipo: "Beneficiamento",
    capacidade: "12 t/ano",
  },
  {
    estado: "GO",
    nome: "Crixás",
    tipo: "Subterrânea",
    capacidade: "9 t/ano",
  },
  {
    estado: "TO",
    nome: "Almas",
    tipo: "Céu aberto",
    capacidade: "8 t/ano",
  },
  {
    estado: "PA",
    nome: "Itaituba",
    tipo: "Aluvial",
    capacidade: "11 t/ano",
  },
  {
    estado: "MA",
    nome: "Caxias",
    tipo: "Aluvial",
    capacidade: "5 t/ano",
  },
  {
    estado: "BA",
    nome: "Jacobina",
    tipo: "Subterrânea",
    capacidade: "7 t/ano",
  },
  {
    estado: "MG",
    nome: "Paracatu",
    tipo: "Céu aberto",
    capacidade: "11 t/ano",
  },
];

const TIPO_COLORS: Record<string, string> = {
  "Céu aberto": "text-[var(--hs-gold)]",
  Beneficiamento: "text-[var(--hs-gold-2)]",
  Subterrânea: "text-[rgba(249,246,239,0.6)]",
  Aluvial: "text-[rgba(249,246,239,0.45)]",
};

export function FrentesSection() {
  return (
    <section
      className={cn(
        "relative z-[2]",
        "w-full py-32 md:py-48",
        "bg-[var(--hs-green-deep)]",
        "border-y border-[rgba(255,255,255,0.1)]",
      )}
      aria-label="Frentes ativas"
    >
      <Container>
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <motion.span
            className="block mb-5 text-[0.65rem] tracking-[0.25em] uppercase font-sans text-[rgba(249,246,239,0.45)]"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            Operações
          </motion.span>

          <motion.h2
            className={cn(
              "font-serif font-normal",
              "text-[var(--hs-cream)]",
              "leading-[1.12] tracking-[-0.03em]",
              "max-w-[20ch]",
            )}
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
          >
            Doze frentes ativas.
          </motion.h2>
        </div>

        {/* Table header */}
        <motion.div
          className={cn(
            "grid grid-cols-[40px_1fr_80px]",
            "md:grid-cols-[80px_1fr_160px_120px]",
            "gap-4 px-4 pb-4",
            "border-b border-[rgba(255,255,255,0.1)]",
          )}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {["UF", "Nome da frente", "Tipo", "Cap."].map((col, i) => (
            <span
              key={col}
              className={cn(
                "text-[0.6rem] tracking-[0.22em] uppercase font-sans text-[rgba(255,255,255,0.3)]",
                i === 3 && "hidden md:block",
              )}
            >
              {col}
            </span>
          ))}
        </motion.div>

        {/* Rows */}
        <div>
          {FRENTES.map((frente, i) => (
            <motion.div
              key={`${frente.estado}-${frente.nome}`}
              className={cn(
                "cv-item",
                "grid grid-cols-[40px_1fr_80px]",
                "md:grid-cols-[80px_1fr_160px_120px]",
                "gap-4 px-4 py-5",
                "border-b border-[rgba(255,255,255,0.1)]",
                "items-center",
                "hover:bg-[rgba(255,255,255,0.04)] transition-colors duration-300",
              )}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: EASE }}
            >
              {/* State code */}
              <span
                className={cn(
                  "font-serif font-normal",
                  "text-[var(--hs-gold)]",
                  "text-sm tracking-[0.05em]",
                )}
              >
                {frente.estado}
              </span>

              {/* Name */}
              <span
                className={cn(
                  "font-sans text-sm",
                  "text-[rgba(249,246,239,0.75)]",
                  "leading-[1.3]",
                )}
              >
                {frente.nome}
              </span>

              {/* Type */}
              <span
                className={cn(
                  "font-sans text-[0.7rem] tracking-[0.1em] uppercase",
                  TIPO_COLORS[frente.tipo] ?? "text-[rgba(249,246,239,0.6)]",
                )}
              >
                {frente.tipo}
              </span>

              {/* Capacity */}
              <span className="hidden md:block font-sans text-sm text-[rgba(249,246,239,0.6)]">
                {frente.capacidade}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Disclaimer */}
        <motion.p
          className={cn(
            "font-sans text-[0.65rem] tracking-[0.1em] uppercase",
            "text-[rgba(255,255,255,0.25)]",
            "mt-6",
            "max-w-none",
          )}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
        >
          [TODOS OS DADOS PRECISAM CONFIRMAÇÃO]
        </motion.p>
      </Container>
    </section>
  );
}
