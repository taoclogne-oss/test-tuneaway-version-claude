/* =====================================================================
   PRESSAGE DU VINYLE : la matière du disque sur la platine (noir 180 g, couleur, cristal, marbré, splatter, bicolore, éclaté, fumé).
   · Réglage gardé sur le téléphone : clé « ph17:vinyl-style » = {finish, primaryColor, secondaryColor, opacity}.
   · Rendu : variables CSS sur <html> (le disque tourne en bloc sur la carte graphique, rien n'est redessiné en rotation).
     Le noir classique = le rendu d'origine, inchangé (aucun attribut posé).
   · Deux couleurs : un motif fabriqué UNE fois (canvas), coloré par CSS (masque) :
     changer de couleur est instantané.
   ===================================================================== */
import {ld, sv} from "../../core/store";
import {tk} from "../../i18n/i18n";

export type Finish = "classic" | "opaque" | "crystal" | "marble" | "splatter" | "split" | "burst" | "smoke" | "liquid";
export interface VinylStyle { finish: Finish; primaryColor: string; secondaryColor: string; opacity: number }

export const VINYL_KEY = "vinyl-style";
export const VINYL_DEFAULT: VinylStyle = {finish: "classic", primaryColor: "#0E0E10", secondaryColor: "#F4F4F5", opacity: 1};
/** [id, onglet, nom complet, description] */
export const FINISHES: [Finish, string, string, string][] = [
  ["classic", tk("Noir"), tk("Noir classique 180 g"), tk("Noir profond satiné, reflets de vinyle épais.")],
  ["opaque", tk("Opaque"), tk("Coloré opaque"), tk("Une teinte unie, satinée.")],
  ["crystal", tk("Cristal"), tk("Translucide"), tk("On devine le plateau à travers le disque.")],
  ["marble", tk("Marbré"), tk("Marbré"), tk("Deux couleurs qui tournent depuis le centre.")],
  ["splatter", tk("Splatter"), tk("Splatter"), tk("Des éclaboussures d'une seconde couleur.")],
  ["split", tk("Bicolore"), tk("Bicolore"), tk("Deux moitiés, deux couleurs.")],
  ["burst", tk("Éclaté"), tk("Éclaté"), tk("Un éclat de couleur part du centre.")],
  ["smoke", tk("Fumé"), tk("Fumé"), tk("Translucide, traversé de volutes.")],
  ["liquid", tk("Liquide"), tk("Rempli de liquide"), tk("Il bouge quand le disque tourne, et sous ton doigt.")]
];
export interface Preset { name: string; s: Partial<VinylStyle> }
/** pastilles en un geste (couleurs mates, rien de doré ni d'argenté) */
export const PRESETS: Record<Finish, Preset[]> = {
  classic: [],
  opaque: [
    {name: tk("Blanc cassé"), s: {primaryColor: "#E9E3D5"}}, {name: tk("Bordeaux"), s: {primaryColor: "#6B1626"}},
    {name: tk("Bleu cobalt"), s: {primaryColor: "#1D46A8"}}, {name: tk("Vert forêt"), s: {primaryColor: "#1E4A2C"}},
    {name: tk("Terracotta"), s: {primaryColor: "#B95A3A"}}, {name: tk("Jaune moutarde"), s: {primaryColor: "#C99A26"}}
  ],
  crystal: [
    {name: tk("Cristal clair"), s: {primaryColor: "#DCE5EB", opacity: .3}}, {name: tk("Ambre fumé"), s: {primaryColor: "#E07A1A", opacity: .74}},
    {name: tk("Bleu glacier"), s: {primaryColor: "#8CC2DC", opacity: .45}}, {name: tk("Vert émeraude"), s: {primaryColor: "#14774B", opacity: .6}}
  ],
  marble: [
    {name: tk("Crème et noir"), s: {primaryColor: "#E6DECB", secondaryColor: "#141416"}}, {name: tk("Cobalt et blanc"), s: {primaryColor: "#1D46A8", secondaryColor: "#ECECEC"}},
    {name: tk("Orange et noir"), s: {primaryColor: "#FF6B1F", secondaryColor: "#141416"}}, {name: tk("Bordeaux et rose"), s: {primaryColor: "#6B1626", secondaryColor: "#E3A3A8"}}
  ],
  splatter: [
    {name: tk("Crème et orange"), s: {primaryColor: "#E6DECB", secondaryColor: "#FF6B1F", opacity: 1}}, {name: tk("Noir et blanc"), s: {primaryColor: "#141416", secondaryColor: "#ECE6D8", opacity: 1}},
    {name: tk("Cristal et rouge"), s: {primaryColor: "#DCE5EB", secondaryColor: "#C21F2B", opacity: .4}}, {name: tk("Vert et noir"), s: {primaryColor: "#1E4A2C", secondaryColor: "#0E0E10", opacity: 1}}
  ],
  split: [
    {name: tk("Crème et orange"), s: {primaryColor: "#FF6B1F", secondaryColor: "#EDE6D6"}}, {name: tk("Noir et blanc"), s: {primaryColor: "#141416", secondaryColor: "#ECE6D8"}},
    {name: tk("Cobalt et blanc"), s: {primaryColor: "#1D46A8", secondaryColor: "#ECECEC"}}, {name: tk("Bordeaux et rose"), s: {primaryColor: "#6B1626", secondaryColor: "#E3A3A8"}}
  ],
  burst: [
    {name: tk("Nuit et ambre"), s: {primaryColor: "#16305E", secondaryColor: "#F2A33A", opacity: 1}}, {name: tk("Orange et noir"), s: {primaryColor: "#141416", secondaryColor: "#FF6B1F", opacity: 1}},
    {name: tk("Crème et noir"), s: {primaryColor: "#E6DECB", secondaryColor: "#141416", opacity: 1}}, {name: tk("Cristal et rouge"), s: {primaryColor: "#DCE5EB", secondaryColor: "#C21F2B", opacity: .4}}
  ],
  smoke: [
    {name: tk("Glacier et noir"), s: {primaryColor: "#8CC2DC", secondaryColor: "#0C0C0E", opacity: .62}}, {name: tk("Ambre et noir"), s: {primaryColor: "#E07A1A", secondaryColor: "#0C0C0E", opacity: .74}},
    {name: tk("Vert et noir"), s: {primaryColor: "#1E9A62", secondaryColor: "#0C0C0E", opacity: .66}}, {name: tk("Cristal et noir"), s: {primaryColor: "#DCE5EB", secondaryColor: "#0C0C0E", opacity: .4}}
  ],
  liquid: [
    {name: tk("Cristal et orange"), s: {primaryColor: "#DCE5EB", secondaryColor: "#FF6B1F", opacity: .3}}, {name: tk("Cristal et bleu"), s: {primaryColor: "#DCE5EB", secondaryColor: "#1F6BFF", opacity: .3}},
    {name: tk("Cristal et rouge"), s: {primaryColor: "#DCE5EB", secondaryColor: "#C21F2B", opacity: .3}}, {name: tk("Nuit et ambre"), s: {primaryColor: "#16305E", secondaryColor: "#F2A33A", opacity: .8}}
  ]
};
/** l'opacité ne concerne que les matières qui peuvent laisser passer la lumière */
export const hasOpacity = (f: Finish) => f !== "classic" && f !== "opaque" && f !== "split";
export const hasSecond = (f: Finish) => f !== "classic" && f !== "opaque" && f !== "crystal";
export const OPACITY_MIN = .2;

const HEX = /^#[0-9a-f]{6}$/i;
/** réglage lu (ou reçu) → réglage sûr ; tout ce qui est douteux reprend la valeur par défaut */
export function cleanVinyl(x: unknown): VinylStyle {
  const o = (x && typeof x === "object" ? x : {}) as Partial<VinylStyle>;
  const finish = FINISHES.some(f => f[0] === o.finish) ? o.finish as Finish : "classic";
  const op = Number(o.opacity);
  return {
    finish,
    primaryColor: typeof o.primaryColor === "string" && HEX.test(o.primaryColor) ? o.primaryColor.toUpperCase() : VINYL_DEFAULT.primaryColor,
    secondaryColor: typeof o.secondaryColor === "string" && HEX.test(o.secondaryColor) ? o.secondaryColor.toUpperCase() : VINYL_DEFAULT.secondaryColor,
    opacity: isFinite(op) && o.opacity != null ? Math.round(Math.max(OPACITY_MIN, Math.min(1, op)) * 100) / 100 : 1
  };
}
/** passer à une autre matière : on part de sa première pastille (ou du noir classique) */
export function withFinish(s: VinylStyle, f: Finish): VinylStyle {
  if (f === "classic") return {...VINYL_DEFAULT};
  const p = PRESETS[f][0];
  return cleanVinyl({...s, finish: f, opacity: f === "crystal" ? .45 : 1, ...(p ? p.s : {})});
}
export const withPreset = (s: VinylStyle, p: Preset): VinylStyle => cleanVinyl({...s, opacity: s.finish === "crystal" ? s.opacity : 1, ...p.s});

export const loadVinyl = () => cleanVinyl(ld<unknown>(VINYL_KEY, null));
export function saveVinyl(s: VinylStyle) { sv(VINYL_KEY, cleanVinyl(s)); listeners.forEach(fn => { try { fn(s); } catch (e) { /* */ } }); }
const listeners = new Set<(s: VinylStyle) => void>();
/** prévenu à chaque changement (synchronisation du compte, plus tard) */
export const onVinyl = (fn: (s: VinylStyle) => void) => { listeners.add(fn); return () => listeners.delete(fn); };

/** couleur #RRGGBB + opacité → rgba() */
export function rgba(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${Math.round(a * 100) / 100})`;
}
/** variables CSS du disque (pur : testé) ; le noir classique n'en pose aucune */
export function vinylVars(s: VinylStyle): Record<string, string> | null {
  if (s.finish === "classic") return null;
  const a = hasOpacity(s.finish) ? s.opacity : 1;
  return {"--vy-base": rgba(s.primaryColor, a), ...(s.finish === "crystal" || s.finish === "liquid" ? {"--vy-in": rgba(s.primaryColor, a * .62)} : {}), "--vy-c2": rgba(s.secondaryColor, s.finish === "marble" ? Math.max(a, .85) : 1)};
}

/* ---------- motifs (fabriqués une fois, puis gardés en mémoire) ----------
   Chaque motif = une image dont seule la transparence compte (masque) ; la couleur vient du CSS. Tout part du centre,
   comme un vrai pressage : la matière est écrasée au milieu et file vers le bord. */
const masks: Partial<Record<Finish, string | null>> = {};
const TAU = Math.PI * 2;
const sm = (t: number) => t * t * (3 - 2 * t);
const ss = (a: number, b: number, x: number) => sm(Math.max(0, Math.min(1, (x - a) / (b - a))));
/** petit générateur pseudo-aléatoire reproductible : le même disque à chaque ouverture */
function rng(seed: number) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function canvas(n: number) {
  try { const c = document.createElement("canvas"); c.width = c.height = n; const g = c.getContext("2d"); return g ? {c, g} : null; } catch (e) { return null; }
}
function makeNoise(r: () => number) {
  const G = 64, grid = new Float32Array(G * G).map(() => r());
  const nz = (x: number, y: number) => {
    const a = Math.floor(x), b = Math.floor(y), u = sm(x - a), v = sm(y - b), i = a & 63, j = b & 63, k = (a + 1) & 63, l = (b + 1) & 63;
    return (grid[j * G + i] * (1 - u) + grid[j * G + k] * u) * (1 - v) + (grid[l * G + i] * (1 - u) + grid[l * G + k] * u) * v;
  };
  const fbm = (x: number, y: number) => nz(x, y) * .5 + nz(x * 2.03 + 7, y * 2.03 + 3) * .27 + nz(x * 4.1 + 1, y * 4.1 + 9) * .15 + nz(x * 8.3, y * 8.3 + 5) * .08;
  return {nz, fbm};
}
/** gouttes et filets projetés du centre vers le bord (splatter, éclaté) */
function drops(g: CanvasRenderingContext2D, N: number, r: () => number, burst: boolean) {
  const R = N / 2, z0 = N / 720; g.fillStyle = g.strokeStyle = "#fff"; g.lineCap = "round";
  const drop = (a: number, d: number, z: number, st: number) => { g.save(); g.translate(R + Math.cos(a) * d, R + Math.sin(a) * d); g.rotate(a); g.beginPath(); g.ellipse(0, 0, z * st * z0, z * z0, 0, 0, TAU); g.fill(); g.restore(); };
  for (let i = burst ? 70 : 120; i > 0; i--) {
    const a = r() * TAU, d0 = R * (burst ? .5 : .34 + r() * .35), d1 = d0 + R * (.05 + Math.pow(r(), 1.6) * .42), z = .7 + r() * 2.1;
    g.beginPath(); g.moveTo(R + Math.cos(a) * d0, R + Math.sin(a) * d0); g.lineTo(R + Math.cos(a) * d1, R + Math.sin(a) * d1); g.lineWidth = z * z0; g.stroke();
    drop(a, d1, z * 1.6 + r() * 2.4, 1.5);
    for (let j = 0; j < 5; j++) drop(a + (r() - .5) * .09, d1 + r() * R * .3, .5 + Math.pow(r(), 3) * 4, 1 + r() * 1.6);
  }
  if (!burst) for (let i = 0; i < 1500; i++) drop(r() * TAU, R * (.34 + Math.pow(r(), .8) * .64), .4 + Math.pow(r(), 7) * 9, 1 + r() * 1.3);
}
const BLOBS = [[-.55, -.5, .17], [-.2, -.72, .13], [.35, -.66, .16], [.7, -.3, .12], [.66, .2, .19], [.3, .7, .15], [-.15, .66, .18], [-.6, .45, .13], [-.78, .05, .11], [.05, -.5, .07], [.5, .5, .08], [-.42, .72, .05]];
function makeMask(f: Finish, size = 0): string | null {
  const N = size || (f === "marble" || f === "smoke" ? 512 : 720), k = canvas(N); if (!k) return null;   // volutes douces : plus petit suffit
  const {c, g} = k, R = N / 2, r = rng(77), {nz, fbm} = makeNoise(r);
  try {
    if (f === "splatter" || f === "burst") drops(g, N, r, f === "burst");
    if (f !== "splatter") {
      const img = g.getImageData(0, 0, N, N), D = img.data;
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const dx = (x - R + .5) / R, dy = (y - R + .5) / R, d = Math.hypot(dx, dy), p = (y * N + x) * 4;
        if (d > 1.02 || d < .28) { D[p + 3] = 0; continue; }                  // hors du disque, ou sous le macaron
        const th = Math.atan2(dy, dx); let m = 0;
        if (f === "marble") {
          const t = th + 1.5 * Math.log(d + .22), q = (1.1 + .75 * d) * 1.9, u = Math.cos(t) * q + 20, v = Math.sin(t) * q + 20, w1 = fbm(u + 4, v + 1), w2 = fbm(u + 9, v + 6);
          m = Math.max(ss(.44, .6, fbm(u + 1.7 * w1, v + 1.7 * w2)) * .92, ss(.58, .7, fbm(u * 2.4 + 2 * w1, v * 2.4 + 2 * w2)) * .55);
        } else if (f === "smoke") {
          const t = th + 1.1 * Math.log(d + .25), q = (1 + .6 * d) * 1.7, u = Math.cos(t) * q + 31, v = Math.sin(t) * q + 12, w = fbm(u + 4, v + 1);
          m = ss(.4, .66, fbm(u + 2 * w, v + 2 * w)) * .95;
        } else if (f === "liquid") {                                          // gouttes fixes (pastilles, ou téléphone sans WebGL)
          let e = 0; for (const [bx, by, br] of BLOBS) { const w = 1 - ((dx - bx) ** 2 + (dy - by) ** 2) / (4 * br * br); if (w > 0) e += w * w; }
          m = ss(.5, .62, e * (1 - ss(.92, .97, d))) * .95;
        } else if (f === "split") {
          m = ss(-.008, .008, dy + .06 * (fbm(dx * 2.2 + 9, 3) - .5) + .012 * (nz(dx * 14 + 30, 8) - .5));
        } else {
          const u = Math.cos(th) * 5 + 20, v = Math.sin(th) * 5 + 20, e = .6 + .34 * (fbm(u, v) - .5) + .2 * (nz(u * 4.5, v * 4.5) - .5);
          m = Math.max(1 - ss(e - .02, e + .02, d), D[p + 3] / 255 * (1 - ss(.8, .99, d)));
        }
        D[p] = D[p + 1] = D[p + 2] = 255; D[p + 3] = Math.round(m * 255);
      }
      g.putImageData(img, 0, 0);
    }
    return c.toDataURL("image/png");
  } catch (e) { return null; }
}
export function maskFor(f: Finish): string | null {
  if (!hasSecond(f)) return null;
  if (!(f in masks)) masks[f] = makeMask(f);
  return masks[f] || null;
}
/** le même motif en tout petit (pastilles) : dessiné en un instant, même pour toutes les matières à la fois */
const minis: Partial<Record<Finish, string | null>> = {};
export function miniMask(f: Finish): string | null {
  if (!hasSecond(f)) return null;
  if (!(f in minis)) minis[f] = makeMask(f, 144);
  return minis[f] || null;
}
/** sillons de la couleur : irréguliers comme de la musique gravée, avec les plages entre les morceaux (motif jamais répété, donc pas de moiré) */
let fine: string | null | undefined;
function grooves(): string | null {
  if (fine !== undefined) return fine;
  const N = 720, k = canvas(N); if (!k) return fine = null;
  const {c, g} = k, R = N / 2, {nz} = makeNoise(rng(77)), L = 2048, lut = new Float32Array(L + 1);
  for (let i = 0; i <= L; i++) {
    const d = i / L; let v = d < .4 ? 1 : 1 + (nz(d * 230, 3) - .5) * .13 + (nz(d * 52, 9) - .5) * .1;
    if (d >= .4) for (const z of [.47, .585, .7, .8, .9]) v -= .16 * (1 - ss(.001, .0045, Math.abs(d - z)));
    if (d > .975) v = 1.06;
    lut[i] = v * (1 - .1 * ss(.5, 1, d));
  }
  try {
    const img = g.createImageData(N, N), D = img.data;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const d = Math.min(1, Math.hypot(x - R + .5, y - R + .5) / R), v = lut[Math.round(d * L)], p = (y * N + x) * 4, w = v > 1;
      D[p] = D[p + 1] = D[p + 2] = w ? 255 : 0; D[p + 3] = Math.round(Math.min(1, Math.abs(1 - v) * (w ? 1.6 : 1)) * 255);
    }
    g.putImageData(img, 0, 0); fine = c.toDataURL("image/png");
  } catch (e) { fine = null; }
  return fine;
}

const VARS = ["--vy-base", "--vy-in", "--vy-c2", "--vy-mask", "--vy-fine"];
/** applique le pressage à toute l'app (disque de la Platine, aperçus) ; later = motifs dessinés juste après le premier affichage (ouverture de l'app) */
export function applyVinyl(s: VinylStyle = loadVinyl(), root: HTMLElement = document.documentElement, later = false) {
  const vars = vinylVars(s); clearTimeout(lateT); loadedStyle = s;
  if (!vars) { liq?.stopLiquid(); delete root.dataset.vy; root.classList.remove("vy-nomask"); VARS.forEach(k => root.style.removeProperty(k)); return; }
  const put = (k: string, v: string | null | undefined) => { if (v) { if (root.style.getPropertyValue(k) !== v) root.style.setProperty(k, v); } else root.style.removeProperty(k); };
  ["--vy-base", "--vy-in", "--vy-c2"].forEach(k => put(k, vars[k]));
  const draw = () => {
    const m = maskFor(s.finish), f = grooves();
    put("--vy-mask", m && `url("${m}")`); put("--vy-fine", f && `url("${f}")`);
    root.classList.toggle("vy-nomask", hasSecond(s.finish) && !m);
  };
  root.dataset.vy = s.finish;
  if (s.finish === "liquid") void import("./liquid").then(m => { liq = m; if (root.dataset.vy === "liquid") m.runLiquid(loadedStyle!); }).catch(() => { /* hors ligne : motif fixe */ });
  else liq?.stopLiquid();
  if (later) { root.classList.add("vy-nomask"); lateT = setTimeout(draw, 60); } else draw();
}
let lateT: ReturnType<typeof setTimeout> | undefined, loadedStyle: VinylStyle | undefined, liq: typeof import("./liquid") | undefined;
