"use client";
/* PROTOTYPE — Kathleen's self-doodles (public/Self_Doodles), stacked as layers
   on one shared canvas each, exactly as she drew them:
   - WaveEmote: Body + Hand + Wave_Motion → a 3-frame stop-motion wave (chat sticker)
   - ProcessDoodle: Thinking/Ideating + Research + Work_In_Progress + Hammer
     (side panel in My Work); Thinking is the base, Ideating flashes when a project opens
   - ConnectMe: Run (in from the right) → Halt (rebound) → Work, with the Laptop fixed in place,
     played once when Connect first scrolls into view
   The layers are lossless WebP copies of her PNGs (about half the bytes),
   imported so they're fingerprinted and cached. */
import { useEffect, useRef, useState } from "react";
import body from "./assets/doodles/wave-body.webp";
import hand from "./assets/doodles/wave-hand.webp";
import lines from "./assets/doodles/wave-lines.webp";
import thinking from "./assets/doodles/thinking.webp";
import ideating from "./assets/doodles/ideating.webp";
import research from "./assets/doodles/research.webp";
import wipSign from "./assets/doodles/wip-sign.webp";
import hammer from "./assets/doodles/hammer.webp";
import run from "./assets/doodles/run.webp";
import halt from "./assets/doodles/halt.webp";
import work from "./assets/doodles/work.webp";
import laptop from "./assets/doodles/laptop.webp";

/* eslint-disable @next/next/no-img-element */
const L = ({ src, className = "", lazy = false }: { src: string; className?: string; lazy?: boolean }) =>
  <img className={`ph-dl ${className}`} src={src} alt="" draggable={false} decoding="async" loading={lazy ? "lazy" : undefined} />;

/** Chat sticker: three frames (hand left, hand right + wave lines, hand up), ~4 fps. */
export function WaveEmote() {
  return (
    <span className="ph-wave" aria-hidden="true">
      <span className="ph-wave__art">
        <L src={body.src} />
        <L src={hand.src} className="ph-wave__hand" />
        <L src={lines.src} className="ph-wave__lines" />
      </span>
    </span>
  );
}

/** Two linked thought bubbles from her Figma frame (2957:20886): the far one at the
    top-left, the near one trailing down to a dot by her head. Each piece is its own
    layer so it can drift on its own beat; a screentone shadow (halftone dots, offset
    down-right) gives them a light manhua print feel. */
function ThoughtBubbles() {
  return (
    <div className="ph-think">
      <svg className="ph-think__defs" aria-hidden="true" width="0" height="0">
        <defs>
          <pattern id="ph-tone" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <circle cx="3.5" cy="3.5" r="1.8" fill="#455A76" />
          </pattern>
        </defs>
      </svg>
      <div className="ph-think__part ph-think__part--dot" style={{ left: '49.816%', top: '89.800%', width: '8.653%', height: '11.528%' }}>
        <svg viewBox="248.70 338.07 43.20 43.40" overflow="visible">
          <g className="ph-think__shadow"><path className="ph-think__tone" d="M259.936 362.789C256.709 356.906 260.078 349.577 266.644 348.195L270.826 347.314C276.728 346.072 282.378 350.297 282.855 356.309L283.205 360.721L283.391 363.067C283.871 369.113 277.71 373.474 272.167 371.01L265.039 367.842C263.039 366.953 261.385 365.432 260.332 363.512L259.936 362.789Z" /></g>
          <path className="ph-think__edge" d="M259.936 362.789C256.709 356.906 260.078 349.577 266.644 348.195L270.826 347.314C276.728 346.072 282.378 350.297 282.855 356.309L283.205 360.721L283.391 363.067C283.871 369.113 277.71 373.474 272.167 371.01L265.039 367.842C263.039 366.953 261.385 365.432 260.332 363.512L259.936 362.789Z" /><path className="ph-think__fill" d="M259.936 362.789C256.709 356.906 260.078 349.577 266.644 348.195L270.826 347.314C276.728 346.072 282.378 350.297 282.855 356.309L283.205 360.721L283.391 363.067C283.871 369.113 277.71 373.474 272.167 371.01L265.039 367.842C263.039 366.953 261.385 365.432 260.332 363.512L259.936 362.789Z" />
        </svg>
      </div>
      <div className="ph-think__part ph-think__part--b" style={{ left: '43.020%', top: '40.234%', width: '58.689%', height: '50.734%' }}>
        <svg viewBox="214.77 151.47 293.00 191.00" overflow="visible">
          <g className="ph-think__shadow"><path className="ph-think__tone" d="M238.894 209.457C239.185 208.596 239.557 207.709 240.001 206.801C254.099 177.961 316.712 168.134 348.56 164.111L369.455 161.471C393.955 161.471 471.952 166.187 481.533 184.646L488.776 198.601C510.09 239.666 489.503 290.046 445.53 304.433L418.538 313.265C405.027 317.685 390.729 319.174 376.597 317.632L270.378 306.045C238.592 302.577 218.183 270.577 228.445 240.294L238.894 209.457Z" /><path className="ph-think__tone" d="M235.656 180.42C236.642 173.742 242.94 169.19 249.59 170.35L258.86 171.967C268.2 173.596 272.051 184.904 265.645 191.895L260.332 197.694C257.6 200.676 253.55 202.081 249.559 201.432L244.627 200.63C238.153 199.578 233.723 193.523 234.68 187.034L235.656 180.42Z" /><path className="ph-think__tone" d="M299.718 290.691C303.174 289.462 306.992 291.109 308.47 294.466L316.527 312.765C317.846 315.762 316.912 319.273 314.277 321.218L301.856 330.385C299.426 332.179 296.118 332.212 293.653 330.466L278.429 319.682C275.723 317.765 274.734 314.213 276.059 311.173L280.552 300.865C281.657 298.33 283.762 296.366 286.368 295.439L299.718 290.691Z" /></g>
          <path className="ph-think__edge" d="M238.894 209.457C239.185 208.596 239.557 207.709 240.001 206.801C254.099 177.961 316.712 168.134 348.56 164.111L369.455 161.471C393.955 161.471 471.952 166.187 481.533 184.646L488.776 198.601C510.09 239.666 489.503 290.046 445.53 304.433L418.538 313.265C405.027 317.685 390.729 319.174 376.597 317.632L270.378 306.045C238.592 302.577 218.183 270.577 228.445 240.294L238.894 209.457Z" /><path className="ph-think__edge" d="M235.656 180.42C236.642 173.742 242.94 169.19 249.59 170.35L258.86 171.967C268.2 173.596 272.051 184.904 265.645 191.895L260.332 197.694C257.6 200.676 253.55 202.081 249.559 201.432L244.627 200.63C238.153 199.578 233.723 193.523 234.68 187.034L235.656 180.42Z" /><path className="ph-think__edge" d="M299.718 290.691C303.174 289.462 306.992 291.109 308.47 294.466L316.527 312.765C317.846 315.762 316.912 319.273 314.277 321.218L301.856 330.385C299.426 332.179 296.118 332.212 293.653 330.466L278.429 319.682C275.723 317.765 274.734 314.213 276.059 311.173L280.552 300.865C281.657 298.33 283.762 296.366 286.368 295.439L299.718 290.691Z" /><path className="ph-think__fill" d="M238.894 209.457C239.185 208.596 239.557 207.709 240.001 206.801C254.099 177.961 316.712 168.134 348.56 164.111L369.455 161.471C393.955 161.471 471.952 166.187 481.533 184.646L488.776 198.601C510.09 239.666 489.503 290.046 445.53 304.433L418.538 313.265C405.027 317.685 390.729 319.174 376.597 317.632L270.378 306.045C238.592 302.577 218.183 270.577 228.445 240.294L238.894 209.457Z" /><path className="ph-think__fill" d="M235.656 180.42C236.642 173.742 242.94 169.19 249.59 170.35L258.86 171.967C268.2 173.596 272.051 184.904 265.645 191.895L260.332 197.694C257.6 200.676 253.55 202.081 249.559 201.432L244.627 200.63C238.153 199.578 233.723 193.523 234.68 187.034L235.656 180.42Z" /><path className="ph-think__fill" d="M299.718 290.691C303.174 289.462 306.992 291.109 308.47 294.466L316.527 312.765C317.846 315.762 316.912 319.273 314.277 321.218L301.856 330.385C299.426 332.179 296.118 332.212 293.653 330.466L278.429 319.682C275.723 317.765 274.734 314.213 276.059 311.173L280.552 300.865C281.657 298.33 283.762 296.366 286.368 295.439L299.718 290.691Z" />
        </svg>
        <p className="ph-think__text">[what I&rsquo;m thinking about]</p>
      </div>
      <div className="ph-think__part ph-think__part--a" style={{ left: '-1.602%', top: '-2.125%', width: '54.483%', height: '48.078%' }}>
        <svg viewBox="-8.00 -8.00 272.00 181.00" overflow="visible">
          <g className="ph-think__shadow"><path className="ph-think__tone" d="M2.16424 81.9256C3.92542 57.0341 17.0896 34.3531 37.8293 20.4769L42.2869 17.4944C62.8552 3.73291 88.1104 -1.13627 112.321 3.992L204.385 23.4933C242.334 31.5317 263.618 72.0987 248.666 107.892C236.214 137.702 206.548 156.635 174.266 155.375L64.1171 151.074C27.6469 149.65 -0.411731 118.333 2.16424 81.9256Z" /><path className="ph-think__tone" d="M201.013 147.306C200.403 145.924 200.915 144.305 202.209 143.525L221.753 131.752C222.901 131.061 224.367 131.214 225.347 132.127L233.252 139.496C233.662 139.878 233.943 140.206 234.17 140.824C235.243 143.738 234.396 146.988 233.323 149.902L231.455 154.971C230.928 156.125 223.982 162.802 222.718 162.694L208.983 161.509C207.891 161.415 206.938 160.734 206.496 159.732L201.013 147.306Z" /></g>
          <path className="ph-think__edge" d="M2.16424 81.9256C3.92542 57.0341 17.0896 34.3531 37.8293 20.4769L42.2869 17.4944C62.8552 3.73291 88.1104 -1.13627 112.321 3.992L204.385 23.4933C242.334 31.5317 263.618 72.0987 248.666 107.892C236.214 137.702 206.548 156.635 174.266 155.375L64.1171 151.074C27.6469 149.65 -0.411731 118.333 2.16424 81.9256Z" /><path className="ph-think__edge" d="M201.013 147.306C200.403 145.924 200.915 144.305 202.209 143.525L221.753 131.752C222.901 131.061 224.367 131.214 225.347 132.127L233.252 139.496C233.662 139.878 233.943 140.206 234.17 140.824C235.243 143.738 234.396 146.988 233.323 149.902L231.455 154.971C230.928 156.125 223.982 162.802 222.718 162.694L208.983 161.509C207.891 161.415 206.938 160.734 206.496 159.732L201.013 147.306Z" /><path className="ph-think__fill" d="M2.16424 81.9256C3.92542 57.0341 17.0896 34.3531 37.8293 20.4769L42.2869 17.4944C62.8552 3.73291 88.1104 -1.13627 112.321 3.992L204.385 23.4933C242.334 31.5317 263.618 72.0987 248.666 107.892C236.214 137.702 206.548 156.635 174.266 155.375L64.1171 151.074C27.6469 149.65 -0.411731 118.333 2.16424 81.9256Z" /><path className="ph-think__fill" d="M201.013 147.306C200.403 145.924 200.915 144.305 202.209 143.525L221.753 131.752C222.901 131.061 224.367 131.214 225.347 132.127L233.252 139.496C233.662 139.878 233.943 140.206 234.17 140.824C235.243 143.738 234.396 146.988 233.323 149.902L231.455 154.971C230.928 156.125 223.982 162.802 222.718 162.694L208.983 161.509C207.891 161.415 206.938 160.734 206.496 159.732L201.013 147.306Z" />
        </svg>
        <p className="ph-think__text">[process notes: how I build]</p>
      </div>
    </div>
  );
}

/** My Work side panel: Thinking is the resting pose; she lights up (Ideating,
    sparkly eyes) for a moment each time a project folder opens
    (ProjectStack sets [data-idea] on .ph-projects). The hammer hand sits
    behind the hand holding the list. */
export function ProcessDoodle() {
  // the doodle pops up from the bottom of the panel the first time My Work fills most of the window,
  // then the thought dots and clouds bubble up after it
  const root = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = root.current; if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(true); return; }
    // wait until the My Work section fills 80% of the window (or is fully on screen, if shorter)
    const sec = el.closest(".ph-projects") ?? el;
    const check = () => {
      const r = sec.getBoundingClientRect();
      const seen = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
      if (seen >= Math.min(innerHeight, r.height) * 0.8) { setShown(true); stop(); }
    };
    const stop = () => { removeEventListener("scroll", check); removeEventListener("resize", check); };
    addEventListener("scroll", check, { passive: true }); addEventListener("resize", check);
    check();
    return stop;
  }, []);
  return (
    <div className="ph-process" ref={root} data-in={shown || undefined} aria-hidden="true">
      {/* thought bubbles for elaborating on her thinking (placeholder text for now) */}
      <ThoughtBubbles />
      <div className="ph-process__art">
        {/* body + plank tilt together; the hands tilt later and less, so they trail */}
        <div className="ph-process__layer ph-process__lean">
          <L src={thinking.src} className="ph-process__think" lazy />
          <L src={ideating.src} className="ph-process__idea" lazy />
        </div>
        <div className="ph-process__layer ph-process__hands">
          <L src={hammer.src} className="ph-process__hammer" lazy />
          <L src={research.src} className="ph-process__list" lazy />
        </div>
        <div className="ph-process__layer ph-process__lean">
          <L src={wipSign.src} className="ph-process__sign" lazy />
        </div>
      </div>
    </div>
  );
}

type Phase = "wait" | "run" | "halt" | "work";
const RUN_MS = 720, HALT_MS = 420; // soft: frames dissolve into each other, gentle rebound
const START_DELAY = 1000; // waits a beat once Connect is 90%+ in view

/** Connect: she runs in from the right to her laptop, skids to a halt, and gets to work. */
export function ConnectMe() {
  const root = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("wait");
  useEffect(() => {
    const el = root.current; if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setPhase("work"); return; }
    // Plays once, a second after 90–100% of the Connect section is in view
    // (cancelled if you scroll away before then). A section taller than the
    // screen counts once it fills 90% of the screen.
    const timers: number[] = [];
    let wait = 0, started = false;
    const section = el.closest("section") ?? el;
    const atBottom = () => {
      const r = section.getBoundingClientRect();
      const seen = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
      return seen >= 0.9 * Math.min(r.height, innerHeight);
    };
    const play = () => {
      started = true;
      removeEventListener("scroll", check); removeEventListener("resize", check);
      setPhase("run");
      timers.push(window.setTimeout(() => setPhase("halt"), RUN_MS));
      timers.push(window.setTimeout(() => setPhase("work"), RUN_MS + HALT_MS));
    };
    function check() {
      if (started) return;
      if (atBottom()) { if (!wait) wait = window.setTimeout(play, START_DELAY); }
      else if (wait) { clearTimeout(wait); wait = 0; }
    }
    addEventListener("scroll", check, { passive: true }); addEventListener("resize", check);
    check();
    return () => { removeEventListener("scroll", check); removeEventListener("resize", check); clearTimeout(wait); timers.forEach(clearTimeout); };
  }, []);
  return (
    <div className="ph-cd__me" ref={root} data-phase={phase} aria-hidden="true">
      <div className="ph-me__body">
        <div className="ph-me__bob">
          <L src={run.src} className="ph-me__run" lazy />
          <L src={halt.src} className="ph-me__halt" lazy />
          <L src={work.src} className="ph-me__work" lazy />
        </div>
      </div>
      <L src={laptop.src} className="ph-me__laptop" lazy />
    </div>
  );
}
