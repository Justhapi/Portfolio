"use client";
/* PROTOTYPE — Kathleen's background wireframe from Figma ("Home — Your layout (1440)",
   node 3056:21781), every layer exported from the design as-is. The artboard is 3032.8 units
   wide (= 1440px), so it is scaled to the page width (--k). The page's sections are shorter than
   the artboard's, so each layer is pinned to the section it sits in (work / about / connect) and
   the full-height ribbons are stretched between the Work and Connect tops instead.
   Hexagons drift on scroll: the ones in front of the ribbon faster, the ones behind it slower.
   The drift is a CSS scroll-driven animation (compositor, no scroll handler); JS only measures,
   once and on resize. Off for reduced motion, on phones, and where unsupported. */
import { useEffect, useRef } from "react";
import imgEllipse1 from "./assets/figbg/6010be6bbeb0079f.svg";
import imgEllipse2 from "./assets/figbg/1d043b991a41beb0.svg";
import imgEllipse3 from "./assets/figbg/9b244a452cbc6ff8.svg";
import imgEllipse4 from "./assets/figbg/2f77621ef52d21ca.svg";
import imgEllipse5 from "./assets/figbg/538bdfa58ac5fa25.svg";
import imgFrame34269 from "./assets/figbg/23fdc51f3b92580b.svg";
import imgFrame34270 from "./assets/figbg/97a2008cd56e697d.svg";
import imgFrame34271 from "./assets/figbg/e036d3729b98c392.svg";
import imgFrame34272 from "./assets/figbg/0a0fb6ad00fd5160.svg";
import imgFrame34273 from "./assets/figbg/b1cb92afa60da63e.svg";
import imgFrame34274 from "./assets/figbg/4d925ae185808452.svg";
import imgFrame34275 from "./assets/figbg/2056b9e23c81ce43.svg";
import imgFrame34276 from "./assets/figbg/e3e7b8a0d40856c7.svg";
import imgFrame34277 from "./assets/figbg/e603811abd098422.svg";
import imgFrame34295 from "./assets/figbg/eced287189658b86.svg";
import imgFrame34297 from "./assets/figbg/d778cb5fd8c2c315.svg";
import imgFrame34302 from "./assets/figbg/483a408516bb8709.svg";
import imgFrame34305 from "./assets/figbg/5e51976294a6bdcd.svg";
import imgFrame34307 from "./assets/figbg/5a612576fb95f83d.svg";
import imgFrame34310 from "./assets/figbg/00d12da8ebfa0c1b.svg";
import imgFrame34312 from "./assets/figbg/b6373d2e9f2ace74.svg";
import imgFrame34316 from "./assets/figbg/f288f576812d6c01.svg";
import imgHalftoneCircle from "./assets/figbg/8a45a75a12a42bcc.svg";
import imgHalftoneCircle1 from "./assets/figbg/8899a277f0f22c82.svg";
import imgHalftoneCircle10 from "./assets/figbg/b02092d34927204d.svg";
import imgHalftoneCircle11 from "./assets/figbg/f40516be5e7f699e.svg";
import imgHalftoneCircle12 from "./assets/figbg/378c0fe9046d06df.svg";
import imgHalftoneCircle13 from "./assets/figbg/bccbd80213eb0c4e.svg";
import imgHalftoneCircle14 from "./assets/figbg/5614bdef1c76c416.svg";
import imgHalftoneCircle2 from "./assets/figbg/247ca9e135234d5e.svg";
import imgHalftoneCircle3 from "./assets/figbg/114c48420a2099a8.svg";
import imgHalftoneCircle4 from "./assets/figbg/6947d9958578ba58.svg";
import imgHalftoneCircle5 from "./assets/figbg/ee3f1eaed6cd6083.svg";
import imgHalftoneCircle6 from "./assets/figbg/a539cba819c83a4b.svg";
import imgHalftoneCircle7 from "./assets/figbg/fdfebd0043d56dd9.svg";
import imgHalftoneCircle8 from "./assets/figbg/c7e9ee023453ae01.svg";
import imgHalftoneCircle9 from "./assets/figbg/f7d533d6dbe5ed76.svg";
import imgHalftoneCross from "./assets/figbg/a1f525572debed7f.svg";
import imgHalftoneCross1 from "./assets/figbg/424e57a9fb9e959b.svg";
import imgHalftoneCross10 from "./assets/figbg/5b0b1d8d913ebcd8.svg";
import imgHalftoneCross11 from "./assets/figbg/c1df09027cc00557.svg";
import imgHalftoneCross12 from "./assets/figbg/3768b106acfeedde.svg";
import imgHalftoneCross13 from "./assets/figbg/f20cdfeea0dcee31.svg";
import imgHalftoneCross14 from "./assets/figbg/9dfcc968ecbb0328.svg";
import imgHalftoneCross2 from "./assets/figbg/87d90d737fd768aa.svg";
import imgHalftoneCross3 from "./assets/figbg/f2957ba55993306a.svg";
import imgHalftoneCross4 from "./assets/figbg/4e92e2d2218ec59c.svg";
import imgHalftoneCross5 from "./assets/figbg/7fea5d0fad8f6e46.svg";
import imgHalftoneCross6 from "./assets/figbg/0451e28217a9a137.svg";
import imgHalftoneCross7 from "./assets/figbg/6435f6c1c46a16bd.svg";
import imgHalftoneCross8 from "./assets/figbg/28b67d44e1d41238.svg";
import imgHalftoneCross9 from "./assets/figbg/4ae609801d3677ff.svg";
import imgLine11 from "./assets/figbg/6e64e14dd60f44a6.svg";
import imgLine13 from "./assets/figbg/dd57f6f98d879d41.svg";
import imgLine14 from "./assets/figbg/bf53a337ae69f504.svg";
import imgLine15 from "./assets/figbg/a7d29ed3a65cd993.svg";
import imgOrb from "./assets/figbg/8b2e344acef9a707.svg";
import imgOrb1 from "./assets/figbg/dfe21aa639e4b13d.svg";
import imgOrb2 from "./assets/figbg/b67cead7c5108b07.svg";
import imgOrb3 from "./assets/figbg/7f077c90b7e9afd7.svg";
import imgOrb4 from "./assets/figbg/57defb92f08b868b.svg";
import imgVector from "./assets/figbg/789e2bb0360651f4.svg";
import imgVector1 from "./assets/figbg/09f99130b2c73cb1.svg";
import imgVector10 from "./assets/figbg/77417974198069c9.svg";
import imgVector11 from "./assets/figbg/f314c07103f4706c.svg";
import imgVector12 from "./assets/figbg/0d58d66a4e4ddc7d.svg";
import imgVector13 from "./assets/figbg/4ebb4b0dcc688719.svg";
import imgVector14 from "./assets/figbg/8462208ef1d74644.svg";
import imgVector15 from "./assets/figbg/0493fa28961d9e54.svg";
import imgVector16 from "./assets/figbg/d4d49e7da1e18b47.svg";
import imgVector17 from "./assets/figbg/4b584bd16c11f756.svg";
import imgVector18 from "./assets/figbg/6f93d220a8fcd7ac.svg";
import imgVector19 from "./assets/figbg/ddbeee8fe3b76616.svg";
import imgVector2 from "./assets/figbg/49225991da629093.svg";
import imgVector20 from "./assets/figbg/dcd2245d98c5f9b0.svg";
import imgVector21 from "./assets/figbg/380c44dc35762836.svg";
import imgVector22 from "./assets/figbg/587b6e130eeea6ce.svg";
import imgVector23 from "./assets/figbg/e48bd36ed263eeb1.svg";
import imgVector24 from "./assets/figbg/d0a414522ebd6077.svg";
import imgVector3 from "./assets/figbg/e745d10b392f9415.svg";
import imgVector4 from "./assets/figbg/78552edc9063cc17.svg";
import imgVector5 from "./assets/figbg/39cdf1c0cccea2cd.svg";
import imgVector6 from "./assets/figbg/72397d86e034e865.svg";
import imgVector7 from "./assets/figbg/e247cc57eb8fe028.svg";
import imgVector8 from "./assets/figbg/eee86830b43a00fd.svg";
import imgVector9 from "./assets/figbg/cb8ffb1ffa146dcf.svg";

const D = { work: 2307.19, about: 9165.75, connect: 11368.73, w: 3032.783 };
const SPEED = { front: 0.16, back: -0.08 }; // share of the scroll each hexagon gains (+) or loses (−)

export default function FigmaBackdrop() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; const root = el?.parentElement; if (!el || !root) return;
    const drift = CSS.supports("animation-timeline: scroll()")
      && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    let t = 0;
    const measure = () => {
      // Lay the sections out at the artboard's spacing (Work, About and Connect start where they
      // do in the Figma frame, scaled), so every layer keeps its design placement under one scale.
      // Gaps are measured from the natural layout, then added as margins in order (each shifts
      // the next). A section taller than its design slot simply gets no gap. Off on phones.
      const rs = root.style;
      ["--fb-gw", "--fb-ga", "--fb-gc"].forEach((v) => rs.setProperty(v, "0px"));
      let r = root.getBoundingClientRect();
      const top = (sel: string) => { const n = root.querySelector(sel); return n ? n.getBoundingClientRect().top - r.top : 0; };
      const k = r.width / D.w;
      if (innerWidth >= 768) {
        // one section at a time, top to bottom, checked after each (margins between sections can
        // collapse, so the gap is corrected against where the section actually lands)
        for (const [sel, v, d] of [["#ph-projects", "--fb-gw", D.work], ["#ph-about", "--fb-ga", D.about], ["#ph-connect", "--fb-gc", D.connect]] as const) {
          let g = 0;
          for (let i = 0; i < 6; i++) {
            const miss = d * k - top(sel);
            if (Math.abs(miss) < 0.5) break;
            g = Math.max(0, g + miss); rs.setProperty(v, `${g}px`);
          }
        }
        r = root.getBoundingClientRect();
      }
      const work = top("#ph-projects"), about = top("#ph-about"), connect = top("#ph-connect");
      const ky = (connect - work) / (D.connect - D.work);
      const s = el.style;
      s.setProperty("--k", String(k));
      s.setProperty("--ow", `${work - D.work * k}px`);
      s.setProperty("--oa", `${about - D.about * k}px`);
      s.setProperty("--oc", `${connect - D.connect * k}px`);
      s.setProperty("--ky", String(ky));
      s.setProperty("--or", `${work - D.work * ky}px`);
      if (!drift || innerWidth < 768) { el.removeAttribute("data-on"); return; }
      // hexagon centres measured without any drift applied, then the animation is switched on
      el.removeAttribute("data-on");
      const vh = innerHeight, max = Math.max(0, document.documentElement.scrollHeight - vh);
      const hexes = [...el.querySelectorAll<HTMLElement>(".fbg__hex")];
      const ys = hexes.map((h) => { const b = h.getBoundingClientRect(); return b.top + b.height / 2 + scrollY; });
      hexes.forEach((h, i) => {
        const sp = h.classList.contains("fbg__hex--back") ? SPEED.back : SPEED.front;
        const c = ys[i] - vh / 2; // scroll position at which this hexagon sits at its design spot
        h.style.setProperty("--pa", `${(sp * c) / k}px`);
        h.style.setProperty("--pb", `${(sp * (c - max)) / k}px`);
      });
      el.setAttribute("data-on", "");
    };
    measure();
    // fonts and late layout can move the sections after the first pass
    document.fonts?.ready.then(() => measure());
    const late = window.setTimeout(measure, 1200);
    const again = () => { clearTimeout(t); t = window.setTimeout(measure, 120); };
    const ro = new ResizeObserver(again); ro.observe(root);
    addEventListener("resize", again);
    return () => { ro.disconnect(); removeEventListener("resize", again); clearTimeout(t); clearTimeout(late); };
  }, []);
  return (
    <div className="fbg" ref={ref} aria-hidden="true">
      <div className="fbg__l fbg__l--ribbon">
        <div style={{position: "absolute", height: "11223.74px", left: "-6.84px", top: "1737.62px", width: "3032.783px"}} data-node-id="3057:22298">
          <div style={{position: "absolute", inset: "0 -10.3% 0 -8.27%"}}>
            <img alt="" src={imgFrame34312.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--work">
        <div style={{position: "absolute", left: "676.88px", width: "1565.717px", height: "1565.717px", top: "3886.46px"}} data-node-id="3057:22034">
          <div style={{position: "absolute", left: 0, width: "1565.717px", height: "1565.717px", top: 0}} data-node-id="3057:22043">
            <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: 0, width: "1565.717px", height: "1565.717px", top: 0}} data-node-id="3057:22035">
              <div style={{flex: "none", rotate: "20deg"}}>
                <div style={{position: "relative", width: "1221.582px", height: "1221.582px"}} data-name="Halftone circle">
                  <img alt="" src={imgHalftoneCircle.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                </div>
              </div>
            </div>
            <div style={{position: "absolute", display: "flex", height: "1260.756px", alignItems: "center", justifyContent: "center", left: "185.81px", top: "243.83px", width: "1133.561px"}} data-node-id="3057:22038">
              <div style={{flex: "none", rotate: "20deg"}}>
                <div style={{height: "1040.439px", position: "relative", width: "827.622px"}} data-name="Halftone cross">
                  <img alt="" src={imgHalftoneCross.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
          <div style={{position: "absolute", left: "496.55px", width: "572.617px", height: "572.617px", top: "496.55px"}} data-node-id="3057:22041" data-name="Orb">
            <div style={{position: "absolute", inset: "-66.67%"}}>
              <img alt="" src={imgOrb.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--about">
        <div style={{position: "absolute", height: "2101.229px", left: "-252.22000000000003px", top: "9957.0px", transformStyle: "preserve-3d", width: "3321.922px"}} data-node-id="3066:22644" data-name="Footer Hexagons">
          <div className="fbg__hex fbg__hex--back" style={{position: "absolute", display: "flex", height: "1269.027px", alignItems: "center", justifyContent: "center", left: "894.96px", top: "430.4px", transformStyle: "preserve-3d", width: "1305.976px"}} data-node-id="3066:22666">
            <div style={{flex: "none", rotate: "-93.51deg", transformStyle: "preserve-3d"}}>
              <div style={{height: "1235.097px", position: "relative", transform: "translateZ(81.177px) rotateY(-19deg)", width: "1195.66px"}} data-name="Vector">
                <div style={{position: "absolute", inset: "-3.88% -6.97% -9.61% -6.97%"}}>
                  <img alt="" src={imgVector.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
          <div className="fbg__hex fbg__hex--back" style={{position: "absolute", display: "flex", height: "1036.635px", alignItems: "center", justifyContent: "center", left: "190.19px", top: "998.34px", transformStyle: "preserve-3d", width: "1036.29px"}} data-node-id="3058:22499">
            <div style={{flex: "none", rotate: "44.41deg", transformStyle: "preserve-3d"}}>
              <div style={{height: "744.82px", position: "relative", transform: "translateZ(62.224px) rotateY(-19deg)", width: "721.037px"}} data-name="Vector">
                <div style={{position: "absolute", inset: "-3.88% -6.97% -9.61% -6.97%"}}>
                  <img alt="" src={imgVector1.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
          <div className="fbg__hex fbg__hex--back" style={{position: "absolute", display: "flex", height: "474.504px", alignItems: "center", justifyContent: "center", left: 0, top: "932.54px", transformStyle: "preserve-3d", width: "482.88px"}} data-node-id="3058:22500">
            <div style={{scale: "1 -1", flex: "none", rotate: "73.34deg", transformStyle: "preserve-3d"}}>
              <div style={{height: "390.81px", position: "relative", transform: "translateZ(118.011px) rotateY(-19deg)", width: "378.331px"}} data-name="Vector">
                <div style={{position: "absolute", inset: "-3.88% -6.97% -9.61% -6.97%"}}>
                  <img alt="" src={imgVector2.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
          <div className="fbg__hex fbg__hex--back" style={{position: "absolute", display: "flex", height: "533.633px", alignItems: "center", justifyContent: "center", left: "233.01px", top: "1567.6px", transformStyle: "preserve-3d", width: "533.455px"}} data-node-id="3058:22502">
            <div style={{flex: "none", rotate: "44.41deg", transformStyle: "preserve-3d"}}>
              <div style={{height: "383.414px", position: "relative", transform: "translateZ(119.177px) rotateY(-19deg)", width: "371.171px"}} data-name="Vector">
                <div style={{position: "absolute", inset: "-3.88% -6.97% -9.61% -6.97%"}}>
                  <img alt="" src={imgVector3.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
          <div className="fbg__hex fbg__hex--back" style={{position: "absolute", display: "flex", height: "303.773px", alignItems: "center", justifyContent: "center", left: "1828.19px", top: "969.47px", transformStyle: "preserve-3d", width: "312.735px"}} data-node-id="3058:22516">
            <div style={{flex: "none", rotate: "86.86deg", transformStyle: "preserve-3d"}}>
              <div style={{height: "297.406px", position: "relative", transform: "translateZ(14.08px) rotateY(-19deg)", width: "287.91px"}} data-name="Vector">
                <div style={{position: "absolute", inset: "-5.17% -6.97% -9.61% -6.97%"}}>
                  <img alt="" src={imgVector4.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--work">
        <div style={{position: "absolute", left: "79.12px", width: "1565.717px", height: "1565.717px", top: "2924.36px"}} data-node-id="3057:22055">
          <div style={{position: "absolute", left: 0, width: "1565.717px", height: "1565.717px", top: 0}} data-node-id="3057:22056">
            <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: 0, width: "1565.717px", height: "1565.717px", top: 0}} data-node-id="3057:22057">
              <div style={{flex: "none", rotate: "20deg"}}>
                <div style={{position: "relative", width: "1221.582px", height: "1221.582px"}} data-name="Halftone circle">
                  <img alt="" src={imgHalftoneCircle1.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                </div>
              </div>
            </div>
            <div style={{position: "absolute", display: "flex", height: "1260.756px", alignItems: "center", justifyContent: "center", left: "185.81px", top: "243.84px", width: "1133.561px"}} data-node-id="3057:22060">
              <div style={{flex: "none", rotate: "20deg"}}>
                <div style={{height: "1040.439px", position: "relative", width: "827.622px"}} data-name="Halftone cross">
                  <img alt="" src={imgHalftoneCross1.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
          <div style={{position: "absolute", left: "496.55px", width: "572.617px", height: "572.617px", top: "496.55px"}} data-node-id="3057:22063" data-name="Orb">
            <div style={{position: "absolute", inset: "-66.67%"}}>
              <img alt="" src={imgOrb.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--work">
        <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: "-543.41px", width: "1953.181px", height: "1953.181px", top: "3001.19px"}} data-node-id="3057:22065">
          <div style={{flex: "none", rotate: "-16.9deg"}}>
            <div style={{position: "relative", width: "1565.717px", height: "1565.717px"}}>
              <div style={{position: "absolute", left: 0, width: "1565.717px", height: "1565.717px", top: 0}} data-node-id="3057:22066">
                <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: 0, width: "1565.717px", height: "1565.717px", top: 0}} data-node-id="3057:22067">
                  <div style={{flex: "none", rotate: "20deg"}}>
                    <div style={{position: "relative", width: "1221.582px", height: "1221.582px"}} data-name="Halftone circle">
                      <img alt="" src={imgHalftoneCircle2.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                    </div>
                  </div>
                </div>
                <div style={{position: "absolute", display: "flex", height: "1260.756px", alignItems: "center", justifyContent: "center", left: "185.81px", top: "243.84px", width: "1133.561px"}} data-node-id="3057:22070">
                  <div style={{flex: "none", rotate: "20deg"}}>
                    <div style={{height: "1040.439px", position: "relative", width: "827.622px"}} data-name="Halftone cross">
                      <img alt="" src={imgHalftoneCross2.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                    </div>
                  </div>
                </div>
              </div>
              <div style={{position: "absolute", left: "496.55px", width: "572.617px", height: "572.617px", top: "496.55px"}} data-node-id="3057:22073" data-name="Orb">
                <div style={{position: "absolute", inset: "-66.67%"}}>
                  <img alt="" src={imgOrb.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--work">
        <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: "337.6px", width: "1608.119px", height: "1608.119px", top: "4402.8px"}} data-node-id="3057:22075">
          <div style={{flex: "none", rotate: "1.57deg"}}>
            <div style={{position: "relative", width: "1565.717px", height: "1565.717px"}}>
              <div style={{position: "absolute", left: 0, width: "1565.717px", height: "1565.717px", top: 0}} data-node-id="3057:22076">
                <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: 0, width: "1565.717px", height: "1565.717px", top: 0}} data-node-id="3057:22077">
                  <div style={{flex: "none", rotate: "20deg"}}>
                    <div style={{position: "relative", width: "1221.582px", height: "1221.582px"}} data-name="Halftone circle">
                      <img alt="" src={imgHalftoneCircle3.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                    </div>
                  </div>
                </div>
                <div style={{position: "absolute", display: "flex", height: "1260.756px", alignItems: "center", justifyContent: "center", left: "185.81px", top: "243.84px", width: "1133.561px"}} data-node-id="3057:22080">
                  <div style={{flex: "none", rotate: "20deg"}}>
                    <div style={{height: "1040.439px", position: "relative", width: "827.622px"}} data-name="Halftone cross">
                      <img alt="" src={imgHalftoneCross3.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                    </div>
                  </div>
                </div>
              </div>
              <div style={{position: "absolute", left: "496.55px", width: "572.617px", height: "572.617px", top: "496.55px"}} data-node-id="3057:22083" data-name="Orb">
                <div style={{position: "absolute", inset: "-66.67%"}}>
                  <img alt="" src={imgOrb1.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--work">
        <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: "-670.05px", width: "1608.119px", height: "1608.119px", top: "5441.43px"}} data-node-id="3057:22085">
          <div style={{flex: "none", rotate: "1.57deg"}}>
            <div style={{position: "relative", width: "1565.717px", height: "1565.717px"}}>
              <div style={{position: "absolute", left: 0, width: "1565.717px", height: "1565.717px", top: 0}} data-node-id="3057:22086">
                <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: 0, width: "1565.717px", height: "1565.717px", top: 0}} data-node-id="3057:22087">
                  <div style={{flex: "none", rotate: "20deg"}}>
                    <div style={{position: "relative", width: "1221.582px", height: "1221.582px"}} data-name="Halftone circle">
                      <img alt="" src={imgHalftoneCircle4.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                    </div>
                  </div>
                </div>
                <div style={{position: "absolute", display: "flex", height: "1260.756px", alignItems: "center", justifyContent: "center", left: "185.81px", top: "243.83px", width: "1133.561px"}} data-node-id="3057:22090">
                  <div style={{flex: "none", rotate: "20deg"}}>
                    <div style={{height: "1040.439px", position: "relative", width: "827.622px"}} data-name="Halftone cross">
                      <img alt="" src={imgHalftoneCross4.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                    </div>
                  </div>
                </div>
              </div>
              <div style={{position: "absolute", left: "496.55px", width: "572.617px", height: "572.617px", top: "496.55px"}} data-node-id="3057:22093" data-name="Orb">
                <div style={{position: "absolute", inset: "-66.67%"}}>
                  <img alt="" src={imgOrb1.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--work">
        <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: "-25.39px", width: "1862.066px", height: "1862.066px", top: "7335.33px"}} data-node-id="3057:22095">
          <div style={{flex: "none", rotate: "-12.24deg"}}>
            <div style={{position: "relative", width: "1565.717px", height: "1565.717px"}}>
              <div style={{position: "absolute", left: 0, width: "1565.717px", height: "1565.717px", top: 0}} data-node-id="3057:22096">
                <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: 0, width: "1565.717px", height: "1565.717px", top: 0}} data-node-id="3057:22097">
                  <div style={{flex: "none", rotate: "20deg"}}>
                    <div style={{position: "relative", width: "1221.582px", height: "1221.582px"}} data-name="Halftone circle">
                      <img alt="" src={imgHalftoneCircle5.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                    </div>
                  </div>
                </div>
                <div style={{position: "absolute", display: "flex", height: "1260.756px", alignItems: "center", justifyContent: "center", left: "185.81px", top: "243.84px", width: "1133.561px"}} data-node-id="3057:22100">
                  <div style={{flex: "none", rotate: "20deg"}}>
                    <div style={{height: "1040.439px", position: "relative", width: "827.622px"}} data-name="Halftone cross">
                      <img alt="" src={imgHalftoneCross5.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                    </div>
                  </div>
                </div>
                <div style={{position: "absolute", left: "444.57px", width: "1565.717px", height: "1565.717px", top: "5.49px"}} data-node-id="3057:22135">
                  <div style={{position: "absolute", left: 0, width: "1565.717px", height: "1565.717px", top: 0}} data-node-id="3057:22136">
                    <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: 0, width: "1565.717px", height: "1565.717px", top: 0}} data-node-id="3057:22137">
                      <div style={{flex: "none", rotate: "20deg"}}>
                        <div style={{position: "relative", width: "1221.582px", height: "1221.582px"}} data-name="Halftone circle">
                          <img alt="" src={imgHalftoneCircle6.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                        </div>
                      </div>
                    </div>
                    <div style={{position: "absolute", display: "flex", height: "1260.756px", alignItems: "center", justifyContent: "center", left: "185.81px", top: "243.84px", width: "1133.561px"}} data-node-id="3057:22140">
                      <div style={{flex: "none", rotate: "20deg"}}>
                        <div style={{height: "1040.439px", position: "relative", width: "827.622px"}} data-name="Halftone cross">
                          <img alt="" src={imgHalftoneCross6.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div style={{position: "absolute", left: "496.55px", width: "572.617px", height: "572.617px", top: "496.55px"}} data-node-id="3057:22143" data-name="Orb">
                    <div style={{position: "absolute", inset: "-66.67%"}}>
                      <img alt="" src={imgOrb2.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                    </div>
                  </div>
                </div>
              </div>
              <div style={{position: "absolute", left: "496.55px", width: "572.617px", height: "572.617px", top: "496.55px"}} data-node-id="3057:22103" data-name="Orb">
                <div style={{position: "absolute", inset: "-66.67%"}}>
                  <img alt="" src={imgOrb2.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--work">
        <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: "1184.79px", width: "1862.066px", height: "1862.066px", top: "8511.33px"}} data-node-id="3057:22105">
          <div style={{flex: "none", rotate: "-12.24deg"}}>
            <div style={{position: "relative", width: "1565.717px", height: "1565.717px"}}>
              <div style={{position: "absolute", left: 0, width: "1565.717px", height: "1565.717px", top: 0}} data-node-id="3057:22106">
                <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: 0, width: "1565.717px", height: "1565.717px", top: 0}} data-node-id="3057:22107">
                  <div style={{flex: "none", rotate: "20deg"}}>
                    <div style={{position: "relative", width: "1221.582px", height: "1221.582px"}} data-name="Halftone circle">
                      <img alt="" src={imgHalftoneCircle7.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                    </div>
                  </div>
                </div>
                <div style={{position: "absolute", display: "flex", height: "1260.756px", alignItems: "center", justifyContent: "center", left: "185.81px", top: "243.84px", width: "1133.561px"}} data-node-id="3057:22110">
                  <div style={{flex: "none", rotate: "20deg"}}>
                    <div style={{height: "1040.439px", position: "relative", width: "827.622px"}} data-name="Halftone cross">
                      <img alt="" src={imgHalftoneCross7.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                    </div>
                  </div>
                </div>
              </div>
              <div style={{position: "absolute", left: "-750.28px", width: "1565.717px", height: "1565.717px", top: "-185.75px"}} data-node-id="3057:22145">
                <div style={{position: "absolute", left: 0, width: "1565.717px", height: "1565.717px", top: 0}} data-node-id="3057:22146">
                  <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: 0, width: "1565.717px", height: "1565.717px", top: 0}} data-node-id="3057:22147">
                    <div style={{flex: "none", rotate: "20deg"}}>
                      <div style={{position: "relative", width: "1221.582px", height: "1221.582px"}} data-name="Halftone circle">
                        <img alt="" src={imgHalftoneCircle8.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                      </div>
                    </div>
                  </div>
                  <div style={{position: "absolute", display: "flex", height: "1260.756px", alignItems: "center", justifyContent: "center", left: "185.81px", top: "243.84px", width: "1133.561px"}} data-node-id="3057:22150">
                    <div style={{flex: "none", rotate: "20deg"}}>
                      <div style={{height: "1040.439px", position: "relative", width: "827.622px"}} data-name="Halftone cross">
                        <img alt="" src={imgHalftoneCross8.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{position: "absolute", left: "496.55px", width: "572.617px", height: "572.617px", top: "496.55px"}} data-node-id="3057:22153" data-name="Orb">
                  <div style={{position: "absolute", inset: "-66.67%"}}>
                    <img alt="" src={imgOrb3.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                  </div>
                </div>
              </div>
              <div style={{position: "absolute", left: "496.55px", width: "572.617px", height: "572.617px", top: "496.55px"}} data-node-id="3057:22113" data-name="Orb">
                <div style={{position: "absolute", inset: "-66.67%"}}>
                  <img alt="" src={imgOrb2.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--work">
        <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: "1783.53px", width: "1862.066px", height: "1862.066px", top: "8383.37px"}} data-node-id="3057:22115">
          <div style={{flex: "none", rotate: "-12.24deg"}}>
            <div style={{position: "relative", width: "1565.717px", height: "1565.717px"}}>
              <div style={{position: "absolute", left: 0, width: "1565.717px", height: "1565.717px", top: 0}} data-node-id="3057:22116">
                <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: 0, width: "1565.717px", height: "1565.717px", top: 0}} data-node-id="3057:22117">
                  <div style={{flex: "none", rotate: "20deg"}}>
                    <div style={{position: "relative", width: "1221.582px", height: "1221.582px"}} data-name="Halftone circle">
                      <img alt="" src={imgHalftoneCircle9.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                    </div>
                  </div>
                </div>
                <div style={{position: "absolute", display: "flex", height: "1260.756px", alignItems: "center", justifyContent: "center", left: "185.81px", top: "243.84px", width: "1133.561px"}} data-node-id="3057:22120">
                  <div style={{flex: "none", rotate: "20deg"}}>
                    <div style={{height: "1040.439px", position: "relative", width: "827.622px"}} data-name="Halftone cross">
                      <img alt="" src={imgHalftoneCross9.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                    </div>
                  </div>
                </div>
              </div>
              <div style={{position: "absolute", left: "496.55px", width: "572.617px", height: "572.617px", top: "496.55px"}} data-node-id="3057:22123" data-name="Orb">
                <div style={{position: "absolute", inset: "-66.67%"}}>
                  <img alt="" src={imgOrb2.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--ribbon">
        <div style={{position: "absolute", display: "flex", height: "9800.41px", alignItems: "center", justifyContent: "center", left: "-1134.13px", top: "1159.61px", width: "4794px"}} data-node-id="3056:21966">
          <div style={{flex: "none", rotate: "93.04deg"}}>
            <div style={{height: "4292.11px", position: "relative", width: "9586.467px"}}>
              <img alt="" src={imgLine11.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--work">
        <div style={{position: "absolute", height: "3347.294px", left: 0, top: "1737.62px", width: "3032.783px"}} data-node-id="3058:22471">
          <div style={{position: "absolute", height: "3347.294px", left: 0, top: 0, width: "3032.783px", backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 3032.8 3347.3' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-188.42 305.67 -356.67 -81.12 1283 -1057.8)'><stop stop-color='rgba(2,7,36,1)' offset='0.45192'/><stop stop-color='rgba(4,12,57,1)' offset='0.47993'/><stop stop-color='rgba(6,18,79,1)' offset='0.50793'/><stop stop-color='rgba(9,28,121,1)' offset='0.56394'/><stop stop-color='rgba(13,39,164,1)' offset='0.61995'/><stop stop-color='rgba(16,49,206,1)' offset='0.67596'/><stop stop-color='rgba(46,75,212,0.875)' offset='0.70805'/><stop stop-color='rgba(76,101,218,0.75)' offset='0.74014'/><stop stop-color='rgba(136,152,231,0.5)' offset='0.80432'/><stop stop-color='rgba(255,255,255,0)' offset='0.93269'/></radialGradient></defs></svg>\")"}} data-node-id="3056:21841" data-name="Hero→Work hex halftone fade (placeholder)" />
          <div style={{position: "absolute", left: "126.93px", width: "89.416px", height: "89.416px", top: "958.32px"}} data-node-id="3058:22476">
            <div style={{position: "absolute", inset: "-104.4%"}}>
              <img alt="" src={imgFrame34274.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
            </div>
          </div>
          <div style={{position: "absolute", height: "1823.101px", left: "-125.46px", top: "-5.62px", transformStyle: "preserve-3d", width: "3178.009px"}} data-node-id="3066:22651" data-name="Header Hexagons">
            <div className="fbg__hex fbg__hex--front" style={{position: "absolute", display: "flex", height: "1167.851px", alignItems: "center", justifyContent: "center", left: "1051.25px", top: "94.66px", transformStyle: "preserve-3d", width: "1206.371px"}} data-node-id="3058:22481">
              <div style={{rotate: "-90deg", flex: "none", transformStyle: "preserve-3d"}}>
                <div style={{height: "1206.371px", position: "relative", transform: "translateZ(79.289px) rotateY(-19deg)", width: "1167.851px"}} data-name="Vector">
                  <div style={{position: "absolute", inset: "-3.88% -6.97% -9.61% -6.97%"}}>
                    <img alt="" src={imgVector5.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                  </div>
                </div>
              </div>
            </div>
            <div className="fbg__hex fbg__hex--front" style={{position: "absolute", display: "flex", height: "391.881px", alignItems: "center", justifyContent: "center", left: "562.85px", top: "749.35px", transformStyle: "preserve-3d", width: "395.999px"}} data-node-id="3058:22479">
              <div style={{flex: "none", rotate: "-62.86deg", transformStyle: "preserve-3d"}}>
                <div style={{height: "297.406px", position: "relative", transform: "translateZ(14.08px) rotateY(-19deg)", width: "287.91px"}} data-name="Vector">
                  <div style={{position: "absolute", inset: "-10.68% -11.03%"}}>
                    <img alt="" src={imgVector6.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                  </div>
                </div>
              </div>
            </div>
            <div className="fbg__hex fbg__hex--front" style={{position: "absolute", display: "flex", height: "799.774px", alignItems: "center", justifyContent: "center", left: "2376.25px", top: "204px", transformStyle: "preserve-3d", width: "801.761px"}} data-node-id="3058:22480">
              <div style={{flex: "none", rotate: "-49.37deg", transformStyle: "preserve-3d"}}>
                <div style={{height: "577.094px", position: "relative", transform: "translateZ(88.656px) rotateY(-19deg)", width: "558.667px"}} data-name="Vector">
                  <div style={{position: "absolute", inset: "-3.88% -6.97% -9.61% -6.97%"}}>
                    <img alt="" src={imgVector7.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                  </div>
                </div>
              </div>
            </div>
            <div className="fbg__hex fbg__hex--front" style={{position: "absolute", display: "flex", height: "660.484px", alignItems: "center", justifyContent: "center", left: "2188.06px", top: "471.8px", transformStyle: "preserve-3d", width: "662.124px"}} data-node-id="3058:22482">
              <div style={{scale: "1 -1", flex: "none", rotate: "-130.63deg", transformStyle: "preserve-3d"}}>
                <div style={{height: "476.586px", position: "relative", transform: "translateZ(104.494px) rotateY(-19deg)", width: "461.368px"}} data-name="Vector">
                  <div style={{position: "absolute", inset: "-3.88% -6.97% -9.61% -6.97%"}}>
                    <img alt="" src={imgVector8.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                  </div>
                </div>
              </div>
            </div>
            <div className="fbg__hex fbg__hex--front" style={{position: "absolute", display: "flex", height: "968.256px", alignItems: "center", justifyContent: "center", left: 0, top: "710.59px", transformStyle: "preserve-3d", width: "979.759px"}} data-node-id="3058:22483">
              <div style={{rotate: "-115deg", scale: "1 -1", flex: "none", transformStyle: "preserve-3d"}}>
                <div style={{height: "744.82px", position: "relative", transform: "translateZ(62.224px) rotateY(-19deg)", width: "721.037px"}} data-name="Vector">
                  <div style={{position: "absolute", inset: "-3.88% -6.97% -9.61% -6.97%"}}>
                    <img alt="" src={imgVector9.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                  </div>
                </div>
              </div>
            </div>
            <div className="fbg__hex fbg__hex--front" style={{position: "absolute", display: "flex", height: "501.492px", alignItems: "center", justifyContent: "center", left: "65.25px", top: "1322px", transformStyle: "preserve-3d", width: "497.771px"}} data-node-id="3058:22484">
              <div style={{flex: "none", rotate: "32.07deg", transformStyle: "preserve-3d"}}>
                <div style={{height: "368.358px", position: "relative", transform: "translateZ(2.899px) rotateY(-19deg)", width: "356.597px"}} data-name="Vector">
                  <div style={{position: "absolute", inset: "-3.88% -6.97% -9.61% -6.97%"}}>
                    <img alt="" src={imgVector10.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                  </div>
                </div>
              </div>
            </div>
            <div className="fbg__hex fbg__hex--front" style={{position: "absolute", display: "flex", height: "391.881px", alignItems: "center", justifyContent: "center", left: "1892.36px", top: "851.16px", transformStyle: "preserve-3d", width: "395.999px"}} data-node-id="3058:22485">
              <div style={{flex: "none", rotate: "-62.86deg", transformStyle: "preserve-3d"}}>
                <div style={{height: "297.406px", position: "relative", transform: "translateZ(14.08px) rotateY(-19deg)", width: "287.91px"}} data-name="Vector">
                  <div style={{position: "absolute", inset: "-5.17% -6.97% -9.61% -6.97%"}}>
                    <img alt="" src={imgVector11.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                  </div>
                </div>
              </div>
            </div>
            <div style={{position: "absolute", left: "724.51px", width: "35.766px", height: "35.766px", top: "1679.27px"}} data-node-id="3058:22486">
              <div style={{position: "absolute", inset: "-104.4%"}}>
                <img alt="" src={imgFrame34269.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
              </div>
            </div>
            <div style={{position: "absolute", left: "1475.6px", width: "48.642px", height: "48.642px", top: "802.28px"}} data-node-id="3058:22489">
              <div style={{position: "absolute", inset: "-104.4%"}}>
                <img alt="" src={imgFrame34276.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
              </div>
            </div>
            <div style={{position: "absolute", left: "934.82px", width: "65.81px", height: "65.81px", top: "1052.65px"}} data-node-id="3058:22492">
              <div style={{position: "absolute", inset: "-104.4%"}}>
                <img alt="" src={imgFrame34272.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
              </div>
            </div>
            <div style={{position: "absolute", left: "2225.26px", width: "35.766px", height: "35.766px", top: "1101.29px"}} data-node-id="3058:22495">
              <div style={{position: "absolute", inset: "-104.4%"}}>
                <img alt="" src={imgFrame34270.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
              </div>
            </div>
            <div className="fbg__hex fbg__hex--front" style={{position: "absolute", display: "flex", height: "882.571px", alignItems: "center", justifyContent: "center", left: "797.87px", top: "711px", transformStyle: "preserve-3d", width: "861.252px"}} data-node-id="3066:22652">
              <div style={{rotate: "-8deg", flex: "none", transformStyle: "preserve-3d"}}>
                <div style={{height: "784.51px", position: "relative", transform: "translateZ(51.562px) rotateY(-19deg)", width: "759.46px"}} data-name="Vector">
                  <div style={{position: "absolute", inset: "-3.88% -6.97% -9.61% -6.97%"}}>
                    <img alt="" src={imgVector12.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                  </div>
                </div>
              </div>
            </div>
            <div className="fbg__hex fbg__hex--front" style={{position: "absolute", display: "flex", height: "254.842px", alignItems: "center", justifyContent: "center", left: "1520.11px", top: "1264.72px", transformStyle: "preserve-3d", width: "257.521px"}} data-node-id="3066:22653">
              <div style={{flex: "none", rotate: "-62.86deg", transformStyle: "preserve-3d"}}>
                <div style={{height: "193.405px", position: "relative", transform: "translateZ(9.157px) rotateY(-19deg)", width: "187.229px"}} data-name="Vector">
                  <div style={{position: "absolute", inset: "-5.17% -6.97% -9.61% -6.97%"}}>
                    <img alt="" src={imgVector13.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                  </div>
                </div>
              </div>
            </div>
            <div style={{position: "absolute", left: "432.25px", width: "31.632px", height: "31.632px", top: "1194.82px"}} data-node-id="3066:22655">
              <div style={{position: "absolute", inset: "-104.4%"}}>
                <img alt="" src={imgEllipse1.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
              </div>
            </div>
            <div style={{position: "absolute", left: "432.25px", width: "31.632px", height: "31.632px", top: "1194.82px"}} data-node-id="3066:22656">
              <div style={{position: "absolute", inset: "-16%"}}>
                <img alt="" src={imgEllipse2.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
              </div>
            </div>
            <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: "3536.65px", width: "83.1px", height: "83.1px", top: "10225.9px"}} data-node-id="3066:22662">
              <div style={{flex: "none", rotate: "-173.25deg"}}>
                <div style={{position: "relative", width: "74.827px", height: "74.827px"}}>
                  <div style={{position: "absolute", inset: "-16%"}}>
                    <img alt="" src={imgEllipse3.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--about">
        <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: "333.07px", width: "1448.285px", height: "1448.285px", top: "8502.54px"}} data-node-id="3057:22215">
          <div style={{flex: "none", rotate: "-12.24deg"}}>
            <div style={{position: "relative", width: "1217.79px", height: "1217.79px"}}>
              <div style={{position: "absolute", left: 0, width: "1217.79px", height: "1217.79px", top: 0}} data-node-id="3057:22216">
                <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: 0, width: "1217.79px", height: "1217.79px", top: 0}} data-node-id="3057:22217">
                  <div style={{flex: "none", rotate: "20deg"}}>
                    <div style={{position: "relative", width: "950.127px", height: "950.127px"}} data-name="Halftone circle">
                      <img alt="" src={imgHalftoneCircle10.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                    </div>
                  </div>
                </div>
                <div style={{position: "absolute", display: "flex", height: "980.596px", alignItems: "center", justifyContent: "center", left: "144.52px", top: "189.65px", width: "881.666px"}} data-node-id="3057:22220">
                  <div style={{flex: "none", rotate: "20deg"}}>
                    <div style={{height: "809.237px", position: "relative", width: "643.711px"}} data-name="Halftone cross">
                      <img alt="" src={imgHalftoneCross10.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                    </div>
                  </div>
                </div>
              </div>
              <div style={{position: "absolute", left: "386.21px", width: "445.372px", height: "445.372px", top: "386.21px"}} data-node-id="3057:22223" data-name="Orb">
                <div style={{position: "absolute", inset: "-66.67%"}}>
                  <img alt="" src={imgOrb4.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--connect">
        <div style={{position: "absolute", height: "985px", left: "-0.22px", top: "11883.0px", width: "3033px"}} data-node-id="3066:22617">
          <img alt="" src={imgFrame34316.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
        </div>
      </div>
      <div className="fbg__l fbg__l--work">
        <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: "-891.77px", width: "1862.066px", height: "1862.066px", top: "6995.42px"}} data-node-id="3057:22125">
          <div style={{flex: "none", rotate: "-12.24deg"}}>
            <div style={{position: "relative", width: "1565.717px", height: "1565.717px"}}>
              <div style={{position: "absolute", inset: "-19.29% -14.06% 0 0"}}>
                <img alt="" src={imgFrame34302.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--work">
        <div className="fbg__hex fbg__hex--front" style={{position: "absolute", display: "flex", height: "357.358px", alignItems: "center", justifyContent: "center", left: "181.6px", top: "7238.63px", transformStyle: "preserve-3d", width: "363.946px"}} data-node-id="3058:22542">
          <div style={{flex: "none", rotate: "-105.62deg", transformStyle: "preserve-3d"}}>
            <div style={{height: "297.406px", position: "relative", transform: "translateZ(14.08px) rotateY(-19deg)", width: "287.91px"}} data-name="Vector">
              <div style={{position: "absolute", inset: "-10.68% -11.03%"}}>
                <img alt="" src={imgVector14.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--work">
        <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: "225.78px", width: "126.356px", height: "126.356px", top: "8399px"}} data-node-id="3058:22543">
          <div style={{flex: "none", rotate: "-42.76deg"}}>
            <div style={{position: "relative", width: "89.416px", height: "89.416px"}}>
              <div style={{position: "absolute", inset: "-104.4%"}}>
                <img alt="" src={imgFrame34277.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--work">
        <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: "1189.67px", width: "1862.066px", height: "1862.066px", top: "7437.89px"}} data-node-id="3057:22155">
          <div style={{flex: "none", rotate: "-12.24deg"}}>
            <div style={{position: "relative", width: "1565.717px", height: "1565.717px"}}>
              <div style={{position: "absolute", inset: "0 0 0 -1.54%"}}>
                <img alt="" src={imgFrame34305.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--work">
        <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: "210.98px", width: "1862.066px", height: "1862.066px", top: "5152.31px"}} data-node-id="3057:22165">
          <div style={{flex: "none", rotate: "-12.24deg"}}>
            <div style={{position: "relative", width: "1565.717px", height: "1565.717px"}}>
              <div style={{position: "absolute", left: 0, width: "1565.717px", height: "1565.717px", top: 0}} data-node-id="3057:22166">
                <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: 0, width: "1565.717px", height: "1565.717px", top: 0}} data-node-id="3057:22167">
                  <div style={{flex: "none", rotate: "20deg"}}>
                    <div style={{position: "relative", width: "1221.582px", height: "1221.582px"}} data-name="Halftone circle">
                      <img alt="" src={imgHalftoneCircle11.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                    </div>
                  </div>
                </div>
                <div style={{position: "absolute", display: "flex", height: "1260.756px", alignItems: "center", justifyContent: "center", left: "185.81px", top: "243.84px", width: "1133.561px"}} data-node-id="3057:22170">
                  <div style={{flex: "none", rotate: "20deg"}}>
                    <div style={{height: "1040.439px", position: "relative", width: "827.622px"}} data-name="Halftone cross">
                      <img alt="" src={imgHalftoneCross11.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                    </div>
                  </div>
                </div>
              </div>
              <div style={{position: "absolute", left: "496.55px", width: "572.617px", height: "572.617px", top: "496.55px"}} data-node-id="3057:22173" data-name="Orb">
                <div style={{position: "absolute", inset: "-66.67%"}}>
                  <img alt="" src={imgOrb3.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--work">
        <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: "-657.35px", width: "1862.066px", height: "1862.066px", top: "4317.2px"}} data-node-id="3057:22175">
          <div style={{flex: "none", rotate: "-12.24deg"}}>
            <div style={{position: "relative", width: "1565.717px", height: "1565.717px"}}>
              <img alt="" src={imgFrame34307.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--work">
        <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: "1593.07px", width: "1862.066px", height: "1862.066px", top: "2698.74px"}} data-node-id="3057:22185">
          <div style={{flex: "none", rotate: "-12.24deg"}}>
            <div style={{position: "relative", width: "1565.717px", height: "1565.717px"}}>
              <div style={{position: "absolute", left: 0, width: "1565.717px", height: "1565.717px", top: 0}} data-node-id="3057:22186">
                <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: 0, width: "1565.717px", height: "1565.717px", top: 0}} data-node-id="3057:22187">
                  <div style={{flex: "none", rotate: "20deg"}}>
                    <div style={{position: "relative", width: "1221.582px", height: "1221.582px"}} data-name="Halftone circle">
                      <img alt="" src={imgHalftoneCircle12.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                    </div>
                  </div>
                </div>
                <div style={{position: "absolute", display: "flex", height: "1260.756px", alignItems: "center", justifyContent: "center", left: "185.81px", top: "243.84px", width: "1133.561px"}} data-node-id="3057:22190">
                  <div style={{flex: "none", rotate: "20deg"}}>
                    <div style={{height: "1040.439px", position: "relative", width: "827.622px"}} data-name="Halftone cross">
                      <img alt="" src={imgHalftoneCross12.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                    </div>
                  </div>
                </div>
              </div>
              <div style={{position: "absolute", left: "496.55px", width: "572.617px", height: "572.617px", top: "496.55px"}} data-node-id="3057:22193" data-name="Orb">
                <div style={{position: "absolute", inset: "-66.67%"}}>
                  <img alt="" src={imgOrb3.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--work">
        <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: "-730.6px", width: "1448.285px", height: "1448.285px", top: "2594.23px"}} data-node-id="3057:22195">
          <div style={{flex: "none", rotate: "-12.24deg"}}>
            <div style={{position: "relative", width: "1217.79px", height: "1217.79px"}}>
              <div style={{position: "absolute", left: 0, width: "1217.79px", height: "1217.79px", top: 0}} data-node-id="3057:22196">
                <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: 0, width: "1217.79px", height: "1217.79px", top: 0}} data-node-id="3057:22197">
                  <div style={{flex: "none", rotate: "20deg"}}>
                    <div style={{position: "relative", width: "950.127px", height: "950.127px"}} data-name="Halftone circle">
                      <img alt="" src={imgHalftoneCircle13.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                    </div>
                  </div>
                </div>
                <div style={{position: "absolute", display: "flex", height: "980.596px", alignItems: "center", justifyContent: "center", left: "144.52px", top: "189.65px", width: "881.666px"}} data-node-id="3057:22200">
                  <div style={{flex: "none", rotate: "20deg"}}>
                    <div style={{height: "809.237px", position: "relative", width: "643.711px"}} data-name="Halftone cross">
                      <img alt="" src={imgHalftoneCross13.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                    </div>
                  </div>
                </div>
              </div>
              <div style={{position: "absolute", left: "386.21px", width: "445.372px", height: "445.372px", top: "386.21px"}} data-node-id="3057:22203" data-name="Orb">
                <div style={{position: "absolute", inset: "-66.67%"}}>
                  <img alt="" src={imgOrb4.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--work">
        <div style={{position: "absolute", height: "1225.358px", left: "1393.78px", top: "8607px", transformStyle: "preserve-3d", width: "959.387px"}} data-node-id="3061:22613">
          <div className="fbg__hex fbg__hex--front" style={{position: "absolute", display: "flex", height: "738.206px", alignItems: "center", justifyContent: "center", left: 0, top: 0, transformStyle: "preserve-3d", width: "762.555px"}} data-node-id="3061:22602">
            <div style={{rotate: "-90deg", flex: "none", transformStyle: "preserve-3d"}}>
              <div style={{height: "762.555px", position: "relative", transform: "translateZ(63.706px) rotateY(-19deg)", width: "738.206px"}} data-name="Vector">
                <div style={{position: "absolute", inset: "-3.88% -6.97% -9.61% -6.97%"}}>
                  <img alt="" src={imgVector15.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
          <div className="fbg__hex fbg__hex--front" style={{position: "absolute", display: "flex", height: "532.546px", alignItems: "center", justifyContent: "center", left: "193.34px", top: "692.81px", transformStyle: "preserve-3d", width: "537.549px"}} data-node-id="3061:22603">
            <div style={{scale: "1 -1", flex: "none", rotate: "-61.07deg", transformStyle: "preserve-3d"}}>
              <div style={{height: "400.116px", position: "relative", transform: "translateZ(120.821px) rotateY(-19deg)", width: "387.34px"}} data-name="Vector">
                <div style={{position: "absolute", inset: "-3.88% -6.97% -9.61% -6.97%"}}>
                  <img alt="" src={imgVector16.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
          <div style={{position: "absolute", left: "763.11px", width: "91.545px", height: "91.545px", top: "739.68px"}} data-node-id="3061:22605">
            <div style={{position: "absolute", inset: "-104.4%"}}>
              <img alt="" src={imgFrame34271.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
            </div>
          </div>
          <div style={{position: "absolute", left: "594.68px", width: "91.545px", height: "91.545px", top: "104px"}} data-node-id="3061:22608">
            <div style={{position: "absolute", inset: "-104.4%"}}>
              <img alt="" src={imgFrame34275.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--work">
        <div className="fbg__hex fbg__hex--front" style={{position: "absolute", display: "flex", height: "468.867px", alignItems: "center", justifyContent: "center", left: "2263.78px", top: "3488px", transformStyle: "preserve-3d", width: "484.333px"}} data-node-id="3066:22614">
          <div style={{rotate: "-90deg", flex: "none", transformStyle: "preserve-3d"}}>
            <div style={{height: "484.333px", position: "relative", transform: "translateZ(150.546px) rotateY(-19deg)", width: "468.867px"}} data-name="Vector">
              <div style={{position: "absolute", inset: "-3.88% -6.97% -9.61% -6.97%"}}>
                <img alt="" src={imgVector17.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--about">
        <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: "-599.22px", width: "1862.066px", height: "1862.066px", top: "10347.0px"}} data-node-id="3066:22620">
          <div style={{flex: "none", rotate: "-12.24deg"}}>
            <div style={{position: "relative", width: "1565.717px", height: "1565.717px"}}>
              <img alt="" src={imgFrame34295.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--about">
        <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: "-164.2199999999999px", width: "2151.383px", height: "2151.383px", top: "10058.0px"}} data-node-id="3066:22628">
          <div style={{flex: "none", rotate: "-31.31deg"}}>
            <div style={{position: "relative", width: "1565.717px", height: "1565.717px"}}>
              <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: 0, width: "1565.717px", height: "1565.717px", top: 0}} data-node-id="3066:22629">
                <div style={{flex: "none", rotate: "20deg"}}>
                  <div style={{position: "relative", width: "1221.582px", height: "1221.582px"}} data-name="Halftone circle">
                    <img alt="" src={imgHalftoneCircle14.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                  </div>
                </div>
              </div>
              <div style={{position: "absolute", display: "flex", height: "1260.756px", alignItems: "center", justifyContent: "center", left: "185.81px", top: "243.84px", width: "1133.561px"}} data-node-id="3066:22632">
                <div style={{flex: "none", rotate: "20deg"}}>
                  <div style={{height: "1040.439px", position: "relative", width: "827.622px"}} data-name="Halftone cross">
                    <img alt="" src={imgHalftoneCross14.src} style={{position: "absolute", display: "block", inset: 0, maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                  </div>
                </div>
              </div>
              <div style={{position: "absolute", left: "784.97px", width: "1565.717px", height: "1565.717px", top: "-1.21px"}} data-node-id="3066:22636">
                <div style={{position: "absolute", inset: "0 -59.17% -25.86% 0"}}>
                  <img alt="" src={imgFrame34297.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                </div>
              </div>
              <div className="fbg__hex fbg__hex--front" style={{position: "absolute", display: "flex", height: "482.993px", alignItems: "center", justifyContent: "center", left: "1142.55px", top: "1088.24px", transformStyle: "preserve-3d", width: "497.487px"}} data-node-id="3058:22515">
                <div style={{scale: "1 -1", flex: "none", rotate: "92.66deg", transformStyle: "preserve-3d"}}>
                  <div style={{height: "476.586px", position: "relative", transform: "translateZ(104.494px) rotateY(-19deg)", width: "461.368px"}} data-name="Vector">
                    <div style={{position: "absolute", inset: "-3.88% -6.97% -9.61% -6.97%"}}>
                      <img alt="" src={imgVector18.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--ribbon">
        <div style={{position: "absolute", display: "flex", height: "10013.213px", alignItems: "center", justifyContent: "center", left: "-926.41px", top: "1699.4px", width: "4366.689px"}} data-node-id="3061:22596">
          <div style={{flex: "none", rotate: "89.5deg"}}>
            <div style={{height: "4280.352px", position: "relative", width: "9976.477px"}}>
              <div style={{position: "absolute", inset: "-27.42% -7.26% -16.68% -6.33%"}}>
                <img alt="" src={imgLine13.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--ribbon">
        <div style={{position: "absolute", display: "flex", height: "10013.213px", alignItems: "center", justifyContent: "center", left: "-926.41px", top: "1699.4px", width: "4366.689px"}} data-node-id="3061:22600">
          <div style={{flex: "none", rotate: "89.5deg"}}>
            <div style={{height: "4280.352px", position: "relative", width: "9976.477px"}}>
              <div style={{position: "absolute", inset: "-13.88% -3.26% -7.44% -2.67%"}}>
                <img alt="" src={imgLine15.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--ribbon">
        <div style={{position: "absolute", display: "flex", height: "10389.248px", alignItems: "center", justifyContent: "center", left: "-926.41px", top: "1698.88px", width: "4429.69px"}} data-node-id="3061:22598">
          <div style={{flex: "none", rotate: "89.5deg"}}>
            <div style={{height: "4340.1px", position: "relative", width: "10352.008px"}}>
              <div style={{position: "absolute", inset: "-10.71% -0.92% -1.71% -0.19%"}}>
                <img alt="" src={imgLine14.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--connect">
        <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: "4347.360000000001px", width: "83.1px", height: "83.1px", top: "12728.330000000002px"}} data-node-id="3066:22661">
          <div style={{flex: "none", rotate: "-173.25deg"}}>
            <div style={{position: "relative", width: "74.827px", height: "74.827px"}}>
              <div style={{position: "absolute", inset: "-104.4%"}}>
                <img alt="" src={imgEllipse4.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--about">
        <div className="fbg__hex fbg__hex--front" style={{position: "absolute", display: "flex", height: "346.158px", alignItems: "center", justifyContent: "center", left: "2569.78px", top: "10580.0px", transformStyle: "preserve-3d", width: "355.129px"}} data-node-id="3066:22659">
          <div style={{flex: "none", rotate: "96.75deg", transformStyle: "preserve-3d"}}>
            <div style={{height: "320.859px", position: "relative", transform: "translateZ(99.733px) rotateY(-19deg)", width: "310.613px"}} data-name="Vector">
              <div style={{position: "absolute", inset: "-3.88% -6.97% -9.61% -6.97%"}}>
                <img alt="" src={imgVector19.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--about">
        <div className="fbg__hex fbg__hex--front" style={{position: "absolute", display: "flex", height: "505.985px", alignItems: "center", justifyContent: "center", left: "2385.78px", top: "10917.0px", transformStyle: "preserve-3d", width: "491.805px"}} data-node-id="3058:22501">
          <div style={{scale: "1 -1", flex: "none", rotate: "3.78deg", transformStyle: "preserve-3d"}}>
            <div style={{height: "476.586px", position: "relative", transform: "translateZ(104.494px) rotateY(-19deg)", width: "461.368px"}} data-name="Vector">
              <div style={{position: "absolute", inset: "-3.88% -6.97% -9.61% -6.97%"}}>
                <img alt="" src={imgVector20.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--connect">
        <div style={{position: "absolute", left: "2502.78px", width: "91.545px", height: "91.545px", top: "11343.0px"}} data-node-id="3066:22645">
          <div style={{position: "absolute", inset: "-16%"}}>
            <img alt="" src={imgEllipse5.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--work">
        <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: "998.78px", width: "1448.285px", height: "1448.285px", top: "4078px"}} data-node-id="3057:22205">
          <div style={{flex: "none", rotate: "-12.24deg"}}>
            <div style={{position: "relative", width: "1217.79px", height: "1217.79px"}}>
              <div style={{position: "absolute", inset: "-3.55% 0 0 0"}}>
                <img alt="" src={imgFrame34310.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--work">
        <div className="fbg__hex fbg__hex--front" style={{position: "absolute", display: "flex", height: "920.907px", alignItems: "center", justifyContent: "center", left: "915.78px", top: "7820.37px", transformStyle: "preserve-3d", width: "937.538px"}} data-node-id="3060:22564">
          <div style={{scale: "1 -1", flex: "none", rotate: "-73.88deg", transformStyle: "preserve-3d"}}>
            <div style={{height: "762.555px", position: "relative", transform: "translateZ(63.706px) rotateY(-19deg)", width: "738.206px"}} data-name="Vector">
              <div style={{position: "absolute", inset: "-3.88% -6.97% -9.61% -6.97%"}}>
                <img alt="" src={imgVector21.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--work">
        <div className="fbg__hex fbg__hex--front" style={{position: "absolute", display: "flex", height: "458.532px", alignItems: "center", justifyContent: "center", left: "1495.32px", top: "8261.18px", transformStyle: "preserve-3d", width: "466.578px"}} data-node-id="3060:22565">
          <div style={{flex: "none", rotate: "73.19deg", transformStyle: "preserve-3d"}}>
            <div style={{height: "377.13px", position: "relative", transform: "translateZ(2.968px) rotateY(-19deg)", width: "365.088px"}} data-name="Vector">
              <div style={{position: "absolute", inset: "-3.88% -6.97% -9.61% -6.97%"}}>
                <img alt="" src={imgVector22.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--work">
        <div className="fbg__hex fbg__hex--front" style={{position: "absolute", display: "flex", height: "826.861px", alignItems: "center", justifyContent: "center", left: "2378.4px", top: "2997.58px", transformStyle: "preserve-3d", width: "854.134px"}} data-node-id="3058:22474">
          <div style={{flex: "none", rotate: "90deg", transformStyle: "preserve-3d"}}>
            <div style={{height: "854.134px", position: "relative", transform: "rotateY(-19deg)", width: "826.861px"}} data-name="Vector">
              <div style={{position: "absolute", inset: "-3.88% -6.97% -9.61% -6.97%"}}>
                <img alt="" src={imgVector23.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--work">
        <div style={{position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", left: "1215.19px", width: "51.667px", height: "51.667px", top: "8812.52px"}} data-node-id="3060:22566">
          <div style={{flex: "none", rotate: "41.12deg"}}>
            <div style={{position: "relative", width: "36.618px", height: "36.618px"}}>
              <div style={{position: "absolute", inset: "-104.4%"}}>
                <img alt="" src={imgFrame34273.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fbg__l fbg__l--work">
        <div className="fbg__hex fbg__hex--front" style={{position: "absolute", display: "flex", height: "1687.731px", alignItems: "center", justifyContent: "center", left: "2059.98px", top: "8417px", transformStyle: "preserve-3d", width: "1676.25px"}} data-node-id="3060:22563">
          <div style={{flex: "none", rotate: "33.12deg", transformStyle: "preserve-3d"}}>
            <div style={{height: "1235.097px", position: "relative", transform: "translateZ(81.177px) rotateY(-19deg)", width: "1195.66px"}} data-name="Vector">
              <div style={{position: "absolute", inset: "-3.88% -6.97% -9.61% -6.97%"}}>
                <img alt="" src={imgVector24.src} style={{display: "block", maxWidth: "none", width: "100%", height: "100%"}} decoding="async" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
