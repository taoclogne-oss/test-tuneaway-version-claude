/* LE LOGO : une planète-vinyle et son anneau (choix de Tao, 25/12). Officiel = orange nuancé.
   15 couleurs × 4 styles de fond ; dessin pur (texte SVG), sans aucun import : lu aussi par tools/logos/generer.mjs. */
const BL = "#FFFFFF", OR = "#FF6B1F", NO = "#09090B";
export type LogoStyle = "uni" | "nuance" | "degrade" | "lumiere";
/** id, nom, couleur, fin du dégradé, vinyle, anneau (puis vinyle et anneau sur le dégradé, s'ils changent) */
export type LogoColor = readonly [id: string, name: string, c: string, c2: string, disc: string, ring: string, disc2?: string, ring2?: string];
export const LOGO_ART: readonly LogoColor[] = [
  ["orange", "Orange", OR, "#FF2D6F", NO, BL], ["noir", "Noir", NO, OR, OR, BL, BL, BL], ["blanc", "Blanc", BL, OR, NO, OR, NO, NO],
  ["rouge", "Rouge", "#E5202B", "#FF8A1F", NO, BL], ["rose", "Rose", "#FF3D8B", "#FF9A3D", NO, BL], ["jaune", "Jaune", "#FFC21A", OR, NO, NO],
  ["vert", "Vert", "#17A34A", "#C2EA3A", NO, BL, NO, NO], ["turquoise", "Turquoise", "#12B5B0", "#1F6BFF", NO, BL], ["ciel", "Bleu ciel", "#45B4FF", "#7A5CFF", NO, BL],
  ["bleu", "Bleu", "#1F4BFF", "#9B2BFF", BL, BL], ["nuit", "Bleu nuit", "#0C1D55", "#2F7BFF", OR, BL], ["violet", "Violet", "#6B2BFF", "#FF3D8B", BL, BL],
  ["bordeaux", "Bordeaux", "#5E0B26", "#FF4A2B", OR, BL, BL, BL], ["marron", "Marron", "#5A2E12", "#FF9A3D", OR, BL, BL, BL], ["gris", "Gris", "#6F7480", NO, NO, BL, BL, BL]
];
export const LOGO_STYLE_IDS: readonly LogoStyle[] = ["uni", "nuance", "degrade", "lumiere"];
export const LOGO_DEFAULT = "orange-nuance";
export const LOGO_IDS: readonly string[] = LOGO_ART.flatMap(c => LOGO_STYLE_IDS.map(s => c[0] + "-" + s));

const rgb = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => "#" + rgb(a).map((v, i) => Math.round(v + (rgb(b)[i] - v) * k).toString(16).padStart(2, "0")).join("");
const R = 436, RY = 130, r1 = (n: number) => Math.round(n * 10) / 10;
const arc = (a: number, b: number, w: number, c: string) => `<path d="M${Array.from({length: 60}, (_, k) => { const t = (a + (b - a) * k / 59) * Math.PI / 180; return r1(500 + R * Math.cos(t)) + " " + r1(500 + RY * Math.sin(t)); }).join("L")}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const dot = (r: number, c: string, x = 500, y = 500) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
const gap = `<g clip-path="url(#k)">${arc(0, 180, 148, "#000")}</g>`;   // le vide entre le disque et l'anneau qui passe devant
const mask = (id: string, h: string) => `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000">${h}</mask>`;
const MASKS = `<clipPath id="k"><circle cx="500" cy="500" r="290"/></clipPath>` +
  mask("d", dot(268, "#fff") + `<circle cx="500" cy="500" r="182" fill="none" stroke="#000" stroke-width="25"/>` + dot(126, "#000") + gap) +
  mask("e", dot(84, "#fff") + dot(25, "#000") + gap) +
  mask("a", arc(180, 360, 56, "#fff") + dot(304, "#000") + arc(0, 180, 56, "#fff") + dot(58, "#fff", 500 + R * Math.cos(.88), 500 + RY * Math.sin(.88)));
const full = (c: string, m = "") => `<rect width="1000" height="1000" fill="${c}"${m && ` mask="url(#${m})"`}/>`;
const glow = (id: string, c: string, x: number, y: number, r: number) => `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="${r}">` +
  [[0, 1], [.18, .96], [.36, .8], [.54, .5], [.7, .24], [.85, .07], [1, 0]].map(([o, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join("") + "</radialGradient>";

/** le logo en SVG. round = coins arrondis (dans l'app) ; scale = taille du dessin (plus petite pour les icônes rognées en rond d'Android) */
export function logoSvg(id: string, o: {round?: boolean; scale?: number} = {}): string {
  const [cid, st] = (LOGO_IDS.includes(id) ? id : LOGO_DEFAULT).split("-") as [string, LogoStyle], a = LOGO_ART.find(c => c[0] === cid)!;
  const c = a[2], c2 = a[3], dark = cid === "nuit" || cid === "bordeaux" || cid === "marron";
  let disc = a[4], ring = a[5], defs = "", bg = full(c);
  if (st === "nuance") { defs = glow("g", mix(c, NO, .55), -10, -20, 760) + glow("h", mix(c, BL, .62), 1010, 1020, 780); bg += full("url(#g)") + full("url(#h)"); }
  if (st === "degrade") { defs = `<linearGradient id="g" gradientUnits="userSpaceOnUse" x1="60" y1="60" x2="940" y2="940"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`; bg = full("url(#g)"); disc = a[6] || disc; ring = a[7] || ring; }
  if (st === "lumiere") { const l = cid === "noir" ? OR : c; defs = glow("g", l, 1010, 1020, 700); bg = full(NO) + full("url(#g)"); disc = dark ? BL : l; ring = cid === "noir" ? OR : BL; }
  const art = bg + `<g transform="translate(500 500) rotate(-24) scale(${o.scale || .95}) translate(-500 -500)">${full(disc, "d")}${full(ring, "e")}${full(ring, "a")}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><defs>${MASKS}${defs}${o.round ? '<clipPath id="r"><rect width="1000" height="1000" rx="224"/></clipPath>' : ""}</defs>${o.round ? `<g clip-path="url(#r)">${art}</g>` : art}</svg>`;
}
