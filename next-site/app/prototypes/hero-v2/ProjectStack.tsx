"use client";
/* PROTOTYPE — "My Work" as four project groups in a vertical stack, after
   Kathleen's sketch (Figma 2894:21714). Each group: a blurb window built on
   her browser base (2894:21715), a Preview window with the cover video, a
   Result window, and the original site's project folder, which opens the
   case study. Like the original portfolio, the folder opens (empty) when
   it's hovered, or when the group is scrolled to the middle of the screen
   (one group open at a time; hover wins), and the windows pop up in place. */
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FolderClosed, FolderOpen, FOLDER_THUMB } from "./FolderArt";
import feenixShot from "./assets/feenix-world-setup.webp";
import feenixLogo from "./assets/feenix-logo.webp";
import uxdLogo from "./assets/uxd-logo.webp";
import datamineLogo from "./assets/datamine-logo.webp";

type Project = {
  label: string; // shown under the folder, like a desktop file name
  file: string; href?: string; status: string; role: string; methods: string; blurb: React.ReactNode;
  collab: string; time: string; team?: string; // speech bubble + the Role/Duration/Size note (Figma 2924:19713)
  pc?: [string, string]; // window colour + ink, when it differs from the folder
  partner?: { name: string; src?: string }; // second logo sticker (bottom left), e.g. the program the project ran through
  video?: string; poster: string;
  folder: Theme; // the original site's folder colours
};
type Theme = {
  front: string; back: string; shadow: string; outlines: { folder: string; company: string; video: string };
  accent: [string, string]; thumbnail?: string; thumbnailAlt?: string;
};

const PROJECTS: Project[] = [
  {
    label: "Feenix",
    file: "Minecraft Server Hosting Platform Conceptualization & Implementation.md", href: "/projects/feenix",
    status: "Handed Off & Planned to Ship Fall 2027", role: "UI Design Lead & Frontend Developer",
    collab: "Collaboration between Purdue Data Mine & Feenix Group!", time: "1 year", team: "16 people", pc: ["#FF7F7F", "#BE1D1D"],
    partner: { name: "Purdue Data Mine", src: datamineLogo.src },
    methods: "User Flow Walkthrough | Competitive Analysis | Usability Testing",
    blurb: "I conceptualized, tested, and implemented a scalable Minecraft server hosting platform base with a unique positioning feature and premium features within an existing market.",
    poster: feenixShot.src, folder: { front: "#FFDA85", back: "#E19F7E", shadow: "#B16E54", outlines: { folder: "#1E4B6E", company: "#1E4B6E", video: "#CFA287" }, accent: ["#9BD0FF", "#D4EDFF"], thumbnail: feenixLogo.src, thumbnailAlt: "Feenix logo" }, // new: Feenix had no folder
  },
  {
    // blurbs below are ported from the original portfolio's Projects section (ProjectsV2)
    label: "AI Journey Agent",
    file: "Customer Journey Platform_NDA.md", href: "/projects/ai-journey-agent",
    status: "Concept Shipped to Beta 2026", role: "UX Designer & Researcher",
    collab: "Sponsored project, shared under NDA!", time: "8 weeks",
    partner: { name: "Purdue UXD Experience Studio", src: uxdLogo.src },
    methods: "UI | Competitive Analysis | User Research | Wireframing | User Testing",
    blurb: <>I led concept ideation for an <strong>agentic AI maintenance agent</strong> for a <strong>customer journey management platform</strong>, with the sponsor taking the concept to beta a month after handoff.</>,
    video: "/img/cover/Ai_Agent.mp4", poster: "/img/cover/Ai_Agent-poster.webp", folder: { front: "#C68D5F", back: "#9A6D45", shadow: "#5C3924", outlines: { folder: "#6E4A28", company: "#544F4F", video: "#CFA287" }, accent: ["#D59B6E", "#E8C77C"], thumbnail: FOLDER_THUMB.anonymous, thumbnailAlt: "Sponsor anonymized under NDA" },
  },
  {
    label: "ResearchHub",
    file: "ResearchHub_Purdue Stack.md", href: "/projects/researchhub",
    status: "Platform Ships Fall 2026", role: "Design Engineer",
    collab: "Built with Purdue Stack’s engineering team!", time: "6 weeks", team: "6 people",
    methods: "Design Systems | UI | Design Engineering | User Research | User Interviews",
    blurb: <>I redesigned Purdue&rsquo;s <strong>student–faculty research collaboration platform</strong>, owning design decisions and also contributing <strong>front-end React</strong> alongside a 5-engineer team.</>,
    video: "/img/cover/ResearchHub.mp4", poster: "/img/cover/ResearchHub-poster.webp", folder: { front: "#276866", back: "#1A4E4C", shadow: "#163838", outlines: { folder: "#0C2E2D", company: "#283370", video: "#CFA287" }, accent: ["#F5D967", "#F0707C"], thumbnail: FOLDER_THUMB.stack, thumbnailAlt: "Purdue Stack — sponsor logo" },
  },
  {
    label: "Frogslayer Kiosks",
    file: "Kiosk Guidelines_Frogslayer.md", href: "/projects/frogslayer",
    status: "Guidelines Shipped 2025", role: "Co-lead Designer and Researcher",
    collab: "Partnered with Frogslayer through Purdue’s UXD Experience Studio!", time: "8 weeks",
    partner: { name: "Purdue UXD Experience Studio", src: uxdLogo.src },
    methods: "UI | Interaction Design | User Research | Prototyping | Usability Testing",
    blurb: <>I shipped a set of <strong>evidence-based design guidelines</strong> for entertainment and hospitality kiosks, verified from <strong>user research and three rounds of usability testing</strong>.</>,
    video: "/img/cover/Frogslayer.mp4", poster: "/img/cover/Frogslayer-poster.webp", folder: { front: "#262E3A", back: "#171C24", shadow: "#3F444E", outlines: { folder: "#10141C", company: "#897DD5", video: "#CFA287" }, accent: ["#84C0FA", "#53EC9D"], thumbnail: FOLDER_THUMB.frogslayer, thumbnailAlt: "Frogslayer — sponsor logo" },
  },
];

/** readable title colour on a project's window bar: white on dark colours, ink on light ones */
function barInk(hex: string) {
  const n = parseInt(hex.replace("#", "").slice(0, 6), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.25 ? "#FFFFFF" : "#12182A";
}

function Chrome({ title, className, children }: { title: string; className: string; children: React.ReactNode }) {
  return (
    <div className={`ph-bwin ${className}`}>
      {/* Finder-style toolbar: traffic lights + the file name */}
      <div className="ph-bwin__bar"><span className="ph-bwin__lights" aria-hidden="true"><i /><i /><i /></span><span className="ph-bwin__title">{title}</span></div>
      <div className="ph-bwin__body"><div className="ph-bwin__panel">{children}</div></div>
      <div className="ph-bwin__foot" aria-hidden="true" />
    </div>
  );
}

const OUTLINE = "#FBF7EE"; // white folder outline, as in the earlier prototype
const MORPH_MS = 460; // the original folder's open/close morph
type Phase = "rest" | "hovered" | "leaving";

/** The original site's folder (closed ↔ open morph, idle float, hover lift, 3-D tilt). */
function FolderLink({ p, open, name }: { p: Project; open: boolean; name: string }) {
  const [phase, setPhase] = useState<Phase>("rest");
  const [pill, setPill] = useState<{ x: number; y: number } | null>(null);
  const tilt = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (open) { setPhase("hovered"); return; }
    setPhase((ph) => (ph === "hovered" ? "leaving" : ph));
    const t = setTimeout(() => setPhase((ph) => (ph === "leaving" ? "rest" : ph)), MORPH_MS);
    return () => clearTimeout(t);
  }, [open]);
  const f = p.folder;
  const onMove = (e: React.MouseEvent) => {
    const w = tilt.current; if (!w) return;
    const r = w.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 2, y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    w.style.transition = "transform 260ms cubic-bezier(0.34, 1.56, 0.64, 1)";
    w.style.transform = `perspective(800px) translateX(${x * 18}px) translateY(${y * 14}px) rotateY(${x * 6}deg) rotateX(${-y * 4}deg)`;
  };
  const onOut = () => {
    const w = tilt.current; if (!w) return;
    w.style.transition = "transform 700ms cubic-bezier(0.34, 1.56, 0.64, 1)";
    w.style.transform = "perspective(800px) translateX(0px) translateY(0px) rotateY(0deg) rotateX(0deg)";
  };
  const art = (
    <div className="folder-tilt-wrap" ref={tilt}>
      <div className="folder-svg">
        <FolderClosed front={f.front} shadow={f.shadow} outline={OUTLINE} />
        <FolderOpen tint={f.accent[0]} tint2={f.accent[1]} front={f.front} back={f.back} shadow={f.shadow}
          folderOutline={OUTLINE} sponsorOutline={f.outlines.company} videoOutline={f.outlines.video}
          isOpen={phase === "hovered"} />
      </div>
    </div>
  );
  const cls = `ph-proj__folder folder-art${phase === "rest" ? "" : ` folder-art--${phase}`}`;
  // "Read more" pill that follows the cursor over the folder (keyboard focus pins it to the corner)
  const movePill = (e: React.MouseEvent) => { onMove(e); setPill({ x: e.clientX, y: e.clientY }); };
  const leave = () => { onOut(); setPill(null); };
  // portalled to the page root: the folder is transformed, which would trap a fixed element
  const pillEl = pill && createPortal(
    <span className="ph-readpill" style={{ left: Math.min(pill.x + 16, innerWidth - 120), top: pill.y + 18 }} aria-hidden="true">Read more</span>,
    document.querySelector(".ph") ?? document.body,
  );
  return p.href
    ? <a className={cls} href={p.href} aria-label={`Read more about ${name}`} onMouseMove={movePill} onMouseLeave={leave}
        onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) { const r = e.currentTarget.getBoundingClientRect(); setPill({ x: r.right - 90, y: r.top }); } }} onBlur={() => setPill(null)}>{art}{pillEl}</a>
    : <span className={cls} onMouseMove={onMove} onMouseLeave={onOut}>{art}</span>;
}

function Group({ p, i, open, onEnter, onLeave, setRef }: {
  p: Project; i: number; open: boolean; onEnter: (i: number) => void; onLeave: (i: number) => void; setRef: (i: number, el: HTMLElement | null) => void;
}) {
  const vid = useRef<HTMLVideoElement>(null);
  const pops = useRef<HTMLDivElement>(null);
  const tiltRaf = useRef(0);

  // Each open piece tilts in 3-D to face the cursor, pivoting on its own centre.
  // Uses the pieces' layout positions (offsetLeft/Top), so float, hover growth
  // and the tilt itself never feed back into the maths.
  const tiltTo = (cx: number | null, cy: number | null) => {
    cancelAnimationFrame(tiltRaf.current);
    tiltRaf.current = requestAnimationFrame(() => {
      const wrap = pops.current; if (!wrap) return;
      for (const el of Array.from(wrap.children) as HTMLElement[]) {
        if (el.classList.contains("ph-proj__deco")) continue;
        if (cx === null || cy === null) { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); continue; }
        const max = el.classList.contains("ph-proj__blurb") ? 5 : 12; // the big window leans less
        const dx = (cx - (el.offsetLeft + el.offsetWidth / 2)) / 420;
        const dy = (cy - (el.offsetTop + el.offsetHeight / 2)) / 420;
        const k = (v: number) => Math.max(-1, Math.min(1, v)) * max;
        el.style.setProperty("--ry", `${k(dx).toFixed(2)}deg`);   // cursor to the right → face turns right
        el.style.setProperty("--rx", `${(-k(dy)).toFixed(2)}deg`); // cursor below → face turns down
      }
    });
  };
  const canTilt = () => matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches; // any width: the cluster now keeps its layout on narrow windows too
  const onTiltMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!open || e.pointerType !== "mouse" || !canTilt()) return;
    const r = e.currentTarget.getBoundingClientRect();
    tiltTo(e.clientX - r.left, e.clientY - r.top);
  };
  // Make room: when a piece grows on hover, neighbours it would now run into
  // slide away by just the extra overlap (capped), then slide back as it
  // shrinks. Pieces that already overlap by design only move by the increase.
  const pushed = useRef<HTMLElement | null>(null);
  const makeRoom = (hov: HTMLElement | null) => {
    if (pushed.current === hov) return;
    pushed.current = hov;
    const wrap = pops.current; if (!wrap) return;
    const pieces = (Array.from(wrap.children) as HTMLElement[]).filter((el) => !el.classList.contains("ph-proj__deco"));
    const rect = (el: HTMLElement) => ({ l: el.offsetLeft, t: el.offsetTop, r: el.offsetLeft + el.offsetWidth, b: el.offsetTop + el.offsetHeight });
    let R = null as ReturnType<typeof rect> | null, E = R;
    if (hov) {
      const cs = getComputedStyle(hov);
      const s = parseFloat(cs.getPropertyValue("--hs")) || 1;
      const hx = (parseFloat(cs.getPropertyValue("--hx")) || 0) * s, hy = (parseFloat(cs.getPropertyValue("--hy")) || 0) * s;
      R = rect(hov);
      const cx = (R.l + R.r) / 2 + hx, cy = (R.t + R.b) / 2 + hy, w = (R.r - R.l) * s / 2, h = (R.b - R.t) * s / 2;
      E = { l: cx - w, t: cy - h, r: cx + w, b: cy + h };
    }
    const M = 12; // breathing room around the grown piece
    const ov = (a1: number, a2: number, b1: number, b2: number) => Math.min(a2 + M, b2) - Math.max(a1 - M, b1); // overlap incl. margin
    for (const el of pieces) {
      let px = 0, py = 0;
      if (hov && R && E && el !== hov) {
        const O = rect(el);
        const dx = (O.l + O.r) / 2 - (R.l + R.r) / 2, dy = (O.t + O.b) / 2 - (R.t + R.b) / 2;
        const horiz = Math.abs(dx) / (R.r - R.l + O.r - O.l) >= Math.abs(dy) / (R.b - R.t + O.b - O.t);
        if (ov(E.t, E.b, O.t, O.b) > 0 && ov(E.l, E.r, O.l, O.r) > 0) {
          const need = horiz ? ov(E.l, E.r, O.l, O.r) - Math.max(0, ov(R.l, R.r, O.l, O.r)) : ov(E.t, E.b, O.t, O.b) - Math.max(0, ov(R.t, R.b, O.t, O.b));
          if (el.classList.contains("ph-proj__blurb")) {
            // the big window is the anchor: it only leans away a little, straight from the grown piece
            const d = Math.max(0, Math.min(12, need)), len = Math.hypot(dx, dy) || 1;
            px = (dx / len) * d; py = (dy / len) * d;
          } else {
            const d = Math.max(0, Math.min(48, need));
            if (horiz) px = Math.sign(dx || 1) * d; else py = Math.sign(dy || 1) * d;
          }
        }
      }
      el.style.setProperty("--px", `${px.toFixed(1)}px`);
      el.style.setProperty("--py", `${py.toFixed(1)}px`);
    }
  };
  const onPieceOver = (e: React.PointerEvent) => {
    if (!open || e.pointerType !== "mouse" || !canTilt()) return;
    const wrap = pops.current; let n = e.target as HTMLElement | null;
    while (n && n.parentElement !== wrap) n = n.parentElement;
    makeRoom(n && !n.classList.contains("ph-proj__deco") ? n : null);
  };
  useEffect(() => { if (!open) { tiltTo(null, null); makeRoom(null); } }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => cancelAnimationFrame(tiltRaf.current), []);
  const name = p.label;

  // the cover video plays while its windows are out
  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    if (open) v.play().catch(() => {});
    else { v.pause(); v.currentTime = 0; }
  }, [open]);

  return (
    <article className="ph-proj" style={{ "--pc": p.pc?.[0] ?? p.folder.front, "--pc-ink": p.pc?.[1] ?? p.folder.outlines.folder, "--bar-ink": barInk(p.pc?.[0] ?? p.folder.front) } as React.CSSProperties} data-open={open || undefined} ref={(el) => setRef(i, el)}
      onPointerEnter={(e) => e.pointerType === "mouse" && onEnter(i)} onPointerLeave={(e) => { if (e.pointerType === "mouse") { onLeave(i); tiltTo(null, null); makeRoom(null); } }} onPointerMove={onTiltMove}
      onFocus={() => onEnter(i)} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && onLeave(i)} aria-label={name}>
      <FolderLink p={p} open={open} name={name} />
      <p className="ph-proj__name" aria-hidden="true">{p.label}</p>
      <div className="ph-proj__pops" aria-hidden={!open} ref={pops} onPointerOver={onPieceOver} onPointerLeave={() => makeRoom(null)}>
        {/* speech bubble (tail drawn open at the top so it merges with the bubble's border) */}
        <p className="ph-proj__collab">
          {p.collab}
          {/* y = 0 is the bubble's padding edge; the fill reaches 3px up and covers the
              2px border where the tail joins, so only the outer outline shows */}
          <svg className="ph-proj__tail" viewBox="0 -3 40 27" aria-hidden="true">
            <path d="M0 -3 H35 V1 L38 22 L1 1 Z" className="ph-proj__tail-fill" />
            <path d="M1 1 L38 22 L34 1" className="ph-proj__tail-line" />
          </svg>
        </p>
        <Chrome title={p.file} className="ph-proj__blurb">
          <p className="ph-proj__methods">{p.methods}</p>
          <p className="ph-proj__text">{p.blurb}</p>
        </Chrome>
        {/* paper note with a folded corner */}
        <div className="ph-proj__card">
          <svg className="ph-proj__card-bg" viewBox="0 0 129 144" preserveAspectRatio="none" aria-hidden="true">
            <path d="M1 8 A7 7 0 0 1 8 1 H121 A7 7 0 0 1 128 8 V106 L91 143 H8 A7 7 0 0 1 1 136 Z" className="ph-proj__card-paper" />
            <path d="M91 143 V114 A7 7 0 0 1 98 107 H128 Z" className="ph-proj__card-fold" />
          </svg>
          <dl>
            <div><dt>Role</dt><dd>{p.role}</dd></div>
            <div><dt>Duration</dt><dd>{p.time}</dd></div>
            <div><dt>Size</dt><dd>{p.team ?? <span className="ph-proj__logo-ph">[size]</span>}</dd></div>
          </dl>
        </div>
        <div className="ph-proj__outcome">
          <p className="ph-proj__outcome-h">Outcome</p>
          <p className="ph-proj__status">{p.status}</p>
        </div>
        {/* company logo as a sticker */}
        <div className="ph-proj__sticker">
          {p.folder.thumbnail
            // eslint-disable-next-line @next/next/no-img-element
            ? <img src={p.folder.thumbnail} alt={p.folder.thumbnailAlt ?? ""} />
            : <span className="ph-proj__logo-ph">[logo]</span>}
        </div>
        {p.partner && (
          <div className="ph-proj__sticker ph-proj__sticker--2">
            {p.partner.src
              // eslint-disable-next-line @next/next/no-img-element
              ? <img src={p.partner.src} alt={p.partner.name} />
              : <span className="ph-proj__logo-ph">[{p.partner.name} logo]</span>}
          </div>
        )}
        {/* "Process": a selected frame, like on a design canvas */}
        <div className="ph-proj__process">
          <span className="ph-proj__frame-tab">Process</span>
          <i className="ph-proj__h ph-proj__h--tl" /><i className="ph-proj__h ph-proj__h--tr" /><i className="ph-proj__h ph-proj__h--bl" /><i className="ph-proj__h ph-proj__h--br" />
          <div className="ph-proj__screen">
            {p.video ? (
              <video ref={vid} muted loop playsInline preload="metadata" poster={p.poster} aria-hidden="true"><source src={p.video} type="video/mp4" /></video>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.poster} alt="" />
            )}
          </div>
        </div>
        <svg className="ph-proj__deco ph-proj__deco--spark" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2 C21 15 25 19 38 20 C25 21 21 25 20 38 C19 25 15 21 2 20 C15 19 19 15 20 2Z" /></svg>
        <svg className="ph-proj__deco ph-proj__deco--hash" viewBox="0 0 40 40" aria-hidden="true"><path d="M14 4 L10 36 M28 4 L24 36 M4 14 L36 12 M3 27 L35 25" /></svg>
      </div>
    </article>
  );
}

export default function ProjectStack() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  // side-panel doodle: Thinking is the base; it lights up into Ideating for a
  // moment whenever a project folder opens, then settles back to Thinking
  useEffect(() => {
    const el = document.querySelector(".ph-projects");
    if (!el || openIdx === null) { el?.removeAttribute("data-idea"); return; }
    el.setAttribute("data-idea", "");
    const t = setTimeout(() => el.removeAttribute("data-idea"), 1400);
    return () => clearTimeout(t);
  }, [openIdx]);
  const hovered = useRef<number | null>(null);
  const els = useRef<(HTMLElement | null)[]>([]);
  const graceTimer = useRef<number | null>(null);

  // encountered: the group nearest the middle of the screen opens (unless one is hovered)
  const pickCentered = useCallback(() => {
    if (hovered.current !== null) return;
    const mid = innerHeight / 2;
    let best: number | null = null, bestD = Infinity;
    els.current.forEach((el, i) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < innerHeight * 0.25 || r.top > innerHeight * 0.75) return;
      const d = Math.abs(r.top + r.height / 2 - mid);
      if (d < bestD) { bestD = d; best = i; }
    });
    setOpenIdx(best);
  }, []);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; pickCentered(); }); };
    pickCentered();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [pickCentered]);

  const onEnter = useCallback((i: number) => {
    if (graceTimer.current) clearTimeout(graceTimer.current);
    hovered.current = i;
    setOpenIdx(i);
  }, []);
  // a short grace so moving between the folder and its windows doesn't flicker
  const onLeave = useCallback((i: number) => {
    if (hovered.current !== i) return;
    graceTimer.current = window.setTimeout(() => { hovered.current = null; pickCentered(); }, 140);
  }, [pickCentered]);
  const setRef = useCallback((i: number, el: HTMLElement | null) => { els.current[i] = el; }, []);

  return (
    <div className="ph-stack">
      {PROJECTS.map((p, i) => <Group key={p.file} p={p} i={i} open={openIdx === i} onEnter={onEnter} onLeave={onLeave} setRef={setRef} />)}
    </div>
  );
}
