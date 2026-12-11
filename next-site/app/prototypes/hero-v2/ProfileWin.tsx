"use client";
/* PROTOTYPE — the small profile window, with a toggle between Kathleen's
   real photo and her drawing of herself. */
import { useState } from "react";

const VIEWS = [
  { id: "irl", label: "IRL photo", icon: "user", file: "me_irl.jpg", src: "/img/polaroid/polaroid_real.webp", alt: "Photo of Kathleen sipping from a blue and white bottle", pos: "center 35%" },
  { id: "drawing", label: "Drawing", icon: "brush", file: "me_drawing.png", src: "/img/polaroid/polaroid_drawing.webp", alt: "Kathleen's drawing of herself sipping a drink", pos: "center top" },
] as const;

export default function ProfileWin() {
  const [view, setView] = useState<(typeof VIEWS)[number]["id"]>("irl");
  const current = VIEWS.find((v) => v.id === view)!;
  return (
    <div className="ph-win ph-win--sm">
      <header className="ph-win__bar">
        <span className="ph-win__title" aria-live="polite">{current.file}</span>
        <div className="ph-seg" role="group" aria-label="Profile view">
          {VIEWS.map((v) => (
            <button key={v.id} type="button" aria-pressed={view === v.id} onClick={() => setView(v.id)} aria-label={v.label} title={v.label}><span className={`ph-seg__icon ph-seg__icon--${v.icon}`} aria-hidden="true" /></button>
          ))}
        </div>
      </header>
      <div className="ph-win__body">
        <div className="ph-panel ph-panel--sm">
          <div className="ph-art">
            {VIEWS.map((v) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={v.id} className={`ph-img ph-img--view${view === v.id ? " is-on" : ""}`} src={v.src} alt={view === v.id ? v.alt : ""} aria-hidden={view !== v.id} style={{ objectFit: "cover", objectPosition: v.pos }} decoding="async" />
            ))}
          </div>
        </div>
      </div>
      <div className="ph-win__foot" aria-hidden="true" />
    </div>
  );
}
