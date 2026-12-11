/* PROTOTYPE — hand-built ink-brush strokes (no traced artwork).
   Each stroke is a filled shape: a tapered ribbon along a gently curving
   line, with a few dry-brush streaks breaking off the tail. A seeded
   random keeps every stroke stable between renders (server = client). */

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

type Pt = [number, number];

function ribbon(pts: Pt[], widths: number[]) {
  const top: Pt[] = [], bot: Pt[] = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len, w = widths[i] / 2;
    top.push([pts[i][0] + nx * w, pts[i][1] + ny * w]);
    bot.push([pts[i][0] - nx * w, pts[i][1] - ny * w]);
  }
  const f = (p: Pt) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
  return `M${f(top[0])}` + top.slice(1).map((p) => `L${f(p)}`).join("") +
    bot.reverse().map((p) => `L${f(p)}`).join("") + "Z";
}

/** One horizontal brush sweep inside a w×h box. */
function strokePaths(w: number, h: number, seed: number, weight: number) {
  const r = rng(seed);
  const n = 48;
  const amp = h * (0.12 + r() * 0.14);
  const phase = r() * Math.PI;
  const pts: Pt[] = [], ws: number[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = w * (0.02 + t * 0.96);
    const y = h / 2 + Math.sin(t * Math.PI * 1.1 + phase) * amp + (r() - 0.5) * h * 0.03;
    // pressure: quick press at the start, swell, long dry taper at the end
    const p = Math.min(1, t / 0.06) * (1 - Math.pow(t, 2.2)) * (0.85 + 0.3 * Math.sin(t * 9 + seed));
    pts.push([x, y]);
    ws.push(Math.max(0.6, weight * p * (0.92 + r() * 0.16)));
  }
  const paths = [ribbon(pts, ws)];
  // dry-brush streaks peeling off the last third
  for (let k = 0; k < 3; k++) {
    const off = (k - 1) * weight * 0.24 + (r() - 0.5) * 1.5;
    const from = Math.floor(n * (0.5 + r() * 0.15)), to = n;
    const sp = pts.slice(from, to).map(([x, y], i, a) => [x + i * 0.6, y + off * (1 + i / a.length)] as Pt);
    const sw = sp.map((_, i, a) => Math.max(0.5, weight * 0.2 * (1 - i / a.length)));
    if (sp.length > 2) paths.push(ribbon(sp, sw));
  }
  return paths;
}

export function BrushStroke({
  w = 600, h = 60, seed = 1, weight = 18, className, style,
}: { w?: number; h?: number; seed?: number; weight?: number; className?: string; style?: React.CSSProperties }) {
  const paths = strokePaths(w, h, seed, weight);
  return (
    <svg className={className} style={style} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      {paths.map((d, i) => <path key={i} d={d} fill="currentColor" />)}
    </svg>
  );
}

/** Four-point sparkle, same family as the site's existing star. */
export function Sparkle({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <path d="M50 4C52 32 68 48 96 50 68 52 52 68 50 96 48 68 32 52 4 50 32 48 48 32 50 4Z" fill="currentColor" />
    </svg>
  );
}

/** Soft cloud, built from overlapping circles — generic, not traced. */
export function Cloud({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 200 90" aria-hidden="true" focusable="false">
      <g fill="currentColor">
        <circle cx="52" cy="58" r="28" /><circle cx="88" cy="40" r="34" /><circle cx="128" cy="48" r="30" />
        <circle cx="160" cy="62" r="22" /><rect x="40" y="58" width="132" height="28" rx="14" />
      </g>
    </svg>
  );
}
