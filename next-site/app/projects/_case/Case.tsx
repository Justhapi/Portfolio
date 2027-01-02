/* Renders a case study from its generated content.ts (source: case-studies-md revise/*.md).
   Reuses the shared case components and classes. Diagram visuals render as text (Viz.tsx);
   board images live in each project's images/v2 folder. */
import CaseCover from "@/components/CaseCover";
import CaseSectionNav from "@/components/CaseSectionNav";
import ZoomableImage from "@/components/ZoomableImage";
import CaseVideo from "@/components/CaseVideo";
import NextProject from "@/components/NextProject";
import Viz, { type VizData } from "./Viz";
import NavTone from "./NavTone";
import Research, { type Finding } from "./Research";
import "./case.css";

type Img = { src: string; width: number; height: number };
type ImgBlock = { t: "img"; note: string; kind: "viz" | "site" | "quote" | "todo" | "video"; video?: { src: string; poster: string; label: string; cap: string }; viz?: VizData; img?: Img; src?: Img[]; alt?: string[]; cap?: string; label?: string; q?: string; rv?: string };
type Block =
  | { t: "p"; h: string }
  | { t: "h2" | "h3" | "h4"; h: string; rv?: string; id?: string; nav?: string }
  | { t: "ul"; items: string[] }
  | { t: "row"; items: ImgBlock[]; seq?: boolean; title?: string }
  | ImgBlock;
export type CaseData = { slug: string; title: string; meta: string; sub: string; nda: string | null; cover: string | null; blocks: Block[] };

function Image({ b }: { b: ImgBlock }) {
  if (b.kind === "quote") return <blockquote className="cv2-quote">{b.q}</blockquote>;
  if (b.kind === "viz" && b.viz) return <Viz v={b.viz} img={b.img} alt={b.note} />;
  if (b.kind === "video" && b.video) return <CaseVideo src={b.video.src} poster={b.video.poster} label={b.video.label} caption={<>{b.video.cap}</>} />;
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
/** The numbers: a small ruled row, no headline sentence (the section heading already says it). */
const ImpactRow = ({ v }: { v: Impact }) => <dl className="viz-impact-row">{v.stats.map(([n, l]) => <div key={l}><dt>{n}</dt><dd>{l}</dd></div>)}</dl>;

export default function Case({ data, current, next }: { data: CaseData; current?: React.ComponentProps<typeof NextProject>["current"]; next?: string | null }) {
  const sections = (data.blocks as { t: string; id?: string; nav?: string }[]).filter(b => b.t === "h2" && !!b.id).map(b => ({ id: b.id!, label: b.nav ?? "" }));
  const out: React.ReactNode[] = [];
  let sec: React.ReactNode[] | null = null; let secId = ""; let k = 0;
  let paras: React.ReactNode[] = []; // trailing paragraphs in the current section, kept aside so a tall image can sit beside them
  const target = () => (sec ?? out);
  const flushParas = () => { target().push(...paras); paras = []; };
  const flush = () => { flushParas(); if (sec) out.push(<section key={secId + k++} id={secId} className="case-section">{sec}</section>); };
  // Consecutive research findings become one table.
  const blocks: (Block | { t: "research"; items: Finding[] })[] = [];
  for (const b of data.blocks) {
    const last = blocks[blocks.length - 1];
    if (b.t === "img" && b.kind === "viz" && b.viz?.kind === "finding") {
      const it = { ...(b.viz as object), img: b.img } as Finding;
      if (last && last.t === "research") last.items.push(it); else blocks.push({ t: "research", items: [it] });
    } else blocks.push(b);
  }
  for (const b of blocks) {
    const key = k++;
    if (b.t === "research") { flushParas(); target().push(<Research key={key} items={b.items} />); continue; }
    if (b.t === "img" && b.viz?.kind === "impact") { flushParas(); target().push(<ImpactRow key={key} v={b.viz} />); continue; }
    let node: React.ReactNode = null;
    switch (b.t) {
      case "p": node = <p key={key}><span dangerouslySetInnerHTML={{ __html: arr(b.h) }} /></p>; break;
      case "h2": flush(); sec = []; secId = b.id ?? `s${key}`; node = <h2 key={key}><span dangerouslySetInnerHTML={{ __html: arr(b.h) }} /></h2>; break;
      case "h3": case "h4": { const T = b.t; node = <T key={key}><span dangerouslySetInnerHTML={{ __html: arr(b.h) }} /></T>; break; }
      case "ul": node = <ul key={key}>{b.items.map((h, i) => <li key={i} dangerouslySetInnerHTML={{ __html: h }} />)}</ul>; break;
      case "row": {
        // Row images: a label sits above (like diagram labels), a caption below. An older-style lone caption acts as the label.
        const inner = (x: ImgBlock) => {
          const single = x.kind === "site" && x.src?.length === 1;
          if (single && x.label) return <><p className="cv2-row__label">{x.label}</p><Image b={x} /></>;
          if (single && x.cap) return <><p className="cv2-row__label">{x.cap}</p><Image b={{ ...x, cap: undefined }} /></>;
          return <Image b={x} />;
        };
        const cell = (x: ImgBlock, i: number) => <div key={i}>{inner(x)}</div>;
        // A sequence row (e.g. Sketch → Wireframe → Design system) gets the diagrams' arrow between images.
        node = b.seq
          ? (() => {
              // Each image's share of the width follows its aspect ratio, so all sit at one height and the
              // arrows land right between them, centred on the images (not on labels or captions).
              const ar = (x: ImgBlock) => (x.src?.[0] ? x.src[0].width / x.src[0].height : 1);
              const capSpace = b.items.some(x => x.label && x.cap) ? 34 : 0;
              return <div key={key} className="case-image-row cv2-row cv2-row--seq">{b.items.flatMap((x, i) => {
                const c2 = <div key={i} className="cv2-row__cell" style={{ flex: `${ar(x)} 1 0` }}>{inner(x)}</div>;
                return i ? [<span key={`a${i}`} className="cv2-row__arrow" aria-hidden="true" style={{ paddingBottom: capSpace }}><span className="viz-arr" /></span>, c2] : [c2];
              })}</div>;
            })()
          : <div key={key} className={`case-image-row cv2-row cv2-row--${Math.min(b.items.length, 4)}`}>{b.items.map(cell)}</div>;
        // A titled row gets the same header and rule as the diagrams.
        if (b.title) node = <div key={key} className="viz viz-card cv2-row-card"><p className="viz-title" dangerouslySetInnerHTML={{ __html: arr(b.title) }} />{node}</div>;
        break;
      }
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
    <div className="case">
      <CaseSectionNav sections={sections} />
      <NavTone />
      <CaseCover title={data.title} meta={data.meta} subtitle={data.sub} heroVideoSrc={video} heroVideoPoster={data.cover ? `/img/cover/${data.cover}-poster.webp` : undefined} hideHero={!data.cover} />
      <main className="case-body">
        {data.nda ? <p className="case-disclaimer" aria-label="NDA notice"><strong className="case-nda">NDA</strong><span className="case-disclaimer__text" dangerouslySetInnerHTML={{ __html: data.nda }} /></p> : null}
        {out}
      </main>
      {current && next ? <NextProject current={current} note={<span dangerouslySetInnerHTML={{ __html: next }} />} /> : null}
    </div>
  );
}
