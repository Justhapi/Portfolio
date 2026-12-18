/* PROTOTYPE — round 5: the case study hero rebuilt from the home folder preview's design
   parts (no shared component, no browser frame around the content). Renders the real
   Frogslayer case study; each variant only adds classes styled in case-theme.css.
   The project's colour/file name come in as CSS variables (from its folder data when
   promoted). Delete once a direction is chosen. */
import Picker from "../hero-v2/Picker";
import FrogslayerCaseStudy from "@/app/projects/frogslayer/page";
import CaseReveal from "@/components/CaseReveal";
import "../hero-v2/picker.css";
import "@/app/projects/case-manhua.css";
import "./case-theme.css";

export const metadata = { title: "Prototype · Case study theme", robots: { index: false, follow: false } };

const FROG = { "--pc": "#262E3A", "--pc-ink": "#10141C", "--pc-file": '"Kiosk Guidelines_Frogslayer.md"', "--pc-name": '"Frogslayer Kiosks"' } as React.CSSProperties;

export default function Page() {
  return (
    <Picker names={["Finder", "Canvas", "Open folder"]}>
      <div className="cs-manhua ct5 cf1" style={FROG}><FrogslayerCaseStudy /><CaseReveal /></div>
      <div className="cs-manhua ct5 cf2" style={FROG}><FrogslayerCaseStudy /><CaseReveal /></div>
      <div className="cs-manhua ct5 cf3" style={FROG}><FrogslayerCaseStudy /><CaseReveal /></div>
    </Picker>
  );
}
