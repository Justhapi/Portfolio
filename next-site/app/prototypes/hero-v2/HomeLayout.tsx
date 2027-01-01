/* PROTOTYPE — Kathleen's home page layout, built to her Figma frame
   "Prototype Layout" (2798:19780): same frames, positions, sizes and
   colours. Her placeholder blocks keep their colours and are labelled
   with what goes in them; the art is her existing site artwork. */
import { BrushStroke, Cloud, Sparkle } from "./Brush";
import ScaleFit from "./ScaleFit";
import ProjectStack from "./ProjectStack";
import WorkTabs from "./WorkTabs";
import PageFlow from "./PageFlow";
import FigmaBackdrop from "./FigmaBackdrop";
import HeroStage from "./HeroStage";
import SectionReveal from "./SectionReveal";
import Parallax from "./Parallax";
import HexFloat from "./HexFloat";
import ConnectCrowd from "./ConnectCrowd";
import TopNav from "./TopNav";
import { ProcessDoodle } from "./Doodles";
import HoverBag from "@/components/HoverBag"; // the bag with its item pop-ups, from the current site
import BagDrop from "./BagDrop";
import RevealOnScroll from "@/components/RevealOnScroll"; // plays the bag's slide-in when it scrolls into view
import toolFigma from "./assets/tool-figma.webp";
import toolClaude from "./assets/tool-claude.webp";
import toolVscode from "./assets/tool-vscode.webp";
import toolClip from "./assets/tool-clipstudio.webp";
import toolApp5 from "./assets/tool-app5.webp";
import toolAdobe from "./assets/tool-adobe.webp";

const TOOLS = [
  { name: "Figma", src: toolFigma.src },
  { name: "Claude", src: toolClaude.src },
  { name: "Visual Studio Code", src: toolVscode.src },
  { name: "Clip Studio Paint", src: toolClip.src },
  { name: "[app name]", src: toolApp5.src }, // the gradient "S" icon: put its name here
  { name: "Adobe Creative Cloud", src: toolAdobe.src },
];


type Box = { x: number; y: number; w: number; h: number };
const pos = ({ x, y, w, h }: Box) =>
  ({ "--x": `${x}px`, "--y": `${y}px`, "--w": `${w}px`, "--h": `${h}px` }) as React.CSSProperties;


function Label({ children, box, as: Tag = "h2" }: { children: React.ReactNode; box: Box; as?: "h2" | "p" }) {
  return <Tag className="ph-abs ph-yellow" style={pos(box)} data-px="0.07">{children}</Tag>;
}

function Divider({ seed }: { seed: number }) {
  return (
    <div className="ph-divider" aria-hidden="true">
      <BrushStroke w={1200} h={70} seed={seed} weight={20} />
    </div>
  );
}

export default function HomeLayout({ sky = false, manhua = false, cardMinis = false, fix = false, tools, figmaBg = false, obj3d = false }: { sky?: boolean; manhua?: boolean; cardMinis?: boolean; fix?: boolean; tools?: "palette" | "tabs" | "strip"; figmaBg?: boolean; obj3d?: boolean }) {
  return (
    <div className={`ph${sky ? " ph--sky" : ""}${manhua ? " ph--manhua" : ""}${cardMinis ? " ph--card-minis" : ""}${fix ? " ph--fix" : ""}${tools ? ` ph--tools-side ph--tools-${tools}` : ""}${figmaBg ? " ph--figbg" : ""}${obj3d ? " ph--obj3d" : ""}`}>
      {figmaBg ? <FigmaBackdrop obj3d={obj3d} /> : <PageFlow />}
      <ScaleFit />
      <TopNav />
      <SectionReveal />
      <Parallax />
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
      {/* hero → work: screentone + scattered hexagons at different depths (sharp to blurred), dissolving the slate band into the page */}
      <div className="mh-fade" aria-hidden="true">
        <HexFloat className="mh-fade__hex" />
      </div>

      {sky && <Divider seed={11} />}

      {/* ── MacBook Air - 3 · projects ─────────────────────────── */}
      <section className="ph-projects" id="ph-projects" aria-label="Projects">
        <div className="ph-projects__side">
          <div className="ph-projects__sticky">
            <Label box={{ x: 0, y: 37, w: 265, h: 100 }}>My Work!</Label>
            <div className="ph-abs ph-blue ph-art-ph ph-process-wrap" style={pos({ x: 93, y: 170, w: 209, h: 560 })} data-px="0.09"><ProcessDoodle />
              {/* toolkit prototype (/prototypes/hero-v2/toolkit): a vertical toolbox on the panel's right, from 768px up */}
              {tools && (
                <div className="ph-tk" aria-label="Tools I use">
                  <span className="ph-tk__label" aria-hidden="true">toolkit</span>
                  <ul className="ph-tools__list">
                    {TOOLS.map((t) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <li key={t.name} tabIndex={0}><img src={t.src} alt={t.name} width={40} height={40} /><span className="ph-tools__tip" aria-hidden="true">{t.name}</span></li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <div className="ph-abs ph-salmon ph-tools" style={pos({ x: 36, y: 756, w: 323, h: 104 })} data-px="0.05">
              {/* the platforms she works in (Figma 2961:20887) */}
              <ul className="ph-tools__list" aria-label="Tools I use">
                {TOOLS.map((t) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <li key={t.name} tabIndex={0}><img src={t.src} alt={t.name} width={40} height={40} /><span className="ph-tools__tip" aria-hidden="true">{t.name}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="ph-projects__main">
          <WorkTabs><ProjectStack /></WorkTabs>
        </div>
      </section>

      {sky && <Divider seed={23} />}

      {/* ── MacBook Air - 4 · about ────────────────────────────── */}
      <section className="ph-frame" id="ph-about" aria-label="About me">
        <Label box={{ x: 100, y: 55, w: 265, h: 100 }}>About Me!</Label>
        <p className="ph-abs ph-blue" style={pos({ x: 100, y: 284, w: 357, h: 83 })} data-px="0.12">An artist who designs within a room of engineers</p>
        <p className="ph-abs ph-salmon" style={pos({ x: 140, y: 470, w: 450, h: 253 })} data-px="-0.05"><span>After realizing I could utilize my digital media background to solve problems, I jumped right into the field! Outside of class, I: [list]</span></p>
        {/* the bag sits on a panel (same language as My Work's side panel); hovering an item opens its browser pop-up */}
        <div className="ph-abs ph-bagpanel" style={pos({ x: 515, y: 139, w: 603, h: 522 })} role="group" aria-label="Drawing of Kathleen's bag: hover or focus an item to see what's inside">
          <div className="ph-panel ph-panel--bag">
            <HoverBag />
            <BagDrop />
          </div>
        </div>
      </section>

      {sky && <Divider seed={37} />}

      {/* ── MacBook Air - 5 · connect ──────────────────────────── */}
      <section className="ph-frame" id="ph-connect" aria-label="Connect">
        <Label box={{ x: 100, y: 55, w: 360, h: 100 }}>Connect with Me!</Label>
        <ConnectCrowd />
      </section>
    </div>
  );
}
