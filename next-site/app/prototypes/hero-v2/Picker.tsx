"use client";
/* PROTOTYPE harness — the standard variant picker (markup, styles and
   behaviour per the prototype spec). Pinned to the top so it never
   covers the desktop taskbar. */
import { Children, useEffect, useLayoutEffect, useRef, useState } from "react";

/** initial: the variant shown when the URL has no ?v (0-based) */
export default function Picker({ names, children, initial = 0 }: { names: string[]; children: React.ReactNode; initial?: number }) {
  const kids = Children.toArray(children);
  const [cur, setCur] = useState(initial);
  const [run, setRun] = useState(0);
  const [ready, setReady] = useState(false);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const hl = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const v = parseInt(new URLSearchParams(location.search).get("v") ?? "", 10);
    if (v >= 1 && v <= names.length) setCur(v - 1);
    requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)));
  }, [names.length]);

  const move = () => {
    const el = items.current[cur], h = hl.current;
    if (!el || !h) return;
    h.style.width = `${el.offsetWidth}px`;
    h.style.transform = `translateX(${el.offsetLeft}px)`;
  };
  useLayoutEffect(move);
  useEffect(() => { window.addEventListener("resize", move); return () => window.removeEventListener("resize", move); });

  const set = (i: number) => {
    if (i < 0 || i >= names.length) return;
    setCur(i);
    const u = new URL(location.href); u.searchParams.set("v", String(i + 1)); history.replaceState(null, "", u);
  };
  const replay = () => setRun((r) => r + 1);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= names.length) set(n - 1);
      else if (e.key === "ArrowRight") set((cur + 1) % names.length);
      else if (e.key === "ArrowLeft") set((cur - 1 + names.length) % names.length);
      else if (e.key === "r" || e.key === "R") replay();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  return (
    <>
      <div key={`${cur}-${run}`}>{kids[cur]}</div>
      <nav className="proto-picker" aria-label="Prototype variants" {...(ready ? { "data-ready": "" } : {})}>
        <span className="proto-picker-highlight" aria-hidden="true" ref={hl} />
        {names.map((n, i) => (
          <button key={n} ref={(el) => { items.current[i] = el; }} className="proto-picker-item" onClick={() => set(i)}
            {...(i === cur ? { "data-active": "", "aria-current": "true" as const } : {})}>{n}</button>
        ))}
        <span className="proto-picker-divider" aria-hidden="true" />
        <button className="proto-picker-item proto-picker-replay" aria-label="Replay animation (R)" onClick={replay}>↻</button>
      </nav>
    </>
  );
}
