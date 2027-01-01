/* PROTOTYPE — home page redesign built to Kathleen's Figma layout
   (Prototype Layout, 2798:19780) over her Figma background wireframe (3056:21781).
   Only the current version is kept (Dec 30); older views were removed.
   Not linked from the site; delete once promoted. */
import Picker from "./Picker";
import HomeLayout from "./HomeLayout";
import "./home.css";
import "./picker.css";

export const metadata = { title: "Prototype · Home v2", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <main id="main">
      <Picker names={["Current", "3D elements"]}>
        <div><HomeLayout tools="palette" figmaBg /></div>
        <div><HomeLayout tools="palette" figmaBg obj3d /></div>
      </Picker>
    </main>
  );
}
