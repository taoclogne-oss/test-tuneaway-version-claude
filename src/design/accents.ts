/* COULEUR DE L'APPLI (demande de Tao, 25/12) : chacun peut remplacer l'orange par une couleur du logo. Pur calcul, testé (lisibilité).
   Pas de « Noir » : sur le fond noir de l'appli, boutons et en-têtes disparaîtraient. Les teintes foncées du logo sont éclaircies pour la même raison. */
import {LOGO_ART} from "./logo-art";
const BG = "#09090B", CARD = "#1A1A1F", WHITE = "#FFFFFF";
const LIFT: Record<string, string> = {blanc: "#F4F4F5", bleu: "#3461FF", nuit: "#4361A8", violet: "#7F48FF", bordeaux: "#B32E52", marron: "#A9693B", gris: "#8E95A3"};
export const ACCENT_DEFAULT = "orange";
export const ACCENTS: readonly (readonly [id: string, name: string, color: string])[] = LOGO_ART.filter(a => a[0] !== "noir").map(a => [a[0], a[1], LIFT[a[0]] || a[2]]);

const rgb = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const mixHex = (a: string, b: string, k: number) => "#" + rgb(a).map((v, i) => Math.round(v + (rgb(b)[i] - v) * k).toString(16).padStart(2, "0")).join("").toUpperCase();
const lum = (h: string) => { const [r, g, b] = rgb(h).map(v => { const x = v / 255; return x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
export const contrast = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };

/** variables de tokens.css à poser pour cette couleur ; null = l'orange officiel (rien à poser) */
export function accentVars(id: unknown): Record<string, string> | null {
  const a = ACCENTS.find(x => x[0] === id); if (!a || a[0] === ACCENT_DEFAULT) return null;
  const c = a[2], on = contrast(c, BG) >= contrast(c, WHITE) ? BG : WHITE;
  let text = c; for (let k = .05; contrast(text, CARD) < 5.5 && k < 1; k += .05) text = mixHex(c, WHITE, k);        // la même, lisible en petit texte sur le noir
  let small = on; for (let k = .04; k < .4; k += .04) { const m = mixHex(on, c, k); if (contrast(m, c) < 5) break; small = m; }   // surtitres des en-têtes : un cran plus doux que le titre
  return {"--cop": c, "--cop2": text === c ? mixHex(c, WHITE, .2) : text, "--copt": text, "--on-cop": on, "--gold": text, "--a": c, "--heart": text, "--head-ink": small,
    "--cop-dim": mixHex(c, BG, .75), "--top": contrast(c, WHITE) < 2.4 ? BG : c};   // l'heure de l'iPhone est toujours blanche : bande noire sous les couleurs trop claires
}
