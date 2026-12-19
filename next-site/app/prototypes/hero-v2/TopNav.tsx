"use client";
/* PROTOTYPE — one centred nav bar (name + Work · About · Connect) in the
   window kit: a periwinkle chip with an ink outline and cyan shadow. It stays
   out of the way on the hero (which has its own chat choices) and slides in
   once you scroll past it; the current section is highlighted, and it steps
   aside again while the Connect footer (with its own links) is on screen. */
import { useEffect, useRef, useState } from "react";
import { getLenis } from "@/components/lenisInstance";

const LINKS = [
  { id: "ph-projects", label: "Work" },
  { id: "ph-about", label: "About" },
  { id: "ph-connect", label: "Connect" },
] as const;

function go(id: string | null) {
  const el = id ? document.getElementById(id) : null;
  const lenis = getLenis();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!el) { if (lenis) lenis.scrollTo(0); else scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); return; }
  if (lenis) lenis.scrollTo(el, { offset: -80 });
  else scrollTo({ top: el.getBoundingClientRect().top + scrollY - 80, behavior: reduce ? "auto" : "smooth" });
}

export default function TopNav() {
  const [active, setActive] = useState<string | null>(null);
  const [away, setAway] = useState(true); // starts hidden: the page opens on the hero
  const pill = useRef<HTMLDivElement>(null);
  const hl = useRef<HTMLSpanElement>(null);
  const atFoot = useRef(false);

  // which section is under the middle of the screen
  useEffect(() => {
    const pick = () => {
      const mid = innerHeight * 0.4;
      let cur: string | null = null;
      for (const l of LINKS) { const el = document.getElementById(l.id); if (el && el.getBoundingClientRect().top <= mid) cur = l.id; }
      setActive(cur);
      const foot = document.querySelector(".ph-cd__foot");
      // hidden until the hero has scrolled away (its bottom edge passes under the bar)
      const hero = document.querySelector(".mh-hero, .ph-hero");
      const onHero = !!hero && hero.getBoundingClientRect().bottom > 72;
      // the footer hides the bar with a 120px buffer: it goes once the footer is 40px into view and
      // only comes back once the footer is fully out again, so the scroll easing to a stop at the
      // end of the page can't flick it in and out
      if (foot) {
        const ft = foot.getBoundingClientRect().top;
        if (ft < innerHeight - 40) atFoot.current = true;
        else if (ft > innerHeight + 80) atFoot.current = false;
      }
      setAway(onHero || atFoot.current);
    };
    let raf = 0;
    const on = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; pick(); }); };
    pick(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);

  // slide the highlight under the active link
  useEffect(() => {
    const box = pill.current, h = hl.current;
    if (!box || !h) return;
    const a = box.querySelector<HTMLElement>("[aria-current='true']");
    if (!a) { h.style.opacity = "0"; return; }
    h.style.opacity = "1"; h.style.width = `${a.offsetWidth}px`; h.style.transform = `translateX(${a.offsetLeft}px)`;
  }, [active]);

  return (
    <header className="ph-nav" data-away={away || undefined} aria-hidden={away || undefined} inert={away || undefined}>
      <nav aria-label="Site">
        <div className="ph-nav__pill" ref={pill}>
          <a className="ph-nav__name" href="#main" onClick={(e) => { e.preventDefault(); go(null); }}>Kathleen Li</a>
          <span className="ph-nav__sep" aria-hidden="true" />
          <span className="ph-nav__hl" ref={hl} aria-hidden="true" />
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} aria-current={active === l.id ? "true" : undefined} onClick={(e) => { e.preventDefault(); go(l.id); }}>{l.label}</a>
          ))}
        </div>
      </nav>
    </header>
  );
}
