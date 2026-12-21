"use client";
/* PROTOTYPE — the page backdrop from Kathleen's sketch (Dec 20): one white ribbon winding down
   the lavender page (assets/flow-ribbon.webp), with a nearer layer of screentone and faint glass
   hexagons (assets/flow-tone.webp). Both are stretched over the whole page behind every section
   and lag behind the scroll at different rates, so the ribbon reads as the farthest layer.
   Static for reduced motion and on phones. */
import { useEffect, useRef } from "react";
import HexFloat from "./HexFloat";

const LAYERS: [string, number][] = [["ph-flow__ribbon", 0.14], ["ph-flow__tone", 0.07]];

export default function PageFlow() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current; if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || matchMedia("(max-width: 767px)").matches) return;
    // scroll-driven where supported: the drift is a CSS animation on the page's scroll timeline,
    // so it never lags the scroll; JS only keeps --flow-max (the scroll distance) up to date
    if (CSS.supports("animation-timeline: scroll()")) {
      const set = () => el.style.setProperty("--flow-max", `${Math.max(0, document.documentElement.scrollHeight - innerHeight)}px`);
      set();
      LAYERS.forEach(([c, s]) => {
        const l = el.querySelector<HTMLElement>(`.${c}`)!;
        l.style.setProperty("--s", String(s));
        l.style.animation = "flow-drift linear both";
        l.style.setProperty("animation-timeline", "scroll(root)");
      });
      const ro = new ResizeObserver(set); ro.observe(document.body);
      addEventListener("resize", set);
      return () => { ro.disconnect(); removeEventListener("resize", set); };
    }
    const layers = LAYERS.map(([c, s]) => [el.querySelector<HTMLElement>(`.${c}`)!, s] as const);
    let raf = 0, last = -1;
    const run = () => {
      raf = 0;
      const y = scrollY; if (y === last) return; last = y;
      for (const [l, s] of layers) l.style.transform = `translate3d(0, ${(y * s).toFixed(1)}px, 0)`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run();
    addEventListener("scroll", on, { passive: true });
    return () => { removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className="ph-flow" ref={root} aria-hidden="true">
      <div className="ph-flow__ribbon" />
      <div className="ph-flow__tone">
        {/* a light scatter of glass hexagons and particles between the sections; they blink in and out */}
        {[22, 46, 68].map((top, i) => (
          <div key={top} className="ph-flow__hex" style={{ top: `${top}%` }}><HexFloat sparse={4} offset={i} /></div>
        ))}
      </div>
    </div>
  );
}
