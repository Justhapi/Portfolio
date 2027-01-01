/* PROTOTYPE — restructured case study (impact-first, claim headings, key decisions,
   new visuals). Variant 1 shows the new visuals in the current site theme, variant 2
   in the redesign theme. [to review] markers are Claude's suggested changes. */
import Picker from "../../hero-v2/Picker";
import CaseReveal from "@/components/CaseReveal";
import Case, { type CaseData } from "../Case";
import data from "../content/feenix";
import "../../hero-v2/picker.css";
import "../case-v2.css";

export const metadata = { title: "Prototype · Constructing a Minecraft Server Hosting Platform Applicable To Any Level of Experience", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <Picker names={["Current visuals", "Redesign visuals"]}>
      <div><Case data={data as unknown as CaseData} theme="cur" /><CaseReveal /></div>
      <div><Case data={data as unknown as CaseData} theme="red" /><CaseReveal /></div>
    </Picker>
  );
}
