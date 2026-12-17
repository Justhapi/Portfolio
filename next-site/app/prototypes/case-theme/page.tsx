/* PROTOTYPE — round 2: refining the case study pages on top of the promoted
   "Manhua page" theme (app/projects/case-manhua.css). Renders the real
   Frogslayer case study unchanged; each variant only adds a class whose CSS
   (case-theme.css) re-dresses shared case-study parts. Delete once a direction
   is promoted. */
import Picker from "../hero-v2/Picker";
import FrogslayerCaseStudy from "@/app/projects/frogslayer/page";
import CaseReveal from "@/components/CaseReveal";
import "../hero-v2/picker.css";
import "@/app/projects/case-manhua.css";
import "./case-theme.css";

export const metadata = { title: "Prototype · Case study refine", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <Picker names={["Manhua page (live)", "Clean", "Panel"]}>
      <div className="cs-manhua"><FrogslayerCaseStudy /><CaseReveal /></div>
      <div className="cs-manhua ct--fix ct--clean"><FrogslayerCaseStudy /><CaseReveal /></div>
      <div className="cs-manhua ct--fix ct--panel"><FrogslayerCaseStudy /><CaseReveal /></div>
    </Picker>
  );
}
