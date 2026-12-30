/* PROTOTYPE — home page redesign built to Kathleen's Figma layout
   (Prototype Layout, 2798:19780). Not linked from the site; delete once
   a version is promoted. */
import Picker from "./Picker";
import HomeLayout from "./HomeLayout";
import "./home.css";
import "./picker.css";
import AiAudit from "./AiAudit";
import "./aiaudit.css";

export const metadata = { title: "Prototype · Home v2", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <main id="main">
      <Picker names={["Manhua pass", "Your layout", "AI-look audit", "Minis: old cards", "Critique fixes", "Figma backdrop"]} initial={1}>{/* "Your layout" is the base view; every view uses the palette-window toolkit (chosen Dec 20) */}
        <div><HomeLayout manhua tools="palette" /></div>
        <div><HomeLayout tools="palette" /></div>
        <div><HomeLayout tools="palette" /><AiAudit /></div>
        <div><HomeLayout cardMinis tools="palette" /></div>
        <div><HomeLayout fix tools="palette" /></div>
        <div><HomeLayout tools="palette" figmaBg /></div>
      </Picker>
    </main>
  );
}
