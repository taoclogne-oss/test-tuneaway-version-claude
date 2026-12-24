/* Carte plate du défi : contours Natural Earth (le même fichier que le globe) en Mercator, monde entier visible au départ.
   Toucher = poser l'épingle (sur téléphone, la carte se rapproche la première fois) · glisser = déplacer · pincer, molette ou « + / − » = zoomer. */
import {geoMercator, geoPath, geoContains, geoInterpolate} from "d3-geo";
import {feature} from "topojson-client";
import {COUNTRIES} from "../../data/countries";
import {countryName} from "../../i18n/i18n";

type Feat = GeoJSON.Feature<GeoJSON.Geometry> & {id?: string | number};
type LL = [number, number];
const BY_NUM = new Map((COUNTRIES as unknown as {c: string; n: number; name: string}[]).map(c => [c.n, c]));
const NS = "http://www.w3.org/2000/svg", W = 1000, ZMAX = 9;
const svg = <K extends keyof SVGElementTagNameMap>(t: K, at: Record<string, string>) => { const e = document.createElementNS(NS, t); for (const k in at) e.setAttribute(k, at[k]); return e; };
let feats: Promise<Feat[]> | null = null;
const loadFeats = () => (feats = feats || fetch("geo/countries-110m.json").then(r => r.json()).then(t => (feature(t, t.objects.countries) as unknown as GeoJSON.FeatureCollection).features as Feat[]).catch(e => { feats = null; throw e; }));
/* méridien de coupure à 169° O (détroit de Béring) : la Russie n'est pas coupée en deux */
const proj = geoMercator().scale(W / (2 * Math.PI)).translate([W / 2, 0]).rotate([-11, 0]).precision(.3);
const TOP = proj([11, 80])![1], BOTTOM = proj([11, -57])![1];

/** cadrage de départ : le monde ENTIER tient dans la fenêtre, en largeur comme en hauteur (ordinateur) */
const fit = (w: number, h: number) => Math.min(w / W, h / (BOTTOM - TOP));
/** la carte ne quitte jamais la fenêtre ; plus petite qu'elle, elle reste centrée */
export function clampView(v: {z: number; x: number; y: number}, w: number, h: number) {
  const z = Math.max(1, Math.min(ZMAX, v.z)), s = z * fit(w, h), hw = w / s / 2, hh = h / s / 2;
  const x = hw * 2 >= W ? W / 2 : Math.max(hw, Math.min(W - hw, v.x)), mid = (TOP + BOTTOM) / 2;
  const y = hh * 2 >= BOTTOM - TOP ? mid : Math.max(TOP + hh, Math.min(BOTTOM - hh, v.y));
  return {z, x, y, s};
}

export interface QuizMap { el: HTMLElement; reveal(truth: LL, country: string): void; point(): {ll: LL; c: string | null} | null; destroy(): void }
export function quizMap(labels: {plus: string; minus: string}, onPick: (p: {ll: LL; c: string | null; name: string}) => void): QuizMap {
  const box = document.createElement("div"); box.className = "qz-map";
  const s = svg("svg", {"aria-hidden": "true"}), g = svg("g", {class: "qz-g"}), land = svg("g", {class: "qz-land"}), over = svg("g", {}), grid = svg("path", {class: "qz-grid"});
  /* quadrillage tous les 30° : il remplit aussi la mer autour du monde */
  let d = ""; for (let l = -150; l <= 180; l += 30) { const x = proj([l, 0])![0]; d += `M${x} -900V900`; } for (const l of [-60, -30, 0, 30, 60]) d += `M0 ${proj([0, l])![1]}H${W}`;
  grid.setAttribute("d", d); g.append(grid, land, over); s.appendChild(g);
  const ctl = document.createElement("div"); ctl.className = "qz-ctl";
  const zb = (txt: string, label: string, f: number) => { const b = document.createElement("button"); b.type = "button"; b.textContent = txt; b.setAttribute("aria-label", label); b.addEventListener("click", () => { smooth(true); view({z: v.z * f}); }); ctl.appendChild(b); return b; };
  zb("+", labels.plus, 1.8); const out = zb("−", labels.minus, 1 / 1.8); box.append(s, ctl);
  const v = {z: 1, x: W / 2, y: (TOP + BOTTOM) / 2, s: 1}; let list: Feat[] = [], cur: {ll: LL; c: string | null} | null = null, locked = false, on: SVGPathElement | null = null;
  const paths = new Map<string, SVGPathElement>(), path = geoPath(proj), size = () => ({w: box.clientWidth || 360, h: box.clientHeight || 260});
  void loadFeats().then(L => { list = L.filter(f => Number(f.id) !== 10); list.forEach(f => { const c = BY_NUM.get(Number(f.id)), p = svg("path", {d: path(f as never) || ""}); land.appendChild(p); if (c) paths.set(c.c, p); }); }, () => { /* sans contours : le quadrillage et les distances suffisent */ });
  const smooth = (y: boolean) => g.classList.toggle("glide", y);
  const view = (n: Partial<typeof v> = {}) => {
    const {w, h} = size(); Object.assign(v, clampView({...v, ...n}, w, h));
    g.style.transform = `translate(${w / 2 - v.x * v.s}px,${h / 2 - v.y * v.s}px) scale(${v.s})`; box.style.setProperty("--z", String(1 / v.s)); out.disabled = v.z <= 1;
  };
  const toMap = (px: number, py: number): LL => { const {w, h} = size(); return [v.x + (px - w / 2) / v.s, v.y + (py - h / 2) / v.s]; };
  const pin = (ll: LL, cls: string) => { const [x, y] = proj(ll)!, p = svg("g", {class: "qz-pin " + cls, transform: `translate(${x} ${y})`}), i = svg("g", {class: "qz-i"}); i.append(svg("circle", {r: "16", class: "h"}), svg("circle", {r: "7", class: "d"})); p.appendChild(i); over.appendChild(p); };
  const set = (px: number, py: number) => {
    const m = toMap(px, py); if (m[0] < 0 || m[0] > W) return;   // à côté du monde
    const ll = proj.invert!(m) as LL; if (!ll || !isFinite(ll[0]) || !isFinite(ll[1])) return;
    const f = list.find(x => geoContains(x as never, ll)), c = f ? BY_NUM.get(Number(f.id)) : undefined;
    on?.classList.remove("on"); on = c ? paths.get(c.c) || null : null; on?.classList.add("on");
    over.textContent = ""; pin(ll, "me"); const first = !cur; cur = {ll, c: c ? c.c : null};
    if (first && v.z < 2 && size().w < 700) { smooth(true); view({z: 3, x: m[0], y: m[1]}); }   // petit écran : l'Europe y est minuscule
    onPick({ll, c: cur.c, name: c ? countryName(c.c, c.name) : ""});
  };
  /* ---------- gestes ---------- */
  const F = new Map<number, {x: number; y: number}>(); let moved = false, start = {x: 0, y: 0}, pinch = 0;
  const here = (e: PointerEvent | WheelEvent) => { const r = box.getBoundingClientRect(), k = r.width ? box.clientWidth / r.width : 1; return {x: (e.clientX - r.left) * k, y: (e.clientY - r.top) * k}; };
  const zoomAt = (z: number, p: {x: number; y: number}) => { const m = toMap(p.x, p.y), {w, h} = size(), q = clampView({...v, z}, w, h); view({z, x: m[0] - (p.x - w / 2) / q.s, y: m[1] - (p.y - h / 2) / q.s}); };
  const two = () => { const [a, b] = [...F.values()]; return {d: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2}; };
  s.addEventListener("pointerdown", e => { if (F.size > 1) return; const p = here(e); F.set(e.pointerId, p); try { s.setPointerCapture(e.pointerId); } catch (x) { /* */ } smooth(false); if (F.size === 1) { moved = false; start = p; } else { moved = true; pinch = two().d; } });
  s.addEventListener("pointermove", e => {
    const a = F.get(e.pointerId); if (!a) return; const p = here(e), before = F.size === 2 ? two() : null; F.set(e.pointerId, p);
    if (before) { const n = two(); view({x: v.x - (n.x - before.x) / v.s, y: v.y - (n.y - before.y) / v.s}); zoomAt(v.z * n.d / pinch, n); pinch = n.d; return; }
    if (!moved && Math.hypot(p.x - start.x, p.y - start.y) < 8) return;
    if (!moved) { moved = true; }
    view({x: v.x - (p.x - a.x) / v.s, y: v.y - (p.y - a.y) / v.s});
  });
  const up = (e: PointerEvent) => { if (!F.delete(e.pointerId)) return; if (!moved && !locked && e.type === "pointerup") { const p = here(e); set(p.x, p.y); } };
  s.addEventListener("pointerup", up); s.addEventListener("pointercancel", up);
  s.addEventListener("wheel", e => { e.preventDefault(); smooth(false); zoomAt(v.z * Math.exp(-e.deltaY * .0022), here(e)); }, {passive: false});
  const ro = typeof ResizeObserver === "function" ? new ResizeObserver(() => { smooth(false); if (locked) frame(false); else view(); }) : null; ro?.observe(box); view();
  let shown: LL | null = null;
  /* la réponse : l'épingle, le vrai lieu et toute la courbe dans le même cadre */
  const frame = (soft: boolean) => {
    if (!shown) return; const pts = [proj(shown)!, ...(cur ? [proj(cur.ll)!, ...Array.from({length: 19}, (_, i) => proj(geoInterpolate(cur!.ll, shown!)((i + 1) / 20))!)] : [])], xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), {w, h} = size();
    const dx = Math.max(...xs) - Math.min(...xs), dy = Math.max(...ys) - Math.min(...ys), k = Math.min((w - 90) / Math.max(dx, 1), (h - 90) / Math.max(dy, 1)) / fit(w, h);
    smooth(soft); view({z: Math.min(5, k), x: (Math.max(...xs) + Math.min(...xs)) / 2, y: (Math.max(...ys) + Math.min(...ys)) / 2});
  };
  return {
    el: box, point: () => cur,
    reveal(truth, country) {
      locked = true; shown = truth; paths.get(country)?.classList.add("ok"); over.textContent = "";
      if (cur) {
        const it = geoInterpolate(cur.ll, truth); let line = "", last = NaN;
        for (let i = 0; i <= 60; i++) { const q = proj(it(i / 60))!; line += (i && Math.abs(q[0] - last) < W / 2 ? "L" : "M") + q[0] + " " + q[1]; last = q[0]; }   // bord de la carte franchi : on relève le crayon
        over.appendChild(svg("path", {d: line, class: "qz-line"})); pin(cur.ll, "me");
      }
      pin(truth, "ok"); frame(true);
    },
    destroy: () => { ro?.disconnect(); box.remove(); }
  };
}
