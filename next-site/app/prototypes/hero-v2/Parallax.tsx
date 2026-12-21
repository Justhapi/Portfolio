"use client";
/* PROTOTYPE — layered scroll parallax. Each [data-px="speed"] element drifts against the
   scroll by (its distance from the screen's middle × speed), capped at ±90px (more for the fast dot layers, so they visibly outpace the hexagons), so far layers
   (blurred hexagons) lag more gently than near ones; every hexagon and dot has its own speed for depth, and titles/panels move at their own
   rates; pinned side-panel pieces measure their section (data-px-host). The fade's two screentone layers get speeds through CSS variables. Off for
   reduced motion and on phones. */
import { useEffect } from "react";

const TONES: [string, number][] = [["--px-tone-a", 0.1], ["--px-tone-b", 0.18]];

export default function Parallax() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || matchMedia("(max-width: 767px)").matches) return;
    // the pinned side column (Work, 1280px up) holds still: its label, panel and toolkit keep
    // fixed gaps, so the panel stays centred between them instead of drifting off-middle
    const els = [...document.querySelectorAll<HTMLElement | SVGElement>("[data-px]")]
      .filter((el) => !(innerWidth >= 1280 && el.closest(".ph-projects__sticky")));
    const fades = [...document.querySelectorAll<HTMLElement>(".mh-fade, .ph-cc__fade")]; // hero → work fade, Connect fade-in
    const cap = (v: number, s = 0) => { const m = Math.max(90, 900 * Math.abs(s)); return Math.max(-m, Math.min(m, v)); };
    // hosts resolved once (each hexagon/dot shares its svg; data-px-host measures another element)
    const items = els.map((el) => {
      const hostSel = el.getAttribute("data-px-host");
      const host = hostSel ? (el.closest(hostSel) ?? el) : (el instanceof SVGElement && el.ownerSVGElement) ? el.ownerSVGElement : el;
      return { el, host, s: Number(el.getAttribute("data-px")), last: NaN };
    });
    const hosts = [...new Set(items.map((i) => i.host))];
    // Where the browser supports scroll-driven animations, the same drift runs as a CSS animation
    // on a view timeline of each host, so it moves in the same frame as the scroll instead of one
    // frame behind it (a fast fling into the bottom of the page made the JS-driven layers jitter).
    // Each drift is linear from −A (host entering below) to +A (host leaving above), with A the old
    // speed × half the travel, capped as before. JS only sets the amplitudes, once and on resize.
    if (CSS.supports("animation-timeline: view()")) {
      hosts.forEach((h, i) => (h as HTMLElement).style.setProperty("view-timeline-name", `--pxh${i}`));
      const size = () => {
        const vh = innerHeight;
        const hs = new Map(hosts.map((h) => [h, h.getBoundingClientRect().height]));
        for (const it of items) {
          const travel = (vh + hs.get(it.host)!) / 2;
          it.el.style.setProperty("--pxa", `${cap(-travel * it.s, it.s).toFixed(1)}px`);
        }
        fades.forEach((f) => {
          const travel = (vh + f.getBoundingClientRect().height) / 2;
          f.style.setProperty("--pta", `${cap(-travel * TONES[0][1]).toFixed(0)}px`);
          f.style.setProperty("--ptb", `${cap(-travel * TONES[1][1]).toFixed(0)}px`);
        });
      };
      size();
      for (const it of items) {
        const st = it.el.style;
        st.animation = "px-drift linear both";
        st.setProperty("animation-timeline", `--pxh${hosts.indexOf(it.host)}`);
        st.setProperty("animation-range", "cover 0% cover 100%");
      }
      // the fades' screentone pseudo-elements animate in home.css on the fade's view timeline (--pxf),
      // reading the amplitude --pta set above
      let t = 0;
      const re = () => { clearTimeout(t); t = window.setTimeout(size, 150); };
      addEventListener("resize", re);
      return () => {
        removeEventListener("resize", re); clearTimeout(t);
        for (const it of items) { it.el.style.animation = ""; it.el.style.removeProperty("--pxa"); }
        hosts.forEach((h) => (h as HTMLElement).style.removeProperty("view-timeline-name"));
        fades.forEach((f) => { f.style.removeProperty("--pta"); f.style.removeProperty("--ptb"); });
      };
    }
    let raf = 0;
    const run = () => {
      raf = 0;
      const mid = innerHeight / 2, vh = innerHeight;
      // read everything first, then write: reading a rect after a style write forces a fresh layout,
      // and doing that once per host every scroll frame is what made the page stutter
      const rects = new Map<Element, DOMRect>();
      for (const h of hosts) rects.set(h, h.getBoundingClientRect());
      const fr = fades.map((f) => f.getBoundingClientRect());
      for (const it of items) {
        const r = rects.get(it.host)!;
        // an element that measures itself must ignore the drift it already has, or each frame
        // corrects the last one and it shakes as the scroll eases to a stop
        const self = it.host === it.el && !Number.isNaN(it.last) ? it.last : 0;
        if (r.bottom < -200 || r.top > vh + 200) continue;
        const v = Math.round(cap(-((r.top - self + r.height / 2) - mid) * it.s, it.s) * 100) / 100;
        if (v === it.last) continue; // nothing to repaint
        it.last = v;
        it.el.style.transform = `translate3d(0, ${v}px, 0)`;
      }
      fades.forEach((fade, i) => {
        const r = fr[i];
        if (r.bottom < -200 || r.top > vh + 200) return;
        const d = (r.top + r.height / 2) - mid;
        for (const [k, s] of TONES) { const v = `${cap(-d * s).toFixed(0)}px`; if (fade.style.getPropertyValue(k) !== v) fade.style.setProperty(k, v); } // whole pixels, and only when it changes
      });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run();
    addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf); els.forEach((el) => (el.style.transform = "")); };
  }, []);
  return null;
}
