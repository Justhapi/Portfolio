"use client";
/* PROTOTYPE — fades section titles and side-column panels in as they enter the view.
   Marks each target with data-rv up front, then data-in once ~25% of it is visible. Plays once. */
import { useEffect } from "react";

const TARGETS = ".ph-yellow, .ph-projects__sticky .ph-process-wrap, .ph-projects__sticky .ph-salmon, #ph-about .ph-blue, #ph-about .ph-salmon";

export default function SectionReveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = [...document.querySelectorAll<HTMLElement>(TARGETS)];
    els.forEach((el) => el.setAttribute("data-rv", ""));
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.setAttribute("data-in", ""); io.unobserve(e.target); }
    }, { threshold: 0.25 });
    els.forEach((el) => io.observe(el));
    return () => { io.disconnect(); els.forEach((el) => { el.removeAttribute("data-rv"); el.removeAttribute("data-in"); }); };
  }, []);
  return null;
}
