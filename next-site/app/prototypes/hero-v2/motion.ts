/* PROTOTYPE — shared spring motion for the hero (Apple-style damping ratio
   + response, baked into a CSS linear() easing for the Web Animations API). */
export function spring(damping: number, response: number) {
  const w = (2 * Math.PI) / response;
  const x = (t: number) => {
    if (damping >= 1) return 1 - Math.exp(-w * t) * (1 + w * t);
    const wd = w * Math.sqrt(1 - damping * damping);
    return 1 - Math.exp(-damping * w * t) * (Math.cos(wd * t) + ((damping * w) / wd) * Math.sin(wd * t));
  };
  let end = response;
  while (end < 3 && Math.abs(1 - x(end)) + Math.abs(1 - x(end - 0.016)) > 0.002) end += 0.016;
  const pts = Array.from({ length: 41 }, (_, i) => x((end * i) / 40).toFixed(4));
  pts[40] = "1";
  return { duration: Math.round(end * 1000), easing: `linear(${pts.join(", ")})` };
}

export const LIVELY = spring(0.72, 0.42); // things arriving: small, quick overshoot
export const SETTLE = spring(1, 0.38); // things repositioning: glide, no bounce

export function ease(s: { duration: number; easing: string }) {
  const ok = typeof CSS !== "undefined" && CSS.supports("animation-timing-function", "linear(0, 1)");
  return ok ? s : { duration: 320, easing: "cubic-bezier(0.23, 1, 0.32, 1)" };
}

export const reducedMotion = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Soft edge: the further past the bound, the less it follows. */
export function rubberband(over: number, dim: number, c = 0.55) {
  return (over * dim * c) / (dim + c * Math.abs(over));
}
