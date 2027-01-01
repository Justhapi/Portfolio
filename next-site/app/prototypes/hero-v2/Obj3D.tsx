"use client";
/* PROTOTYPE — the page's text boxes, the Work side-panel visual and the toolkit icons as whole
   3D objects (three.js), manhua style. Each element is copied into a texture (its fill, border,
   text and pictures, read from the live page), put on the front of a slab the element's size,
   and the slab gets screentoned cel-shaded sides and an ink outline. The objects turn toward
   the pointer and bob slightly, so the whole element reads as a solid thing, not just its edge.

   The HTML stays where it is (same place, same clicks and hovers, same text for screen readers):
   only its paint is hidden while its 3D copy is drawn over it. Entrance fades and the side panel's
   idea state carry over (opacity is read from the page; the panel's texture is redrawn when its
   state changes).

   Kept light: three.js loads only in this view; no model files (each slab is a few hundred
   triangles); one sticky canvas at ≤1.5× pixel ratio; frames are skipped when none of the objects
   is on screen; textures are drawn once (again only on resize or a state change). Phones and
   reduced motion keep the flat page. */
import { useEffect, useRef } from "react";

type Mode = "box" | "art" | "icon";
const GROUPS: [string, Mode, number][] = [
  [".ph-yellow, .mh-cap, #ph-about .ph-blue, #ph-about .ph-salmon", "box", 18], // header + about text boxes
  [".ph-tk .ph-tools__list li img, .ph-tk li img", "icon", 10],                  // toolkit icons
];
const INK = 0x2e2a4f;
const TILT = 0.32;   // radians the objects can turn toward the pointer
const DPR_TEX = 2;   // texture resolution, so text stays crisp when tilted

export default function Obj3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current; const root = canvas?.parentElement?.parentElement;
    if (!canvas || !root) return;
    if (innerWidth < 768 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let disposed = false; let cleanup = () => {};
    (async () => {
      const THREE = await import("three");
      await document.fonts?.ready;
      if (disposed) return;
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 10, 8000);
      const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(-0.8, 1, 0.7);
      scene.add(sun, new THREE.AmbientLight(0xffffff, 0.8));
      const ramp = new THREE.DataTexture(new Uint8Array([120, 120, 120, 255, 200, 200, 200, 255, 255, 255, 255, 255]), 3, 1);
      ramp.minFilter = ramp.magFilter = THREE.NearestFilter; ramp.needsUpdate = true;
      const lineMat = new THREE.LineBasicMaterial({ color: INK, transparent: true });
      const toned = (color: number | string) => {
        const m = new THREE.MeshToonMaterial({ color, gradientMap: ramp, transparent: true });
        m.onBeforeCompile = (sh) => { // screentone dots in the darker cel bands
          sh.uniforms.uCell = { value: 4.5 * renderer.getPixelRatio() };
          sh.uniforms.uInk = { value: new THREE.Color(INK) };
          sh.fragmentShader = "uniform float uCell; uniform vec3 uInk;\n" + sh.fragmentShader.replace("#include <dithering_fragment>", `
            float lum = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
            vec2 g = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / uCell;
            float rad = clamp((0.8 - lum) * 1.7, 0.0, 0.44);
            float d = 1.0 - smoothstep(rad - 0.06, rad + 0.06, length(fract(g) - 0.5));
            gl_FragColor.rgb = mix(gl_FragColor.rgb, uInk, d * 0.55);
            #include <dithering_fragment>`);
        };
        return m;
      };

      // ── copy an element into a canvas (fill, border, descendant fills, pictures, text) ──
      const imgCache = new Map<string, HTMLImageElement>();
      const pic = (src: string) => { let im = imgCache.get(src); if (!im) { im = new Image(); im.src = src; imgCache.set(src, im); } return im; };
      const rrect = (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
        r = Math.max(0, Math.min(r, w / 2, h / 2)); c.beginPath(); c.roundRect(x, y, w, h, r);
      };
      const clear = (v: string) => !v || v === "transparent" || /rgba\(.*,\s*0\)$/.test(v);
      // state opacity only (which drawing layer is showing); entrance fades are left out so a copy made
      // before its section is revealed still has its pictures
      const STATE = ".ph-process__layer, .ph-sheet, .ph-process__bg, img";
      const alphaWithin = (n: Element, el: Element, mode: Mode) => { let a = 1; for (let e: Element | null = n; e && e !== el; e = e.parentElement) if (mode !== "art" || e.matches(STATE)) a *= parseFloat(getComputedStyle(e).opacity); return a; };
      const capture = (el: HTMLElement, mode: Mode) => {
        el.removeAttribute("data-o3d"); // paint the real thing for a moment (no frame is drawn in between)
        // the drawing's pop-up entrance may still be running: read it at its resting place
        const art = mode === "art" ? el.querySelector<HTMLElement>(".ph-process__art") : null;
        const artPrev = art ? [art.style.animation, art.style.translate] : null;
        if (art) { art.style.animation = "none"; art.style.translate = "0 0"; }
        const R = el.getBoundingClientRect(), cs = getComputedStyle(el);
        const s = R.width / (el.offsetWidth || R.width);
        const cv = document.createElement("canvas");
        cv.width = Math.max(2, Math.round(R.width * DPR_TEX)); cv.height = Math.max(2, Math.round(R.height * DPR_TEX));
        const c = cv.getContext("2d")!; c.scale(DPR_TEX, DPR_TEX);
        const rad = (parseFloat(cs.borderTopLeftRadius) || 0) * s;
        let pending = false;
        const E = mode === "art" ? 64 * s : 0, L = mode === "art" ? 60 * s : 0; // the drawing may hang below and past the panel's sides
        const fig = mode === "art" ? document.createElement("canvas") : null;
        const f = fig?.getContext("2d") ?? null;
        if (fig && f) { fig.width = Math.round((R.width + 2 * L) * DPR_TEX); fig.height = Math.round((R.height + E) * DPR_TEX); f.scale(DPR_TEX, DPR_TEX); f.translate(L, 0); }
        if (mode === "icon") {
          rrect(c, 0, 0, R.width, R.height, R.width * 0.22); c.fillStyle = "#F6F5FF"; c.fill();
          const im = el as HTMLImageElement;
          if (im.complete && im.naturalWidth) c.drawImage(im, R.width * 0.08, R.height * 0.08, R.width * 0.84, R.height * 0.84); else pending = true;
        } else {
          rrect(c, 0, 0, R.width, R.height, rad); c.fillStyle = clear(cs.backgroundColor) ? "#ffffff" : cs.backgroundColor; c.fill();
          for (const n of el.querySelectorAll<HTMLElement>("*")) {
            if (mode === "art" && n.closest(".ph-tk, .ph-think")) continue; // toolkit + thought bubbles stay their own things
            if (mode === "art" && n instanceof HTMLImageElement && !el.querySelector(".ph-process[data-in]")) continue; // the drawing pops up on reveal: copy it once it has
            const ns = getComputedStyle(n); if (ns.display === "none") continue; // (visibility is left out: entrance reveals hide sections until they scroll in)
            const a = alphaWithin(n, el, mode); if (a < 0.02) continue;
            const r = n.getBoundingClientRect(); if (!r.width || !r.height) continue;
            const x = r.left - R.left, y = r.top - R.top;
            c.save(); c.globalAlpha = a;
            const clipEl = n.closest(".ph-sheet") as HTMLElement | null; // cropped drawing sheets
            if (clipEl && el.contains(clipEl) && clipEl !== n) { const q = clipEl.getBoundingClientRect(); c.beginPath(); c.rect(q.left - R.left, q.top - R.top, q.width, q.height); c.clip(); }
            if (!clear(ns.backgroundColor)) { rrect(c, x, y, r.width, r.height, (parseFloat(ns.borderTopLeftRadius) || 0) * s); c.fillStyle = ns.backgroundColor; c.fill(); }
            const bgi = /url\("?([^")]+)"?\)/.exec(ns.backgroundImage)?.[1];
            if (bgi && mode === "art") { const im = pic(bgi); if (im.complete && im.naturalWidth) { const h = r.width * (im.naturalHeight / im.naturalWidth); c.drawImage(im, x, y + r.height - h, r.width, h); } else { pending = true; im.addEventListener("load", () => refresh(el), { once: true }); } }
            if (n instanceof HTMLImageElement) {
              const dc = f ?? c; // art: pictures go on the pop-out layer
              if (f) { f.save(); f.globalAlpha = a; if (clipEl && el.contains(clipEl)) { const q = clipEl.getBoundingClientRect(); f.beginPath(); f.rect(q.left - R.left, q.top - R.top, q.width, q.height); f.clip(); } }
              if (n.complete && n.naturalWidth) dc.drawImage(n, x, y, r.width, r.height); else { pending = true; n.addEventListener("load", () => refresh(el), { once: true }); }
              if (f) f.restore();
            }
            c.restore();
          }
          if (mode === "box") { // text, word by word where the page put it
            const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
            const range = document.createRange();
            for (let t = walk.nextNode() as Text | null; t; t = walk.nextNode() as Text | null) {
              const ps = getComputedStyle(t.parentElement!); if (ps.display === "none") continue;
              c.font = `${ps.fontStyle} ${ps.fontWeight} ${parseFloat(ps.fontSize) * s}px ${ps.fontFamily}`;
              c.fillStyle = ps.color; c.textBaseline = "middle";
              const re = /\S+/g; let m: RegExpExecArray | null;
              while ((m = re.exec(t.data))) {
                range.setStart(t, m.index); range.setEnd(t, m.index + m[0].length);
                const q = range.getClientRects()[0]; if (!q) continue;
                c.fillText(m[0], q.left - R.left, q.top - R.top + q.height / 2);
              }
            }
          }
          if (parseFloat(cs.borderTopWidth) > 0) { const bw = parseFloat(cs.borderTopWidth) * s; rrect(c, bw / 2, bw / 2, R.width - bw, R.height - bw, rad - bw / 2); c.lineWidth = bw; c.strokeStyle = cs.borderTopColor; c.stroke(); }
        }
        if (art && artPrev) { art.style.animation = artPrev[0]; art.style.translate = artPrev[1]; }
        el.setAttribute("data-o3d", mode);
        return { cv, fig, E, L, w: R.width, h: R.height, rad: mode === "icon" ? R.width * 0.22 : rad, side: cs.backgroundColor, pending };
      };

      // ── one slab per element ──
      type Obj = { el: HTMLElement; mode: Mode; depth: number; key: string; group: InstanceType<typeof THREE.Group>; tex: InstanceType<typeof THREE.CanvasTexture>; mats: { cap: InstanceType<typeof THREE.MeshBasicMaterial>; side: InstanceType<typeof THREE.MeshToonMaterial> }; seed: number; dispose: () => void };
      const objs = new Map<HTMLElement, Obj>();
      const build = (el: HTMLElement, mode: Mode, depth: number, i: number): Obj => {
        const cap = capture(el, mode);
        const hw = cap.w / 2, hh = cap.h / 2;
        const rr = Math.min(cap.rad, hw, hh), s = new THREE.Shape();
        s.moveTo(-hw + rr, -hh); s.lineTo(hw - rr, -hh); s.quadraticCurveTo(hw, -hh, hw, -hh + rr);
        s.lineTo(hw, hh - rr); s.quadraticCurveTo(hw, hh, hw - rr, hh); s.lineTo(-hw + rr, hh);
        s.quadraticCurveTo(-hw, hh, -hw, hh - rr); s.lineTo(-hw, -hh + rr); s.quadraticCurveTo(-hw, -hh, -hw + rr, -hh);
        const geo = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 5 });
        geo.translate(0, 0, -depth); // front face on the page plane
        const tex = new THREE.CanvasTexture(cap.cv); tex.colorSpace = THREE.SRGBColorSpace;
        tex.repeat.set(1 / cap.w, 1 / cap.h); tex.offset.set(0.5, 0.5); tex.anisotropy = 4;
        const capMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true });
        const sc = new THREE.Color(); try { sc.setStyle(cap.side); } catch { sc.set(0xb9b3ff); }
        if (mode === "icon" || sc.getHSL({ h: 0, s: 0, l: 0 }).l > 0.93) sc.set(0xb9b3ff); // white boxes get periwinkle sides
        const side = toned(sc.multiplyScalar(0.82).getHex());
        const edges = new THREE.EdgesGeometry(geo, 25);
        const group = new THREE.Group();
        group.add(new THREE.Mesh(geo, [capMat, side]), new THREE.LineSegments(edges, lineMat));
        let figTex: InstanceType<typeof THREE.CanvasTexture> | null = null, figMat: InstanceType<typeof THREE.MeshBasicMaterial> | null = null, figGeo: InstanceType<typeof THREE.PlaneGeometry> | null = null;
        if (cap.fig) { // the character layer floats in front of the panel (manhua panel depth)
          figTex = new THREE.CanvasTexture(cap.fig); figTex.colorSpace = THREE.SRGBColorSpace;
          figMat = new THREE.MeshBasicMaterial({ map: figTex, transparent: true, depthWrite: false });
          figGeo = new THREE.PlaneGeometry(cap.w + 2 * cap.L, cap.h + cap.E);
          const plane = new THREE.Mesh(figGeo, figMat); plane.position.set(0, -cap.E / 2, 16); plane.renderOrder = 2;
          group.add(plane);
        }
        group.userData.w = cap.w;
        scene.add(group);
        requestAnimationFrame(() => { tex.needsUpdate = true; if (figTex) figTex.needsUpdate = true; dirty = true; }); // re-upload once the canvas is final
        return { el, mode, depth, key: `${Math.round(cap.w)}x${Math.round(cap.h)}`, group, tex, mats: { cap: capMat, side }, seed: i * 1.37,
          dispose: () => { scene.remove(group); geo.dispose(); edges.dispose(); tex.dispose(); capMat.dispose(); side.dispose(); figTex?.dispose(); figMat?.dispose(); figGeo?.dispose(); } };
      };
      const refresh = (el: HTMLElement) => { const o = objs.get(el); if (!o || disposed) return; o.dispose(); objs.set(el, build(el, o.mode, o.depth, o.seed / 1.37)); dirty = true; };

      let W = 0, H = 0, dirty = true;
      const size = async () => {
        W = canvas.clientWidth || innerWidth; H = innerHeight;
        renderer.setSize(W, H, false);
        camera.aspect = W / H; camera.position.set(0, 0, (H / 2) / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))); // page plane at 1:1
        camera.updateProjectionMatrix();
        for (const [el, o] of objs) { o.dispose(); objs.delete(el); el.removeAttribute("data-o3d"); }
        const todo: [HTMLElement, Mode, number][] = [];
        for (const [sel, mode, depth] of GROUPS) for (const el of root.querySelectorAll<HTMLElement>(sel)) {
          if (el.closest(".w3d") || !el.getBoundingClientRect().width) continue;
          todo.push([el, mode, depth]);
        }
        // pictures inside the copies must be loaded first (some are lazy and still off screen)
        const pics = todo.flatMap(([el]) => el instanceof HTMLImageElement ? [el] : [...el.querySelectorAll("img")]);
        pics.forEach((im) => { im.loading = "eager"; });
        await Promise.all(pics.map((im) => im.decode().catch(() => {})));
        if (disposed) return;
        todo.forEach(([el, mode, depth], i) => objs.set(el, build(el, mode, depth, i)));
        clearRasters(); // rebuilt on demand as they come near the screen
        dirty = true;
      };

      const ptr = { x: 0.5, y: 0.5 };
      const onMove = (e: PointerEvent) => { ptr.x = e.clientX / innerWidth; ptr.y = e.clientY / innerHeight; };
      addEventListener("pointermove", onMove, { passive: true });
      // the side panel's idea state swaps its art: redraw that texture when it changes
      const proj = root.querySelector(".ph-projects");
      const mo = new MutationObserver(() => { for (const o of objs.values()) if (o.mode === "art") { refresh(o.el); window.setTimeout(() => refresh(o.el), 360); window.setTimeout(() => refresh(o.el), 720); } });
      if (proj) mo.observe(proj, { attributes: true, attributeFilter: ["data-idea"] });
      const proc = root.querySelector(".ph-process"); // its reveal (data-in) brings the drawing in
      if (proc) mo.observe(proc, { attributes: true, attributeFilter: ["data-in"] });

      // ── whole-element copies for shapes the box copier can't draw (SVG bubbles, notes, folders,
      // stickers, frames): the element is rendered by the browser itself into an image (its styles,
      // fonts and pictures written inline, inside an SVG foreignObject), its outline is traced from
      // the picture's alpha, and that outline is extruded into the body behind the picture.
      type Ras = { el: HTMLElement; group: InstanceType<typeof THREE.Group>; mats: InstanceType<typeof THREE.Material>[]; w: number; h: number; tilt: boolean; seed: number; dispose: () => void };
      const rasters = new Map<HTMLElement, Ras | "pending" | "failed">();
      const RPAD = 26;
      const fontCache = new Map<string, Promise<string>>();
      const toData = (url: string) => fetch(url).then((r) => r.blob()).then((bl) => new Promise<string>((res) => { const fr = new FileReader(); fr.onload = () => res(String(fr.result)); fr.readAsDataURL(bl); }));
      const fontFaces = async (families: Set<string>) => {
        let css = "";
        for (const ss of [...document.styleSheets]) {
          let rules: CSSRuleList; try { rules = ss.cssRules; } catch { continue; }
          for (const r of [...rules]) {
            if (!(r instanceof CSSFontFaceRule)) continue;
            const fam = r.style.getPropertyValue("font-family").replace(/["']/g, "").trim();
            if (!families.has(fam)) continue;
            let t = r.cssText;
            for (const m of [...t.matchAll(/url\("?([^")]+)"?\)/g)]) {
              const abs = new URL(m[1], ss.href || location.href).href;
              if (!fontCache.has(abs)) fontCache.set(abs, toData(abs).catch(() => ""));
              t = t.replace(m[0], `url("${await fontCache.get(abs)}")`);
            }
            css += t + "\n";
          }
        }
        return css;
      };
      const inlineStyle = (src: Element, dst: Element) => {
        const cs = getComputedStyle(src); let txt = "";
        for (let i = 0; i < cs.length; i++) { const k = cs[i]; txt += `${k}:${cs.getPropertyValue(k)};`; }
        (dst as HTMLElement).setAttribute("style", txt);
        for (const pseudo of ["::before", "::after"] as const) { // pseudo-elements become real spans
          const ps = getComputedStyle(src, pseudo); const content = ps.content;
          if (!content || content === "none" || content === "normal") continue;
          const span = document.createElement("span"); let pt = "";
          for (let i = 0; i < ps.length; i++) { const k = ps[i]; pt += `${k}:${ps.getPropertyValue(k)};`; }
          span.setAttribute("style", pt); span.textContent = /^["'](.*)["']$/.exec(content)?.[1] ?? "";
          if (pseudo === "::before") dst.insertBefore(span, dst.firstChild); else dst.appendChild(span);
        }
      };
      const rasterize = async (el: HTMLElement) => {
        const w = el.offsetWidth, h = el.offsetHeight;
        const clone = el.cloneNode(true) as HTMLElement;
        const src = [el, ...el.querySelectorAll("*")], dst = [clone, ...clone.querySelectorAll("*")];
        const families = new Set<string>();
        src.forEach((n, i) => { inlineStyle(n, dst[i]); getComputedStyle(n).fontFamily.split(",").forEach((f) => families.add(f.replace(/["']/g, "").trim())); });
        // the element itself sits at rest: no position, transform, entrance or hidden state
        clone.style.cssText += ";position:relative;left:0;top:0;right:auto;bottom:auto;inset:auto;margin:0;transform:none;translate:none;rotate:none;scale:none;animation:none;transition:none;opacity:1;filter:none;clip-path:none;";
        clone.removeAttribute("data-o3d");
        await Promise.all(src.map(async (n, i) => {
          if (n instanceof HTMLCanvasElement) { try { const im = document.createElement("img"); im.src = n.toDataURL(); im.setAttribute("style", (dst[i] as HTMLElement).getAttribute("style") || ""); dst[i].replaceWith(im); } catch { /* blank */ } }
          if (n instanceof HTMLImageElement && (n.currentSrc || n.src)) { try { await n.decode().catch(() => {}); (dst[i] as HTMLImageElement).src = await toData(n.currentSrc || n.src); (dst[i] as HTMLImageElement).removeAttribute("srcset"); } catch { /* keep */ } }
        }));
        const fonts = await fontFaces(families);
        const W2 = w + RPAD * 2, H2 = h + RPAD * 2;
        const html = new XMLSerializer().serializeToString(clone);
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W2}" height="${H2}"><style>${fonts}</style><foreignObject x="0" y="0" width="${W2}" height="${H2}"><div xmlns="http://www.w3.org/1999/xhtml" style="padding:${RPAD}px;width:${w}px;height:${h}px;box-sizing:content-box">${html}</div></foreignObject></svg>`;
        const img = new Image(); img.decoding = "sync";
        img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
        await img.decode();
        // Chrome can hand over the foreignObject picture before its inner (data-URL) images have painted: give them a beat
        await new Promise((res) => setTimeout(res, 120));
        const cv = document.createElement("canvas"); cv.width = Math.round(W2 * DPR_TEX); cv.height = Math.round(H2 * DPR_TEX);
        const c = cv.getContext("2d", { willReadFrequently: true })!; c.drawImage(img, 0, 0, cv.width, cv.height);
        return { cv, w, h, W2, H2 };
      };
      // outline of the picture: Moore-neighbour trace of the alpha mask on a 3px grid, then simplified
      const outline = (cv: HTMLCanvasElement, W2: number, H2: number) => {
        const g = 3, gw = Math.ceil(W2 / g), gh = Math.ceil(H2 / g);
        const sm = document.createElement("canvas"); sm.width = gw; sm.height = gh;
        const sc = sm.getContext("2d", { willReadFrequently: true })!; sc.drawImage(cv, 0, 0, gw, gh);
        const d = sc.getImageData(0, 0, gw, gh).data;
        const on = (x: number, y: number) => x >= 0 && y >= 0 && x < gw && y < gh && d[(y * gw + x) * 4 + 3] > 60;
        let r = 0, g2 = 0, b2 = 0, n = 0;
        for (let i = 0; i < gw * gh; i++) if (d[i * 4 + 3] > 200) { r += d[i * 4]; g2 += d[i * 4 + 1]; b2 += d[i * 4 + 2]; n++; }
        let sx = -1, sy = -1;
        for (let y = 0; y < gh && sx < 0; y++) for (let x = 0; x < gw; x++) if (on(x, y)) { sx = x; sy = y; break; }
        if (sx < 0) return null;
        const N = [[-1, 0], [-1, -1], [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1]];
        const pts: [number, number][] = []; let cx = sx, cy = sy, dir = 0, guard = 0;
        do {
          pts.push([cx, cy]);
          let found = false;
          for (let k = 0; k < 8; k++) { const nd = (dir + 6 + k) % 8; const nx = cx + N[nd][0], ny = cy + N[nd][1]; if (on(nx, ny)) { cx = nx; cy = ny; dir = nd; found = true; break; } }
          if (!found) break;
        } while ((cx !== sx || cy !== sy) && ++guard < 20000);
        const rdp = (p: [number, number][], eps: number): [number, number][] => {
          if (p.length < 3) return p; let mi = 0, md = 0; const [a1, a2] = p[0], [b1, b22] = p[p.length - 1];
          for (let i = 1; i < p.length - 1; i++) { const [x, y] = p[i]; const dd = Math.abs((b22 - a2) * x - (b1 - a1) * y + b1 * a2 - b22 * a1) / (Math.hypot(b22 - a2, b1 - a1) || 1); if (dd > md) { md = dd; mi = i; } }
          return md > eps ? [...rdp(p.slice(0, mi + 1), eps).slice(0, -1), ...rdp(p.slice(mi), eps)] : [p[0], p[p.length - 1]];
        };
        const poly = rdp(pts, 0.6).map(([x, y]) => [(x + 0.5) * g, (y + 0.5) * g] as [number, number]);
        return { poly: poly.length >= 3 ? poly : null, avg: n ? new THREE.Color(r / n / 255, g2 / n / 255, b2 / n / 255) : new THREE.Color(0xb9b3ff) };
      };
      const buildRaster = async (el: HTMLElement, depth: number, tilt: boolean, seed: number, target = scene) => {
        rasters.set(el, "pending");
        try {
          const { cv, w, h, W2, H2 } = await rasterize(el);
          if (disposed || rasters.get(el) !== "pending") return;
          const ol = outline(cv, W2, H2);
          const group = new THREE.Group();
          const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
          const face = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false });
          const plane = new THREE.Mesh(new THREE.PlaneGeometry(W2, H2), face); plane.position.z = 0.6; plane.renderOrder = 3;
          group.add(plane);
          const mats: InstanceType<typeof THREE.Material>[] = [face];
          let geo: InstanceType<typeof THREE.ExtrudeGeometry> | null = null, edges: InstanceType<typeof THREE.EdgesGeometry> | null = null;
          if (ol?.poly) {
            const shape = new THREE.Shape(ol.poly.map(([x, y]) => new THREE.Vector2(x - W2 / 2, H2 / 2 - y)));
            geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
            geo.translate(0, 0, -depth);
            const hidden = new THREE.MeshBasicMaterial({ colorWrite: false }); // the picture is the front face
            const side = toned(ol.avg.multiplyScalar(0.62).getHex()); // a clearly darker body than the face, so the depth reads
            group.add(new THREE.Mesh(geo, [hidden, side]));
            edges = new THREE.EdgesGeometry(geo, 30); group.add(new THREE.LineSegments(edges, lineMat));
            mats.push(hidden, side);
          }
          target.add(group);
          el.setAttribute("data-o3d", "raster"); // the HTML stops painting only once its copy is ready
          rasters.set(el, { el, group, mats, w, h, tilt, seed, dispose: () => { target.remove(group); tex.dispose(); plane.geometry.dispose(); geo?.dispose(); edges?.dispose(); mats.forEach((m) => m.dispose()); } });
          dirty = true;
        } catch (err) {
          rasters.set(el, "failed"); el.removeAttribute("data-o3d"); // e.g. a browser that won't upload the picture: keep the flat one
          console.warn("[obj3d] kept flat:", err);
        }
      };
      const RASTER: [string, number, boolean][] = [
        [".ph-projects__sticky .ph-think__part", 18, false],                     // thought bubbles (they float on their own)
      ];
      const clearRasters = () => { for (const [el, r] of rasters) { if (typeof r === "object") r.dispose(); el.removeAttribute("data-o3d"); } rasters.clear(); };
      let pendingCount = 0;
      // near the pointer, a piece turns its face toward it (fades out over ~320px), like the cluster's hover tilt
      const NEAR = 320, TURN = 0.32;
      const face = (b: DOMRect): [number, number] => {
        const px = ptr.x * innerWidth, py = ptr.y * innerHeight;
        const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
        const ex = Math.max(0, Math.abs(px - cx) - b.width / 2), ey = Math.max(0, Math.abs(py - cy) - b.height / 2);
        const w = Math.max(0, 1 - Math.hypot(ex, ey) / NEAR) ** 2; if (!w) return [0, 0];
        const nx = Math.max(-1, Math.min(1, (px - cx) / (b.width / 2 + 140))), ny = Math.max(-1, Math.min(1, (py - cy) / (b.height / 2 + 140)));
        return [ny * TURN * w, nx * TURN * w];
      };
      const ox0 = () => canvas.getBoundingClientRect().left;
      const tick = (t: number) => {
        const ox = ox0(); let any = false;
        for (const o of objs.values()) {
          const b = o.el.getBoundingClientRect();
          const on = b.bottom > -100 && b.top < H + 100 && b.width > 0;
          o.group.visible = on; if (!on) continue; any = true;
          const a = parseFloat(getComputedStyle(o.el).opacity);
          o.mats.cap.opacity = o.mats.side.opacity = a;
          const cx = b.left - ox + b.width / 2 - W / 2, cy = -(b.top + b.height / 2 - H / 2);
          const sx = b.width / (o.group.userData.w ?? b.width);
          o.group.position.set(cx, cy, 0);
          if (o.mode === "icon") {
            // only the toolkit answers the pointer: its keys turn toward it
            o.group.rotation.set((ptr.y - (b.top + b.height / 2) / H) * TILT, ((ptr.x * W - (cx + W / 2)) / W) * TILT, 0);
          } else {
            // float: a slow drift on its own beat (5.5–7.5s), with a slight sway that shows the thickness
            const ph = t / (5500 + (o.seed * 977) % 2000) * Math.PI * 2 + o.seed;
            const lift = o.mode === "box" ? 1 : 0.4;
            o.group.position.y += Math.sin(ph) * 6 * lift;
            o.group.position.z = (Math.sin(ph * 0.5) * 0.5 + 0.5) * 10 * lift;
            const [fx, fy] = face(b);
            o.group.rotation.set(fx + 0.07 * lift * Math.sin(ph + 1.1), fy + 0.09 * lift * Math.sin(ph * 0.73 + 0.4), THREE.MathUtils.degToRad(0.7) * lift * Math.sin(ph * 0.61 + 2));
          }
          o.group.scale.setScalar(sx);
        }
        let seedI = 0;
        for (const [sel, depth, tilt] of RASTER) for (const el of root.querySelectorAll<HTMLElement>(sel)) {
              seedI++;
          const b = el.getBoundingClientRect();
          const near = b.width > 0 && b.bottom > -H * 0.6 && b.top < H * 1.6;
          let r = rasters.get(el);
          if (!r && near && pendingCount < 2) { pendingCount++; void buildRaster(el, depth, tilt, seedI * 1.31).finally(() => { pendingCount--; }); r = "pending"; }
          if (typeof r !== "object") continue;
          const vis = b.width > 0 && b.bottom > -80 && b.top < H + 80;
          r.group.visible = vis; if (!vis) continue; any = true;
          const cs = getComputedStyle(el), op = parseFloat(cs.opacity);
          (r.mats[0] as InstanceType<typeof THREE.MeshBasicMaterial>).opacity = op; if (r.mats[2]) (r.mats[2] as InstanceType<typeof THREE.MeshBasicMaterial>).opacity = op;
          const sc = parseFloat(cs.scale) || 1, zoomK = b.width / Math.max(1, el.offsetWidth * sc); // page zoom (phones) without the tilt
          const k = Math.min(1.6, Math.max(0.2, zoomK || 1)) * sc;
          const cx = b.left - ox + b.width / 2 - W / 2, cy = -(b.top + b.height / 2 - H / 2);
          const hover = sc > 1.01;
          r.group.position.set(cx, cy, hover ? 40 : 0);
          // the cluster's own hover tilt, now in real 3D; plus a light float
          const rx = parseFloat(cs.getPropertyValue("--rx")) || 0, ry = parseFloat(cs.getPropertyValue("--ry")) || 0;
          const ph = t / (6000 + (r.seed * 977) % 2000) * Math.PI * 2 + r.seed;
          const fl = r.tilt ? 0.6 : 0.35;
          r.group.position.y += r.tilt ? Math.sin(ph) * 4 : 0; // (the bubbles already float in the page)
          // a resting lean from the upper left, so the body's thickness always shows, swaying slowly
          // cluster pieces lean from the upper left so their thick bodies read; the thought bubbles face
          // straight ahead (only a slight tip back, and a sway that goes both ways)
          const leanX = r.tilt ? 0.3 : 0.14, leanY = r.tilt ? -0.38 : 0;
          const [fx, fy] = face(b);
          r.group.rotation.set(
            THREE.MathUtils.degToRad(rx) + leanX * (1 - Math.min(1, Math.abs(fy) / TURN) * 0.6) + fx + 0.1 * fl * Math.sin(ph + 1.1),
            THREE.MathUtils.degToRad(ry) + leanY * (1 - Math.min(1, Math.abs(fy) / TURN) * 0.6) + fy + 0.14 * fl * Math.sin(ph * 0.73),
            -THREE.MathUtils.degToRad(parseFloat(cs.rotate) || 0));
          r.group.scale.setScalar(k);
        }
        if (!any && !dirty) return;
        dirty = false;
        renderer.render(scene, camera);
      };

      await size();
      root.classList.add("o3d-on");
      let rt = 0; const onResize = () => { clearTimeout(rt); rt = window.setTimeout(() => void size(), 160); };
      addEventListener("resize", onResize);
      renderer.setAnimationLoop(tick);
      cleanup = () => {
        renderer.setAnimationLoop(null); removeEventListener("resize", onResize); removeEventListener("pointermove", onMove); mo.disconnect(); clearTimeout(rt);
        for (const [el, o] of objs) { o.dispose(); el.removeAttribute("data-o3d"); }
        root.classList.remove("o3d-on"); clearRasters(); lineMat.dispose(); ramp.dispose(); renderer.dispose();
      };
    })().catch((err) => console.error("[obj3d]", err));
    return () => { disposed = true; cleanup(); };
  }, []);
  return <div className="w3d" aria-hidden="true"><canvas ref={canvasRef} className="w3d__c" /></div>;
}
