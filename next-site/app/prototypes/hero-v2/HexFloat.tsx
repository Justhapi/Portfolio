"use client";
/* PROTOTYPE — the hexagon field from Kathleen's Figma 2972:21095, alive: every glass hexagon,
   glow dot and speck floats on its own slow drift and fades out and back in at its own random
   rhythm, like particles in a manhua panel. Each piece is a small pre-drawn image (HexFloatData),
   so the blurs are never re-drawn while things move — only transform and opacity animate.
   Scroll parallax runs per group (a slower and a faster half of each depth layer, data-px on .hf__px).
   The 1440 × 740 field covers its box like the old SVG did (xMidYMin slice). Motion pauses off
   screen and is off for reduced motion. */
import { useEffect, useRef } from "react";
import { HEX_ITEMS } from "./HexFloatData";

/** small seeded random, so server and client render the same values */
const rnd = (i: number, k: number) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;


/** one piece of the field: its float + blink settings come from its index, so both copies of a
    drifting piece (and server + client) match */
function Piece({ i, dx = 0, slide = false }: { i: number; dx?: number; slide?: boolean }) {
  const [kind, src, x, y, w, h, o] = HEX_ITEMS[i];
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
    <span className={`hf__i hf__i--${kind}${slide ? " hf__i--slide" : ""}`} style={style}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {speck ? <i /> : <img src={src} alt="" decoding="async" />}
    </span>
  );
}

/** drift: every piece slides right → left at its own pace on an endless loop (each has a twin one
    field-width behind it), far hexagons slowest, sparks quickest — the world passing while she walks */
const LAYERS: string[][] = [["far"], ["hex"], ["dot", "speck"]];
/** split pieces into a slower and a faster half by their parallax speed; each half moves at its mean */
function halves(ids: number[]): [number[], number][] {
  if (!ids.length) return [];
  const sorted = [...ids].sort((a, b) => HEX_ITEMS[a][7] - HEX_ITEMS[b][7]);
  const parts = sorted.length < 4 ? [sorted] : [sorted.slice(0, sorted.length >> 1), sorted.slice(sorted.length >> 1)];
  return parts.map((g) => [g, g.reduce((t, i) => t + HEX_ITEMS[i][7], 0) / g.length]);
}

/** sparse: keep one piece in every `sparse` (from `offset`), for the light scatter between sections */
export default function HexFloat({ className = "", drift = false, sparse = 1, offset = 0 }: { className?: string; drift?: boolean; sparse?: number; offset?: number }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current; if (!el) return;
    const fit = () => el.style.setProperty("--hk", String(Math.max(el.clientWidth / 1440, el.clientHeight / 740)));
    fit();
    const ro = new ResizeObserver(fit); ro.observe(el);
    // on/off straight on the element (no React re-render of every piece mid-scroll, which hitched)
    const io = new IntersectionObserver(([e]) => el.toggleAttribute("data-on", e.isIntersecting), { rootMargin: "200px" }); io.observe(el);
    // decode every piece ahead of time, while the browser is idle, so scrolling into the field
    // never stalls on image decoding (that was a hitch right as Connect came into view)
    const decodeAll = () => el.querySelectorAll("img").forEach((img) => img.decode().catch(() => {}));
    if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(decodeAll, { timeout: 2000 }); else setTimeout(decodeAll, 300);
    return () => { ro.disconnect(); io.disconnect(); };
  }, []);
  const idx = HEX_ITEMS.map((_, i) => i).filter((i) => (i + offset) % sparse === 0);
  return (
    <div className={`hf ${className}`} ref={root} aria-hidden="true">
      <div className="hf__field">
        {/* three depth layers: far hexagons / hexagons / sparks */}
        {LAYERS.map((kinds, d) => (
          <div key={d} className="hf__layer" data-d={d}>
            {/* scroll parallax per group, not per piece: each layer's pieces are split into a slower
                and a faster half (their mean speed), so a scroll frame writes 6 transforms per field
                instead of one per piece (that per-piece restyling is what juddered at the bottom) */}
            {halves(idx.filter((i) => kinds.includes(HEX_ITEMS[i][0]))).map(([group, speed], g) => (
              <div key={g} className="hf__px" data-px={speed.toFixed(3)} data-px-host=".hf">
                {drift
                  ? group.flatMap((i) => [<Piece key={i} i={i} slide />, <Piece key={`${i}b`} i={i} dx={1440} slide />])
                  : group.map((i) => <Piece key={i} i={i} />)}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
