/* Renders a case study from its generated content.ts (source: case-studies-md revise/*.md).
   Reuses the shared case components and classes. Diagram visuals render as text (Viz.tsx);
   board images live in each project's images/v2 folder. */
import CaseCover from "@/components/CaseCover";
import CaseSectionNav from "@/components/CaseSectionNav";
import ZoomableImage from "@/components/ZoomableImage";
import NextProject from "@/components/NextProject";
import Viz, { type VizData } from "../../projects/_case/Viz";
import "../../projects/_case/case.css";
import Research, { type Finding } from "./Research";

type Img = { src: string; width: number; height: number };
type ImgBlock = { t: "img"; note: string; kind: "viz" | "site" | "quote" | "todo"; viz?: VizData; img?: Img; src?: Img[]; alt?: string[]; cap?: string; q?: string; rv?: string };
type Block =
  | { t: "p"; h: string }
  | { t: "h2" | "h3" | "h4"; h: string; rv?: string; id?: string; nav?: string }
  | { t: "ul"; items: string[] }
  | { t: "row"; items: ImgBlock[] }
  | ImgBlock;
export type Variant = "current" | "flat" | "ruled" | "switch";
export type CaseData = { slug: string; title: string; meta: string; sub: string; nda: string | null; cover: string | null; blocks: Block[] };

function Image({ b }: { b: ImgBlock }) {
  if (b.kind === "quote") return <blockquote className="cv2-quote">{b.q}</blockquote>;
  if (b.kind === "viz" && b.viz) return <Viz v={b.viz} img={b.img} alt={b.note} />;
  if (b.kind === "site" && b.src) {
    if (b.src.length === 1) return <ZoomableImage src={b.src[0].src} alt={b.alt?.[0] ?? b.note} aspectRatio={b.src[0].width / b.src[0].height} caption={b.cap} />;
    return (
      <figure className="cv2-pair">
        {b.src.map((s, i) => <ZoomableImage key={i} src={s.src} alt={b.alt?.[i] ?? ""} aspectRatio={s.width / s.height} caption={i === 0 ? "Before" : "After"} />)}
        {b.cap ? <figcaption>{b.cap}</figcaption> : null}
      </figure>
    );
  }
  return <div className="cv2-todo">Visual to make: {b.note}</div>;
}

/** Text arrows sit low in the fonts; wrap them so CSS can centre them on the text. */
const arr = (h: string) => h.replace(/→/g, '<span class="t-arr">→</span>');

type Impact = Extract<VizData, { kind: "impact" }>;
/** Prototype-only renderings of the numbers block, one per variant. */
function ImpactBlock({ v, variant }: { v: Impact; variant: Variant }) {
  if (variant === "flat") return <p className="sp-impact-line">{v.status} · {v.stats.map(([n, l]) => `${n} ${l}`).join(" · ")}</p>;
  if (variant === "ruled") return <dl className="sp-impact-ruled">{v.stats.map(([n, l]) => <div key={l}><dt>{n}</dt><dd>{l}</dd></div>)}</dl>;
  return <dl className="sp-impact-side"><p>{v.status}</p>{v.stats.map(([n, l]) => <div key={l}><dt>{n}</dt><dd>{l}</dd></div>)}</dl>;
}

export default function Case({ data, current, next, variant = "current" }: { data: CaseData; current?: React.ComponentProps<typeof NextProject>["current"]; next?: string | null; variant?: Variant }) {
  const sections = (data.blocks as { t: string; id?: string; nav?: string }[]).filter(b => b.t === "h2" && !!b.id).map(b => ({ id: b.id!, label: b.nav ?? "" }));
  const out: React.ReactNode[] = [];
  let sec: React.ReactNode[] | null = null; let secId = ""; let k = 0;
  let paras: React.ReactNode[] = []; // trailing paragraphs in the current section, kept aside so a tall image can sit beside them
  const target = () => (sec ?? out);
  const flushParas = () => { target().push(...paras); paras = []; };
  const flush = () => { flushParas(); if (sec) out.push(<section key={secId + k++} id={secId} className="case-section">{sec}</section>); };
  const blocks: (Block | { t: "research"; items: Finding[] })[] = [];
  for (const b of data.blocks) {
    const f = b.t === "img" && b.kind === "viz" && b.viz?.kind === "finding";
    const last = blocks[blocks.length - 1];
    if (variant !== "current" && f) {
      const it = { ...(b.viz as object), img: (b as ImgBlock).img } as Finding;
      if (last && last.t === "research") last.items.push(it); else blocks.push({ t: "research", items: [it] });
    } else blocks.push(b);
  }
  let heading: React.ReactNode = null;
  for (const b of blocks) {
    const key = k++;
    if (b.t === "research") { flushParas(); target().push(<Research key={key} items={b.items} variant={variant} />); continue; }
    if (variant !== "current" && b.t === "img" && b.viz?.kind === "impact") {
      const imp = <ImpactBlock key={key} v={b.viz} variant={variant} />;
      if (variant === "switch" && heading && sec && sec[sec.length - 1] === heading) { sec[sec.length - 1] = <div key={`hd${key}`} className="sp-head-split">{heading}{imp}</div>; }
      else target().push(imp);
      continue;
    }
    let node: React.ReactNode = null;
    switch (b.t) {
      case "p": node = <p key={key}><span dangerouslySetInnerHTML={{ __html: arr(b.h) }} /></p>; break;
      case "h2": flush(); sec = []; secId = b.id ?? `s${key}`; node = <h2 key={key}><span dangerouslySetInnerHTML={{ __html: arr(b.h) }} /></h2>; heading = node; break;
      case "h3": case "h4": { const T = b.t; node = <T key={key}><span dangerouslySetInnerHTML={{ __html: arr(b.h) }} /></T>; break; }
      case "ul": node = <ul key={key}>{b.items.map((h, i) => <li key={i} dangerouslySetInnerHTML={{ __html: h }} />)}</ul>; break;
      case "row": node = <div key={key} className={`case-image-row cv2-row cv2-row--${Math.min(b.items.length, 4)}`}>{b.items.map((x, i) => <div key={i}><Image b={x} /></div>)}</div>; break;
      case "img": {
        node = <div key={key} className="cv2-img"><Image b={b} /></div>;
        const tall = (b.kind === "site" && b.src?.length === 1 && b.src[0].height > b.src[0].width * 1.05) || (b.kind === "viz" && b.viz?.kind === "graph");
        if (tall && paras.length) { target().push(<div key={`split${key}`} className="cv2-split"><div className="cv2-split__text">{paras}</div>{node}</div>); paras = []; continue; }
        break;
      }
    }
    if (b.t === "p") { paras.push(node); continue; }
    flushParas();
    target().push(node);
  }
  flush();
  const video = data.cover ? { mp4: `/img/cover/${data.cover}.mp4`, webm: `/img/cover/${data.cover}.webm` } : undefined;
  return (
    <div className={`case sp-${variant}`}>
      <CaseSectionNav sections={sections} />
      <CaseCover title={data.title} meta={data.meta} subtitle={data.sub} heroVideoSrc={video} heroVideoPoster={data.cover ? `/img/cover/${data.cover}-poster.webp` : undefined} hideHero={!data.cover} />
      <main className="case-body">
        {data.nda ? <p className="case-disclaimer" aria-label="NDA notice">{variant === "current" ? <span className="case-disclaimer__badge">NDA</span> : <strong className="sp-nda">NDA</strong>}<span className="case-disclaimer__text" dangerouslySetInnerHTML={{ __html: data.nda }} /></p> : null}
        {out}
      </main>
      {current && next ? <NextProject current={current} note={<span dangerouslySetInnerHTML={{ __html: next }} />} /> : null}
    </div>
  );
}
