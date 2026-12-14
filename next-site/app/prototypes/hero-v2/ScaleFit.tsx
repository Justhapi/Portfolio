"use client";
/* PROTOTYPE — keeps the 1280px desktop layout intact on narrower windows
   by zooming it to fit (CSS can't divide lengths, so the ratio is set here).
   The hero gets its own ratio that also fits the window's height.
   Phones (≤ 767px) ignore it and use the stacked layout. */
import { useEffect } from "react";

export default function ScaleFit() {
  useEffect(() => {
    const set = () => {
      const w = document.documentElement.clientWidth;
      const h = window.innerHeight;
      document.documentElement.style.setProperty("--ph-z", String(Math.min(1, w / 1280)));
      // the hero also fits the screen's height, so it can sit centred in one screen
      document.documentElement.style.setProperty("--ph-hz", String(Math.min(1, w / 1280, (h - 40) / 832)));
    };
    set();
    window.addEventListener("resize", set);
    return () => {
      window.removeEventListener("resize", set);
      document.documentElement.style.removeProperty("--ph-z");
      document.documentElement.style.removeProperty("--ph-hz");
    };
  }, []);
  return null;
}
