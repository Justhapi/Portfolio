"use client";
/* Turns the case nav dark once the page has scrolled past the cover (hero), so the
   bar keeps contrast over the light page below. The cover is sticky and the page body
   slides over it, so "past the hero" means the body's top has reached the nav. The flag (.past-hero)
   lives on the .case root because the nav re-renders its own className. */
import { useEffect } from "react";

export default function NavTone() {
  useEffect(() => {
    const body = document.querySelector<HTMLElement>(".case-body");
    const nav = document.querySelector<HTMLElement>(".case-nav");
    const root = document.querySelector(".case");
    if (!body || !nav || !root) return;
    let raf = 0;
    const check = () => { raf = 0; root.classList.toggle("past-hero", body.getBoundingClientRect().top <= nav.offsetHeight); };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); root.classList.remove("past-hero"); };
  }, []);
  return null;
}
