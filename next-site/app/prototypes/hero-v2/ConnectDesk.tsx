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
import icoExpand from "./assets/win-expand.svg";
import icoOpen from "./assets/win-exit.svg";
import { ConnectMe } from "./Doodles";

type Spot = { id: string; file: string; color: string; note: { x: number; y: number }; win: { x: number; y: number; w: number; h: number }; say: "left" | "right"; fileAt: { x: number; y: number } };

// window + file placement on the 1280 × 832 frame, following the sketch
const SPOTS: Spot[] = [
  // each window sits right beside its purple file and clear of the other files, the hint and the chibi;
  // the dark note goes on whichever side doesn't cover a file
  { id: "dubstech", file: "constell", color: "#FFD3A0", note: { x: 640, y: 330 }, win: { x: 702, y: 160, w: 230, h: 250 }, say: "right", fileAt: { x: 830, y: 286 } },
  { id: "grubmenu", file: "grubmon", color: "#7FEAFF", note: { x: 720, y: 580 }, win: { x: 782, y: 380, w: 230, h: 250 }, say: "right", fileAt: { x: 910, y: 560 } },
  { id: "innovateher", file: "skintel", color: "#FFC2AE", note: { x: 1040, y: 500 }, win: { x: 792, y: 300, w: 230, h: 250 }, say: "left", fileAt: { x: 790, y: 518 } },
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
  const [peek, setPeek] = useState<string | null>(SPOTS[0]?.id ?? null); // first file starts open, so the desk shows what it holds without a hover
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
              {/* side-project window (Figma 2956:20740): a name tag on its corner, a scrollable
                  look at the process shots, and a dark note with what it is */}
              <div className="ph-cd__mini" style={{ left: s.win.x, top: s.win.y, width: s.win.w, height: s.win.h, "--wc": s.color } as React.CSSProperties}>
                <div className="ph-bwin ph-cd__win">
                  <div className="ph-bwin__bar ph-cd__minibar">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <span className="ph-cd__ico" aria-hidden="true"><img src={icoExpand.src} alt="" /></span>
                    <button type="button" className="ph-cd__ico ph-cd__ico--btn" onClick={openIt} aria-label={`Open ${p.name}`} tabIndex={-1}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={icoOpen.src} alt="" />
                    </button>
                  </div>
                  <div className="ph-bwin__body"><div className="ph-bwin__panel ph-cd__scroll" data-lenis-prevent>
                    {p.shots.map((sh) => (
                      <figure key={sh.sm} className="ph-cd__shot">
                        <figcaption>{sh.alt}</figcaption>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={sh.sm} srcSet={`${sh.sm} 1x, ${sh.lg} 2x`} alt="" loading="lazy" decoding="async" />
                      </figure>
                    ))}
                  </div></div>
                  <div className="ph-bwin__foot" aria-hidden="true" />
                </div>
                <button type="button" className="ph-cd__tag" onClick={openIt} tabIndex={-1}>{p.name}</button>
                <p className="ph-cd__say" data-side={s.say}>{p.what}</p>
              </div>
              <button type="button" className="ph-cd__file" style={{ left: s.fileAt.x, top: s.fileAt.y, "--fc": s.color } as React.CSSProperties} onClick={openIt} aria-haspopup="dialog" aria-expanded={open === s.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={fileShape.src} alt="" />
                <span>{s.file}</span>
              </button>
            </div>
          </div>
        );
      })}

      {/* Kathleen runs in to her laptop, halts, and gets to work (Self_Doodles/Connect) */}
      {/* Kathleen at her laptop on the left, saying hi (sketch, Dec 16) */}
      <p className="ph-cd__bubble">Connect over design?</p>
      <ConnectMe />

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
