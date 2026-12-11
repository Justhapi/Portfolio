"use client";
/* PROTOTYPE — "My Work" as four project groups in a vertical stack, after
   Kathleen's sketch (Figma 2894:21714). Each group: a blurb window built on
   her browser base (2894:21715), a Preview window with the cover video, a
   Result window, and the original site's project folder, which opens the
   case study. Like the original portfolio, the folder opens (empty) when
   it's hovered, or when the group is scrolled to the middle of the screen
   (one group open at a time; hover wins), and the windows pop up in place. */
import { useCallback, useEffect, useRef, useState } from "react";
import { FolderClosed, FolderOpen, FOLDER_THUMB } from "./FolderArt";
import feenixShot from "./assets/feenix-world-setup.webp";
import feenixLogo from "./assets/feenix-logo.webp";

type Project = {
  file: string; href?: string; status: string; role: string; methods: string; blurb: React.ReactNode;
  video?: string; poster: string; outcome: string;
  folder: Theme; // the original site's folder colours
};
type Theme = {
  front: string; back: string; shadow: string; outlines: { folder: string; company: string; video: string };
  accent: [string, string]; thumbnail?: string; thumbnailAlt?: string;
};

const PROJECTS: Project[] = [
  {
    file: "Feenix_Data Mine.md", href: "/projects/feenix",
    status: "Handed Off and to be Implemented 2027 Fall", role: "UI Design Lead & Frontend Developer",
    methods: "User Flow Walkthrough | Competitive Analysis | Usability Testing",
    blurb: "I conceptualized, tested, and implemented a scalable Minecraft server hosting platform base with a unique positioning feature and premium features within an existing market.",
    poster: feenixShot.src, outcome: "[outcome plan]", folder: { front: "#6FA8E8", back: "#4F86C6", shadow: "#1E4B6E", outlines: { folder: "#1E4B6E", company: "#1E4B6E", video: "#CFA287" }, accent: ["#9BD0FF", "#D4EDFF"], thumbnail: feenixLogo.src, thumbnailAlt: "Feenix logo" }, // new: Feenix had no folder
  },
  {
    // blurbs below are ported from the original portfolio's Projects section (ProjectsV2)
    file: "Customer Journey Platform_NDA.md", href: "/projects/ai-journey-agent",
    status: "Concept Shipped to Beta 2026", role: "UX Designer & Researcher",
    methods: "UI | Competitive Analysis | User Research | Wireframing | User Testing",
    blurb: <>I led concept ideation for an <strong>agentic AI maintenance agent</strong> for a <strong>customer journey management platform</strong>, with the sponsor taking the concept to beta a month after handoff.</>,
    video: "/img/cover/Ai_Agent.mp4", poster: "/img/cover/Ai_Agent-poster.webp", outcome: "[outcome]", folder: { front: "#C68D5F", back: "#9A6D45", shadow: "#5C3924", outlines: { folder: "#6E4A28", company: "#544F4F", video: "#CFA287" }, accent: ["#D59B6E", "#E8C77C"], thumbnail: FOLDER_THUMB.anonymous, thumbnailAlt: "Sponsor anonymized under NDA" },
  },
  {
    file: "ResearchHub_Purdue Stack.md", href: "/projects/researchhub",
    status: "Platform Ships Fall 2026", role: "Design Engineer",
    methods: "Design Systems | UI | Design Engineering | User Research | User Interviews",
    blurb: <>I redesigned Purdue&rsquo;s <strong>student–faculty research collaboration platform</strong>, owning design decisions and also contributing <strong>front-end React</strong> alongside a 5-engineer team.</>,
    video: "/img/cover/ResearchHub.mp4", poster: "/img/cover/ResearchHub-poster.webp", outcome: "[outcome]", folder: { front: "#276866", back: "#1A4E4C", shadow: "#163838", outlines: { folder: "#0C2E2D", company: "#283370", video: "#CFA287" }, accent: ["#F5D967", "#F0707C"], thumbnail: FOLDER_THUMB.stack, thumbnailAlt: "Purdue Stack — sponsor logo" },
  },
  {
    file: "Kiosk Guidelines_Frogslayer.md", href: "/projects/frogslayer",
    status: "Guidelines Shipped 2025", role: "Co-lead Designer and Researcher",
    methods: "UI | Interaction Design | User Research | Prototyping | Usability Testing",
    blurb: <>I shipped a set of <strong>evidence-based design guidelines</strong> for entertainment and hospitality kiosks, verified from <strong>user research and three rounds of usability testing</strong>.</>,
    video: "/img/cover/Frogslayer.mp4", poster: "/img/cover/Frogslayer-poster.webp", outcome: "[outcome]", folder: { front: "#262E3A", back: "#171C24", shadow: "#3F444E", outlines: { folder: "#10141C", company: "#897DD5", video: "#CFA287" }, accent: ["#84C0FA", "#53EC9D"], thumbnail: FOLDER_THUMB.frogslayer, thumbnailAlt: "Frogslayer — sponsor logo" },
  },
];

function Chrome({ title, className, children }: { title: string; className: string; children: React.ReactNode }) {
  return (
    <div className={`ph-bwin ${className}`}>
      <div className="ph-bwin__bar">{title}</div>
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
  return p.href
    ? <a className={cls} href={p.href} aria-label={`Open the ${name} case study`} onMouseMove={onMove} onMouseLeave={onOut}>{art}</a>
    : <span className={cls} onMouseMove={onMove} onMouseLeave={onOut}>{art}</span>;
}

function Group({ p, i, open, onEnter, onLeave, setRef }: {
  p: Project; i: number; open: boolean; onEnter: (i: number) => void; onLeave: (i: number) => void; setRef: (i: number, el: HTMLElement | null) => void;
}) {
  const vid = useRef<HTMLVideoElement>(null);
  const name = p.file.replace(".md", "");

  // the cover video plays while its windows are out
  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    if (open) v.play().catch(() => {});
    else { v.pause(); v.currentTime = 0; }
  }, [open]);

  return (
    <article className="ph-proj" style={{ "--pc": p.folder.front, "--pc-ink": p.folder.outlines.folder } as React.CSSProperties} data-open={open || undefined} ref={(el) => setRef(i, el)}
      onPointerEnter={(e) => e.pointerType === "mouse" && onEnter(i)} onPointerLeave={(e) => e.pointerType === "mouse" && onLeave(i)}
      onFocus={() => onEnter(i)} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && onLeave(i)} aria-label={name}>
      <FolderLink p={p} open={open} name={name} />
      <div className="ph-proj__pops" aria-hidden={!open}>
        <Chrome title="Preview" className="ph-proj__preview">
          {p.video ? (
            <video ref={vid} muted loop playsInline preload="metadata" poster={p.poster} aria-hidden="true"><source src={p.video} type="video/mp4" /></video>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.poster} alt="" />
          )}
        </Chrome>
        <Chrome title="Logo" className="ph-proj__logo">
          {p.folder.thumbnail
            // eslint-disable-next-line @next/next/no-img-element
            ? <img src={p.folder.thumbnail} alt={p.folder.thumbnailAlt ?? ""} />
            : <span className="ph-proj__logo-ph">[logo]</span>}
        </Chrome>
        <Chrome title={p.file} className="ph-proj__blurb">
          <p className="ph-proj__status">{p.status}</p>
          <p className="ph-proj__role">{p.role}</p>
          <p className="ph-proj__methods">{p.methods}</p>
          <p className="ph-proj__text">{p.blurb}</p>
        </Chrome>
        <Chrome title="Result" className="ph-proj__result">
          <p>{p.outcome}</p>
          {p.href && <a href={p.href} tabIndex={open ? 0 : -1}>Read the case study →</a>}
        </Chrome>
      </div>
    </article>
  );
}

export default function ProjectStack() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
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
