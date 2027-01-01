/* PROTOTYPE — renders a restructured case study from the generated content files
   (case-studies-md revise → content/*.ts). Reuses the live case components and
   classes; nothing here is imported by a live page. `theme` picks which export of
   each new Figma visual to show: "cur" = current site theme, "red" = redesign. */
import CaseCover from "@/components/CaseCover";
import CaseSectionNav from "@/components/CaseSectionNav";
import ZoomableImage from "@/components/ZoomableImage";

type Img = { src: string; width: number; height: number };
type ImgBlock = { t: "img"; note: string; kind: "viz" | "site" | "quote" | "todo"; cur?: Img; red?: Img; src?: Img[]; alt?: string[]; cap?: string; q?: string; rv?: string };
type Block =
  | { t: "key" | "p" | "note"; h: string; rv?: string }
  | { t: "h2" | "h3" | "h4"; h: string; rv?: string; id?: string; nav?: string }
  | { t: "ul"; items: string[] }
  | { t: "row"; items: ImgBlock[] }
  | ImgBlock;
export type CaseData = { slug: string; title: string; meta: string; sub: string; nda: string | null; cover: string | null; blocks: Block[] };

const H = ({ html, as: Tag = "p", className }: { html: string; as?: keyof JSX.IntrinsicElements; className?: string }) =>
  <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;

function Review({ text }: { text: string }) {
  return <span className="cv2-review"><span className="cv2-review__tag">to review</span>{text ? <span className="cv2-review__was">{text}</span> : null}</span>;
}

function Image({ b, theme }: { b: ImgBlock; theme: "cur" | "red" }) {
  if (b.kind === "quote") return <blockquote className="cv2-quote">{b.q}</blockquote>;
  if (b.kind === "viz") {
    const im = (theme === "red" ? b.red : b.cur)!;
    return <ZoomableImage src={im.src} alt={b.note} aspectRatio={im.width / im.height} />;
  }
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

export default function Case({ data, theme }: { data: CaseData; theme: "cur" | "red" }) {
  const sections = (data.blocks as { t: string; id?: string; nav?: string }[]).filter(b => b.t === "h2" && !!b.id).map(b => ({ id: b.id!, label: b.nav ?? "" }));
  const out: React.ReactNode[] = [];
  let sec: React.ReactNode[] | null = null; let secId = ""; let k = 0;
  const flush = () => { if (sec) out.push(<section key={secId + k++} id={secId} className="case-section">{sec}</section>); };
  for (const b of data.blocks) {
    const key = k++;
    let node: React.ReactNode = null;
    switch (b.t) {
      case "key": node = <H key={key} className="cv2-key" html={b.h} />; break;
      case "note": node = <p key={key} className="cv2-note"><Review text="" /> <span dangerouslySetInnerHTML={{ __html: b.h }} /></p>; break;
      case "p": node = <p key={key}><span dangerouslySetInnerHTML={{ __html: b.h }} />{b.rv ? <> <Review text={b.rv} /></> : null}</p>; break;
      case "h2": flush(); sec = []; secId = b.id ?? `s${key}`; node = <h2 key={key}><span dangerouslySetInnerHTML={{ __html: b.h }} />{b.rv !== undefined ? <Review text={b.rv} /> : null}</h2>; break;
      case "h3": case "h4": { const T = b.t; node = <T key={key}><span dangerouslySetInnerHTML={{ __html: b.h }} />{b.rv !== undefined ? <Review text={b.rv} /> : null}</T>; break; }
      case "ul": node = <ul key={key}>{b.items.map((h, i) => <li key={i} dangerouslySetInnerHTML={{ __html: h }} />)}</ul>; break;
      case "row": node = <div key={key} className={`case-image-row cv2-row cv2-row--${Math.min(b.items.length, 3)}`}>{b.items.map((x, i) => <div key={i}><Image b={x} theme={theme} />{x.rv ? <p className="cv2-note"><Review text={x.rv} /></p> : null}</div>)}</div>; break;
      case "img": node = <div key={key} className="cv2-img"><Image b={b} theme={theme} />{b.rv ? <p className="cv2-note"><Review text={b.rv} /></p> : null}</div>; break;
    }
    (sec ?? out).push(node);
  }
  flush();
  const video = data.cover ? { mp4: `/img/cover/${data.cover}.mp4`, webm: `/img/cover/${data.cover}.webm` } : undefined;
  return (
    <div className="case cv2">
      <CaseSectionNav sections={sections} />
      <CaseCover title={data.title} meta={data.meta} subtitle={data.sub} heroVideoSrc={video} heroVideoPoster={data.cover ? `/img/cover/${data.cover}-poster.webp` : undefined} hideHero={!data.cover} />
      <main className="case-body">
        {data.nda ? <p className="case-disclaimer" aria-label="NDA notice"><span className="case-disclaimer__badge">NDA</span><span className="case-disclaimer__text" dangerouslySetInnerHTML={{ __html: data.nda }} /></p> : null}
        {out}
      </main>
    </div>
  );
}
