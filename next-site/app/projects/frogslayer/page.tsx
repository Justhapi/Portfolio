/* Content lives in ./content.ts, generated from case-studies-md revise. Previous hand-built page: git history. */
import Case, { type CaseData } from "../_case/Case";
import data from "./content";

export const metadata = {
  title: "Kiosk Interface Design Guidelines — Kathleen Li",
};

export default function CaseStudy() {
  return <Case data={data as unknown as CaseData} current="frogslayer" next={"Recently worked on integrating a <strong>B2B2C product</strong> into an existing market"} />;
}
