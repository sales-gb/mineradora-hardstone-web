"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils/cn";

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

interface StateEntry { code: string; frentes: number; dot: [number, number] }

const STATES: StateEntry[] = [
  { code: "MT", frentes: 4, dot: [160, 160] },
  { code: "GO", frentes: 2, dot: [220, 220] },
  { code: "TO", frentes: 2, dot: [240, 140] },
  { code: "PA", frentes: 1, dot: [170, 110] },
  { code: "MA", frentes: 1, dot: [290, 120] },
  { code: "BA", frentes: 1, dot: [260, 280] },
  { code: "MG", frentes: 1, dot: [200, 300] },
];

const BLOB = "M 220 30 C 280 20 330 50 350 100 C 370 150 360 200 340 240 C 320 280 290 320 250 340 C 210 360 170 350 140 330 C 110 310 80 280 70 240 C 60 200 70 160 90 130 C 110 100 150 70 180 50 C 200 38 210 32 220 30 Z";

export function GeographySection() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="opg__map relative z-[2] w-full" aria-label="Geografia operacional">
      <Container>
        <div className="opg__map-grid">

          {/* Left column */}
          <div>
            <motion.span
              className="block mb-5 text-[0.65rem] tracking-[0.25em] uppercase font-sans"
              style={{ color: "var(--hs-gold)" }}
              initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE }}
            >
              · GEOGRAFIA OPERACIONAL
            </motion.span>

            <motion.h2
              className="display font-serif font-normal leading-[1.12] tracking-[-0.03em] mb-8"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
            >
              Sete estados, <em>uma cadeia.</em>
            </motion.h2>

            <motion.p
              className="lede font-sans text-sm md:text-base leading-[1.75] max-w-[52ch] mb-10"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.85, delay: 0.2, ease: EASE }}
            >
              Da Amazônia Legal ao Vale do Paracatu, mantemos doze frentes ativas.
              Cada pino é uma concessão ANM nominal, auditada anualmente.
            </motion.p>

            <motion.ul className="space-y-3"
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.35, ease: EASE }}
            >
              {STATES.map((s) => {
                const on = hovered === s.code;
                return (
                  <li key={s.code}>
                    <button
                      className={cn("flex items-baseline gap-3 font-sans text-sm tracking-wide transition-all duration-200 cursor-pointer bg-transparent border-0 p-0 text-left w-full", on ? "font-bold" : "text-white/60 hover:text-white/90")}
                      style={on ? { color: "var(--hs-gold)" } : undefined}
                      onMouseEnter={() => setHovered(s.code)} onMouseLeave={() => setHovered(null)}
                    >
                      <span style={{ color: "var(--hs-gold-2)", opacity: on ? 1 : 0.5 }}>—</span>
                      <span className="uppercase tracking-[0.18em] text-[0.7rem]">{s.code}</span>
                      <span className="text-[0.65rem] tracking-[0.1em] uppercase opacity-70">· {s.frentes} {s.frentes === 1 ? "FRENTE" : "FRENTES"}</span>
                    </button>
                  </li>
                );
              })}
            </motion.ul>
          </div>

          {/* Right column: SVG map blob */}
          <motion.div className="relative flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }} transition={{ duration: 1.1, delay: 0.15, ease: EASE }}
          >
            <svg viewBox="0 0 400 380" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-[480px]" aria-hidden="true">
              <path d={BLOB} stroke="var(--hs-gold)" strokeWidth="1" strokeOpacity="0.35" fill="rgba(201,168,76,0.04)" />
              {/* Decorative circles */}
              <circle cx="210" cy="180" r="70"  stroke="var(--hs-gold)" strokeWidth="0.6" strokeOpacity="0.2"  fill="none" />
              <circle cx="300" cy="100" r="25"  stroke="var(--hs-gold)" strokeWidth="0.6" strokeOpacity="0.25" fill="none" />
              <circle cx="375" cy="60"  r="18"  stroke="var(--hs-gold)" strokeWidth="0.6" strokeOpacity="0.2"  fill="none" />
              {/* Scattered decorative dots */}
              <circle cx="120" cy="200" r="2"   fill="var(--hs-gold)" fillOpacity="0.20" />
              <circle cx="310" cy="220" r="1.5" fill="var(--hs-gold)" fillOpacity="0.25" />
              <circle cx="180" cy="320" r="1.5" fill="var(--hs-gold)" fillOpacity="0.20" />
              <circle cx="340" cy="165" r="1.5" fill="var(--hs-gold)" fillOpacity="0.18" />
              <circle cx="130" cy="145" r="1"   fill="var(--hs-gold)" fillOpacity="0.30" />
              <circle cx="270" cy="60"  r="1"   fill="var(--hs-gold)" fillOpacity="0.25" />
              {/* Operation dots */}
              {STATES.map((s) => {
                const [cx, cy] = s.dot;
                const on = hovered === s.code;
                return (
                  <g key={s.code} onMouseEnter={() => setHovered(s.code)} onMouseLeave={() => setHovered(null)} style={{ cursor: "pointer" }}>
                    {on && <circle cx={cx} cy={cy} r="14" stroke="var(--hs-gold)" strokeWidth="1" strokeOpacity="0.5" fill="none" className="map-ping-ring" />}
                    <circle cx={cx} cy={cy} r={on ? 10 : 8} stroke="var(--hs-gold)" strokeWidth="1" strokeOpacity={on ? 0.6 : 0.25} fill="none" style={{ transition: "all 0.2s ease" }} />
                    <circle cx={cx} cy={cy} r={on ? 6 : 4} fill="var(--hs-gold)" fillOpacity={on ? 1 : 0.8} style={{ transition: "all 0.2s ease" }} />
                    {on && (
                      <g>
                        <rect x={cx + 12} y={cy - 13} width={80} height={22} rx="2" fill="rgba(15,36,25,0.92)" stroke="var(--hs-gold)" strokeWidth="0.8" strokeOpacity="0.45" />
                        <text x={cx + 52} y={cy + 3} textAnchor="middle" fontFamily="var(--ff-sans)" fontSize="9" letterSpacing="2" fill="var(--hs-gold-2)">
                          {s.code} · {s.frentes} {s.frentes === 1 ? "FRENTE" : "FRENTES"}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
            <style>{`@keyframes mapPingRing{0%{r:8;opacity:1}100%{r:22;opacity:0}}.map-ping-ring{animation:mapPingRing 2.2s ease-out infinite}`}</style>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
