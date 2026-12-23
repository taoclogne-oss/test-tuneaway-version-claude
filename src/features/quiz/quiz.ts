/* =====================================================================
   DÉFI « à l'aveugle » : on écoute un extrait sans rien voir, on pose une épingle sur la carte, puis on choisit la décennie.
   Ce fichier : les règles seulement (pures, testées). L'écran : ui-quiz.ts.
   · Défi du jour : 5 disques de la Sélection Tuneaway, les mêmes pour tout le monde ce jour-là. Lieu (150) + époque (50).
     Le lieu = la ville où la scène est née ; l'année = la première sortie du disque (dates vérifiées de la Sélection).
   · Partie libre : la Sélection au hasard, ou le « monde entier » (1 038 genres) où seul le lieu compte (200) :
     hors Sélection, la date d'un album peut être celle d'une réédition, on ne la demande donc pas.
   ===================================================================== */
import * as CUR from "../discovery/curation";
import {WORLD, worldById} from "../../data/mondial";
import {WORLD_ARTISTS} from "../../data/mondial-artistes";
import {popularite} from "../../data/mondial-popularite";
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
export const YEAR_MAX = 50;
/** bonne décennie : 50 ; juste à côté : 20 ; plus loin : 0 */
export function yearScore(year: number | null, dec: number | null) {
  if (!year || dec == null) return 0;
  const gap = Math.abs(Math.floor(year / 10) * 10 - dec) / 10;
  return gap === 0 ? YEAR_MAX : gap === 1 ? 20 : 0;
}
export const placeMax = (m: Mode) => (m === "world" ? 200 : 150);
export const TOTAL = 1000;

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
