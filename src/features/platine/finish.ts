/* =====================================================================
   FINITION DE LA PLATINE : une couleur + un matériau (Collection › Réglages › Platine).
   · Matériaux pris sur les platines de qualité : mat satiné, laqué piano, bois (vrai grain, en relief),
     aluminium brossé, acrylique (plexiglas teinté). La couleur devient la teinte du matériau
     (bois : teinture ; aluminium : anodisation ; acrylique : teinte translucide).
   · « Noyer » n'existe qu'en bois (le bois naturel).
   · Textures bois / aluminium / mat dessinées par l'appli (bruit procédural, aucune image téléchargée),
     fabriquées une fois par petits morceaux (l'écran ne fige pas), puis gardées en mémoire.
   · Ancien réglage « ttTheme » repris : bois → bois noyer ; noir / blanc / rouge → mat ; graphite → mat noir.
   ===================================================================== */
import {tk} from "../../i18n/i18n";

export type TtColor = "noir" | "graphite" | "blanc" | "argent" | "rouge" | "bleu" | "vert" | "noyer";
export type TtMat = "mat" | "laque" | "bois" | "alu" | "acryl";
export interface Look { color: TtColor; mat: TtMat }

export const TT_MATS: [TtMat, string][] = [["mat", tk("Mat")], ["laque", tk("Laqué")], ["bois", tk("Bois")], ["alu", tk("Aluminium")], ["acryl", tk("Acrylique")]];
export const TT_COLORS: [TtColor, string][] = [["noir", tk("Noir")], ["graphite", tk("Graphite")], ["blanc", tk("Blanc")], ["argent", tk("Argent")], ["rouge", tk("Rouge")], ["bleu", tk("Bleu nuit")], ["vert", tk("Vert forêt")], ["noyer", tk("Noyer")]];
export const DEFAULT_LOOK: Look = {color: "noir", mat: "mat"};

/** couleurs proposées pour un matériau : le noyer (bois naturel) seulement en bois, et en premier */
export const colorsFor = (mat: TtMat): [TtColor, string][] =>
  mat === "bois" ? [TT_COLORS[7], ...TT_COLORS.slice(0, 7)] : TT_COLORS.slice(0, 7);
const isMat = (v: unknown): v is TtMat => TT_MATS.some(x => x[0] === v);
const isColor = (v: unknown): v is TtColor => TT_COLORS.some(x => x[0] === v);
/** une finition valable : le noyer hors bois redevient noir */
export function fixLook(color: unknown, mat: unknown): Look {
  const m: TtMat = isMat(mat) ? mat : DEFAULT_LOOK.mat;
  let c: TtColor = isColor(color) ? color : m === "bois" ? "noyer" : DEFAULT_LOOK.color;
  if (c === "noyer" && m !== "bois") c = "noir";
  return {color: c, mat: m};
}
/** la finition enregistrée (ttColor + ttMat), ou reprise de l'ancien réglage ttTheme */
export function ttLook(s: {[k: string]: unknown}): Look {
  if (isMat(s.ttMat) || isColor(s.ttColor)) return fixLook(s.ttColor, s.ttMat);
  const t = s.ttTheme;
  if (t === "bois") return {color: "noyer", mat: "bois"};
  if (t === "noir" || t === "blanc" || t === "rouge") return {color: t, mat: "mat"};
  return {...DEFAULT_LOOK};
}

/* ---------- teintes (RVB) par matériau ---------- */
type RGB = [number, number, number];
const SOLID: Record<"mat" | "laque" | "alu", Record<Exclude<TtColor, "noyer">, RGB>> = {
  mat: {noir: [26, 27, 30], graphite: [70, 73, 78], blanc: [232, 231, 227], argent: [152, 154, 158], rouge: [158, 36, 28], bleu: [30, 42, 70], vert: [36, 58, 44]},
  laque: {noir: [12, 12, 14], graphite: [56, 58, 63], blanc: [242, 241, 238], argent: [176, 178, 182], rouge: [176, 28, 24], bleu: [22, 34, 66], vert: [22, 54, 38]},
  alu: {noir: [54, 55, 59], graphite: [101, 104, 103], blanc: [226, 226, 224], argent: [188, 190, 194], rouge: [152, 42, 36], bleu: [46, 66, 106], vert: [48, 80, 60]}
};
/** bois : [veine claire, veine sombre] */
const WOOD: Record<TtColor, [RGB, RGB]> = {
  noyer: [[128, 88, 60], [50, 31, 20]], noir: [[70, 61, 54], [15, 12, 10]], graphite: [[122, 116, 110], [48, 45, 43]], blanc: [[230, 220, 202], [168, 148, 120]], argent: [[190, 186, 178], [106, 100, 92]],
  rouge: [[164, 70, 48], [74, 22, 12]], bleu: [[72, 94, 130], [20, 30, 50]], vert: [[84, 110, 86], [22, 38, 26]]
};
/** acrylique : teinte + opacité (fumé, opalin, cristal, teinté…) */
const ACRYL: Record<Exclude<TtColor, "noyer">, [number, number, number, number]> = {
  noir: [18, 18, 22, .82], graphite: [92, 97, 104, .55], blanc: [236, 236, 233, .92], argent: [205, 215, 222, .22], rouge: [196, 32, 32, .66], bleu: [40, 72, 150, .62], vert: [36, 128, 86, .58]
};
const PAGE: RGB = [9, 9, 11];
const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const css = (c: RGB) => `rgb(${c.map(Math.round).join(",")})`;
const lin = (v: number) => { const s = v / 255; return s <= .04045 ? s / 12.92 : Math.pow((s + .055) / 1.055, 2.4); };
/** luminance relative (0 = noir, 1 = blanc) */
export const luminance = (c: RGB) => .2126 * lin(c[0]) + .7152 * lin(c[1]) + .0722 * lin(c[2]);
const solidOf = (l: Look): Exclude<TtColor, "noyer"> => (l.color === "noyer" ? "noir" : l.color);

/** la teinte de surface, telle qu'on la voit sur le fond de l'appli (pur : testé) */
export function surfaceOf(l: Look): {fill: string; seen: RGB} {
  if (l.mat === "bois") { const [a, b] = WOOD[l.color]; const c = mix(a, b, .3); return {fill: css(c), seen: c}; }
  if (l.mat === "acryl") { const [r, g, b, a] = ACRYL[solidOf(l)]; return {fill: `rgba(${r},${g},${b},${a})`, seen: mix(PAGE, [r, g, b], a)}; }
  const c = SOLID[l.mat][solidOf(l)]; return {fill: css(c), seen: c};
}

/** variables --tt-* de la platine pour une finition (pur : testé) : surface, commandes, encre lisible, voyants */
export function finishVars(l: Look): Record<string, string> {
  const {fill, seen} = surfaceOf(l), Y = luminance(seen), light = Y > .3, deep = Y < .012;
  const k = (t: number): string => css(deep ? mix(seen, [255, 255, 255], t * .4) : mix(seen, [0, 0, 0], light ? t * .45 : t));
  const red = seen[0] > 110 && seen[0] > seen[1] * 1.8 && seen[0] > seen[2] * 1.8;
  const top = l.mat === "alu" || l.mat === "acryl" ? 0 : light ? .22 : l.mat === "bois" ? .05 : .04;
  return {
    "--tt-plinth": fill, "--tt-lip": l.mat === "alu" ? "#0d0e0f" : k(light ? .8 : .45), "--tt-base": k(.25), "--tt-key": k(.32), "--tt-keytop": k(.2),
    "--tt-top1": l.mat === "bois" ? `rgba(255,236,214,${top})` : `rgba(255,255,255,${top})`,
    "--tt-ring": light ? "rgba(0,0,0,.14)" : "rgba(255,255,255,.16)",
    "--tt-edge": light ? "rgba(0,0,0,.12)" : "rgba(255,255,255,.14)",
    "--tt-ink": light ? "rgba(30,30,32,.64)" : l.mat === "bois" ? "rgba(255,238,220,.66)" : "rgba(244,244,245,.58)",
    "--tt-metal": light ? "#3a3b3f" : "#c9c9ce", "--tt-arm": light ? "#4a4b50" : "#dcdce0", "--tt-screw": light ? "#77767a" : "#8d8d93",
    "--tt-shadow": light ? "rgba(0,0,0,.4)" : "rgba(0,0,0,.6)",
    "--tt-led": red ? "#FFD2C2" : "var(--cop)"
  };
}
/** la teinte d'une vignette de couleur / de matériau (pour les pastilles des réglages) */
export const swatchFill = (l: Look) => surfaceOf(l).fill;

/* ---------- textures procédurales (bois, aluminium brossé, mat) ---------- */
export const TEXTURED: ReadonlySet<TtMat> = new Set<TtMat>(["bois", "alu", "mat"]);
type Noise = (x: number, y: number) => number;
/** bruit de valeur 2D lissé, reproductible (même grain à chaque ouverture) */
function noiseFactory(seed: number): Noise {
  let s = seed >>> 0; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const p = Array.from({length: 256}, (_, i) => i);
  for (let i = 255; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
  const P = new Uint8Array(512); for (let i = 0; i < 512; i++) P[i] = p[i & 255];
  const R = new Float32Array(256); for (let i = 0; i < 256; i++) R[i] = rnd();
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), X = xi & 255, Y = yi & 255;
    const a = R[P[P[X] + Y]], b = R[P[P[X + 1] + Y]], c = R[P[P[X] + Y + 1]], d = R[P[P[X + 1] + Y + 1]];
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
}
let NZ: Noise[] | null = null;
const noises = () => NZ || (NZ = [3, 17, 29, 41].map(noiseFactory));
const cl = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t);
const sst = (a: number, b: number, t: number) => { const x = cl((t - a) / (b - a)); return x * x * (3 - 2 * x); };
const fbm = (n: Noise, x: number, y: number, o: number) => { let s = 0, a = .5, f = 1, t = 0; for (let i = 0; i < o; i++) { s += a * n(x * f, y * f); t += a; a *= .5; f *= 2.03; } return s / t; };
const hash = (x: number, y: number) => { let h = (x * 374761393 + y * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };

/** zone dessinée, en unités du socle (360 × 280) : tout le socle, ou un morceau pour une vignette */
interface Win { x: number; y: number; w: number; h: number; edge: boolean }
/** peint les lignes [y0, y1) d'une texture W × H dans D ; « prev » garde la ligne du dessus (relief du bois) */
function paintRows(l: Look, W: number, H: number, D: Uint8ClampedArray, y0: number, y1: number, win: Win, prev: Float32Array) {
  const [N1, N2, N3, N4] = noises(), kx = win.w / W, ky = win.h / H;
  const wood = l.mat === "bois" ? WOOD[l.color] : null, solid = l.mat === "bois" ? [0, 0, 0] as RGB : SOLID[l.mat as "mat" | "alu"][solidOf(l)];
  const lumS = luminance(solid), hl = lumS < .1 ? 120 : 75;
  for (let y = y0; y < y1; y++) {
    const uy = win.y + y * ky;
    for (let x = 0; x < W; x++) {
      const ux = win.x + x * kx, i = (y * W + x) * 4;
      const ev = win.edge ? 1 - .14 * (1 - sst(0, 9, Math.min(ux, 360 - ux, uy, 280 - uy))) : 1;
      let r: number, g: number, b: number;
      if (wood) {
        /* veinage : lignes de croissance ondulées, fibres et pores qui suivent la veine, teinte qui varie ; relief éclairé par le haut */
        const q = uy + 16 * (fbm(N1, ux * .0042, uy * .009, 3) - .5) + 5 * Math.sin(ux * .0085 + 2 * N2(ux * .003, uy * .006));
        const v = q * (.12 + .06 * N3(ux * .0016 + 3, uy * .0022)) + 2.4 * fbm(N2, ux * .0021, q * .028, 2);
        const ri = Math.floor(v), t = v - ri;
        const line = Math.pow(t, 5.5) * (.25 + .75 * Math.pow(hash(ri & 1023, 77), .7)) + Math.pow(t, 1.6) * .12;
        const fib = N3(ux * .03, q * 1.35) * .65 + N4(ux * .012, q * .5) * .35;
        const pore = sst(.8, .95, N4(ux * .16, q * 2.4));
        const tone = fbm(N1, ux * .0045 + 11, q * .012 + 5, 3);
        const h = line * .7 + pore * .8 + (fib - .5) * .5;
        const d = cl(.2 + .58 * line + .12 * (fib - .5) + .2 * pore + .4 * (tone - .5));
        const up = y > 0 ? prev[x] : h; prev[x] = h;
        const m = (1 + Math.max(-.1, Math.min(.1, (up - h) * 1.1))) * ev, [L, K] = wood;
        r = (L[0] + (K[0] - L[0]) * d) * m; g = (L[1] + (K[1] - L[1]) * d) * m; b = (L[2] + (K[2] - L[2]) * d) * m;
      } else if (l.mat === "alu") {
        /* brossage horizontal très fin + bandes de reflet verticales (le métal brossé renvoie la lumière en travers) */
        const py = uy / ky;
        const streak = N1(ux * .012, py * .45) * .5 + N2(ux * .035, py * 1.15) * .3 + N4(ux * .004, py * .12) * .2;
        const band = .2 * Math.exp(-(((ux - 100) / 62) ** 2)) + .07 * Math.exp(-(((ux - 285) / 34) ** 2));
        const m = (1 + (streak - .5) * .3 + (hash(x, y) - .5) * .06 - uy / 280 * .07) * ev;
        r = solid[0] * m + hl * band; g = solid[1] * m + hl * band; b = solid[2] * m + hl * band;
      } else {
        /* mat satiné : grain de peinture très fin, à peine nuancé */
        const m = (1 + (hash(x, y) - .5) * .045 + (fbm(N1, ux * .02, uy * .02, 2) - .5) * .05 - uy / 280 * .04) * ev;
        r = solid[0] * m; g = solid[1] * m; b = solid[2] * m;
      }
      D[i] = r; D[i + 1] = g; D[i + 2] = b; D[i + 3] = 255;
    }
  }
}
function canvas(w: number, h: number) {
  try { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); return g ? {c, g} : null; } catch (e) { return null; }
}
const READY = new Map<string, string>(), MAKING = new Map<string, Promise<string | null>>();
const keyOf = (l: Look) => l.mat + "|" + l.color;
/** texture déjà prête (sinon null) : posée tout de suite, sans fondu */
export const readyTexture = (l: Look) => READY.get(keyOf(l)) || null;
/** texture du socle entier (bois 900 px, aluminium 1080 px pour un brossage net, mat 720 px), par morceaux de 48 lignes */
export function finishTexture(l: Look): Promise<string | null> {
  if (!TEXTURED.has(l.mat)) return Promise.resolve(null);
  const key = keyOf(l), done = READY.get(key); if (done) return Promise.resolve(done);
  let p = MAKING.get(key); if (p) return p;
  p = (async () => {
    const W = l.mat === "alu" ? 1080 : l.mat === "bois" ? 900 : 720, H = Math.round(W * 280 / 360), k = canvas(W, H); if (!k) return null;
    const img = k.g.createImageData(W, H), prev = new Float32Array(W), win: Win = {x: 0, y: 0, w: 360, h: 280, edge: true};
    for (let y = 0; y < H; y += 48) { paintRows(l, W, H, img.data, y, Math.min(H, y + 48), win, prev); await new Promise(r => setTimeout(r, 0)); }
    k.g.putImageData(img, 0, 0);
    let url: string | null = null; try { url = k.c.toDataURL("image/jpeg", .9); } catch (e) { url = null; }
    if (url) READY.set(key, url);
    return url;
  })();
  MAKING.set(key, p); p.then(() => MAKING.delete(key), () => MAKING.delete(key));
  return p;
}
const THUMBS = new Map<string, string | null>();
/** petite vignette (un coin du socle, à la même échelle de grain) pour les pastilles des réglages */
export function finishThumb(l: Look): string | null {
  if (l.mat !== "bois" && l.mat !== "alu") return null;
  const key = keyOf(l); if (THUMBS.has(key)) return THUMBS.get(key)!;
  const W = 96, H = 66, k = canvas(W, H); let url: string | null = null;
  if (k) {
    const img = k.g.createImageData(W, H);
    paintRows(l, W, H, img.data, 0, H, {x: 40, y: 60, w: 64, h: 44, edge: false}, new Float32Array(W));
    k.g.putImageData(img, 0, 0);
    try { url = k.c.toDataURL("image/jpeg", .88); } catch (e) { url = null; }
  }
  THUMBS.set(key, url);
  return url;
}
