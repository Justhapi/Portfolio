"use client";
/* PROTOTYPE — keeps the 1280px desktop layout intact on narrower windows
   by zooming it to fit (CSS can't divide lengths, so the ratio is set here).
   Phones (≤ 767px) ignore it and use the stacked layout. */
import { useEffect } from "react";

export default function ScaleFit() {
  useEffect(() => {
    const set = () => {
      const w = document.documentElement.clientWidth;
      document.documentElement.style.setProperty("--ph-z", String(Math.min(1, w / 1280)));
    };
    set();
    window.addEventListener("resize", set);
    return () => {
      window.removeEventListener("resize", set);
      document.documentElement.style.removeProperty("--ph-z");
    };
  }, []);
  return null;
}
