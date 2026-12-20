"use client";
/* PROTOTYPE — the hexagon field from Kathleen's Figma 2972:21095, alive: every glass hexagon,
   glow dot and speck floats on its own slow drift and fades out and back in at its own random
   rhythm, like particles in a manhua panel. Each piece is a small pre-drawn image (HexFloatData),
   so the blurs are never re-drawn while things move — only transform and opacity animate.
   Each piece also keeps its scroll parallax speed (data-px, measured against the whole field).
   The 1440 × 740 field covers its box like the old SVG did (xMidYMin slice). Motion pauses off
   screen and is off for reduced motion. */
import { useEffect, useRef, useState } from "react";
import { HEX_ITEMS } from "./HexFloatData";

/** small seeded random, so server and client render the same values */
const rnd = (i: number, k: number) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;


/** one piece of the field: its float + blink settings come from its index, so both copies of a
    drifting piece (and server + client) match */
function Piece({ i, dx = 0, slide = false }: { i: number; dx?: number; slide?: boolean }) {
  const [kind, src, x, y, w, h, o, px] = HEX_ITEMS[i];
  const far = kind === "far", dot = kind === "dot", speck = kind === "speck";
  // drift: far hexagons sway wide and slow, near ones less, dots and specks bob quickly
  const amp = far ? lerp(10, 22, rnd(i, 1)) : dot ? lerp(5, 11, rnd(i, 1)) : speck ? lerp(3, 7, rnd(i, 1)) : lerp(6, 14, rnd(i, 1));
  const ang = rnd(i, 2) * Math.PI * 2;
  const style = {
    left: x + dx, top: y, width: w, height: h, "--o": o,
    "--fx": `${(Math.cos(ang) * amp).toFixed(1)}px`, "--fy": `${(Math.sin(ang) * amp - amp * 0.4).toFixed(1)}px`,
    "--fr": `${(far || kind === "hex" ? lerp(-6, 6, rnd(i, 3)) : 0).toFixed(1)}deg`,
    "--fd": `${(far ? lerp(11, 19, rnd(i, 4)) : speck ? lerp(4, 8, rnd(i, 4)) : lerp(6, 12, rnd(i, 4))).toFixed(1)}s`,
    "--fdl": `${(-rnd(i, 5) * 20).toFixed(1)}s`,
    // appear / disappear: each piece has its own cycle and starts at a random point in it
    "--bd": `${(dot || speck ? lerp(3.5, 9, rnd(i, 6)) : lerp(9, 22, rnd(i, 6))).toFixed(1)}s`,
    "--bdl": `${(-rnd(i, 7) * 22 - (dx ? 5 : 0)).toFixed(1)}s`, // the repeat copy blinks out of step with the first
  } as React.CSSProperties;
  if (slide) {
    // its own pace across the field (far slowest, sparks quickest, every piece different); both
    // copies share it so the pair stays one field-width apart and loops without a seam
    // all slower than the slowest person behind her (~13.6px/s: 1500px in 110s): sparks
    // ~7.6–11px/s, hexagons ~6–9px/s, far hexagons ~4.5–6.5px/s, each at its own pace
    const sd = far ? lerp(220, 320, rnd(i, 8)) : dot || speck ? lerp(130, 190, rnd(i, 8)) : lerp(160, 240, rnd(i, 8));
    // their bob slows to match the drift
    const fd = parseFloat(style["--fd" as keyof typeof style] as string) * 1.4;
    Object.assign(style, { "--fd": `${fd.toFixed(1)}s`, "--sd": `${sd.toFixed(1)}s`, "--sdl": `${(-rnd(i, 9) * sd).toFixed(1)}s` });
  }
  return (
    <span className={`hf__i hf__i--${kind}${slide ? " hf__i--slide" : ""}`} style={style} data-px={px} data-px-host=".hf">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {speck ? <i /> : <img src={src} alt="" decoding="async" />}
    </span>
  );
}

/** drift: every piece slides right → left at its own pace on an endless loop (each has a twin one
    field-width behind it), far hexagons slowest, sparks quickest — the world passing while she walks */
export default function HexFloat({ className = "", drift = false }: { className?: string; drift?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = root.current; if (!el) return;
    const fit = () => el.style.setProperty("--hk", String(Math.max(el.clientWidth / 1440, el.clientHeight / 740)));
    fit();
    const ro = new ResizeObserver(fit); ro.observe(el);
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: "200px" }); io.observe(el);
    // decode every piece ahead of time, while the browser is idle, so scrolling into the field
    // never stalls on image decoding (that was a hitch right as Connect came into view)
    const decodeAll = () => el.querySelectorAll("img").forEach((img) => img.decode().catch(() => {}));
    if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(decodeAll, { timeout: 2000 }); else setTimeout(decodeAll, 300);
    return () => { ro.disconnect(); io.disconnect(); };
  }, []);
  const idx = HEX_ITEMS.map((_, i) => i);
  return (
    <div className={`hf ${className}`} ref={root} data-on={on || undefined} aria-hidden="true">
      <div className="hf__field">
        {drift
          ? idx.flatMap((i) => [<Piece key={i} i={i} slide />, <Piece key={`${i}b`} i={i} dx={1440} slide />])
          : idx.map((i) => <Piece key={i} i={i} />)}
      </div>
    </div>
  );
}
