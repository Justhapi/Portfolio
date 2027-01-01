/* PROTOTYPE — index of the restructured case studies. */
import Link from "next/link";
export const metadata = { title: "Prototype · Case studies v2", robots: { index: false, follow: false } };
const P = [["frogslayer", "Kiosk Interface Design Guidelines"], ["researchhub", "ResearchHub"], ["ai-journey-agent", "AI Maintenance Agent"], ["inline", "Pop by inline"], ["feenix", "Feenix"]];
export default function Page() {
  return <main style={{ maxWidth: 640, margin: "120px auto", padding: "0 24px", fontSize: 18 }}><h1>Case studies · restructured (prototype)</h1><ul>{P.map(([s, t]) => <li key={s} style={{ margin: "12px 0" }}><Link href={`/prototypes/case-v2/${s}`}>{t}</Link></li>)}</ul></main>;
}
