/* Prototype: de-slop options for the case study pages, shown on the real Frogslayer page.
   Variants: Current (as live), Flat, Ruled, Switch. Nothing here is imported by the live pages. */
import Harness from "./Harness";
import "./proto.css";
import "./picker.css";

export const metadata = { title: "Case study de-slop — prototype", robots: { index: false } };

export default function Page() {
  return <Harness />;
}
