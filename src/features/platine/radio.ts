/* =====================================================================
   MODE DÉCOUVERTE (dans le code : « radio », son premier nom) : un morceau par ARTISTE, puis un autre artiste, sans fin.
   Pour découvrir vite : le morceau plaît → « Plus de … » (ses albums) ou « Tout l'album ». Morceau le plus écouté quand Deezer le dit, sinon au hasard.
   Un genre → uniquement ce genre (flux strict du Bac) ; « monde » → les dix scènes mélangées.
   L'état tient dans le contexte d'écoute (kind « radio ») : il survit donc à la fermeture de l'app.
   MINUTEUR : à l'heure dite, la musique s'arrête à la fin du morceau en cours (jamais en plein milieu).
   ===================================================================== */
import {P, on, unlock, enqueue, skipDisc, playTrack, isRadio, setSleep, sleepAt} from "./player";
import {makeStream, makeMixStream, knownArtist, sceneById, type Stream} from "../discovery/discover";
import {el, btn, openSheet, closeSheet, toast} from "../../core/dom";
import {akey} from "../../core/store";
import {ukey} from "../../core/util";
import {albumTracks, deezerFirst} from "../../services/data";
import {NAV} from "../../app/nav";
import type {Album} from "../../core/types";
import {t as T, tk, tn, lbl} from "../../i18n/i18n";

export interface Station { sc: string; dec: number | null }
export const WORLD_FM = "*";
const AHEAD = 4;
let st: Stream | null = null, tuned = "", busy = false, fails = 0;
const who = (al: Album) => ukey(knownArtist(al.a)?.n || al.a);           // un même artiste a parfois deux écritures
const heard = new Set<string>();                                     // artistes déjà passés : on n'y revient que quand il n'y a plus personne d'autre
const keyOf = (s: Station) => s.sc + "|" + (s.dec || "");
export const stationOf = (): Station | null => (isRadio() ? (P.ctx as {st?: Station}).st || null : null);
/** la station d'un disque : son genre, s'il en a un que l'Atlas connaît */
export const stationFor = (al: Album | null): Station | null => (al && al.sc && sceneById(al.sc) ? {sc: al.sc, dec: null} : null);

function tune(s: Station, seenOk = false) {
  const o = {dec: s.dec, seenOk, exclude: P.al ? [akey(P.al)] : []};
  st = s.sc === WORLD_FM ? makeMixStream(o) : sceneById(s.sc) ? makeStream({...o, sc: s.sc, strict: true}) : null; tuned = keyOf(s); return st;
}
/** les prochains disques ; quand tout a déjà été entendu, la station recommence avec les disques connus */
async function pull(s: Station, n: number): Promise<Album[]> {
  if (!st || tuned !== keyOf(s)) tune(s);
  const cur = st; if (!cur) return [];
  let got: Album[] = [], back: Album[] = []; if (P.al) heard.add(who(P.al));
  for (let k = 0; k < 6 && got.length < n; k++) {
    const list = await cur.next(n).catch(() => [] as Album[]); if (!list.length) break;
    for (const al of list) { const a = who(al); if (heard.has(a)) back.push(al); else { heard.add(a); got.push(al); } }
  }
  if (!got.length && back.length) { heard.clear(); got = back.slice(0, n); got.forEach(al => heard.add(who(al))); }
  if (!got.length && cur.done && st === cur && !cur.seenOk) got = await (tune(s, true)?.next(n).catch(() => [] as Album[]) || []);
  return got;
}
async function refill() {
  const s = stationOf(); if (s && P.queue[0]) void albumTracks(P.queue[0]).catch(() => {});   // les morceaux de l'artiste suivant sont prêts : « suivant » répond tout de suite
  if (!s || busy || P.queue.length >= AHEAD) return;
  busy = true; const k = keyOf(s); let ok = true;
  try {
    while (P.queue.length < AHEAD) {
      const got = await deezerFirst(() => pull(s, P.queue.length ? 2 : 1)) as Album[], now = stationOf(); if (!now || keyOf(now) !== k) break;
      if (!got.length) { ok = false; break; }
      enqueue(got); if (P.queue[0]) void albumTracks(P.queue[0]).catch(() => {}); if (P.state === "end") skipDisc();          // la musique attendait la suite
    }
  } finally { busy = false; }
  fails = ok ? 0 : fails + 1; if (!ok && fails < 4) setTimeout(() => void refill(), 6000 * fails);   // réseau capricieux : on réessaie, puis on n'insiste pas
}
/** lance une station (toujours depuis un appui : l'iPhone n'autorise le son qu'à ce moment-là) */
export async function startRadio(s: Station, keep?: Album | null) {
  unlock(); tune(s); fails = 0; heard.clear();
  const name = s.sc === WORLD_FM ? null : sceneById(s.sc)?.nom || "", ctx = {kind: "radio", st: s, ...(name === null ? lbl(tk("Découverte · Monde entier")) : lbl(tk("Découverte · {0}"), {0: name}))};
  if (keep && P.al === keep) { P.ctx = ctx; enqueue([], true); toast(T("Un nouvel artiste arrive après ce morceau")); void refill(); return; }
  toast(T("Je cherche un premier artiste…"));
  const first = (await deezerFirst(() => pull(s, 1)) as Album[])[0]; if (!first) { toast(T("Rien à passer pour l'instant (réseau ?). Réessaie dans un moment.")); return; }
  NAV.play(first, {autoplay: true, queue: [], ctx}); void refill();
}
export function stopRadio() { if (!isRadio()) return; P.ctx = null; enqueue([], true); toast(T("Découverte arrêtée : le disque continue normalement")); }
/** le morceau a plu : l'album en entier, depuis le début */
export function wholeAlbum() { if (!isRadio()) return; P.ctx = null; enqueue([], true); const i = P.tracks.findIndex(t => !!t.src); if (i >= 0) playTrack(i); }
/** à appeler une fois au démarrage */
export function initRadio() { on("load", () => void refill()); on("state", s => { if (s === "end") void refill(); }); on("track", () => void refill()); }

/* ---------- minuteur ---------- */
export const sleepLeft = () => (sleepAt() ? Math.max(1, Math.ceil((sleepAt() - Date.now()) / 60000)) : 0);
export function sleepSheet(done: () => void) {
  const root = el("div", "sh-pad"), left = sleepLeft();
  root.append(el("div", "kick", T("Minuteur")), el("h2", "sh-h", left ? tn(left, "Encore {n} minute", "Encore {n} minutes") : T("S'endormir en musique")), el("p", "muted", T("La musique s'arrête à la fin du morceau en cours.")));
  const g = el("div", "scgrid"); const set = (m: number) => { setSleep(m ? Date.now() + m * 60000 : 0); closeSheet(); toast(m ? T("La musique s'arrêtera dans {0} min", {0: m}) : T("Minuteur coupé")); done(); };
  [10, 20, 30, 45, 60, 90].forEach(m => { const b = btn("scbtn", null, () => set(m)); b.append(el("b", "", m + " min")); g.appendChild(b); }); root.appendChild(g);
  if (left) root.appendChild(btn("big ghost", T("Couper le minuteur"), () => set(0)));
  openSheet(root, {closeButton: true});
}
