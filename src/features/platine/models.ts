/* =====================================================================
   LES PLATINES AU CHOIX (choix de Tao, 24/12 : la platine de référence d'abord, « et on laisse aux gens la possibilité entre plusieurs platines »).
   · ref   = Audiophile, la platine de référence : grand châssis, plateau en verre, bras droit, aucun bouton (par défaut, aluminium brossé graphite) ;
   · skel  = Squelette : châssis ajouré, plateau en verre à étages ;
   · ceram = Céramique : châssis ajouré, plateau blanc, bras chromé ;
   · dj    = DJ : l'ancienne platine, avec toutes ses commandes (controls.ts).
   Chaque platine garde SA finition (couleur + matériau) : SET.ttFins ; celle de la DJ reste dans ttColor / ttMat, comme avant.
   view = cadre du dessin, dans le repère commun (axe du disque 130,140) ; disc = rayon du disque ; pivot et angles du bras (la pointe reste sur les sillons : testé).
   ===================================================================== */
import {tk} from "../../i18n/i18n";
import {fixLook, ttLook, type Look} from "./finish";

export type DeckModel = "ref" | "skel" | "ceram" | "dj";
export interface Gauge { view: [number, number, number, number]; disc: number; pivot: [number, number]; tip: number; rest: number; start: number; sweep: number }

export const TT_MODELS: [DeckModel, string][] = [["ref", tk("Audiophile")], ["skel", tk("Squelette")], ["ceram", tk("Céramique")], ["dj", tk("DJ")]];
const BELT = {disc: 121.5, pivot: [304, 71] as [number, number], tip: 205, rest: 1, start: 35, sweep: 15};
const OPEN: Gauge = {...BELT, view: [0, 5, 338, 281.4]};
export const GAUGE: Record<DeckModel, Gauge> = {
  ref: {...BELT, view: [-12.5, -12, 370, 308]}, skel: OPEN, ceram: OPEN,
  dj: {view: [0, 0, 360, 280], disc: 94, pivot: [300, 62], tip: 182, rest: 5, start: 37, sweep: 13}
};
const LOOKS: Record<Exclude<DeckModel, "dj">, Look> = {ref: {color: "graphite", mat: "alu"}, skel: {color: "blanc", mat: "laque"}, ceram: {color: "noir", mat: "laque"}};

type Bag = {[k: string]: unknown};
/** la platine choisie (rien de choisi : la référence) */
export const ttModel = (s: Bag): DeckModel => TT_MODELS.some(m => m[0] === s.ttModel) ? s.ttModel as DeckModel : "ref";
/** la finition d'une platine */
export function lookFor(s: Bag, m: DeckModel = ttModel(s)): Look {
  if (m === "dj") return ttLook(s);
  const f = (s.ttFins as Record<string, Partial<Look>> | undefined)?.[m];
  return f && typeof f === "object" ? fixLook(f.color, f.mat) : {...LOOKS[m]};
}
export function keepLook(s: Bag, m: DeckModel, l: Look) {
  if (m === "dj") { s.ttColor = l.color; s.ttMat = l.mat; return; }
  s.ttFins = {...(s.ttFins as object | undefined), [m]: {color: l.color, mat: l.mat}};
}
/** angle du bras : au repos, ou posé et avançant dans la face (prog de 0 à 1) */
export const armAngle = (down: boolean, prog: number, m: DeckModel = "dj") => { const g = GAUGE[m]; return down ? g.start + Math.max(0, Math.min(1, prog)) * g.sweep : g.rest; };

const pc = (v: number) => +(v * 100).toFixed(3) + "%";
/** place le disque et l'axe du bras (les % de platine.css), et les zones à toucher */
export function placeModel(w: HTMLElement, m: DeckModel) {
  const {view: [x, y, W, H], disc, pivot} = GAUGE[m]; w.dataset.model = m; if (m === "dj") return;
  const v: Record<string, string> = {"--ar": W + "/" + H, "--dx": pc((130 - x) / W), "--dy": pc((140 - y) / H), "--dw": pc(disc * 2 / W), "--ax": pc((pivot[0] - x) / W), "--ay": pc((pivot[1] - y) / H),
    "--cx": pc((284 - x) / W), "--cy": pc((36 - y) / H), "--cw": pc(Math.min(64, x + W - 284) / W), "--ch": pc(98 / H)};
  for (const k in v) w.style.setProperty(k, v[k]);
}
