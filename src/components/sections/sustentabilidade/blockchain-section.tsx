"use client";
import { useLang } from "@/lib/lang-context";

const HASHES = [
  "0x9f4a · drill log #2847",
  "0xa1b2 · sample assay",
  "0xc3d4 · refining record",
  "0xe5f6 · pour batch",
  "0x7890 · LBMA cert",
];

export function BlockchainSection() {
  const t = useLang();
  const nodes = [t.bc.n1, t.bc.n2, t.bc.n3, t.bc.n4, t.bc.n5];

  return (
    <section className="bc">
      <div className="bc__side">
        <div className="eyebrow reveal">
          <span className="dot" />
          {t.bc.eyebrow}
        </div>
        <h2 className="reveal" data-delay="1">
          {t.bc.title}<em>{t.bc.titleEm}</em>
        </h2>
        <p className="lede reveal" data-delay="2">{t.bc.lede}</p>
      </div>
      <div className="bc__chain">
        {nodes.map((label, i) => (
          <div className="bc__node reveal" key={i} data-delay={i + 1}>
            <div className="bc__n">{String(i + 1).padStart(2, "0")}</div>
            <div>
              <div className="bc__t">{label}</div>
              <div className="bc__hash">{HASHES[i]}</div>
            </div>
            <div className="bc__node-status" />
          </div>
        ))}
      </div>
    </section>
  );
}
