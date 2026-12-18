/* PROTOTYPE — Kathleen's home page layout, built to her Figma frame
   "Prototype Layout" (2798:19780): same frames, positions, sizes and
   colours. Her placeholder blocks keep their colours and are labelled
   with what goes in them; the art is her existing site artwork. */
import { BrushStroke, Cloud, Sparkle } from "./Brush";
import ScaleFit from "./ScaleFit";
import ProjectStack from "./ProjectStack";
import HeroStage from "./HeroStage";
import SectionReveal from "./SectionReveal";
import Parallax from "./Parallax";
import ConnectDesk from "./ConnectDesk";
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
        <svg className="mh-fade__hex" viewBox="0 0 1440 740" preserveAspectRatio="xMidYMin slice">
          <defs><linearGradient id="mhx-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A9B1EE" stopOpacity="0.72" /><stop offset="1" stopColor="#EEF0FF" stopOpacity="0.82" /></linearGradient><linearGradient id="mhx-pale" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D3D8FF" stopOpacity="0.75" /><stop offset="1" stopColor="#FBFBFF" stopOpacity="0.9" /></linearGradient><filter id="mhx-halo" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="5" /></filter><filter id="mhx-core" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="1" /></filter><filter id="mhb-b1" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.6" /></filter><filter id="mhb-b2" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="4.5" /></filter><filter id="mhb-b3" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="10" /></filter></defs>
          <g filter="url(#mhb-b3)"><polygon data-px="0.025" points="538.8,77.7 506.1,103.1 467.8,87.5 462.1,46.5 494.8,21.1 533.2,36.7" opacity="0.74" /><polygon data-px="-0.052" points="1461.9,204.3 1415.4,204.9 1391.6,164.9 1414.4,124.3 1460.9,123.8 1484.6,163.7" opacity="0.85" /><polygon data-px="-0.004" points="755.0,291.6 707.4,308.5 668.8,275.7 677.9,225.9 725.6,209.0 764.2,241.8" opacity="0.76" /><polygon data-px="-0.048" points="266.6,369.4 204.3,396.2 149.9,355.7 157.7,288.3 220.0,261.4 274.5,302.0" opacity="0.48" /><polygon data-px="-0.005" points="940.0,436.7 895.2,474.8 839.9,455.1 829.3,397.3 874.1,359.2 929.4,378.9" opacity="0.48" /><polygon data-px="-0.031" points="1528.3,626.3 1461.1,667.4 1391.9,629.6 1390.0,550.9 1457.3,509.8 1526.4,547.6" opacity="0.96" /></g>
          <g filter="url(#mhb-b2)"><polygon data-px="0.128" points="401.8,200.0 304.1,222.5 235.8,149.2 265.2,53.4 362.8,30.9 431.1,104.2" opacity="0.82" /><polygon className="is-pale" data-px="0.085" points="224.7,493.0 171.3,551.9 93.5,535.0 69.2,459.3 122.7,400.4 200.4,417.2" opacity="0.81" /><polygon data-px="0.162" points="1449.8,129.3 1277.1,178.5 1148.2,53.6 1191.9,-120.5 1364.6,-169.7 1493.5,-44.8" opacity="0.84" /><polygon data-px="0.132" points="1024.9,173.4 989.4,229.8 922.8,227.3 891.7,168.4 927.1,111.9 993.8,114.4" opacity="0.96" /></g>
          <g className="mh-fade__dots"><g data-px="0.484"><g transform="translate(980 163)" opacity="0.61"><circle className="is-halo" r="14.6" /><circle className="is-core" r="7.7" /></g></g><g data-px="0.522"><g transform="translate(322 304)" opacity="0.84"><circle className="is-halo" r="7.8" /><circle className="is-core" r="4.1" /></g></g><g data-px="0.623"><g transform="translate(358 164)" opacity="1.00"><circle className="is-halo" r="11.5" /><circle className="is-core" r="6.0" /></g></g><g data-px="0.496"><g transform="translate(702 489)" opacity="0.92"><circle className="is-halo" r="7.6" /><circle className="is-core" r="4.0" /></g></g><g data-px="0.576"><g transform="translate(868 85)" opacity="0.78"><circle className="is-halo" r="12.0" /><circle className="is-core" r="6.3" /></g></g><g data-px="0.588"><g transform="translate(1421 85)" opacity="0.66"><circle className="is-halo" r="5.9" /><circle className="is-core" r="3.1" /></g></g><g data-px="0.534"><g transform="translate(127 145)" opacity="0.61"><circle className="is-halo" r="12.1" /><circle className="is-core" r="6.4" /></g></g><g data-px="0.570"><g transform="translate(561 556)" opacity="0.96"><circle className="is-halo" r="11.5" /><circle className="is-core" r="6.1" /></g></g><g data-px="0.473"><g transform="translate(1096 396)" opacity="0.79"><circle className="is-halo" r="7.3" /><circle className="is-core" r="3.8" /></g></g><g data-px="0.472"><g transform="translate(1433 437)" opacity="0.92"><circle className="is-halo" r="13.9" /><circle className="is-core" r="7.3" /></g></g><g data-px="0.501"><g transform="translate(919 326)" opacity="0.94"><circle className="is-halo" r="9.4" /><circle className="is-core" r="5.0" /></g></g><g data-px="0.596"><g transform="translate(1225 260)" opacity="0.99"><circle className="is-halo" r="13.2" /><circle className="is-core" r="7.0" /></g></g><g data-px="0.546"><g transform="translate(544 239)" opacity="0.70"><circle className="is-halo" r="7.8" /><circle className="is-core" r="4.1" /></g></g><g data-px="0.523"><g transform="translate(1100 36)" opacity="0.80"><circle className="is-halo" r="5.9" /><circle className="is-core" r="3.1" /></g></g><g data-px="0.577"><g transform="translate(771 241)" opacity="0.95"><circle className="is-halo" r="7.6" /><circle className="is-core" r="4.0" /></g></g><g data-px="0.551"><g transform="translate(428 31)" opacity="0.76"><circle className="is-halo" r="10.5" /><circle className="is-core" r="5.5" /></g></g><g data-px="0.520"><g transform="translate(1303 368)" opacity="0.75"><circle className="is-halo" r="13.5" /><circle className="is-core" r="7.1" /></g></g><g data-px="0.619"><g transform="translate(397 571)" opacity="0.83"><circle className="is-halo" r="6.3" /><circle className="is-core" r="3.3" /></g></g><g data-px="0.600"><g transform="translate(1273 523)" opacity="0.88"><circle className="is-halo" r="9.5" /><circle className="is-core" r="5.0" /></g></g></g>
          <g filter="url(#mhb-b1)"><polygon data-px="0.242" points="639.6,699.8 490.2,743.9 377.2,636.5 413.8,485.0 563.2,440.9 676.2,548.3" opacity="0.56" /><polygon data-px="0.220" points="93.0,69.8 -37.4,158.1 -179.0,89.4 -190.3,-67.6 -60.0,-155.9 81.6,-87.2" opacity="0.86" /><polygon data-px="0.209" points="1366.9,388.8 1249.6,529.5 1069.1,498.2 1005.9,326.3 1123.2,185.6 1303.7,216.8" opacity="0.88" /><polygon data-px="0.266" points="867.3,172.1 800.6,214.5 730.6,178.0 727.2,99.1 793.8,56.7 863.9,93.2" opacity="0.58" /><polygon data-px="0.209" points="1562.9,100.5 1524.8,160.2 1454.1,157.0 1421.5,94.2 1459.6,34.6 1530.3,37.7" opacity="0.88" /><polygon data-px="0.275" points="75.6,778.2 -82.1,808.8 -187.5,687.5 -135.1,535.6 22.6,505.0 128.0,626.3" opacity="0.50" /><polygon data-px="0.327" points="112.6,294.9 94.3,302.2 78.7,290.1 81.5,270.6 99.8,263.2 115.3,275.3" opacity="0.96" /><polygon className="is-pale" data-px="0.206" points="80.6,359.9 70.4,369.5 57.0,365.6 53.7,352.0 63.9,342.3 77.3,346.3" opacity="0.47" /></g>
          <g><polygon data-px="0.380" points="37.5,297.4 -22.8,326.3 -78.1,288.5 -73.0,221.8 -12.6,192.8 42.6,230.6" opacity="0.89" /><polygon data-px="0.424" points="1539.4,475.8 1472.4,489.2 1427.3,437.9 1449.2,373.1 1516.2,359.7 1561.4,411.1" opacity="0.68" /><polygon className="is-pale" data-px="0.319" points="1168.2,751.3 989.7,816.2 844.3,694.1 877.3,507.1 1055.8,442.2 1201.2,564.3" opacity="0.47" /><polygon data-px="0.442" points="846.2,401.2 821.7,440.0 775.8,438.2 754.4,397.6 779.0,358.8 824.8,360.6" opacity="0.76" /><polygon data-px="0.429" points="550.9,166.4 539.7,183.3 519.5,182.0 510.5,163.8 521.7,147.0 541.9,148.3" opacity="0.94" /><polygon data-px="0.343" points="243.0,651.6 227.6,654.5 217.4,642.6 222.6,627.8 238.0,624.9 248.2,636.8" opacity="0.71" /><polygon data-px="0.322" points="305.3,588.0 297.5,599.7 283.6,598.8 277.4,586.2 285.1,574.6 299.1,575.5" opacity="0.85" /></g>
          <g><circle className="is-speck" data-px="0.679" cx="393" cy="104" r="1.6" opacity="0.70" /><circle className="is-speck" data-px="0.758" cx="793" cy="375" r="1.4" opacity="0.49" /><circle className="is-speck" data-px="0.746" cx="1127" cy="227" r="0.9" opacity="0.56" /><circle className="is-speck" data-px="0.830" cx="916" cy="172" r="1.4" opacity="0.67" /><circle className="is-speck" data-px="0.795" cx="515" cy="609" r="1.2" opacity="0.42" /><circle className="is-speck" data-px="0.689" cx="1173" cy="24" r="1.0" opacity="0.63" /><circle className="is-speck" data-px="0.855" cx="305" cy="205" r="1.2" opacity="0.67" /><circle className="is-speck" data-px="0.648" cx="20" cy="468" r="0.9" opacity="0.77" /><circle className="is-speck" data-px="0.720" cx="1222" cy="617" r="1.3" opacity="0.43" /><circle className="is-speck" data-px="0.802" cx="414" cy="197" r="1.3" opacity="0.88" /><circle className="is-speck" data-px="0.656" cx="1262" cy="13" r="0.9" opacity="0.73" /><circle className="is-speck" data-px="0.737" cx="233" cy="111" r="0.9" opacity="0.72" /><circle className="is-speck" data-px="0.629" cx="30" cy="87" r="1.4" opacity="0.83" /><circle className="is-speck" data-px="0.780" cx="489" cy="409" r="1.4" opacity="0.73" /><circle className="is-speck" data-px="0.803" cx="894" cy="423" r="1.1" opacity="0.57" /><circle className="is-speck" data-px="0.758" cx="275" cy="20" r="0.8" opacity="0.51" /><circle className="is-speck" data-px="0.830" cx="225" cy="323" r="1.4" opacity="0.67" /><circle className="is-speck" data-px="0.695" cx="1016" cy="50" r="1.1" opacity="0.59" /><circle className="is-speck" data-px="0.787" cx="786" cy="477" r="0.9" opacity="0.59" /><circle className="is-speck" data-px="0.763" cx="1329" cy="56" r="0.9" opacity="0.79" /><circle className="is-speck" data-px="0.759" cx="714" cy="171" r="1.1" opacity="0.54" /><circle className="is-speck" data-px="0.729" cx="569" cy="51" r="1.3" opacity="0.48" /><circle className="is-speck" data-px="0.822" cx="348" cy="390" r="1.2" opacity="0.44" /><circle className="is-speck" data-px="0.847" cx="658" cy="433" r="0.9" opacity="0.73" /><circle className="is-speck" data-px="0.734" cx="155" cy="5" r="1.0" opacity="0.69" /><circle className="is-speck" data-px="0.779" cx="46" cy="586" r="0.8" opacity="0.77" /><circle className="is-speck" data-px="0.635" cx="1159" cy="165" r="1.5" opacity="0.49" /><circle className="is-speck" data-px="0.788" cx="1116" cy="290" r="1.5" opacity="0.80" /><circle className="is-speck" data-px="0.775" cx="1133" cy="512" r="1.0" opacity="0.42" /><circle className="is-speck" data-px="0.858" cx="247" cy="418" r="1.2" opacity="0.65" /><circle className="is-speck" data-px="0.817" cx="681" cy="4" r="1.5" opacity="0.68" /><circle className="is-speck" data-px="0.688" cx="843" cy="235" r="1.5" opacity="0.64" /><circle className="is-speck" data-px="0.713" cx="1295" cy="430" r="1.1" opacity="0.86" /><circle className="is-speck" data-px="0.780" cx="668" cy="270" r="1.4" opacity="0.53" /></g>
        </svg>
      </div>

      {sky && <Divider seed={11} />}

      {/* ── MacBook Air - 3 · projects ─────────────────────────── */}
      <section className="ph-projects" id="ph-projects" aria-label="Projects">
        <div className="ph-projects__side">
          <div className="ph-projects__sticky">
            <Label box={{ x: 0, y: 37, w: 265, h: 100 }}>My Work!</Label>
            <div className="ph-abs ph-blue ph-art-ph ph-process-wrap" style={pos({ x: 93, y: 170, w: 209, h: 560 })} data-px="0.03"><ProcessDoodle /></div>
            <div className="ph-abs ph-salmon ph-tools" style={pos({ x: 36, y: 756, w: 323, h: 104 })} data-px="-0.04">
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
          <ProjectStack />
        </div>
      </section>

      {sky && <Divider seed={23} />}

      {/* ── MacBook Air - 4 · about ────────────────────────────── */}
      <section className="ph-frame" id="ph-about" aria-label="About me">
        <Label box={{ x: 100, y: 55, w: 265, h: 100 }}>About Me!</Label>
        <p className="ph-abs ph-blue" style={pos({ x: 100, y: 284, w: 357, h: 83 })} data-px="0.12">[about: one-line hook]</p>
        <p className="ph-abs ph-salmon" style={pos({ x: 140, y: 470, w: 450, h: 253 })} data-px="-0.05"><span>[about: a short paragraph on who I am outside of the work]</span></p>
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
