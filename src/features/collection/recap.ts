/* =====================================================================
   « TON ANNÉE » : le bilan d'une année d'écoute, calculé sur le téléphone à partir du journal (rien n'est envoyé).
   Ce fichier : les calculs (purs, testés). L'écran et l'image à partager : ui-recap.ts.
   ===================================================================== */
import {worldById} from "../../data/mondial";
import {COUNTRIES} from "../../data/countries";
import {SC} from "../discovery/curation";
import {dist} from "../discovery/discover";
import type {LogEntry} from "../../core/store";

type LL = [number, number];
const CLL = new Map((COUNTRIES as unknown as {c: string; ll: LL}[]).map(c => [c.c, c.ll]));
/** où est né ce disque : la ville de sa scène ou de son genre, sinon son pays */
export function placeOf(e: Pick<LogEntry, "sc" | "g" | "c">): LL | null {
  const s = e.sc ? (SC as unknown as Map<string, {ll: LL}>).get(e.sc) || worldById.get(e.sc) : null;
  return (s && s.ll) || (e.g && worldById.get(e.g)?.ll) || (e.c && CLL.get(e.c)) || null;
}
export const RECAP_MIN = 5;
export interface Count<T> { v: T; n: number }
export interface Recap { year: number; n: number; discs: number; days: number; countries: Count<string>[]; genres: Count<string>[]; artists: Count<string>[]; decades: Count<number>[]; km: number; route: LL[]; first: LogEntry | null; last: LogEntry | null; top: LogEntry | null; run: number; month: number | null }

/** compte, du plus fréquent au plus rare (à égalité : le plus récent d'abord) */
function tally<T extends string | number>(L: LogEntry[], f: (e: LogEntry) => T | null | undefined): Count<T>[] {
  const m = new Map<T, number>(); L.forEach(e => { const v = f(e); if (v != null && v !== "") m.set(v, (m.get(v) || 0) + 1); });
  return [...m].map(([v, n]) => ({v, n})).sort((a, b) => b.n - a.n);
}
export function recap(log: readonly LogEntry[], year: number): Recap {
  const L = log.filter(e => new Date(e.t).getFullYear() === year).sort((a, b) => b.t - a.t), old = L.slice().reverse();
  const route: LL[] = []; old.forEach(e => { const p = placeOf(e), q = route[route.length - 1]; if (p && !(q && q[0] === p[0] && q[1] === p[1])) route.push(p); });
  let km = 0; for (let i = 1; i < route.length; i++) km += dist(route[i - 1], route[i]) * 6371;
  const day = (t: number) => { const d = new Date(t); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }, days = [...new Set(old.map(e => day(e.t)))];
  let run = days.length ? 1 : 0, cur = run; for (let i = 1; i < days.length; i++) { cur = days[i] === days[i - 1] + 1 ? cur + 1 : 1; run = Math.max(run, cur); }
  const discs = tally(L, e => e.k), top = discs[0] ? L.find(e => e.k === discs[0].v) || null : null;
  return {year, n: L.length, discs: discs.length, days: days.length, countries: tally(L, e => e.c), genres: tally(L, e => e.sc || (e.g && !/^(music|musique|ミュージック)$/i.test(e.g) ? e.g : null)), artists: tally(L, e => e.a),
    decades: tally(L, e => (e.y ? Math.floor(e.y / 10) * 10 : null)).sort((a, b) => a.v - b.v), km: Math.round(km), route, first: old[0] || null, last: L[0] || null, top: discs[0] && discs[0].n > 1 ? top : null, run,
    month: tally(L, e => new Date(e.t).getMonth())[0]?.v ?? null};
}
/** les années où il y a de quoi raconter, de la plus récente à la plus ancienne */
export const recapYears = (log: readonly LogEntry[]) => { const m = new Map<number, number>(); log.forEach(e => { const y = new Date(e.t).getFullYear(); m.set(y, (m.get(y) || 0) + 1); }); return [...m].sort((a, b) => b[0] - a[0]).map(([y, n]) => ({y, n})); };
