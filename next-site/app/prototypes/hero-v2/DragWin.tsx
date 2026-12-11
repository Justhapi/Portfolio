"use client";
/* PROTOTYPE — a hero window (it pops in via CSS, see home.css) that can be
   dragged around the desktop by its title bar (desktop layout only).
   Dragging tracks the pointer 1:1 from where it was grabbed, rubber-bands
   past the edges of the hero, and springs back inside on release. */
import { useEffect, useRef } from "react";
import { SETTLE, ease, reducedMotion, rubberband } from "./motion";

let topZ = 10;

export default function DragWin({ className, style, children }: {
  className: string; style: React.CSSProperties; children: React.ReactNode;
}) {
  const el = useRef<HTMLDivElement>(null);
  const off = useRef({ x: 0, y: 0 });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const node = el.current;
    const t = e.target as HTMLElement;
    if (!node || e.button !== 0 || !t.closest(".ph-win__bar") || t.closest("button, a")) return;
    if (!matchMedia("(min-width: 768px)").matches) return; // phones: stacked, no dragging
    const frame = node.offsetParent as HTMLElement;
    const zoom = parseFloat(getComputedStyle(frame).zoom || "1") || 1;
    const start = { x: e.clientX, y: e.clientY, ox: off.current.x, oy: off.current.y };
    // bounds: keep the whole window inside the hero frame
    const minX = -node.offsetLeft, maxX = frame.clientWidth - node.offsetLeft - node.offsetWidth;
    const minY = -node.offsetTop, maxY = frame.clientHeight - node.offsetTop - node.offsetHeight;
    const soft = (v: number, lo: number, hi: number, dim: number) => (v < lo ? lo + rubberband(v - lo, dim) : v > hi ? hi + rubberband(v - hi, dim) : v);

    node.getAnimations().forEach((a) => a.finish());
    node.setPointerCapture(e.pointerId);
    node.style.zIndex = String(++topZ);
    node.classList.add("is-dragging");

    const move = (ev: PointerEvent) => {
      const x = soft(start.ox + (ev.clientX - start.x) / zoom, minX, maxX, node.offsetWidth);
      const y = soft(start.oy + (ev.clientY - start.y) / zoom, minY, maxY, node.offsetHeight);
      off.current = { x, y };
      node.style.transform = `translate(${x}px, ${y}px)`;
    };
    const up = () => {
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerup", up);
      node.removeEventListener("pointercancel", up);
      node.classList.remove("is-dragging");
      const cx = Math.min(maxX, Math.max(minX, off.current.x));
      const cy = Math.min(maxY, Math.max(minY, off.current.y));
      if (cx !== off.current.x || cy !== off.current.y) {
        const from = node.style.transform;
        off.current = { x: cx, y: cy };
        node.style.transform = `translate(${cx}px, ${cy}px)`;
        if (!reducedMotion()) node.animate([{ transform: from }, { transform: node.style.transform }], ease(SETTLE));
      }
    };
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerup", up);
    node.addEventListener("pointercancel", up);
  };

  // phones use the stacked layout; drop any desktop offset when crossing over
  useEffect(() => {
    const mq = matchMedia("(min-width: 768px)");
    const reset = () => { if (!mq.matches && el.current) { off.current = { x: 0, y: 0 }; el.current.style.transform = ""; } };
    mq.addEventListener("change", reset);
    return () => mq.removeEventListener("change", reset);
  }, []);

  return <div ref={el} className={className} style={style} onPointerDown={onPointerDown}>{children}</div>;
}
