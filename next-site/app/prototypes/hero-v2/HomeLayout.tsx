/* PROTOTYPE — Kathleen's home page layout, built to her Figma frame
   "Prototype Layout" (2798:19780): same frames, positions, sizes and
   colours. Her placeholder blocks keep their colours and are labelled
   with what goes in them; the art is her existing site artwork. */
import ZhName from "@/components/ZhName";
import { BrushStroke, Cloud, Sparkle } from "./Brush";
import ScaleFit from "./ScaleFit";
import ProjectStack from "./ProjectStack";
import Chat from "./Chat";
import ProfileWin from "./ProfileWin";
import ConnectDesk from "./ConnectDesk";
import TopNav from "./TopNav";
import plateMain from "./assets/plate-main.svg";
import plateSmall from "./assets/plate-small.svg";
import statusLine from "./assets/status-line.svg";


type Box = { x: number; y: number; w: number; h: number };
const pos = ({ x, y, w, h }: Box) =>
  ({ "--x": `${x}px`, "--y": `${y}px`, "--w": `${w}px`, "--h": `${h}px` }) as React.CSSProperties;

/** Her existing artwork, filling its frame. */
function Art({ src, alt = "", fit = "cover", pos: p }: { src: string; alt?: string; fit?: "cover" | "contain"; pos?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="ph-img" src={src} alt={alt} style={{ objectFit: fit, objectPosition: p }} decoding="async" />;
}

const BAG_LAYERS = ["ten_back_bag", "nine_laptop", "eight_ipad", "seven_middle_bag", "six_ticket", "five_phone", "four_front_bag", "three_usagi", "two_earbud_2", "one_earbud_1"];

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

export default function HomeLayout({ sky = false }: { sky?: boolean }) {
  return (
    <div className={`ph${sky ? " ph--sky" : ""}`}>
      <ScaleFit />
      <TopNav />
      {sky && (
        <div className="ph-skydeco" aria-hidden="true">
          <Cloud className="ph-cloud ph-cloud--a" /><Cloud className="ph-cloud ph-cloud--b" />
          <Sparkle className="ph-spark ph-spark--a" /><Sparkle className="ph-spark ph-spark--b" />
        </div>
      )}

      {/* ── MacBook Air - 2 · hero ─────────────────────────────── */}
      {/* full-screen hero: the window group sits centred in the first screen, like the old portfolio */}
      <div className="ph-herowrap">
      <section className="ph-frame ph-hero" aria-label="Intro">
        <div className="ph-abs ph-mainwin" style={pos({ x: 307, y: 30, w: 759, h: 790 })}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="ph-plate" src={plateMain.src} alt="" width={756} height={666} />
          <div className="ph-win">
            <header className="ph-win__bar">
              {/* header per the new sketch: initials-star logo · Chinese name · artist signature (art to come) */}
              <h1 className="ph-hi">
                <span className="ph-brand ph-brand--logo" aria-hidden="true">[logo]</span>
                <span className="ph-hi__dot" aria-hidden="true">·</span>
                <span className="ph-hi__zh" aria-hidden="true"><span lang="zh-Hans">李</span><ZhName /></span>
                <span className="ph-hi__dot" aria-hidden="true">·</span>
                <span className="ph-brand ph-brand--sig" aria-hidden="true">[signature]</span>
                <span className="ph-sr">Kathleen Li (李妤𣎮)</span>
              </h1>
              <p className="ph-role">Product Designer &amp; Design Engineer</p>
            </header>
            <div className="ph-win__body">
              <div className="ph-panel">
                <div className="ph-status">
                  <p className="ph-status__pair"><span className="ph-status__k">Last Updated:</span> <span className="ph-status__v">12/10/26</span></p>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="ph-status__line" src={statusLine.src} alt="" width={42} height={1} />
                  <p className="ph-status__pair ph-status__pair--grow"><span className="ph-status__k">Status:</span> <span className="ph-status__v">Open to Opportunities in Product Design and Design Engineering!</span></p>
                </div>
                <Chat />
              </div>
            </div>
            <div className="ph-win__foot" aria-hidden="true" />
          </div>
        </div>

        <div className="ph-abs ph-smallwin" style={pos({ x: 8, y: 475, w: 323, h: 286 })}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="ph-plate" src={plateSmall.src} alt="" width={321} height={283} />
          <ProfileWin />
        </div>

      </section>
      </div>

      {sky && <Divider seed={11} />}

      {/* ── MacBook Air - 3 · projects ─────────────────────────── */}
      <section className="ph-projects" id="ph-projects" aria-label="Projects">
        <div className="ph-projects__side">
          <div className="ph-projects__sticky">
            <Label box={{ x: 0, y: 37, w: 265, h: 100 }}>My Work!</Label>
            <div className="ph-abs ph-blue ph-art-ph" style={pos({ x: 93, y: 206, w: 209, h: 422 })}><Art src="/img/connect/Lean.gif" alt="Drawing of Kathleen leaning back" fit="contain" /></div>
            <div className="ph-abs ph-salmon" style={pos({ x: 36, y: 671, w: 323, h: 118 })}><span>[intro: what these projects show about how I work]</span></div>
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
          {BAG_LAYERS.map((n) => <Art key={n} src={`/img/bag/${n}.webp`} fit="contain" />)}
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
