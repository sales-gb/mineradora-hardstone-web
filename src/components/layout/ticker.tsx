"use client";

const ITEMS = [
  { sym: "AU · OZ", val: "$ 3.018,40", chg: "+1,84%", up: true },
  { sym: "AU · GRAM", val: "$ 97,07", chg: "+1,84%", up: true },
  { sym: "BRL/USD", val: "R$ 5,08", chg: "−0,21%", up: false },
  { sym: "AG · OZ", val: "$ 38,42", chg: "+0,67%", up: true },
  { sym: "PT · OZ", val: "$ 1.142,10", chg: "+0,12%", up: true },
  { sym: "BOVESPA MINING", val: "128.430", chg: "+2,12%", up: true },
  { sym: "LBMA AM FIX", val: "$ 3.016,80", chg: "+1,78%", up: true },
  { sym: "BRENT", val: "$ 82,40", chg: "−0,34%", up: false },
];

export function Ticker() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <div className="ticker">
      <div className="ticker__tape">
        {doubled.map((it, i) => (
          <span className="ticker__item" key={i}>
            <span className="ticker__dot" />
            <span className="ticker__sym">{it.sym}</span>
            <span className="ticker__val">{it.val}</span>
            <span className={`ticker__chg ticker__chg--${it.up ? "up" : "down"}`}>
              {it.chg}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
