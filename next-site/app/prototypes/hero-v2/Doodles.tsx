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

/** A thought cloud with a trail of two dots back toward her head. */
function Thought({ className, dots, children }: { className: string; dots: "a" | "b"; children: React.ReactNode }) {
  return (
    <>
      <div className={`ph-process__cloud ${className}`}>
        <svg viewBox="0 0 170 104" preserveAspectRatio="none" aria-hidden="true">
          <path d="M30 86 C10 88 4 66 18 56 C6 44 16 22 36 26 C40 8 66 4 78 16 C90 2 118 4 124 20 C146 14 164 30 156 48 C170 58 164 82 144 82 C138 98 112 100 102 90 C92 102 64 102 58 90 C48 98 34 96 30 86 Z" />
        </svg>
        <p>{children}</p>
      </div>
      <i className={`ph-process__dot ph-process__dot--${dots}1`} aria-hidden="true" />
      <i className={`ph-process__dot ph-process__dot--${dots}2`} aria-hidden="true" />
    </>
  );
}

/** My Work side panel: Thinking is the resting pose; she lights up (Ideating,
    sparkly eyes) for a moment each time a project folder opens
    (ProjectStack sets [data-idea] on .ph-projects). The hammer hand sits
    behind the hand holding the list. */
export function ProcessDoodle() {
  // the doodle pops up from the bottom of the panel the first time My Work comes into view,
  // then the thought dots and clouds bubble up after it
  const root = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = root.current; if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="ph-process" ref={root} data-in={shown || undefined} aria-hidden="true">
      {/* thought clouds for elaborating on her thinking (placeholder text for now) */}
      <Thought className="ph-process__cloud--a" dots="a">[process notes: how I build]</Thought>
      <Thought className="ph-process__cloud--b" dots="b">[what I&rsquo;m thinking about]</Thought>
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
