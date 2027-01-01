/* Content lives in ./content.ts, generated from case-studies-md revise. Previous hand-built page: git history. */
import Case, { type CaseData } from "../_case/Case";
import data from "./content";

export const metadata = {
  title: "Feenix — Kathleen Li",
  robots: { index: false, follow: false },
};

export default function CaseStudy() {
  return <Case data={data as unknown as CaseData} />;
}
