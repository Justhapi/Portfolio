"use client";
/* PROTOTYPE — critique overlay for the "AI-look audit" picker option. Outlines the
   components that still read as generic / AI-made (red), the borderline ones (amber),
   and the ones that are clearly hers (green), each with a one-line note.
   Pure overlay: it only reads positions, never changes the page. Delete with the prototype. */
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type Level = "ai" | "edge" | "keep";
type Mark = { sel: string; level: Level; note: string; max?: number };

const MARKS: Mark[] = [
  // still open
  { sel: "#ph-about .ph-salmon", level: "edge", note: "Open: '[list]' placeholder in the story note" },
  { sel: ".ph-cd__made", level: "edge", note: "Open: 'made w/ [ … ]' placeholder" },
  { sel: ".ph-opts", level: "edge", note: "Better (drawn edge), still a chatbot quick-reply pattern" },
  // fixed in the audit pass (Dec 19)
  { sel: ".ph-cc__scene", level: "keep", note: "Fixed: drawn people, ink outline + screentone, varied hair/hats" },
  { sel: ".ph-yellow", level: "keep", note: "Fixed: labels match the hero caption boxes" },
  { sel: ".ph-wt__tab:nth-child(2)", level: "keep", note: "Fixed: Mini Projects are prints on a desk, not a card grid" },
  { sel: "#ph-about .ph-blue", level: "keep", note: "Fixed: drawn edge + plate" },
  { sel: ".ph-tools", level: "keep", note: "Fixed: a small 'toolkit' window" },
  { sel: ".mh-avail__dot", level: "keep", note: "Fixed: flat inked dot" },
  // hers from the start
  { sel: ".mh-cap", level: "keep", note: "Manhua caption boxes" },
  { sel: ".mh-wrap--chat", level: "keep", note: "Chat window + your doodle" },
  { sel: ".ph-process-wrap", level: "keep", note: "Your chibi + thought bubbles" },
  { sel: ".ph-bagpanel", level: "keep", note: "Your bag illustration" },
  { sel: ".ph-cc__me", level: "keep", note: "Your run sprite" },
];

type Box = { key: string; level: Level; note: string; x: number; y: number; w: number; h: number; n: number };

export default function AiAudit() {
  const [boxes, setBoxes] = useState<Box[]>([]);
  const [host, setHost] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setHost(document.body);
    let raf = 0;
    const measure = () => {
      raf = 0;
      const out: Box[] = [];
      let n = 0;
      for (const m of MARKS) {
        const els = [...document.querySelectorAll<HTMLElement>(m.sel)]
          .filter((e) => {
            const r = e.getBoundingClientRect();
            if (r.width < 2 || r.height < 2 || e.closest(".proto-picker")) return false;
            if (!e.classList.contains("hf__i")) return true;
            // particles: only ones actually showing, inside their fade and clear of the windows above
            const field = e.closest(".mh-fade, .ph-cc__fade")?.getBoundingClientRect();
            const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
            const hero = document.querySelector(".mh-hero")?.getBoundingClientRect();
            return !!field && parseFloat(getComputedStyle(e).opacity) > 0.3 && cx > 40 && cx < innerWidth - 40 && cy > field.top && cy < field.bottom && (!hero || cy > hero.bottom + 20);
          })
          .slice(0, m.max ?? 6);
        if (!els.length) continue;
        n++;
        els.forEach((e, i) => {
          const r = e.getBoundingClientRect();
          out.push({ key: `${m.sel}-${i}`, level: m.level, note: i === 0 ? m.note : "", x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height, n });
        });
      }
      setBoxes(out);
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(measure); };
    measure();
    const t = setInterval(queue, 1000); // windows animate in and reveal on scroll
    addEventListener("resize", queue);
    addEventListener("scroll", queue, { passive: true });
    return () => { clearInterval(t); removeEventListener("resize", queue); removeEventListener("scroll", queue); cancelAnimationFrame(raf); };
  }, []);

  if (!host) return null;
  return createPortal(
    <div className="aa" aria-hidden="true">
      <div className="aa__key">
        <b>AI-look audit</b>
        <span className="aa__k aa__k--ai">reads AI-made</span>
        <span className="aa__k aa__k--edge">borderline</span>
        <span className="aa__k aa__k--keep">clearly yours</span>
      </div>
      {boxes.map((b) => (
        <div key={b.key} className={`aa__box aa__box--${b.level}${b.y < 40 ? " aa__box--low" : ""}`} style={{ left: b.x - 4, top: b.y - 4, width: b.w + 8, height: b.h + 8 }}>
          {b.note && <span className="aa__note"><i>{b.n}</i>{b.note}</span>}
        </div>
      ))}
    </div>,
    host,
  );
}
