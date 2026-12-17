"use client";
/* PROTOTYPE — layered scroll parallax. Each [data-px="speed"] element drifts against the
   scroll by (its distance from the screen's middle × speed), capped at ±90px (more for the fast dot layers, so they visibly outpace the hexagons), so far layers
   (blurred hexagons) lag more gently than near ones; every hexagon and dot has its own speed for depth, and titles/panels move at their own
   rates. The fade's two screentone layers get speeds through CSS variables. Off for
   reduced motion and on phones. */
import { useEffect } from "react";

const TONES: [string, number][] = [["--px-tone-a", 0.1], ["--px-tone-b", 0.18]];

export default function Parallax() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || matchMedia("(max-width: 767px)").matches) return;
    const els = [...document.querySelectorAll<HTMLElement | SVGElement>("[data-px]")];
    const fade = document.querySelector<HTMLElement>(".mh-fade");
    const cap = (v: number, s = 0) => { const m = Math.max(90, 900 * Math.abs(s)); return Math.max(-m, Math.min(m, v)); };
    let raf = 0;
    const run = () => {
      raf = 0;
      const mid = innerHeight / 2;
      const rects = new Map<Element, DOMRect>(); // one measure per host (each hexagon/dot shares its svg's)
      for (const el of els) {
        const host = (el instanceof SVGElement && el.ownerSVGElement) ? el.ownerSVGElement : el;
        let r = rects.get(host);
        if (!r) { r = host.getBoundingClientRect(); rects.set(host, r); }
        if (r.bottom < -200 || r.top > innerHeight + 200) continue;
        const s = Number(el.getAttribute("data-px"));
        const v = cap(-((r.top + r.height / 2) - mid) * s, s);
        el.style.transform = `translate3d(0, ${v.toFixed(1)}px, 0)`;
      }
      if (fade) {
        const r = fade.getBoundingClientRect();
        const d = (r.top + r.height / 2) - mid;
        for (const [k, s] of TONES) fade.style.setProperty(k, `${cap(-d * s).toFixed(1)}px`);
      }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run();
    addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf); els.forEach((el) => (el.style.transform = "")); };
  }, []);
  return null;
}
