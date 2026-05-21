"use client";
import { useState, useMemo } from "react";
import { useLang } from "@/lib/lang-context";

type Range = "1S" | "1M" | "1A" | "5A";

const SERIES: Record<Range, number[]> = {
  "1S": [2960, 2972, 2941, 2988, 3001, 2994, 3018, 3007],
  "1M": [2780, 2802, 2814, 2790, 2845, 2860, 2890, 2910, 2925, 2952, 2980, 3010, 3018],
  "1A": [2214, 2280, 2310, 2402, 2488, 2541, 2602, 2660, 2718, 2780, 2855, 2920, 3018],
  "5A": [1740, 1820, 1890, 1820, 1950, 2020, 1980, 2110, 2240, 2410, 2620, 2860, 3018],
};

const X_LABELS: Record<Range, [string, string, string]> = {
  "1S": ["—7d", "—3d", "Hoje"],
  "1M": ["—30d", "—15d", "Hoje"],
  "1A": ["Mai/25", "Nov/25", "Hoje"],
  "5A": ["2021", "2023", "Hoje"],
};

function GoldChart({ range }: { range: Range }) {
  const series = SERIES[range];
  const W = 720, H = 260, padL = 36, padR = 16, padT = 18, padB = 28;
  const min = Math.min(...series);
  const max = Math.max(...series);
  const xCoord = (i: number) => padL + (i / (series.length - 1)) * (W - padL - padR);
  const yCoord = (v: number) => padT + (1 - (v - min) / (max - min)) * (H - padT - padB);

  const path = series.map((v, i) => `${i === 0 ? "M" : "L"} ${xCoord(i).toFixed(1)} ${yCoord(v).toFixed(1)}`).join(" ");
  const area = `${path} L ${xCoord(series.length - 1).toFixed(1)} ${H - padB} L ${xCoord(0).toFixed(1)} ${H - padB} Z`;

  const yLines = [0, 0.33, 0.66, 1].map((p) => ({
    y: padT + p * (H - padT - padB),
    v: Math.round(min + (max - min) * (1 - p)),
  }));

  const xLbls = X_LABELS[range];

  return (
    <svg className="cot__svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id="goldArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#C9A84C" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="goldLine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C9A84C" />
          <stop offset="100%" stopColor="#F0D080" />
        </linearGradient>
      </defs>
      {yLines.map((g, i) => (
        <g key={i}>
          <line x1={padL} y1={g.y} x2={W - padR} y2={g.y} stroke="rgba(27,58,45,0.08)" strokeDasharray="2 4" />
          <text x={8} y={g.y + 3} fontFamily="Helvetica Neue HS, sans-serif" fontSize="9" fill="#4a4a46" letterSpacing="0.5">
            {g.v}
          </text>
        </g>
      ))}
      <path d={area} fill="url(#goldArea)" />
      <path d={path} fill="none" stroke="url(#goldLine)" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx={xCoord(series.length - 1)} cy={yCoord(series[series.length - 1])} r="3.2" fill="#F0D080">
        <animate attributeName="r" values="3.2;5.5;3.2" dur="2.4s" repeatCount="indefinite" />
      </circle>
      {xLbls.map((lbl, i) => {
        const idx = i === 0 ? 0 : i === 1 ? Math.floor(series.length / 2) : series.length - 1;
        const anchor = i === 0 ? "start" : i === 2 ? "end" : "middle";
        return (
          <text key={i} x={xCoord(idx)} y={H - 8} fontFamily="Helvetica Neue HS, sans-serif" fontSize="9.5" textAnchor={anchor} fill="#4a4a46" letterSpacing="0.5">
            {lbl.toUpperCase()}
          </text>
        );
      })}
    </svg>
  );
}

export function GoldPriceSection() {
  const t = useLang();
  const [range, setRange] = useState<Range>("1A");
  const rangeIds: Range[] = ["1S", "1M", "1A", "5A"];

  return (
    <section className="section" style={{ background: "var(--hs-cream)" }}>
      <div className="container">
        <div className="sec-hd">
          <div className="sec-hd__num reveal">— 02 / 04</div>
          <h2 className="display h2 reveal" data-delay="1">
            {t.cot.title}<em>{t.cot.titleEm}</em>
          </h2>
          <span className="reveal" data-delay="2" style={{ fontFamily: "var(--ff-sans)", fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--hs-ink-soft)" }}>
            {t.cot.spotLbl}
          </span>
        </div>

        <div className="cot">
          <div className="cot__side reveal">
            <p className="lede">{t.cot.lede}</p>
            <div>
              <div className="cot__big">
                <small>{t.cot.spotLbl}</small>
                <sup>USD</sup> 3.018<sup>,40</sup>
              </div>
              <div className="cot__delta up">{t.cot.spotDelta}</div>
            </div>
          </div>
          <div className="cot__chart reveal" data-delay="1">
            <div className="cot__chartHd">
              <span>HARDSTONE · INDEX</span>
              <div className="tabs">
                {t.cot.tabs.map((tab, i) => (
                  <span
                    key={rangeIds[i]}
                    className={"tab " + (range === rangeIds[i] ? "active" : "")}
                    onClick={() => setRange(rangeIds[i])}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === "Enter" && setRange(rangeIds[i])}
                  >
                    {tab}
                  </span>
                ))}
              </div>
            </div>
            <GoldChart range={range} />
            <div className="cot__legend">
              {t.cot.legend.map((l, i) => (
                <div key={i}>
                  <div className="k">{l.k}</div>
                  <div className="v">{l.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Keep backward-compat export name
export { GoldPriceSection as CotacaoSection };
