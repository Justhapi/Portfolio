"use client";
/* PROTOTYPE — holds the bag's drop until the About section fills 80% of the window
   (or is fully on screen, if shorter); then marks the section with data-drop, which
   home.css uses to start the fade + fall. Plays once. */
import { useEffect, useRef } from "react";

export default function BagDrop() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const sec = ref.current?.closest("section"); if (!sec) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { sec.setAttribute("data-drop", ""); return; }
    const check = () => {
      const r = sec.getBoundingClientRect();
      const seen = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
      if (seen >= Math.min(innerHeight, r.height) * 0.8) { sec.setAttribute("data-drop", ""); stop(); }
    };
    const stop = () => { removeEventListener("scroll", check); removeEventListener("resize", check); };
    addEventListener("scroll", check, { passive: true }); addEventListener("resize", check);
    check();
    return stop;
  }, []);
  return <span ref={ref} hidden />;
}
