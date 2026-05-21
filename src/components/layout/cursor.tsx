"use client";
import { useEffect, useRef, useState } from "react";

export function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"default" | "link" | "view">("default");

  useEffect(() => {
    if (window.matchMedia("(max-width: 900px)").matches) return;
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, dx = x, dy = y;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX; ty = e.clientY; dx = e.clientX; dy = e.clientY;
    };
    const tick = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      ring.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      dot.style.transform = `translate(${dx}px, ${dy}px) translate(-50%, -50%)`;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMove);

    const onOver = (e: MouseEvent) => {
      const tgt = (e.target as Element).closest(
        "a, button, .burger, .op, .cert, .menu__nav li, .hero__video, .dan-img, .op__img, .gal__item, .map__pin"
      );
      if (!tgt) { setState("default"); return; }
      if (tgt.matches(".hero__video, .dan-img, .op__img, .gal__item")) setState("view");
      else setState("link");
    };
    window.addEventListener("mouseover", onOver);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor cursor--ring" data-state={state} />
      <div ref={dotRef} className="cursor cursor--dot" data-state={state} />
    </>
  );
}
