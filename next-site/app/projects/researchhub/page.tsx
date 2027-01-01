/* Content lives in ./content.ts, generated from case-studies-md revise. Previous hand-built page: git history. */
import Case, { type CaseData } from "../_case/Case";
import data from "./content";

export const metadata = {
  title: "ResearchHub — Kathleen Li",
};

export default function CaseStudy() {
  return <Case data={data as unknown as CaseData} current="researchhub" next={"Began after constructing <strong>Kiosk Design Guidelines</strong>"} />;
}
