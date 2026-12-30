"use client";
/* PROTOTYPE — keeps the 1280px desktop layout intact on narrower windows
   by zooming it to fit, with a 64px page gutter (CSS can't divide lengths, so the ratio is set here).
   The hero gets its own ratio that also fits the window's height.
   Phones (≤ 767px) ignore it and use the stacked layout. */
import { useEffect } from "react";

export default function ScaleFit() {
  useEffect(() => {
    const set = () => {
      const w = document.documentElement.clientWidth;
      const h = window.innerHeight;
      // Dec 20: the sections sit in a narrower centred column so the page's ribbon shows around
      // them; every section title starts at the same x (--ph-L). Side-by-side work from 1280px up
      // (side panel + browser scaled together), stacked below that.
      const MAIN = 904, SIDE = 456, GAP = 16, PAD = 30; // the side panel's own left padding before its title
      const CW = w >= 1280 ? Math.min(1500, 0.66 * w) : 0.84 * w;
      const L = (w - CW) / 2;
      let sz = 1, mz: number;
      if (w >= 1280) {
        const k = CW / (SIDE - PAD + GAP + MAIN); // title → browser's right edge fills the column
        sz = Math.min(k, (h - 390) / (document.querySelector(".ph--tools-side") ? 560 : 720)); // the toolkit prototype moves the toolbox beside the panel, freeing its 138px row // short windows: the side panel's full stack still fits (458 — label, gaps, toolkit — + the process panel's 262 scale with sz; its 380 of full-size bubbles do not)
        mz = k;
      } else {
        mz = w < 768 ? (w - 32) / MAIN : Math.min(1, CW / MAIN); // phones: the Work browser shrinks to the page width
      }
      // About / Connect frames: title at frame x 100, content to x 1280
      document.documentElement.style.setProperty("--ph-z", String(Math.min(1, CW / 1180)));
      document.documentElement.style.setProperty("--ph-L", `${L}px`);
      document.documentElement.style.setProperty("--ph-sz", String(sz));
      document.documentElement.style.setProperty("--ph-mz", String(mz));
      // the hero also fits the screen's height, so it can sit centred in one screen
      document.documentElement.style.setProperty("--ph-hz", String(Math.min(1, w / 1280, (h - 40) / 832)));
    };
    set();
    window.addEventListener("resize", set);
    return () => {
      window.removeEventListener("resize", set);
      document.documentElement.style.removeProperty("--ph-z");
      document.documentElement.style.removeProperty("--ph-L");
      document.documentElement.style.removeProperty("--ph-mz");
      document.documentElement.style.removeProperty("--ph-sz");
      document.documentElement.style.removeProperty("--ph-hz");
    };
  }, []);
  return null;
}
