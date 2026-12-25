/* =====================================================================
   DÉFI « à l'aveugle » : on écoute un extrait sans rien voir, on pose une épingle sur la carte, on choisit la décennie, puis le genre et l'artiste (4 réponses au choix).
   Ce fichier : les règles seulement (pures, testées). L'écran : ui-quiz.ts.
   · Défi du jour : 5 disques de la Sélection Tuneaway, les mêmes pour tout le monde ce jour-là. Lieu (80) + époque, genre, artiste (40 chacun).
     Le lieu = la ville où la scène est née ; l'année = la première sortie du disque (dates vérifiées de la Sélection).
   · Partie libre : la Sélection au hasard, ou le « monde entier » (1 038 genres) sans l'époque : lieu (100), genre et artiste (50 chacun) :
     hors Sélection, la date d'un album peut être celle d'une réédition, on ne la demande donc pas.
   · L'ordre compte : le lieu est validé AVANT de montrer les genres (« City Pop » dirait Tokyo), et le genre avant les artistes (tous du même genre).
   ===================================================================== */
import * as CUR from "../discovery/curation";
import {WORLD, worldById} from "../../data/mondial";
import {WORLD_ARTISTS} from "../../data/artistes";
import {popularite} from "../../data/artistes";
import {dist} from "../discovery/discover";
import {hashStr, rng} from "../../core/util";
import {ld, sv, notifyLog} from "../../core/store";
import type {CurItem, Scene} from "../discovery/types";

export const ROUNDS = 5;
export type Mode = "day" | "sel" | "world";
/** une manche à préparer : les disques possibles, du premier choix aux remplaçants (extrait introuvable → le suivant) */
export interface Plan { place: {id: string; ll: [number, number]; pays: string; world: boolean}; items: CurItem[]; pick: number }

const SCENES = CUR.SCENES10 as unknown as Scene[];
/* Shibuya-kei et City Pop sont à la même adresse (Tokyo) : jamais les deux dans la même partie */
const spot = (s: Scene) => s.pays + "|" + Math.round(s.ll[0]) + "|" + Math.round(s.ll[1]);
const mix = <T>(a: readonly T[], r: () => number) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

/** jour local « 2026-12-24 » */
export const dayKey = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");

/** cinq scènes différentes, un disque chacune ; même graine = même partie */
export function planSelection(seed: number): Plan[] {
  const r = rng(seed), used = new Set<string>(), out: Plan[] = [];
  for (const s of mix(SCENES, r)) {
    if (out.length === ROUNDS) break;
    if (used.has(spot(s))) continue; used.add(spot(s));
    out.push({place: {id: s.id, ll: s.ll, pays: s.pays, world: false}, items: mix(s.items, r).slice(0, 5), pick: Math.floor(r() * 1000)});
  }
  return out;
}
export const planDay = (key = dayKey()) => planSelection(hashStr("defi:" + key));
/** monde entier : des genres assez connus, avec au moins 2 artistes vérifiés, dans cinq pays différents */
export function planWorld(seed: number): {place: Plan["place"]; pick: number}[] {
  const r = rng(seed), used = new Set<string>(), out: {place: Plan["place"]; pick: number}[] = [];
  const pool = WORLD.filter(g => popularite(g.id) >= 25 && (WORLD_ARTISTS.get(g.id) || []).length >= 2);
  for (const g of mix(pool, r)) {
    if (out.length === ROUNDS + 5) break;                      // 5 remplaçants, si un genre n'a pas d'extrait
    if (used.has(g.pays)) continue; used.add(g.pays);
    out.push({place: {id: g.id, ll: g.ll, pays: g.pays, world: true}, pick: Math.floor(r() * 1000)});
  }
  return out;
}

/* ---------- points ---------- */
export const km = (a: [number, number], b: [number, number]) => Math.round(dist(a, b) * 6371);
/** bon pays (ou à moins de 300 km) = tous les points ; sinon, moins on est loin, plus on marque */
export function placeScore(max: number, d: number, sameCountry: boolean) {
  if (sameCountry || d <= 300) return max;
  return Math.round(max * .9 * Math.exp(-(d - 300) / 2600));
}
export const YEAR_MAX = 40;
/** bonne décennie : 40 ; juste à côté : 15 ; plus loin : 0 */
export function yearScore(year: number | null, dec: number | null) {
  if (!year || dec == null) return 0;
  const gap = Math.abs(Math.floor(year / 10) * 10 - dec) / 10;
  return gap === 0 ? YEAR_MAX : gap === 1 ? 15 : 0;
}
export const placeMax = (m: Mode) => (m === "world" ? 100 : 80);
/** le genre, et l'artiste : autant l'un que l'autre */
export const pickMax = (m: Mode) => (m === "world" ? 50 : 40);
export const TOTAL = 1000;

/* ---------- quatre réponses au choix : la bonne et trois autres, vraies elles aussi ---------- */
export interface Choice { id: string; label: string }
/* garde toutes les écritures (japonais…) : la fonction norm() commune n'a que l'alphabet latin */
const flat = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").trim();
const words = (s: string) => flat(s).split(/[^\p{L}\p{N}]+/u).filter(w => w.length > 2 && !/^(the|and|les|des|del|von|his|her)$/.test(w));
/** deux noms trop proches pour être proposés ensemble (« Samba » et « Samba rock », « Fela Kuti » et « Femi Kuti ») */
export const tooClose = (a: string, b: string) => { const x = words(a), y = new Set(words(b)); return flat(a) === flat(b) || x.some(w => y.has(w)); };
function choices(right: Choice, pools: Choice[][], r: () => number, close = tooClose): Choice[] {
  const out = [right];
  for (const p of pools) for (const c of mix(p, r)) { if (out.length === 4) break; if (!out.some(o => o.id === c.id || close(o.label, c.label))) out.push(c); }
  return mix(out, r);
}
const named = (id: string, world: boolean): Choice => ({id, label: placeName({id, ll: [0, 0], pays: "", world})});
/** le genre : les scènes de la Sélection ; ou des genres très connus, d'un autre pays ET d'une autre famille (sinon deux réponses pourraient être justes) */
export function genreChoices(p: Plan["place"], seed: number): Choice[] {
  const fam = worldById.get(p.id)?.fam, pool = p.world ? WORLD.filter(g => g.pays !== p.pays && g.fam !== fam && popularite(g.id) >= 60 && (WORLD_ARTISTS.get(g.id) || []).length >= 2).map(g => named(g.id, true)) : SCENES.filter(s => s.id !== p.id).map(s => named(s.id, false));
  return choices(named(p.id, p.world), [pool], rng(seed + 11), p.world ? tooClose : () => false);   // Sélection : 10 genres déjà distincts ; sans comparer les noms traduits, tout le monde a les mêmes réponses
}
/** l'artiste : du même genre ; s'il en manque, du même pays et de la même famille, puis du même pays, puis de la même famille */
export function artistChoices(p: Plan["place"], who: string, seed: number): Choice[] {
  const c = (n: string): Choice => ({id: n, label: n}), of = (id: string) => (WORLD_ARTISTS.get(id) || []).slice(0, 12).map(a => c(a.n)), g = worldById.get(p.id);
  const pools = p.world ? [of(p.id), WORLD.filter(x => x.pays === p.pays && x.fam === g?.fam && x.id !== p.id).flatMap(x => of(x.id)), WORLD.filter(x => x.pays === p.pays && x.id !== p.id).flatMap(x => of(x.id)), WORLD.filter(x => x.fam === g?.fam && x.pays !== p.pays).flatMap(x => of(x.id).slice(0, 2))]
    : [[...new Set(SCENES.find(s => s.id === p.id)!.items.map(i => i.a))].map(c), SCENES.filter(s => s.id !== p.id).flatMap(s => s.items.map(i => c(i.a)))];
  return choices(c(who), pools, rng(seed + 23));
}

/* ---------- mémoire (sur ce téléphone) : ph17:quiz ---------- */
export interface QuizMem { days: Record<string, {s: number; r: number[]}>; best: {sel: number; world: number}; n: number }
const M: QuizMem = Object.assign({days: {}, best: {sel: 0, world: 0}, n: 0}, ld<Partial<QuizMem>>("quiz", {}));
export const quizMem = () => M;
/** enregistre une partie ; le défi du jour compte une seule fois (la première) */
export function saveGame(mode: Mode, rounds: number[], key = dayKey()): {score: number; record: boolean} {
  const score = rounds.reduce((a, b) => a + b, 0); let record = false; M.n++;
  if (mode === "day") { if (!M.days[key]) M.days[key] = {s: score, r: rounds}; }
  else if (score > M.best[mode]) { record = M.best[mode] > 0; M.best[mode] = score; }
  sv("quiz", M); notifyLog(); return {score, record};
}
export const daysPlayed = () => Object.keys(M.days).length;
/** jours de suite avec un défi du jour terminé (la série tient tant que le défi d'aujourd'hui reste possible) */
export function streak(now = new Date(), days: Record<string, unknown> = M.days) {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12); let n = 0;
  if (!days[dayKey(d)]) d.setDate(d.getDate() - 1);
  while (days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
/** le résultat à partager : cinq carrés, sans rien révéler des disques */
export const squares = (rounds: number[]) => rounds.map(x => (x >= 180 ? "🟧" : x >= 100 ? "🟨" : x > 0 ? "⬜" : "⬛")).join("");
export const placeName = (p: Plan["place"]) => (p.world ? worldById.get(p.id)?.nom : SCENES.find(s => s.id === p.id)?.nom) || "";
export const placeCity = (p: Plan["place"]) => (p.world ? worldById.get(p.id)?.ville : SCENES.find(s => s.id === p.id)?.lieu.split(" · ")[0]) || "";
