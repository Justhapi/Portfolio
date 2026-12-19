"use client";
/* PROTOTYPE — "My Work" inside one browser window with two tabs (sketch, Dec 18):
   "Case Studies" holds the project stack, "Mini Projects" holds the side projects
   that used to sit on the Connect desk, for recruiters who want to see more.
   Tabs follow the WAI-ARIA tabs pattern (arrow keys, Home/End). */
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SIDE_PROJECTS, type SideProject } from "@/components/sideProjects";

const TABS = [
  { id: "cases", label: "Case Studies" },
  { id: "mini", label: "Mini Projects" },
] as const;
type TabId = (typeof TABS)[number]["id"];

function MiniDetails({ p, onClose, host }: { p: SideProject; onClose: () => void; host: Element }) {
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    close.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [onClose]);
  return createPortal(
    <div className="ph-mp__pop" role="dialog" aria-modal="false" aria-label={p.name}>
      <div className="ph-bwin ph-cd__popwin">
        <div className="ph-bwin__bar ph-cd__popbar">
          <span>{p.name}.md</span>
          <button ref={close} type="button" className="ph-cd__x" onClick={onClose} aria-label={`Close ${p.name}`}>×</button>
        </div>
        <div className="ph-bwin__body">
          <div className="ph-bwin__panel ph-mp__poppanel" data-lenis-prevent>
            <div className="ph-mp__shots">
              {p.shots.map((sh) => (
                <figure key={sh.sm}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={sh.sm} srcSet={`${sh.sm} 1x, ${sh.lg} 2x`} alt={sh.alt} loading="lazy" decoding="async" />
                  <figcaption>{sh.alt}</figcaption>
                </figure>
              ))}
            </div>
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
    </div>,
    host,
  );
}

function MiniProjects() {
  const [open, setOpen] = useState<string | null>(null);
  const [host, setHost] = useState<Element | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  useEffect(() => { setHost(document.body); }, []); // on <body>: an ancestor of the page breaks position: fixed
  const current = SIDE_PROJECTS.find((p) => p.id === open);
  const shut = () => { setOpen(null); opener.current?.focus(); };
  return (
    <div className="ph-mp" ref={root}>
      <p className="ph-mp__intro">Hackathons and side builds, for anyone who wants to see more.</p>
      <ul className="ph-mp__grid">
        {SIDE_PROJECTS.map((p) => (
          <li key={p.id}>
            <button type="button" className="ph-mp__card" aria-haspopup="dialog" aria-expanded={open === p.id}
              onClick={(e) => { opener.current = e.currentTarget; setOpen(p.id); }}>
              <span className="ph-mp__bar">{p.name}.md</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="ph-mp__cover" src={p.cover.sm} srcSet={`${p.cover.sm} 1x, ${p.cover.lg} 2x`} alt="" loading="lazy" decoding="async" />
              <span className="ph-mp__text">
                {p.event && <span className="ph-mp__event">{p.event}</span>}
                {p.award && <span className="ph-mp__award">{p.award}</span>}
                <span className="ph-mp__name">{p.name}</span>
                <span className="ph-mp__what">{p.what}</span>
                <span className="ph-mp__role">{p.role}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {current && host && <MiniDetails key={current.id} p={current} onClose={shut} host={host} />}
    </div>
  );
}

export default function WorkTabs({ children }: { children: React.ReactNode }) {
  const [tab, setTab] = useState<TabId>("cases");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = TABS.length;
    const to = e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (to < 0) return;
    e.preventDefault();
    setTab(TABS[to].id);
    refs.current[to]?.focus();
  };
  return (
    <div className="ph-wt" data-tab={tab}>
      <div className="ph-wt__bar">
        <div className="ph-wt__tabs" role="tablist" aria-label="My work">
          {TABS.map((t, i) => (
            <button key={t.id} ref={(el) => { refs.current[i] = el; }} type="button" role="tab" id={`ph-wt-tab-${t.id}`}
              aria-selected={tab === t.id} aria-controls={`ph-wt-panel-${t.id}`} tabIndex={tab === t.id ? 0 : -1}
              className="ph-wt__tab" onClick={() => setTab(t.id)} onKeyDown={(e) => onKey(e, i)}>{t.label}</button>
          ))}
        </div>
      </div>
      <div className="ph-wt__body">
        <div role="tabpanel" id="ph-wt-panel-cases" aria-labelledby="ph-wt-tab-cases" hidden={tab !== "cases"}>{children}</div>
        <div role="tabpanel" id="ph-wt-panel-mini" aria-labelledby="ph-wt-tab-mini" hidden={tab !== "mini"}>{tab === "mini" && <MiniProjects />}</div>
      </div>
    </div>
  );
}
