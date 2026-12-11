/* PROTOTYPE — home page redesign built to Kathleen's Figma layout
   (Prototype Layout, 2798:19780). Not linked from the site; delete once
   a version is promoted. */
import Picker from "./Picker";
import HomeLayout from "./HomeLayout";
import "./home.css";
import "./picker.css";

export const metadata = { title: "Prototype · Home v2", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <main id="main">
      <Picker names={["Your layout", "Your layout + sky"]}>
        <div><HomeLayout /></div>
        <div><HomeLayout sky /></div>
      </Picker>
    </main>
  );
}
