"use client";
import { useEffect, useState } from "react";

export function Preloader() {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let p = 0;
    const id = setInterval(() => {
      p = Math.min(100, p + Math.random() * 16 + 4);
      setPct(Math.round(p));
      if (p >= 100) {
        clearInterval(id);
        setTimeout(() => setDone(true), 400);
      }
    }, 110);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="preloader" data-done={done ? "1" : "0"}>
      <div className="preloader__inner">
        <img className="preloader__mark" src="/logo-completa.png" alt="Hardstone" />
        <div className="preloader__bar" />
        <div className="preloader__num">
          {String(pct).padStart(3, "0")} · CUIABÁ · BRASIL
        </div>
      </div>
    </div>
  );
}
