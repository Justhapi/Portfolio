"use client";
/* PROTOTYPE — "Connect with Me!" as Kathleen's desk, after her sketch: a big
   desktop board with three small purple files on it. Hovering (or focusing)
   a file pops up its side-project window, with a coloured file tag, at the
   board's edge; clicking the file or its window opens the full project
   pop-up. The chibi sits at the bottom with her laptop over the yellow
   footer, which carries the Resume / Email / LinkedIn links. */
import { useEffect, useRef, useState } from "react";
import { SIDE_PROJECTS, type SideProject } from "@/components/sideProjects";
import { GMAIL, RESUME_URL, LINKEDIN_URL } from "@/components/connectLinks";
import fileShape from "./assets/folder-base.svg";

type Spot = { id: string; file: string; color: string; note: { x: number; y: number }; win: { x: number; y: number; w: number; h: number }; fileAt: { x: number; y: number } };

// window + file placement on the 1280 × 832 frame, following the sketch
const SPOTS: Spot[] = [
  { id: "dubstech", file: "constell", color: "#FFD3A0", note: { x: 500, y: 306 }, win: { x: 536, y: 150, w: 220, h: 168 }, fileAt: { x: 690, y: 262 } },
  { id: "grubmenu", file: "grubmon", color: "#7FEAFF", note: { x: 400, y: 470 }, win: { x: 190, y: 330, w: 248, h: 216 }, fileAt: { x: 150, y: 488 } },
  { id: "innovateher", file: "skintel", color: "#FFC2AE", note: { x: 860, y: 480 }, win: { x: 920, y: 342, w: 220, h: 196 }, fileAt: { x: 1080, y: 470 } },
];

function Details({ p, onClose }: { p: SideProject; onClose: () => void }) {
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    close.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="ph-cd__pop" role="dialog" aria-modal="false" aria-label={p.name}>
      <div className="ph-bwin ph-cd__popwin">
        <div className="ph-bwin__bar ph-cd__popbar">
          <span>{p.name}.md</span>
          <button ref={close} type="button" className="ph-cd__x" onClick={onClose} aria-label={`Close ${p.name}`}>×</button>
        </div>
        <div className="ph-bwin__body">
          <div className="ph-bwin__panel ph-cd__poppanel">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="ph-cd__cover" src={p.cover.lg} alt={p.cover.alt} />
            <div className="ph-cd__info">
              {p.event && <p className="ph-cd__event">{p.event}{p.award ? ` · ${p.award}` : ""}</p>}
              <p className="ph-cd__name">{p.name}</p>
              <p className="ph-cd__what">{p.what}</p>
              <p className="ph-cd__role">{p.role}{p.credit && <> · with <a href={p.credit.href} target="_blank" rel="noopener noreferrer">{p.credit.name}</a></>}</p>
              {p.links?.map((l) => <a key={l.href} className="ph-cd__link" href={l.href} target="_blank" rel="noopener noreferrer">{l.label} →</a>)}
            </div>
          </div>
        </div>
        <div className="ph-bwin__foot" aria-hidden="true" />
      </div>
    </div>
  );
}

export default function ConnectDesk() {
  const [open, setOpen] = useState<string | null>(null);
  const [peek, setPeek] = useState<string | null>(null);
  const [tried, setTried] = useState(false); // hide the hint once a file has been tried
  const opener = useRef<HTMLElement | null>(null);
  const grace = useRef<number | null>(null);
  const shut = () => { setOpen(null); opener.current?.focus(); };
  const current = SIDE_PROJECTS.find((p) => p.id === open);
  // hover/focus a purple file → its window pops up; a short grace lets the
  // pointer travel from the file to the window without it closing
  const show = (id: string) => { if (grace.current) clearTimeout(grace.current); setPeek(id); setTried(true); };
  const hide = () => { grace.current = window.setTimeout(() => setPeek(null), 220); };

  return (
    <div className="ph-cd">
      <div className="ph-cd__board" aria-hidden="true" />
      <p className="ph-cd__hint" data-gone={tried || undefined} aria-hidden="true">
        <span className="ph-cd__hint-desk">psst, hover the purple files</span>
        <span className="ph-cd__hint-touch">tap a file to peek</span>
      </p>

      {SPOTS.map((s) => {
        const p = SIDE_PROJECTS.find((x) => x.id === s.id)!;
        const openIt = (e: React.MouseEvent<HTMLElement>) => { opener.current = e.currentTarget; setOpen(s.id); };
        const hoverProps = { onPointerEnter: () => show(s.id), onPointerLeave: hide, onFocus: () => show(s.id), onBlur: hide };
        return (
          <div key={s.id} className="ph-cd__spot" data-show={peek === s.id || open === s.id || undefined}>
            <button type="button" className="ph-cd__note" style={{ left: s.note.x, top: s.note.y }} onClick={openIt} {...hoverProps}
              aria-label={`${p.name}: ${p.what}`} aria-haspopup="dialog" aria-expanded={open === s.id} />
            <div className="ph-cd__peek" {...hoverProps}>
              <button type="button" className="ph-bwin ph-cd__win" style={{ left: s.win.x, top: s.win.y, width: s.win.w, height: s.win.h }} onClick={openIt} aria-label={`Open ${p.name}`} tabIndex={-1}>
                <span className="ph-bwin__bar">{p.name.toLowerCase().replace(/\s+/g, "_")}.png</span>
                <span className="ph-bwin__body"><span className="ph-bwin__panel">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.cover.sm} alt="" />
                </span></span>
                <span className="ph-bwin__foot" />
              </button>
              <button type="button" className="ph-cd__file" style={{ left: s.fileAt.x, top: s.fileAt.y, "--fc": s.color } as React.CSSProperties} onClick={openIt} aria-haspopup="dialog" aria-expanded={open === s.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={fileShape.src} alt="" />
                <span>{s.file}</span>
              </button>
            </div>
          </div>
        );
      })}

      {/* the chibi at her desk, laptop over the footer */}
      <div className="ph-cd__me" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/connect/Idle.gif" alt="" />
        <span className="ph-cd__laptop" />
      </div>

      <footer className="ph-cd__foot">
        <p className="ph-cd__made">made w/ [ … ]</p>
        <nav aria-label="Connect">
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">Resume</a>
          <a href={GMAIL} target="_blank" rel="noopener noreferrer">Email</a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </nav>
      </footer>

      {current && <Details key={current.id} p={current} onClose={shut} />}
    </div>
  );
}
