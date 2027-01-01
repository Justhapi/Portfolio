"use client";
/* PROTOTYPE — the hero window as a messenger thread, following Kathleen's
   Figma frame (2894:21792): "Hi I'm Kathleen!" → an emoticon sticker →
   her tagline (with the talk button) → the viewer's reply, then three
   choice chips that scroll to Projects, About and Connect. */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { getLenis } from "@/components/lenisInstance";
import { SETTLE, spring, ease } from "./motion";

// bubbles arrive with just a hint of give (calmer than the shared LIVELY spring)
const GENTLE = spring(0.9, 0.42);
import { WaveEmote } from "./Doodles";
import waves from "./assets/waves.svg";
import tailMe from "./assets/tail-me.svg";
import tailYou from "./assets/tail-you.svg";
import tailWhite from "./assets/tail-white.svg";

/** Kathleen's recording. Put the file at public/audio/hero-intro.mp3, then
    change null to "/audio/hero-intro.mp3" and the talk button turns on. */
const VOICE_SRC: string | null = null;

const OPTIONS = [
  { label: "your work.", target: "ph-projects", icon: "folder" },
  { label: "you as a person.", target: "ph-about", icon: "user" },
  { label: "connecting with you.", target: "ph-connect", icon: "phone" },
] as const;

// steps: 0 empty · 1 her dots · 2 her message · 3 their dots · 4 their reply
// steps: 1 dots · 2 "Hi" · 3 dots · 4 emoticon · 5 dots · 6 tagline · 7 their dots · 8 reply · 9 options
// Unhurried pacing ("moments worth lingering on"): the emoticon follows "Hi" almost
// straight away (no typing dots, like a quick sticker), then each later message
// gets a longer pause and a longer typing stretch.
const REPLY = "Interesting! I am curious about";
const TIMELINE = [1000, 1800, 2650, 2650, 3700, 4900, 6000, 7100, 7100 + 800]; // each bubble gets more room to land before the next (Dec 20); options follow the reply // starts after both windows have popped in


function go(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(el, { offset: -24 });
  else el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
}

/** the viewer's reply arrives whole like Kathleen's messages; only a caret keeps blinking after
    it, as if they're still deciding what to say */
function Typed({ text }: { text: string }) {
  return (
    <p className="ph-typed" aria-label={text}>
      <span className="ph-typed__live" aria-hidden="true">{text}<span className="ph-typed__caret" /></span>
    </p>
  );
}

function Dots({ side }: { side: "me" | "you" }) {
  return (
    <div className={`ph-msg ph-msg--${side} ph-msg--dots`} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="ph-msg__tail" src={side === "me" ? tailMe.src : tailYou.src} alt="" />
      <span /><span /><span />
    </div>
  );
}

export default function Chat({ delay = 0 }: { delay?: number }) {
  const [step, setStep] = useState(0);
  const [voice, setVoice] = useState<"none" | "ready" | "playing">(VOICE_SRC ? "ready" : "none");
  const audio = useRef<HTMLAudioElement | null>(null);
  const log = useRef<HTMLDivElement>(null);
  type Box = { left: number; top: number; right: number; bottom: number; width: number; height: number };
  const prev = useRef<Map<Element, Box>>(new Map());
  const lastDots = useRef<{ side: string; rect: Box } | null>(null);

  // run the sequence (reduced motion: show the finished thread)
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setStep(9); return; }
    // delay: extra wait so the thread starts once its window has popped in (HeroStage)
    const timers = TIMELINE.map((t, i) => setTimeout(() => setStep(i + 1), t + delay));
    return () => timers.forEach(clearTimeout);
  }, [delay]);

  useEffect(() => () => audio.current?.pause(), []);

  // Motion: a typing bubble grows into its message; a brand-new bubble rises in
  // softly; bubbles already there glide up to make room (FLIP).
  // Everything is measured relative to the thread itself and in its own (unzoomed)
  // pixels, so scrolling the page or the hero's zoom can't leak into the motion
  // (that was what made bubbles fly in when the page wasn't at the very top).
  useLayoutEffect(() => {
    const box = log.current;
    if (!box || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const br = box.getBoundingClientRect();
    const z = br.width / (box.offsetWidth || 1) || 1; // hero zoom (--mh-z)
    const local = (el: Element) => {
      const r = el.getBoundingClientRect();
      return { left: (r.left - br.left) / z, top: (r.top - br.top) / z, right: (r.right - br.left) / z, bottom: (r.bottom - br.top) / z, width: r.width / z, height: r.height / z };
    };
    const kids = [...box.children].filter((k) => k instanceof HTMLDivElement) as HTMLElement[];
    const now = new Map(kids.map((k) => [k as Element, local(k)]));
    // when a typing bubble widens into its message, the bubbles above ride up with its height as it
    // grows (plain layout), so they get no extra glide of their own (that doubled up into a jolt)
    const morphing = kids.some((k) => !prev.current.has(k) && k.dataset.k === "msg" && lastDots.current?.side === k.dataset.side);
    kids.forEach((k) => {
      const bubble = k.firstElementChild as HTMLElement | null;
      if (!bubble) return;
      const r = now.get(k)!;
      const before = prev.current.get(k);
      if (before) {
        if (morphing) return;
        const dy = before.top - r.top;
        if (Math.abs(dy) > 0.5 && Math.abs(dy) < 400) k.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], ease(SETTLE));
        return;
      }
      const side = k.dataset.side!;
      const b = local(bubble);
      const from = lastDots.current?.side === side && k.dataset.k === "msg" ? lastDots.current.rect : null;
      if (from) {
        // the typing bubble simply widens (and grows) into the message, from the tail side, with
        // nothing scaled, so its outline and corners stay crisp; the words fade in as it settles
        bubble.animate([{ width: `${from.width}px`, height: `${from.height}px` }, { width: `${b.width}px`, height: `${b.height}px` }],
          { duration: 440, easing: "cubic-bezier(0.25, 1, 0.5, 1)" });
        [...bubble.children].forEach((c) => {
          // the words (and the viewer's caret) fade in only once the bubble has finished widening,
          // so nothing shows while the line is still re-wrapping under it
          if (!c.classList.contains("ph-msg__tail")) (c as HTMLElement).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, delay: 450, easing: "ease-out", fill: "backwards" });
        });
      } else {
        bubble.animate([{ transform: "translateY(8px) scale(0.94)" }, { transform: "none" }], ease(GENTLE));
        bubble.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: "ease-out" });
        [...bubble.children].forEach((c) => {
          if (!c.classList.contains("ph-msg__tail")) (c as HTMLElement).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, delay: 60, easing: "ease-out", fill: "backwards" });
        });
      }
    });
    const dots = kids.find((k) => k.dataset.k === "dots");
    if (dots) lastDots.current = { side: dots.dataset.side!, rect: local(dots.firstElementChild as HTMLElement) };
    prev.current = now;
  }, [step]);

  const talk = () => {
    if (!VOICE_SRC) return;
    if (!audio.current) {
      audio.current = new Audio(VOICE_SRC);
      audio.current.addEventListener("ended", () => setVoice("ready"));
      audio.current.addEventListener("pause", () => setVoice("ready"));
    }
    if (voice === "playing") { audio.current.pause(); audio.current.currentTime = 0; return; }
    audio.current.currentTime = 0;
    audio.current.play().then(() => setVoice("playing")).catch(() => setVoice("ready"));
  };

  const Tail = ({ side }: { side: "me" | "you" | "white" }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="ph-msg__tail" src={side === "me" ? tailMe.src : side === "you" ? tailYou.src : tailWhite.src} alt="" />
  );
  const dots = (k: string, side: "me" | "you") => <div key={k} data-k="dots" data-side={side}><Dots side={side} /></div>;

  return (
    <div className="ph-chat" ref={log} role="log" aria-label="Chat with Kathleen">
      {/* outline filter: an even 2px ink line traced around each bubble + tail silhouette */}
      <svg className="ph-ol-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <filter id="ph-ol" x="-35%" y="-35%" width="170%" height="170%" colorInterpolationFilters="sRGB">
          <feMorphology in="SourceAlpha" operator="dilate" radius="1.5" result="grow" />
          <feGaussianBlur in="grow" stdDeviation="0.7" result="soft" />
          <feComponentTransfer in="soft" result="edge"><feFuncA type="linear" slope="5" intercept="-1.2" /></feComponentTransfer>
          <feFlood floodColor="#2E2A4F" />
          <feComposite in2="edge" operator="in" result="line" />
          <feMerge><feMergeNode in="line" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </svg>
      {step === 1 && dots("d1", "me")}
      {step >= 2 && (
        <div key="m-hi" data-k="msg" data-side="me">
          <div className="ph-msg ph-msg--me ph-msg--short"><Tail side="me" /><p>Hi I&rsquo;m Kathleen!</p></div>
        </div>
      )}
      {step === 3 && dots("d2", "me")}
      {step >= 4 && (
        <div key="m-emote" data-k="msg" data-side="me">
          {/* emoticon sticker: Kathleen's waving doodle */}
          <div className="ph-msg ph-msg--me ph-msg--emote"><Tail side="white" /><WaveEmote /></div>
        </div>
      )}
      {step === 5 && dots("d3", "me")}
      {step >= 6 && (
        <div key="m-tag" data-k="msg" data-side="me">
          <div className="ph-msg ph-msg--me">
            <Tail side="me" />
            <p>I design moments worth lingering on within existing or about to exist products!</p>
            {voice === "none" ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="ph-msg__waves" src={waves.src} alt="" />
            ) : (
              <button type="button" className={`ph-talk${voice === "playing" ? " is-playing" : ""}`} onClick={talk} aria-label={voice === "playing" ? "Stop Kathleen's voice" : "Hear Kathleen say this"} aria-pressed={voice === "playing"}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="ph-msg__waves" src={waves.src} alt="" />
              </button>
            )}
          </div>
        </div>
      )}
      {step === 7 && dots("d4", "you")}
      {step >= 8 && (
        <div key="m-reply" data-k="msg" data-side="you">
          <div className="ph-msg ph-msg--you ph-msg--short"><Tail side="you" /><Typed text={REPLY} /></div>
        </div>
      )}
      {step >= 9 && (
        <div key="m-opts" data-k="opts" data-side="you">
          <ul className="ph-opts">
            {OPTIONS.map((o, i) => (
              <li key={o.target} style={{ "--i": i } as React.CSSProperties}>
                <button type="button" onClick={() => go(o.target)}>
                  <span className={`ph-opt__icon ph-opt__icon--${o.icon}`} aria-hidden="true" />
                  {o.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
