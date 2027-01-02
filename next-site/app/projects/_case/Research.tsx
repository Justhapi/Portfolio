/* The research findings as one block: each question on its own line, then its board
   (left) beside what we learned (right), instead of one card per method. */
import ZoomableImage from "@/components/ZoomableImage";

type Img = { src: string; width: number; height: number };
export type Finding = { q: string; items: [string, string][]; img?: Img; method?: string; lh?: string };

export default function Research({ items }: { items: Finding[] }) {
  return (
    <div className="viz viz-research">
      {items.map(f => (
        <div key={f.q} className="viz-research__row">
          <p className="viz-research__q">{f.q}</p>
          {f.method ? <p className="viz-research__method">{f.method}</p> : null}
          <div className={`viz-research__body${f.img && f.items.length ? "" : " viz-research__body--solo"}`}>
            {f.img ? <div className="viz-research__board"><ZoomableImage src={f.img.src} alt={`Research board: ${f.q}`} aspectRatio={f.img.width / f.img.height} /></div> : null}
            {f.items.length ? <div>{f.lh ? <p className="viz-research__lh">{f.lh}</p> : null}<ul>{f.items.map(([l, s]) => <li key={l}><strong>{l}</strong>{s ? <span>{s}</span> : null}</li>)}</ul></div> : null}
          </div>
        </div>
      ))}
    </div>
  );
}
