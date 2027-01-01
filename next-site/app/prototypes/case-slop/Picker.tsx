"use client";
/* Standard prototype variant picker (spec copied verbatim). Switching calls onPick (which updates ?v=). */
import { useEffect, useLayoutEffect, useRef, useState } from "react";

export default function Picker({ names, current, onPick }: { names: string[]; current: number; onPick: (i: number) => void }) {
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const hl = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);
  const go = (i: number) => { if (i >= 0 && i < names.length) onPick(i); };
  useLayoutEffect(() => {
    const move = () => { const el = items.current[current]; if (el && hl.current) { hl.current.style.width = el.offsetWidth + "px"; hl.current.style.transform = `translateX(${el.offsetLeft}px)`; } };
    move(); window.addEventListener("resize", move); return () => window.removeEventListener("resize", move);
  }, [current]);
  useEffect(() => { requestAnimationFrame(() => requestAnimationFrame(() => setReady(true))); }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable || e.metaKey || e.ctrlKey || e.altKey) return;
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= names.length) go(n - 1);
      else if (e.key === "ArrowRight") go((current + 1) % names.length);
      else if (e.key === "ArrowLeft") go((current - 1 + names.length) % names.length);
    };
    document.addEventListener("keydown", onKey); return () => document.removeEventListener("keydown", onKey);
  });
  return (
    <nav className="proto-picker" aria-label="Prototype variants" data-ready={ready ? "" : undefined}>
      <span ref={hl} className="proto-picker-highlight" aria-hidden="true" />
      {names.map((n, i) => (
        <button key={n} ref={el => { items.current[i] = el; }} className="proto-picker-item" data-active={i === current ? "" : undefined} aria-current={i === current ? "true" : undefined} onClick={() => go(i)}>{n}</button>
      ))}
    </nav>
  );
}
