/* Content lives in ./content.ts, generated from case-studies-md revise. Previous hand-built page: git history. */
import Case, { type CaseData } from "../_case/Case";
import data from "./content";

export const metadata = {
  title: "AI Journey Map Maintenance Agent — Kathleen Li",
};

export default function CaseStudy() {
  return <Case data={data as unknown as CaseData} current="ai-journey-agent" next={"Worked on this project while designing a <strong>Purdue Research Collaboration Platform</strong>"} />;
}
