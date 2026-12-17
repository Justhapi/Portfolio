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
      // keeps at least a 64px gutter on each side (1280 frame + 2×64), so nothing runs up to the window edge
      document.documentElement.style.setProperty("--ph-z", String(Math.min(1, (w - 128) / 1280)));
      // projects: the side panel stays full size and slides left while the projects column
      // zooms into the rest; once that column would go under 70%, both shrink together
      // (continuous at the hand-off, so widening the window never jumps)
      const pl = Math.min(64, Math.max(0, (w - 1280) / 2));
      const avail = w - pl - 64;
      const MIN = 0.7;
      let sz = 1, mz = Math.min(1, (avail - 456) / 824);
      if (mz < MIN) sz = avail / (456 + MIN * 824);
      // short windows: the side panel scales to fit its full stack (75 + header 100 + 48 + panel 480
      // + 50 + intro 88 + 75 = 916px tall) rather than squashing the panel into the header
      sz = Math.min(sz, h / 916);
      mz = Math.min(1, (avail - 456 * sz) / 824);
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
      document.documentElement.style.removeProperty("--ph-mz");
      document.documentElement.style.removeProperty("--ph-sz");
      document.documentElement.style.removeProperty("--ph-hz");
    };
  }, []);
  return null;
}
