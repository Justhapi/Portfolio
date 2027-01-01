"use client";
/* Prototype-only: three ways to show the research findings as one block instead of
   four repeated board-and-list cards. */
import { useState } from "react";
import ZoomableImage from "@/components/ZoomableImage";

type Img = { src: string; width: number; height: number };
export type Finding = { q: string; items: [string, string][]; img?: Img };

export default function Research({ items, variant }: { items: Finding[]; variant: string }) {
  const [on, setOn] = useState(0);
  if (variant === "flat") {
    return (
      <div className="viz sp-research-flat">
        {items.map(f => (
          <div key={f.q} className="sp-rf-row">
            <p className="sp-rf-q">{f.q}</p>
            <ul>{f.items.map(([l, s]) => <li key={l}><strong>{l}</strong>{s ? <span>{s}</span> : null}</li>)}</ul>
          </div>
        ))}
      </div>
    );
  }
  if (variant === "ruled") {
    return (
      <table className="viz sp-research-table">
        <thead><tr><th>Question</th><th>What we learned</th><th>Board</th></tr></thead>
        <tbody>
          {items.map(f => (
            <tr key={f.q}>
              <th scope="row">{f.q}</th>
              <td><ul>{f.items.map(([l, s]) => <li key={l}><strong>{l}</strong>{s ? <span> · {s}</span> : null}</li>)}</ul></td>
              <td className="sp-rt-board">{f.img ? <ZoomableImage src={f.img.src} alt={`Research board: ${f.q}`} aspectRatio={f.img.width / f.img.height} /> : null}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  const f = items[on];
  return (
    <div className="viz sp-research-switch">
      <div className="sp-rs-tabs" role="tablist" aria-label="Research methods">
        {items.map((x, i) => (
          <button key={x.q} role="tab" aria-selected={i === on} className={i === on ? "is-on" : ""} onClick={() => setOn(i)}>{x.q}</button>
        ))}
      </div>
      <div className="sp-rs-panel" role="tabpanel">
        {f.img ? <div className="sp-rs-board"><ZoomableImage src={f.img.src} alt={`Research board: ${f.q}`} aspectRatio={f.img.width / f.img.height} /></div> : null}
        <ul>{f.items.map(([l, s]) => <li key={l}><strong>{l}</strong>{s ? <span>{s}</span> : null}</li>)}</ul>
      </div>
    </div>
  );
}
