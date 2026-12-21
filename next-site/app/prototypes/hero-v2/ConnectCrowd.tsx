"use client";
/* PROTOTYPE — "Connect with Me!" as leaving a trace (sketch, Dec 18): Kathleen walks in the
   middle of a crowd that strolls right to left, fading in and out at the sides; every
   silhouette is someone who visited and left a note. Hovering one stops it; clicking it
   opens their note in a browser pop-up; "Leave a note" lets a visitor add one.
   Notes are a local mock for now: nothing is stored or sent anywhere. */
import { useEffect, useMemo, useRef, useState } from "react";
import { GMAIL, RESUME_URL, LINKEDIN_URL } from "@/components/connectLinks";
import run from "./assets/doodles/run.webp";
import HexFloat from "./HexFloat";

type Note = { id: string; name: string; text: string; when: string };

// sample notes until storage + moderation are chosen
const SAMPLE: Note[] = [
  { id: "n1", name: "Priya", text: "The chat in the hero made me smile. Loved seeing the process shots!", when: "Dec 2" },
  { id: "n2", name: "a recruiter", text: "Clear case studies, easy to skim. The outcome notes up front helped a lot.", when: "Dec 4" },
  { id: "n3", name: "Marcus", text: "The bag section is such a fun way to get to know you.", when: "Dec 5" },
  { id: "n4", name: "anonymous", text: "Came for the Minecraft hosting project, stayed for the doodles.", when: "Dec 7" },
  { id: "n5", name: "Jen", text: "Your kiosk guidelines are super practical. Bookmarking this.", when: "Dec 9" },
  { id: "n6", name: "Sam", text: "Hi from a fellow Boilermaker! Good luck with the internship search.", when: "Dec 11" },
  { id: "n7", name: "Ana", text: "The manhua style transitions are gorgeous.", when: "Dec 14" },
  { id: "n8", name: "Leo", text: "Would love to chat about design engineering sometime!", when: "Dec 16" },
];

/** where a silhouette stands (frame px) and its build; front row are the note-leavers */
type Spot = { x: number; h: number; w: number; tone: number; tilt: number; dur?: number };
// x = where it stands with reduced motion; dur = seconds to cross the scene (they all walk right → left)
const FRONT: Spot[] = [
  { x: 70, h: 250, w: 100, tone: 0, tilt: -2, dur: 30 }, { x: 190, h: 290, w: 112, tone: 2, tilt: 1, dur: 58 }, { x: 318, h: 236, w: 96, tone: 1, tilt: -1, dur: 38 },
  { x: 430, h: 300, w: 116, tone: 3, tilt: 2, dur: 66 }, { x: 790, h: 270, w: 108, tone: 1, tilt: -2, dur: 26 }, { x: 910, h: 244, w: 98, tone: 0, tilt: 1, dur: 48 },
  { x: 1026, h: 296, w: 114, tone: 2, tilt: -1, dur: 34 }, { x: 1150, h: 256, w: 102, tone: 3, tilt: 2, dur: 62 },
];
const BACK: Spot[] = [
  { x: 20, h: 300, w: 104, tone: 0, tilt: 0 }, { x: 130, h: 330, w: 112, tone: 0, tilt: 0 }, { x: 255, h: 310, w: 106, tone: 0, tilt: 0 },
  { x: 372, h: 336, w: 114, tone: 0, tilt: 0 }, { x: 505, h: 300, w: 104, tone: 0, tilt: 0 }, { x: 700, h: 320, w: 110, tone: 0, tilt: 0 },
  { x: 850, h: 336, w: 114, tone: 0, tilt: 0 }, { x: 968, h: 306, w: 106, tone: 0, tilt: 0 }, { x: 1090, h: 326, w: 112, tone: 0, tilt: 0 },
  { x: 1205, h: 300, w: 104, tone: 0, tilt: 0 },
];
/** each person's own gait — step length (ms per bob) and bob height (px) — so nobody walks in sync */
const GAIT: [number, number][] = [[340, 3], [720, 9], [460, 5], [600, 11], [280, 2], [800, 7], [420, 4], [540, 10], [660, 6], [380, 8], [500, 12], [300, 5], [760, 4]];
const gait = (i: number) => { const [ms, px] = GAIT[i % GAIT.length]; return { "--step": `${ms}ms`, "--bob": `-${px}px`, "--step-delay": `${-((i * 173) % ms)}ms` }; };
const BACK_DUR = [52, 96, 70, 110, 44, 84, 62, 100, 76, 58];
// extra spots for notes added in this visit
const EXTRA: Spot[] = [{ x: 1200, h: 226, w: 92, tone: 2, tilt: 1, dur: 44 }, { x: -6, h: 220, w: 92, tone: 1, tilt: -1, dur: 54 }, { x: 262, h: 212, w: 90, tone: 3, tilt: 2, dur: 36 }];

/** a person drawn like the rest of the page: ink outline, screentone fill, and one of a few
    hair/hat shapes so the crowd reads as people rather than placeholder pills (100 × 300 box) */
const HEADS = [
  // short hair with a fringe
  "M50 6 C69 6 77 21 76 39 C75 55 64 66 50 66 C36 66 25 55 24 39 C23 21 31 6 50 6 Z",
  // bun
  "M50 10 C68 10 76 24 75 40 C74 56 64 66 50 66 C36 66 26 56 25 40 C24 24 32 10 50 10 Z M50 -4 C57 -4 61 1 61 7 C61 12 56 14 50 14 C44 14 39 12 39 7 C39 1 43 -4 50 -4 Z",
  // ponytail
  "M50 8 C68 8 76 22 75 39 C74 55 64 66 50 66 C36 66 26 55 25 39 C24 22 32 8 50 8 Z M71 22 C86 28 92 50 84 76 C82 60 78 46 68 38 Z",
  // cap
  "M50 12 C67 12 75 25 74 41 C73 56 63 66 50 66 C37 66 27 56 26 41 C26 34 27 28 30 24 C22 26 16 27 14 25 C22 16 36 9 50 9 C64 9 75 15 79 26 C70 22 60 20 50 20 Z",
];
const BODY = "M40 63 L41 78 Q18 82 10 104 L4 300 H96 L90 104 Q82 82 59 78 L60 63 Z";
function Figure({ v = 0 }: { v?: number }) {
  return (
    <svg viewBox="0 -6 100 306" preserveAspectRatio="none" aria-hidden="true">
      <path className="ph-cc__body" d={BODY} />
      <path className="ph-cc__body" d={HEADS[v % HEADS.length]} />
      <path className="ph-cc__ink" d="M41 79 Q50 90 59 79 M22 126 L19 236 M78 126 L81 236" />
    </svg>
  );
}

export default function ConnectCrowd() {
  const [notes, setNotes] = useState<Note[]>(SAMPLE);
  const [open, setOpen] = useState<string | null>(null);
  const [writing, setWriting] = useState(false);
  const [popX, setPopX] = useState(0);
  const scene = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const spots = useMemo(() => [...FRONT, ...EXTRA], []);
  const current = notes.find((n) => n.id === open);

  // the crowd (and she) only walk while the scene is on screen
  useEffect(() => {
    const el = strip.current; if (!el) return;
    // toggled straight on the scene (a React re-render of the whole crowd mid-scroll hitched)
    const sc = scene.current;
    const io = new IntersectionObserver(([e]) => sc?.toggleAttribute("data-on", e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // phones: the crowd is a strip you can swipe; start it centred on her
  useEffect(() => { const s = strip.current; if (s && s.scrollWidth > s.clientWidth) s.scrollLeft = (s.scrollWidth - s.clientWidth) / 2; }, []);
  useEffect(() => {
    if (!open && !writing) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setWriting(false); opener.current?.focus(); } };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open, writing]);

  const post = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = String(f.get("text") ?? "").trim(); if (!text) return;
    const name = String(f.get("name") ?? "").trim() || "anonymous";
    const id = `local-${Date.now()}`;
    setNotes((ns) => (ns.length < spots.length ? [...ns, { id, name, text, when: "just now" }] : ns));
    setWriting(false); setPopX(746); setOpen(id); // it joins ~30% along the path, from the right
  };

  const spotOf = (i: number) => spots[i];
  /** where a note opens: above the person as they stand right now (they keep walking once you move away) */
  const placeAbove = (el: HTMLElement) => {
    const sc = scene.current; if (!sc) return;
    const k = sc.getBoundingClientRect().width / 1280; // the scene is zoomed on phones
    const r = el.getBoundingClientRect(), s0 = sc.getBoundingClientRect();
    setPopX(Math.min(Math.max((r.left + r.width / 2 - s0.left) / k - 170, 16), 1280 - 356));
  };

  return (
    <div className="ph-cc">
      {/* the night sky over Connect: glass hexagons and particles above the crowd (sketch, Dec 20) */}
      <div className="ph-cc__sky" aria-hidden="true"><HexFloat sparse={3} offset={1} /></div>
      <p className="ph-cc__lede">Everyone here is someone who stopped by. Click a person to read what they left.</p>
      <div className="ph-cc__strip" ref={strip} data-lenis-prevent>
        <div className="ph-cc__scene" ref={scene}>
          <svg className="ph-cc__defs" aria-hidden="true" focusable="false">
            <defs>
              {["#26305E", "#33407A", "#3E4D8E", "#2C3870"].map((c, i) => (
                <pattern key={i} id={`cc-t${i}`} width="6" height="6" patternUnits="userSpaceOnUse">
                  <rect width="6" height="6" fill={c} /><circle cx="3" cy="3" r="1.15" fill="#C9CEFF" opacity="0.4" />
                </pattern>
              ))}
            </defs>
          </svg>
          {/* the hero → work fade in reverse: the page darkens into slate under the crowd, through
              screentone and her glass hexagons (sketch, Dec 18) */}
          <div className="ph-cc__fade" aria-hidden="true">
            <div className="ph-cc__hex"><HexFloat drift sparse={2} /></div>
          </div>
          <div className="ph-cc__glow" aria-hidden="true" />
          <div className="ph-cc__back ph-cc__lane" aria-hidden="true">
            {BACK.map((s, i) => (
              <span key={i} className="ph-cc__fig" data-depth={i % 3 === 1 ? 3 : 2} style={{ width: s.w, height: s.h, "--x": `${s.x}px`, "--dur": `${BACK_DUR[i % BACK_DUR.length]}s`, "--delay": `${-(i / BACK.length) * BACK_DUR[i % BACK_DUR.length]}s`, ...gait(i + 5) } as React.CSSProperties}>
                <span className="ph-cc__gait"><Figure v={i * 3 + 1} /></span>
              </span>
            ))}
          </div>

          {/* she walks on the spot in the middle while the crowd passes */}
          <div className="ph-cc__me" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="ph-cc__walk" src={run.src} alt="" />
          </div>

          <ul className="ph-cc__front ph-cc__lane" aria-label="Visitors' notes">
            {notes.map((n, i) => {
              const s = spotOf(i);
              return (
                <li key={n.id} className="ph-cc__fig ph-cc__fig--front" data-tone={s.tone} data-depth={s.h < 255 ? 1 : 0} data-new={n.id.startsWith("local") || undefined} data-open={open === n.id || undefined}
                  style={{ width: s.w, height: s.h, "--tilt": `${s.tilt}deg`, "--x": `${s.x}px`, "--dur": `${s.dur}s`, ...gait(i),
                    // new notes join a third of the way in so they're visible straight away; the rest are spread along the path
                    "--delay": `${-(n.id.startsWith("local") ? 0.3 : ((i * 0.37) % 1)) * (s.dur ?? 45)}s` } as React.CSSProperties}>
                  <button type="button" aria-haspopup="dialog" aria-expanded={open === n.id} aria-label={`Note from ${n.name}`}
                    onClick={(e) => { opener.current = e.currentTarget; setWriting(false); placeAbove(e.currentTarget); setOpen(open === n.id ? null : n.id); }}>
                    <span className="ph-cc__gait"><Figure v={i} /></span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="ph-cc__ground" aria-hidden="true" />

          {current && (
            <div className="ph-cc__note" role="dialog" aria-label={`Note from ${current.name}`} style={{ left: popX }}>
              <div className="ph-bwin ph-cc__win">
                <div className="ph-bwin__bar ph-cc__bar">
                  <span>note_from_{current.name.replace(/\s+/g, "_")}.txt</span>
                  <button type="button" className="ph-cd__x" onClick={() => { setOpen(null); opener.current?.focus(); }} aria-label="Close note">×</button>
                </div>
                <div className="ph-bwin__body"><div className="ph-bwin__panel ph-cc__panel">
                  <p className="ph-cc__text">{current.text}</p>
                  <p className="ph-cc__meta">{current.name} · {current.when}</p>
                </div></div>
                <div className="ph-bwin__foot" aria-hidden="true" />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="ph-cc__actions">
        <button type="button" className="ph-cc__leave" aria-haspopup="dialog" aria-expanded={writing}
          onClick={(e) => { opener.current = e.currentTarget; setOpen(null); setWriting((w) => !w); }}>Leave a note</button>
      </div>

      {writing && (
        <div className="ph-cc__compose" role="dialog" aria-label="Leave a note">
          <form className="ph-bwin ph-cc__win" onSubmit={post}>
            <div className="ph-bwin__bar ph-cc__bar">
              <span>new_note.txt</span>
              <button type="button" className="ph-cd__x" onClick={() => { setWriting(false); opener.current?.focus(); }} aria-label="Close">×</button>
            </div>
            <div className="ph-bwin__body"><div className="ph-bwin__panel ph-cc__panel">
              <label className="ph-cc__field"><span>Your name <em>(optional)</em></span><input name="name" maxLength={40} autoComplete="off" /></label>
              <label className="ph-cc__field"><span>Your note</span><textarea name="text" required maxLength={200} rows={3} autoFocus /></label>
              <div className="ph-cc__row">
                <p className="ph-cc__hint">Preview only: notes aren&rsquo;t saved yet.</p>
                <button type="submit" className="ph-cc__post">Join the crowd</button>
              </div>
            </div></div>
            <div className="ph-bwin__foot" aria-hidden="true" />
          </form>
        </div>
      )}

      <footer className="ph-cd__foot ph-cc__foot">
        <p className="ph-cd__made">made w/ [ … ]</p>
        <nav aria-label="Connect">
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">Resume</a>
          <a href={GMAIL} target="_blank" rel="noopener noreferrer">Email</a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </nav>
      </footer>
    </div>
  );
}
