/* Diagram-style visuals rendered as real text (not images), so they stay crisp,
   selectable and need no zoom. Data comes from each project's content.ts.
   Board images inside "finding" visuals stay images and are always zoomable. */
import ZoomableImage from "@/components/ZoomableImage";
import StaticImage from "@/components/StaticImage";

type Img = { src: string; width: number; height: number };
type Opt = { t: string; l?: string[]; tag?: string; on?: boolean };
type Logo = Img;
type Item = string | { t: string; logo?: Logo; list?: string[]; note?: string; span?: number };
const itemText = (i: Item) => (typeof i === "string" ? i : i.t);
const itemLogo = (i: Item) => (typeof i === "string" ? undefined : i.logo);
const itemList = (i: Item) => (typeof i === "string" ? undefined : i.list);
const LogoImg = ({ logo }: { logo?: Logo }) => (logo ? <img className="viz-logo" src={logo.src} width={24} height={24} alt="" /> : null);
type Col = { label?: string; items: Item[] };
export type VizData =
  | { kind: "impact"; status: string; outcome: string; stats: [string, string][] }
  | { kind: "decision"; q: string; opts: Opt[]; why?: string; seq?: boolean }
  | { kind: "flow"; title: string; cols: Col[]; groups?: [string, number][]; plain?: boolean }
  | { kind: "finding"; q: string; board: string | null; blurred: boolean; items: [string, string][] }
  | { kind: "compare"; title: string; mid?: string; left: { title: string; icon?: string; items: string[] }; right: { title: string; icon?: string; items: string[] } }
  | { kind: "rows"; title: string; head?: [string, string]; items: { from: string; to: string }[] }
  | { kind: "ranked"; title: string; items: { label: string; meta: string; weight: number }[] }
  | { kind: "lanes"; title: string; lanes: { label: string; sub?: string; me?: boolean; steps: string[] }[] }
  | { kind: "icons"; title: string; items: { icon?: string; logo?: Logo; label: string; sub?: string }[] }
  | { kind: "graph"; title: string; x: string; y: string; linear?: boolean }
  | { kind: "creation"; q: string; cols: { label?: string; items: Item[] }[]; idea: { title: string; text: string; pic: Img }; stages: [string, string][]; board: string }
  | { kind: "static"; title?: string };

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const lcm = (ns: number[]) => ns.reduce((a, b) => (a * b) / gcd(a, b), 1);
/** Which right-hand item each left-hand item connects to. */
function links(k: number, m: number): [number, number][] {
  if (k === m) return Array.from({ length: k }, (_, i) => [i, i]);
  if (m === 1) return Array.from({ length: k }, (_, i) => [i, 0]);
  if (k === 1) return Array.from({ length: m }, (_, j) => [0, j]);
  return Array.from({ length: k }, (_, i) => [i, Math.round((i * (m - 1)) / (k - 1))]);
}

/** Columns of boxes joined by curved connectors. Rows share one height, so every
    connector starts and ends at the vertical middle of its box; several boxes
    feeding one box converge into it, one box feeding several fans out. */
const itemSpan = (i: Item) => (typeof i === "string" ? 1 : i.span ?? 1);
/** Row ranges [start, end) of each item, on a shared grid of N rows. An item can span
    several rows ({ span: 2 }), so one box can feed several boxes in the next column. */
function rowRanges(cols: Col[]) {
  const totals = cols.map(c => c.items.reduce((n, t) => n + itemSpan(t), 0));
  const N = lcm(totals);
  const ranges = cols.map((c, i) => { let a = 0; const f = N / totals[i]; return c.items.map(t => { const r: [number, number] = [a, a + itemSpan(t) * f]; a = r[1]; return r; }); });
  return { N, ranges, spanned: cols.some(c => c.items.some(t => itemSpan(t) > 1)) };
}

function Flow({ title, cols, groups, plain, children }: { title: string; cols: Col[]; groups?: [string, number][]; plain?: boolean; children?: React.ReactNode }) {
  if (plain) {
    // Points with no order: boxes side by side, no connectors.
    return (
      <div className={`viz viz-card${title ? "" : " viz-card--bare"}`}>
        {title ? <p className="viz-title"><T s={title} /></p> : null}
        <div className="viz-points" style={{ ["--n" as string]: cols.length }}>{cols.flatMap((c, i) => c.items.map((t, j) => <p key={`${i}-${j}`} className="viz-box">{itemText(t)}</p>))}</div>
        {children}
      </div>
    );
  }
  const { N, ranges, spanned } = rowRanges(cols);
  const labels = cols.some(c => c.label) || !!groups;
  const off = labels ? 1 : 0;
  const tpl = cols.map((_, i) => (i ? "56px minmax(0, 1fr)" : "minmax(0, 1fr)")).join(" ");
  const kids: React.ReactNode[] = [];
  cols.forEach((c, i) => {
    const colNo = 2 * i + 1;
    if (i) {
      const prev = cols[i - 1].items.length, cur = c.items.length;
      const y = (j: number, n: number) => ((j + 0.5) / n) * 100;
      const ls = links(prev, cur);
      const y1 = (n: number) => y(0, n), y2 = (n: number) => y(n - 1, n);
      let paths: React.ReactNode, tips: number[];
      const tipYs: number[] = [];
      if (spanned) {
        // Each left box connects to the right boxes its rows overlap: one → one is a curve, one → several a bracket.
        const mid = ([a, b]: [number, number]) => ((a + b) / 2 / N) * 100;
        const L = ranges[i - 1], Rr = ranges[i], out: React.ReactNode[] = [];
        L.forEach((l, li) => {
          const hit = Rr.filter(r => r[0] < l[1] && r[1] > l[0]);
          const m = mid(l);
          if (hit.length === 1) { const t = mid(hit[0]); out.push(<path key={li} d={`M0 ${m} C55 ${m} 45 ${t} 92 ${t}`} vectorEffect="non-scaling-stroke" />); tipYs.push(t); }
          else if (hit.length > 1) {
            const a2 = mid(hit[0]), b2 = mid(hit[hit.length - 1]), d = Math.min(6, (b2 - a2) / 4);
            out.push(<path key={li} d={`M0 ${m} L36 ${m} Q64 ${m} 64 ${m - d} L64 ${a2 + d} Q64 ${a2} 96 ${a2} M36 ${m} Q64 ${m} 64 ${m + d} L64 ${b2 - d} Q64 ${b2} 96 ${b2}`} vectorEffect="non-scaling-stroke" />);
          }
        });
        paths = out; tips = [];
      } else if (prev > 1 && cur === 1) {
        const a = y1(prev), b = y2(prev), m = y(0, 1), d = Math.min(6, (b - a) / 4);
        paths = <path d={`M0 ${a} Q30 ${a} 30 ${a + d} L30 ${m - d} Q30 ${m} 58 ${m} Q30 ${m} 30 ${m + d} L30 ${b - d} Q30 ${b} 0 ${b} M58 ${m} L92 ${m}`} vectorEffect="non-scaling-stroke" />;
        tips = [0];
      } else if (prev === 1 && cur > 1) {
        const a = y1(cur), b = y2(cur), m = y(0, 1), d = Math.min(6, (b - a) / 4);
        paths = <path d={`M0 ${m} L36 ${m} Q64 ${m} 64 ${m - d} L64 ${a + d} Q64 ${a} 96 ${a} M36 ${m} Q64 ${m} 64 ${m + d} L64 ${b - d} Q64 ${b} 96 ${b}`} vectorEffect="non-scaling-stroke" />;
        tips = [];
      } else {
        paths = ls.map(([a, b], n) => <path key={n} d={`M0 ${y(a, prev)} C55 ${y(a, prev)} 45 ${y(b, cur)} 92 ${y(b, cur)}`} vectorEffect="non-scaling-stroke" />);
        tips = [...new Set(ls.map(([, b]) => b))];
      }
      kids.push(
        <div key={`c${i}`} className="viz-conn" aria-hidden="true" style={{ gridColumn: colNo - 1, gridRow: `${off + 1} / span ${N}` }}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">{paths}</svg>
          {tips.map(b => <span key={b} className="viz-conn__tip" style={{ top: `${y(b, cur)}%` }} />)}
          {tipYs.map((t, n) => <span key={`t${n}`} className="viz-conn__tip" style={{ top: `${t}%` }} />)}
        </div>
      );
    }
    if (labels && !groups) kids.push(<p key={`l${i}`} className="viz-label" style={{ gridColumn: colNo, gridRow: 1 }}>{c.label ?? ""}</p>);
    c.items.forEach((t, j) => { const [r0, r1] = ranges[i][j]; const row = `${off + 1 + r0} / span ${r1 - r0}`; kids.push(
      itemList(t) ? (
        <div key={`b${i}-${j}`} className="viz-box viz-box--list" style={{ gridColumn: colNo, gridRow: row }}>
          <p className="viz-box__head"><LogoImg logo={itemLogo(t)} />{itemText(t)}</p>
          <ul>{itemList(t)!.map(l => <li key={l}>{l}</li>)}</ul>
          {typeof t !== "string" && t.note ? <p className="viz-sub">{t.note}</p> : null}
        </div>
      ) : (
      <p key={`b${i}-${j}`} className={`viz-box${itemLogo(t) ? " has-logo" : ""}`} style={{ gridColumn: colNo, gridRow: row }}><LogoImg logo={itemLogo(t)} />{itemText(t)}</p>
      )
    ); });
  });
  // Group headers span their columns, e.g. "Sprint 1" over columns 1–2.
  let gc = 1;
  (groups ?? []).forEach(([g, n], k) => { kids.push(<p key={`g${k}`} className="viz-group" style={{ gridColumn: `${gc} / ${gc + 2 * n - 1}`, gridRow: 1 }}>{g}</p>); gc += 2 * n; });
  return (
    <div className={`viz viz-card${title ? "" : " viz-card--bare"}`}>
      {title ? <p className="viz-title"><T s={title} /></p> : null}
      <div className={`viz-flow2${cols.every(c => c.items.length === 1) ? " viz-flow2--line" : ""}${cols.length >= 5 ? " viz-flow2--dense" : ""}`} style={{ gridTemplateColumns: tpl, gridTemplateRows: `${labels ? "auto " : ""}repeat(${N}, 1fr)` }}>{kids}</div>
      {children}
    </div>
  );
}

/** The same line-and-tip arrow the flow connectors use. */
const Arrow = () => <span className="viz-arr" aria-hidden="true" />;

/** Title text with centred arrows (see .t-arr). */
const T = ({ s }: { s: string }) => <>{s.split("→").flatMap((x, i) => (i ? [<span key={i} className="t-arr">→</span>, x] : [x]))}</>;

function Board({ img, alt, blurred }: { img: Img; alt: string; blurred: boolean }) {
  const ar = img.width / img.height;
  void blurred;
  return <ZoomableImage src={img.src} alt={alt} aspectRatio={ar} />;
}

export default function Viz({ v, img, alt }: { v: VizData; img?: Img; alt: string }) {
  switch (v.kind) {
    case "static":
      return img ? <StaticImage src={img.src} alt={alt} aspectRatio={img.width / img.height} /> : null;
    case "impact":
      return (
        <div className="viz viz-impact">
          <p className="viz-impact__status">{v.status}</p>
          <p className="viz-impact__outcome">{v.outcome}</p>
          <dl className="viz-stats">{v.stats.map(([n, l]) => <div key={l}><dt>{n}</dt><dd>{l}</dd></div>)}</dl>
        </div>
      );
    case "decision":
      return (
        <div className="viz viz-card">
          <p className="viz-title"><T s={v.q} /></p>
          <div className={`viz-opts${v.seq ? " viz-opts--seq" : ""}`} style={{ ["--n" as string]: v.opts.length }}>
            {v.opts.map((o, i) => (
              <div key={i} className={`viz-opt${o.on ? " is-on" : ""}`}>
                {o.tag ? <span className="viz-tag">{o.tag}</span> : null}
                <p className="viz-opt__t">{o.t}</p>
                {(o.l ?? []).map((l, j) => <p key={j} className="viz-sub">{l}</p>)}
              </div>
            ))}
          </div>
          {v.why ? <p className="viz-why">{v.why}</p> : null}
        </div>
      );
    case "flow":
      return <Flow title={v.title} cols={v.cols} groups={v.groups} plain={v.plain} />;
    case "graph":
      return (
        <div className="viz viz-card">
          <p className="viz-title"><T s={v.title} /></p>
          <div className="viz-graph">
            <span className="viz-graph__y">{v.y}</span>
            <svg className="viz-graph__plot" viewBox="0 0 600 240" preserveAspectRatio="none" role="img" aria-label={`${v.y} rising with ${v.x}`}>
              <path className="viz-graph__axis" d="M1 0 V239 H600" vectorEffect="non-scaling-stroke" />
              <path className="viz-graph__line" d={v.linear ? "M4 234 L596 8" : "M4 234 C210 226 330 132 420 84 S552 14 596 8"} vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="viz-graph__x">{v.x}</span>
          </div>
        </div>
      );
    case "creation":
      return (
        <Flow title={v.q} cols={v.cols}>
          <div className="viz-idea">
            <div><p className="viz-opt__t">{v.idea.title}</p><p className="viz-sub">{v.idea.text}</p></div>
            <div className="viz-idea__pic"><ZoomableImage src={v.idea.pic.src} alt="Spawn preview example" aspectRatio={v.idea.pic.width / v.idea.pic.height} /></div>
          </div>
          <div className={`viz-finding${img ? "" : " viz-finding--solo"}`}>
            {img ? <div className="viz-finding__board"><Board img={img} alt={alt} blurred={false} /></div> : null}
            <ul className="viz-list">{v.stages.map(([l, s]) => <li key={l}><strong>{l}</strong>{s ? <span>{s}</span> : null}</li>)}</ul>
          </div>
        </Flow>
      );
    case "finding":
      return (
        <div className="viz viz-card">
          <p className="viz-title"><T s={v.q} /></p>
          <div className={`viz-finding${img ? "" : " viz-finding--solo"}`}>
            {img ? <div className="viz-finding__board"><Board img={img} alt={alt} blurred={v.blurred} /></div> : null}
            <ul className={`viz-list${v.items.length > 4 ? " viz-list--dense" : ""}`}>
              {v.items.map(([l, s]) => <li key={l}><strong>{l}</strong>{s ? <span>{s}</span> : null}</li>)}
            </ul>
          </div>
        </div>
      );
    case "compare":
      return (
        <div className="viz viz-card">
          <p className="viz-title"><T s={v.title} /></p>
          <div className="viz-compare">
            {[v.left, v.right].map((s, i) => (
              <div key={i} className={`viz-opt${i ? " is-on" : ""}`}>
                <p className="viz-opt__t">{s.title}</p>
                {s.items.map((l, j) => <p key={j} className="viz-sub">{l}</p>)}
              </div>
            )).flatMap((el, i) => i ? [<span key="mid" className="viz-mid">{v.mid && v.mid !== "→" ? v.mid : <Arrow />}</span>, el] : [el])}
          </div>
        </div>
      );
    case "rows":
      return (
        <div className="viz viz-card">
          <p className="viz-title"><T s={v.title} /></p>
          <table className="viz-table">
            {v.head ? <thead><tr><th>{v.head[0][0] + v.head[0].slice(1).toLowerCase()}</th><th aria-hidden="true" /><th>{v.head[1][0] + v.head[1].slice(1).toLowerCase()}</th></tr></thead> : null}
            <tbody>{v.items.map((r, i) => <tr key={i}><td>{r.from}</td><td className="viz-arrow" aria-hidden="true"><Arrow /></td><td><strong>{r.to}</strong></td></tr>)}</tbody>
          </table>
        </div>
      );
    case "ranked":
      return (
        <div className="viz viz-card">
          <p className="viz-title"><T s={v.title} /></p>
          <ol className="viz-ranked">{v.items.map((it, i) => <li key={it.label}><span className="viz-rank">#{i + 1}</span><div><strong>{it.label}</strong><span>{it.meta}</span></div></li>)}</ol>
        </div>
      );
    case "lanes":
      return (
        <div className="viz viz-card">
          <p className="viz-title"><T s={v.title} /></p>
          <ul className="viz-lanes">{v.lanes.map(l => <li key={l.label}><div><strong>{l.label}</strong>{l.sub ? <span>{l.sub}</span> : null}</div><div className="viz-steps">{l.steps.map(s => <span key={s} className="viz-box">{s}</span>)}</div></li>)}</ul>
        </div>
      );
    case "icons":
      return (
        <div className="viz viz-card">
          <p className="viz-title"><T s={v.title} /></p>
          <ul className="viz-icons" style={{ ["--n" as string]: Math.min(v.items.length, 3) }}>{v.items.map(it => <li key={it.label}>{it.logo ? <LogoImg logo={it.logo} /> : null}<strong>{it.label}</strong>{it.sub ? <span>{it.sub}</span> : null}</li>)}</ul>
        </div>
      );
  }
}
