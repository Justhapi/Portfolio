/* PROTOTYPE — Kathleen's home page layout, built to her Figma frame
   "Prototype Layout" (2798:19780): same frames, positions, sizes and
   colours. Her placeholder blocks keep their colours and are labelled
   with what goes in them; the art is her existing site artwork. */
import { BrushStroke, Cloud, Sparkle } from "./Brush";
import ScaleFit from "./ScaleFit";
import ProjectStack from "./ProjectStack";
import HeroStage from "./HeroStage";
import SectionReveal from "./SectionReveal";
import ConnectDesk from "./ConnectDesk";
import TopNav from "./TopNav";
import { ProcessDoodle } from "./Doodles";
import HoverBag from "@/components/HoverBag"; // the bag with its item pop-ups, from the current site
import BagDrop from "./BagDrop";
import RevealOnScroll from "@/components/RevealOnScroll"; // plays the bag's slide-in when it scrolls into view


type Box = { x: number; y: number; w: number; h: number };
const pos = ({ x, y, w, h }: Box) =>
  ({ "--x": `${x}px`, "--y": `${y}px`, "--w": `${w}px`, "--h": `${h}px` }) as React.CSSProperties;


function Label({ children, box, as: Tag = "h2" }: { children: React.ReactNode; box: Box; as?: "h2" | "p" }) {
  return <Tag className="ph-abs ph-yellow" style={pos(box)}>{children}</Tag>;
}

/** Window controls from the base window (Figma 2867:20243): decorative. */
function Ctrls() {
  return <span className="ph-ctrls" aria-hidden="true"><i className="ph-ctrl ph-ctrl--expand" /><i className="ph-ctrl ph-ctrl--exit" /></span>;
}

/** A static window in the same style as the hero windows. */
function Win({ title, box, label, bodyClass = "", children }: { title: string; box: Box; label: string; bodyClass?: string; children: React.ReactNode }) {
  return (
    <div className="ph-abs ph-xwin" style={pos(box)} role="group" aria-label={label}>
      <div className="ph-win ph-win--x">
        <header className="ph-win__bar"><span className="ph-win__title">{title}</span><Ctrls /></header>
        <div className="ph-win__body"><div className={`ph-panel ${bodyClass}`}>{children}</div></div>
        <div className="ph-win__foot" aria-hidden="true" />
      </div>
    </div>
  );
}

function Divider({ seed }: { seed: number }) {
  return (
    <div className="ph-divider" aria-hidden="true">
      <BrushStroke w={1200} h={70} seed={seed} weight={20} />
    </div>
  );
}

export default function HomeLayout({ sky = false, manhua = false }: { sky?: boolean; manhua?: boolean }) {
  return (
    <div className={`ph${sky ? " ph--sky" : ""}${manhua ? " ph--manhua" : ""}`}>
      <ScaleFit />
      <TopNav />
      <SectionReveal />
      <RevealOnScroll />
      {sky && (
        <div className="ph-skydeco" aria-hidden="true">
          <Cloud className="ph-cloud ph-cloud--a" /><Cloud className="ph-cloud ph-cloud--b" />
          <Sparkle className="ph-spark ph-spark--a" /><Sparkle className="ph-spark ph-spark--b" />
        </div>
      )}

      {/* ── MacBook Air - 2 · hero ─────────────────────────────── */}
      {/* full-screen hero, Figma 2965:20941 — see HeroStage.tsx */}
      <HeroStage />

      {sky && <Divider seed={11} />}

      {/* ── MacBook Air - 3 · projects ─────────────────────────── */}
      <section className="ph-projects" id="ph-projects" aria-label="Projects">
        <div className="ph-projects__side">
          <div className="ph-projects__sticky">
            <Label box={{ x: 0, y: 37, w: 265, h: 100 }}>My Work!</Label>
            <div className="ph-abs ph-blue ph-art-ph ph-process-wrap" style={pos({ x: 93, y: 170, w: 209, h: 560 })}><ProcessDoodle /></div>
            <div className="ph-abs ph-salmon" style={pos({ x: 36, y: 756, w: 323, h: 104 })}><span>[intro: what these projects show about how I work]</span></div>
          </div>
        </div>

        <div className="ph-projects__main">
          <ProjectStack />
        </div>
      </section>

      {sky && <Divider seed={23} />}

      {/* ── MacBook Air - 4 · about ────────────────────────────── */}
      <section className="ph-frame" id="ph-about" aria-label="About me">
        <Label box={{ x: 100, y: 55, w: 265, h: 100 }}>About Me!</Label>
        <p className="ph-abs ph-blue" style={pos({ x: 100, y: 284, w: 357, h: 83 })}>[about: one-line hook]</p>
        <p className="ph-abs ph-salmon" style={pos({ x: 140, y: 470, w: 450, h: 253 })}><span>[about: a short paragraph on who I am outside of the work]</span></p>
        <Win title="whats_in_my_bag.png" box={{ x: 515, y: 139, w: 603, h: 522 }} label="Drawing of Kathleen's bag and what's inside it" bodyClass="ph-panel--bag">
          <HoverBag />
          <BagDrop />
        </Win>
      </section>

      {sky && <Divider seed={37} />}

      {/* ── MacBook Air - 5 · connect ──────────────────────────── */}
      <section className="ph-frame" id="ph-connect" aria-label="Connect">
        <Label box={{ x: 100, y: 55, w: 360, h: 100 }}>Connect with Me!</Label>
        <ConnectDesk />
      </section>
    </div>
  );
}
