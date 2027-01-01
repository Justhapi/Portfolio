/* Content lives in ./content.ts, generated from case-studies-md revise. Previous hand-built page: git history. */
import Case, { type CaseData } from "../_case/Case";
import data from "./content";

export const metadata = {
  title: "Pop by inline — Kathleen Li",
  robots: { index: false, follow: false },
};

export default function CaseStudy() {
  return <Case data={data as unknown as CaseData} current="inline" next={"Started after finishing conceptualizing an <strong>AI Journey Map Maintenance Agent</strong>"} />;
}
