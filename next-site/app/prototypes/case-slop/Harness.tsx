"use client";
/* Renders one variant at a time; selection lives in ?v= (static export, so read on the client). */
import { useEffect, useState } from "react";
import Case, { type CaseData, type Variant } from "./CaseProto";
import data from "../../projects/frogslayer/content";
import Picker from "./Picker";

const VARIANTS: [string, Variant][] = [["Current", "current"], ["Flat", "flat"], ["Ruled", "ruled"], ["Switch", "switch"]];

export default function Harness() {
  const [i, setI] = useState(0);
  useEffect(() => { const n = parseInt(new URLSearchParams(location.search).get("v") ?? "1", 10) || 1; setI(Math.min(Math.max(n - 1, 0), VARIANTS.length - 1)); }, []);
  const go = (n: number) => { setI(n); const u = new URL(location.href); u.searchParams.set("v", String(n + 1)); history.replaceState(null, "", u); };
  return (
    <>
      <Case key={i} data={data as unknown as CaseData} variant={VARIANTS[i][1]} />
      <Picker names={VARIANTS.map(x => x[0])} current={i} onPick={go} />
    </>
  );
}
