/* =====================================================================
   LECTEUR : un seul moteur, un disque entier, face A puis face B. Pas d'aléatoire.
   · Le moteur (engine.ts) joue le son SANS traitement du flux.
   · Le craquement est un son SUPERPOSÉ (Web Audio, à part), jamais mélangé au flux.
   · Lancer = le plateau tourne, le bras se pose (~0,9 s), la musique part.
   · Fin de face → le disque se retourne tout seul (bras écarté, disque retourné, bras reposé, musique). Reprise exacte après fermeture. Écran verrouillé (MediaSession, ±15 s).
   ===================================================================== */
import {albumTracks, refreshTrack, forgetTracks, srcOf} from "../../services/data";
import {SET, saveResume, loadResume, clearResume, logPlay, markSeen, slim} from "../../core/store";
import type {Album, Side, Track} from "../../core/types";
import {sidesOf} from "./sides";
import {createPreviewEngine, type Engine} from "./engine";
import {t as T} from "../../i18n/i18n";

export {sidesOf};
/* Lancement en trois temps (durées alignées sur tokens.css : --arm-swing, --cue-drop) :
   1) le plateau tourne et le bras pivote au-dessus du sillon ; 2) le diamant descend ; 3) la musique part. */
export const ARM_SWING_MS = 1000;
export const CUE_DROP_MS = 1000;
export const ARM_DROP_MS = ARM_SWING_MS + CUE_DROP_MS;
/* Changement de face : le bras s'écarte (ARM_OUT_MS), le disque se retourne (--disc-flip), puis le même lancement que ci-dessus. */
export const ARM_OUT_MS = 800;
export const DISC_FLIP_MS = 1500;
/** sauvegarde régulière de la position pendant la lecture */
export const SAVE_EVERY_MS = 2000;

/* ---------- état ---------- */
export type PlayerState = "empty" | "loading" | "ready" | "starting" | "playing" | "paused" | "flip" | "end";
export interface PlayerModel {
  al: Album | null; tracks: Track[]; sides: Side[]; side: number; i: number; state: PlayerState;
  queue: Album[]; ctx: unknown; msg: string; started: boolean; pendingSeek: number | null;
}
export const P: PlayerModel = {al: null, tracks: [], sides: [], side: 0, i: -1, state: "empty", queue: [], ctx: null, msg: "", started: false, pendingSeek: null};

type Ev = "state" | "load" | "track" | "time" | "flip" | "advance" | "error" | "queue";
const subs: Partial<Record<Ev, Set<(x: any) => void>>> = {};
export const on = (ev: Ev, fn: (x: any) => void) => { (subs[ev] = subs[ev] || new Set()).add(fn); return () => subs[ev]!.delete(fn); };
const emit = (ev: Ev, x?: unknown) => (subs[ev] || []).forEach(fn => { try { fn(x); } catch (e) { console.error(e); } });
function setState(s: PlayerState, msg?: string) { P.state = s; if (msg != null) P.msg = msg; emit("state", s); media(); crackle(); }

/* ---------- moteur ---------- */
let engine: Engine = createPreviewEngine();
export const engineInfo = () => ({kind: engine.kind, full: engine.full});
export function setEngine(e: Engine) { engine.pause(); engine = e; engine.bind(events); }

export const sideOfTrack = (i: number) => P.sides.findIndex(s => s.idx.includes(i));
const playable = (i: number) => !!(P.tracks[i] && P.tracks[i].src);
export const current = (): Track | null => P.tracks[P.i] || null;
const firstPlayable = (s: number) => { const side = P.sides[s]; if (!side) return -1; const i = side.idx.find(playable); return i == null ? -1 : i; };

/* ---------- déverrouillage audio (iOS : le son doit naître d'un geste) + craquement superposé ---------- */
let actx: AudioContext | null = null, crG: GainNode | null = null, crP: StereoPannerNode | null = null, skate = 2;
export function unlock() {
  engine.unlock();
  if (!actx) {
    try {
      const AC = window.AudioContext || (window as unknown as {webkitAudioContext: typeof AudioContext}).webkitAudioContext;
      actx = new AC();
      const len = actx.sampleRate * 4, buf = actx.createBuffer(1, len, actx.sampleRate), d = buf.getChannelData(0);
      let lp = 0; for (let i = 0; i < len; i++) { lp = lp * .55 + (Math.random() * 2 - 1) * .45; d[i] = lp * .012 + (Math.random() < .00022 ? (Math.random() * 2 - 1) * .22 : 0); }
      const s = actx.createBufferSource(); s.buffer = buf; s.loop = true; crG = actx.createGain(); crG.gain.value = 0; s.connect(crG); if (actx.createStereoPanner) { crP = actx.createStereoPanner(); crG.connect(crP).connect(actx.destination); } else crG.connect(actx.destination); s.start();
    } catch (e) { actx = null; }
  } else if (actx.state !== "running") actx.resume().catch(() => {});
}
if (typeof document !== "undefined") document.addEventListener("pointerdown", unlock, {once: true, capture: true});
/** anti-skate (0 à 3, bien réglé sur 2) : mal réglé, le craquement superposé monte d'un côté. La musique, elle, ne bouge pas. */
export const CRACKLE = {level: [.2, .12, .07, .2], side: [.8, .45, 0, -.8]};
export function setSkate(n: number) { skate = n; crackle(); }
function crackle() {
  if (!actx || !crG) return;
  crG.gain.setTargetAtTime(P.state === "playing" && SET.crackle ? CRACKLE.level[skate] : 0, actx.currentTime, .4); crP?.pan.setTargetAtTime(CRACKLE.side[skate], actx.currentTime, .2);
}
export function setCrackle(v: boolean) { SET.crackle = !!v; crackle(); }

/* ---------- radio et minuteur (radio.ts) ---------- */
/** radio : un morceau par disque, puis le suivant (jamais de face à retourner) */
/** le morceau qui présente le mieux l'artiste : un des trois plus écoutés de l'album (popularité Deezer), sinon un des huit premiers au hasard */
function showcase(tr: Track[]) {
  const ok = tr.map((_t, i) => i).filter(playable), top = ok.some(i => tr[i].pop) ? ok.sort((x, y) => (tr[y].pop || 0) - (tr[x].pop || 0)).slice(0, 3) : ok.slice(0, 8);
  return top[Math.floor(Math.random() * top.length)];
}
export const isRadio = () => (P.ctx as {kind?: string} | null)?.kind === "radio";
/** ajoute des disques à la suite ; replace = repart d'une file vide */
export function enqueue(list: Album[], replace = false) { if (replace) P.queue = []; P.queue.push(...list); emit("queue"); save(); }
let sleepT = 0, duds = 0;
export const sleepAt = () => sleepT;
export const setSleep = (at: number) => { sleepT = at; };

/* ---------- charger un disque ---------- */
export interface LoadOpts { queue?: Album[]; ctx?: unknown; autoplay?: boolean; at?: {i: number; t?: number} }
let loadTok = 0;
/** « lecture » touchée pendant que le disque charge : la musique partira dès qu'il est prêt (avant, l'appui était perdu) */
let wanted = false;
/* ---------- réseau coupé ----------
   Rien n'est perdu : le disque reste posé, la position est gardée. Au retour du réseau, la musique repart si c'est lui qui l'a arrêtée ;
   sinon (ou si l'iPhone refuse), la touche lecture recharge tout. */
const offline = () => typeof navigator !== "undefined" && navigator.onLine === false;
const CUT = () => T("Plus de réseau. Touche lecture quand il revient.");
/** la musique a été arrêtée par le réseau à cet instant (0 : non) ; au-delà de RESUME_MS, elle ne repart plus toute seule */
let cutAt = 0, missed: LoadOpts["at"], reloads = 0, backT: ReturnType<typeof setTimeout> | undefined;
export const RESUME_MS = 5 * 60000, BACK_MS = 800, RELOAD_MS = 3000;
/** recharge le disque posé, dont les pistes n'ont pas pu arriver ; play = la musique part dès qu'il est prêt */
function reload(play: boolean) { const al = P.al; if (!al) return; void load(al, {at: missed}); if (play) { wanted = true; setState("loading", ""); } }
function backOnline() {
  if (!P.al || offline()) return;
  const play = cutAt > 0 && Date.now() - cutAt < RESUME_MS; cutAt = 0;
  if (!P.tracks.length) { if (P.state !== "loading") reload(play); return; }
  if (P.state === "paused" && play) { startTrack(P.i, P.pendingSeek); return; }
  /* en pause depuis avant la coupure : le son préparé est peut-être mort, on le rechargera à la reprise */
  if (P.state === "paused" && engine.isLoaded(current()) && !needsReload) { P.pendingSeek = engine.t || null; needsReload = true; return; }
  /* le disque tourne : le son avance-t-il vraiment ? */
  if (P.state === "playing") { const t = engine.t, i = P.i; backT = setTimeout(() => { if (P.state === "playing" && P.i === i && Math.abs(engine.t - t) < .05) startTrack(i, t); }, 1500); }
}
if (typeof window !== "undefined") window.addEventListener("online", () => { clearTimeout(backT); reloads = 0; backT = setTimeout(backOnline, BACK_MS); });
export const playWanted = () => wanted;
export async function load(al: Album, opts: LoadOpts = {}) {
  const tok = ++loadTok; wanted = false; cutAt = 0; missed = opts.at; clearTimeout(backT); engine.pause(); clearTimeout(startT); turning = false;
  P.al = al; P.tracks = []; P.sides = []; P.side = 0; P.i = -1; P.started = false; P.pendingSeek = null;
  if (opts.queue) P.queue = opts.queue.slice(); if (opts.ctx !== undefined) P.ctx = opts.ctx;
  setState("loading", ""); emit("load", al);
  let tr: Track[] = [], down = false;
  try { tr = await albumTracks(al); } catch (e) { down = true; }
  if (tok !== loadTok) return false;
  P.tracks = tr; P.sides = sidesOf(tr);
  /* radio : un disque muet ne bloque pas la suite (4 d'affilée au plus : au-delà, c'est le réseau) */
  if (isRadio() && !(down && offline()) && !tr.some(t => t.src) && duds++ < 4 && advance()) return false;
  duds = 0;
  if (down) {
    /* une panne, pas un disque introuvable : on le dit, et on réessaie (3 fois au plus si le téléphone se croit en ligne) */
    const play = !!opts.autoplay || wanted; if (play) cutAt = Date.now();
    setState("ready", CUT()); emit("load", al); if (play) emit("error", CUT());
    if (!offline() && reloads < 3) { reloads++; backT = setTimeout(() => { if (P.al === al && !P.tracks.length && P.state === "ready") backOnline(); }, RELOAD_MS); }
    return false;
  }
  reloads = 0;
  if (!tr.length) { setState("ready", T("Liste des pistes introuvable pour ce disque.")); emit("load", al); return false; }
  if (!tr.some(t => t.src)) { setState("ready", T("Aucun extrait disponible pour ce disque.")); emit("load", al); return false; }
  const at = opts.at;
  if (at && P.tracks[at.i]) { P.i = at.i; P.side = Math.max(0, sideOfTrack(at.i)); P.pendingSeek = at.t || 0; P.started = !opts.autoplay; }
  else if (isRadio()) { P.i = showcase(tr); P.side = Math.max(0, sideOfTrack(P.i)); }
  else { P.side = 0; P.i = firstPlayable(0); }
  setState(at ? "paused" : "ready", ""); emit("load", al); emit("track", current());
  if (opts.autoplay) drop(true); else if (wanted) drop();
  return true;
}

/* lancer le disque : 1) le plateau tourne, 2) le bras se pose, 3) la musique part.
   Le son est déverrouillé tout de suite (geste de l'utilisateur), la lecture suit l'animation du bras. */
let startT: ReturnType<typeof setTimeout> | undefined;
export function drop(auto?: boolean) {
  if (!P.al || !P.tracks.length) return;
  unlock();
  if (P.i < 0 || !playable(P.i)) P.i = firstPlayable(P.side);
  if (P.i < 0) { const s = P.sides.findIndex((_x, k) => firstPlayable(k) >= 0); if (s < 0) return; P.side = s; P.i = firstPlayable(s); }
  if (auto) { startTrack(P.i, P.pendingSeek); return; }
  clearTimeout(startT); setState("starting", "");
  const i = P.i, at = P.pendingSeek, al = P.al;
  startT = setTimeout(() => { if (P.al === al && P.state === "starting") startTrack(i, at); }, ARM_DROP_MS);
}
function startTrack(i: number, at: number | null) {
  const tr = P.tracks[i]; if (!tr) return;
  clearTimeout(startT); turning = false;
  P.i = i; P.side = Math.max(0, sideOfTrack(i)); P.pendingSeek = at || null; confirmSeek = null; needsReload = false; cutAt = 0;
  engine.load(tr, at || 0); watch();
  const p = engine.play(); if (p && p.catch) p.catch((err: {name?: string}) => { if (err && err.name === "NotAllowedError") { setState("paused", T("Touche lecture pour lancer le son.")); } });
  if (!P.started && P.al) { P.started = true; logPlay(P.al, {y: P.al.y0 || P.al.year, c: P.al.cc2 || null, sc: P.al.sc || null, g: P.al.genre || null}); markSeen(P.al); }
  setState("playing", ""); emit("track", tr); save();
}

/* ---------- garde-fou : jamais de disque qui tourne sans son ----------
   Si le son n'a pas démarré après STALL_MS : on relance le chargement une fois ; toujours rien → pause + message,
   la position est gardée et la touche lecture recharge la piste. */
export const STALL_MS = 5000;
let stallT: ReturnType<typeof setTimeout> | undefined, watchTok = 0, heard = false, needsReload = false;
function watch() { clearTimeout(stallT); heard = false; const tok = ++watchTok; stallT = setTimeout(() => stalled(tok, 1), STALL_MS); }
function stalled(tok: number, attempt: number) {
  if (tok !== watchTok || heard || P.state !== "playing") return;
  if (attempt === 1 && !offline()) { if (P.pendingSeek == null && confirmSeek == null && engine.t > 0) confirmSeek = engine.t; const p = engine.retry(); if (p && p.catch) p.catch(() => {}); stallT = setTimeout(() => stalled(tok, 2), STALL_MS); return; }
  cutOff();
}
const position0 = () => P.pendingSeek ?? confirmSeek ?? (engine.t > 0 ? engine.t : null);
/** le réseau a arrêté la musique : pause au même endroit, avec la raison */
function cutOff() {
  const keep = position0(), m = offline() ? CUT() : T("Le son ne démarre pas (réseau ?). Touche lecture pour réessayer.");
  clearTimeout(stallT); engine.pause(); needsReload = true; P.pendingSeek = keep; confirmSeek = null; cutAt = Date.now(); badRow = 0;
  setState("paused", m); emit("error", m); save();
}
export function toggle() {
  if (!P.al) return;
  cutAt = 0;
  if (P.state !== "loading" && !P.tracks.length) { unlock(); reloads = 0; reload(true); return; }     // les pistes n'ont pas pu arriver : on les redemande
  if (P.state === "loading") { wanted = !wanted; if (wanted) unlock(); setState("loading", ""); return; }
  if (P.state === "starting" || P.state === "flip") { clearTimeout(startT); turning = false; setState("ready", ""); return; }
  if (P.state === "playing") { engine.pause(); setState("paused"); save(); return; }
  if (P.state === "end") { P.side = 0; P.i = firstPlayable(0); drop(); return; }
  if (P.state === "ready") { drop(); return; }
  if (P.state === "paused" && !P.started) { drop(); return; }
  unlock();
  if (engine.isLoaded(P.tracks[P.i]) && !needsReload) { watch(); const p = engine.play(); if (p && p.catch) p.catch(() => {}); setState("playing", ""); }
  else startTrack(P.i < 0 ? firstPlayable(P.side) : P.i, P.pendingSeek);
}
export function playTrack(i: number) { if (!playable(i)) return; unlock(); go(i); }
/** passer à une piste ; pendant que le disque se retourne, elle est seulement choisie : le bras s'y posera */
function go(i: number) { if (P.state !== "flip") { startTrack(i, 0); return; } P.i = i; P.pendingSeek = 0; emit("track", current()); save(); }
export function next() {
  if (isRadio()) {
    unlock(); if (advance()) return;
    /* le disque suivant n'est pas encore trouvé (premier démarrage, réseau lent) : un autre morceau du même disque, jamais de silence */
    const more = P.tracks.map((_t, i) => i).filter(i => i !== P.i && playable(i)); if (more.length) { emit("queue"); startTrack(more[Math.floor(Math.random() * more.length)], 0); return; }
    engine.pause(); setState("end", T("Je cherche l'artiste suivant…")); return;
  }
  const side = P.sides[P.side]; if (!side) return;
  const k = side.idx.indexOf(P.i), rest = side.idx.slice(k + 1).filter(playable);
  if (rest.length) { go(rest[0]); return; }
  if (P.state !== "flip") endOfSide();
}
export function prev() {
  if (P.state !== "flip" && engine.t > 4) { engine.seek(0); return; }
  const side = P.sides[P.side]; if (!side) return;
  const k = side.idx.indexOf(P.i), before = side.idx.slice(0, Math.max(0, k)).filter(playable);
  if (before.length) go(before[before.length - 1]); else engine.seek(0);
}
function endOfSide() {
  engine.pause();
  const nx = P.sides.findIndex((_s, k) => k > P.side && firstPlayable(k) >= 0);
  if (nx >= 0) { turnTo(nx); return; }
  /* fin du disque */
  if (advance()) return;
  setState("end", T("Fin du disque")); clearResume();
}
/** disque suivant de la file (escale de l'avion, bac) ; false s'il n'y en a plus */
function advance() { const nx = P.queue.shift(); if (!nx) return false; emit("advance", nx); void load(nx, {autoplay: true}); return true; }
/** passer tout de suite au disque suivant, sans finir celui-ci (« Escale suivante ») */
export function skipDisc() { if (!P.queue.length) return; unlock(); advance(); }
/* ---------- changer de face, sans rien toucher ----------
   Le bras se lève et s'écarte → le disque se retourne → le bras se place, descend, la musique part.
   Platine pas à l'écran (téléphone verrouillé, autre onglet de l'app) : on enchaîne tout de suite, sinon ce serait un silence inexpliqué
   (et l'iPhone endort les minuteries d'une page cachée : la face B ne partirait jamais). */
let turning = false;
/** la platine est-elle sous les yeux ? (réglé par ui-deck.ts) */
export const stage = {seen: () => true};
const watched = () => !(typeof document !== "undefined" && document.hidden) && stage.seen();
function turnTo(s: number) {
  const al = P.al, armOver = P.state === "playing" || P.state === "paused" || P.state === "starting";
  clearTimeout(startT); engine.pause();
  P.side = s; P.i = firstPlayable(s);
  if (!watched()) { startTrack(P.i, 0); return; }
  P.pendingSeek = 0; turning = true;
  setState("flip", T("Je retourne le disque · face {0}", {0: P.sides[s].l})); emit("track", current()); save();
  startT = setTimeout(() => {
    emit("flip", s);
    startT = setTimeout(() => { if (P.al === al && P.state === "flip") drop(); }, DISC_FLIP_MS);
  }, armOver ? ARM_OUT_MS : 0);
}
export function goSide(s: number) { if (s === P.side && (P.state === "playing" || P.state === "flip")) return; if (firstPlayable(s) < 0) return; unlock(); turnTo(s); }
export function seekFrac(f: number) { engine.seek(f * engine.d); }
export function skip(sec: number) { engine.seek(engine.t + sec); }
/** position affichée : tant que la piste n'est pas rechargée (app rouverte, en pause), c'est la position mémorisée */
export const time = () => (P.pendingSeek != null && !engine.isLoaded(current())) ? {t: P.pendingSeek, d: engine.d} : {t: engine.t, d: engine.d};

/* ---------- événements du moteur ---------- */
/** pistes muettes d'affilée : à la deuxième, c'est le réseau, pas le disque (sinon il défilait jusqu'au bout, sans un son) */
let badRow = 0;
let errTries = 0, lastPos = 0, confirmSeek: number | null = null;
const events = {
  ended() {
    if (P.state !== "playing") return;
    if (sleepT && Date.now() >= sleepT) { sleepT = 0; needsReload = true; P.pendingSeek = null; setState("paused", T("Minuteur terminé. Bonne nuit !")); save(); return; }
    next();
  },
  meta() {
    if (!P.pendingSeek) return;
    /* normalement déjà au bon endroit (position donnée au chargement) ; sinon on y va */
    if (engine.t < P.pendingSeek - 1.5) engine.seek(P.pendingSeek);
    confirmSeek = P.pendingSeek; P.pendingSeek = null;
  },
  paused() { if (P.state === "playing") { setState("paused"); save(); } },
  resumed() { if (P.state === "paused" || P.state === "ready") setState("playing"); },
  playing() {
    errTries = 0; badRow = 0; heard = true; clearTimeout(stallT);
    /* iOS ignore parfois un déplacement demandé trop tôt : on vérifie au vrai départ du son */
    if (confirmSeek != null) { if (engine.t < confirmSeek - 1.5) engine.seek(confirmSeek); confirmSeek = null; }
  },
  /* en pleine lecture, le son n'arrive plus : même garde-fou qu'au départ */
  waiting() { if (P.state === "playing" && heard) watch(); },
  async error() {
    const al = P.al, tr = current(); if (!al || !tr) return;
    const keep = position0(), hold = () => { needsReload = true; P.pendingSeek = keep; };   // en pause : on rechargera à la reprise, sans relancer le son
    if (offline()) { errTries = 0; if (P.state === "playing") cutOff(); else hold(); return; }
    if (errTries < 1) {
      errTries++; const u = await refreshTrack(tr);
      if (current() !== tr) { errTries = 0; return; }        // autre disque ou autre piste entre-temps
      if (u) { tr.src = u; if (P.state === "playing") startTrack(P.i, keep); else hold(); return; }
      if (!offline()) forgetTracks(al);
    }
    errTries = 0; if (P.state !== "playing") { hold(); return; }
    if (offline() || ++badRow > 1) { cutOff(); return; }
    emit("error", T("Extrait indisponible")); next();
  },
  time() {
    emit("time", time());
    const now = Date.now(); if (now - lastPos >= SAVE_EVERY_MS) { lastPos = now; save(); position(); }
  }
};
engine.bind(events);
/* fermeture / passage en arrière-plan : on mémorise la position exacte */
if (typeof document !== "undefined") document.addEventListener("visibilitychange", () => { if (!document.hidden) return; if (turning) startTrack(P.i, 0); else save(); });
if (typeof window !== "undefined") window.addEventListener("pagehide", () => save());

/* ---------- reprise : exactement là où tu t'étais arrêté (au dixième de seconde), en pause ---------- */
function save() {
  if (!P.al || P.i < 0) return;
  /* position pas encore rejointe (app rouverte sans relancer, ou extrait en cours de chargement) :
     on garde la position mémorisée au lieu d'écrire 0:00 */
  const t = P.pendingSeek != null ? P.pendingSeek : (confirmSeek != null && engine.t < confirmSeek - 1.5 ? confirmSeek : engine.t);
  const d = P.pendingSeek == null && engine.isLoaded(current()) ? Math.round(engine.d * 10) / 10 : undefined;   // durée connue seulement si la piste est chargée
  saveResume({al: {...slim(P.al), dzId: P.al.dzId || null, appleId: P.al.appleId || null, cc: P.al.cc || null}, i: P.i, t: Math.round(t * 10) / 10, d, side: P.side, ctx: P.ctx || null, queue: P.queue.map(x => slim(x))});
}
export async function restore() {
  const r = loadResume(); if (!r || !r.al) return false;
  /* arrêté à la toute fin d'une piste : on la reprend au début plutôt que de la voir finir aussitôt */
  const t = r.d && (r.t || 0) >= r.d - 1 ? 0 : Math.max(0, r.t || 0);
  return load(r.al as Album, {at: {i: r.i, t}, ctx: r.ctx || null, queue: (r.queue || []) as Album[]});
}

/* ---------- écran verrouillé / Centre de contrôle ---------- */
const ms = typeof navigator !== "undefined" && "mediaSession" in navigator ? navigator.mediaSession : null;
if (ms) {
  const h = (a: MediaSessionAction, f: MediaSessionActionHandler) => { try { ms.setActionHandler(a, f); } catch (e) { /* non géré */ } };
  h("play", () => toggle()); h("pause", () => { if (P.state === "playing" || P.state === "flip") toggle(); });
  h("nexttrack", () => next()); h("previoustrack", () => prev());
  h("seekbackward", d => skip(-((d && d.seekOffset) || 15))); h("seekforward", d => skip((d && d.seekOffset) || 15));
  h("seekto", d => { if (d && d.seekTime != null) engine.seek(d.seekTime); });
}
let metaKey = "";
function media() {
  if (!ms) return;
  try { ms.playbackState = P.state === "playing" || P.state === "flip" ? "playing" : (P.al ? "paused" : "none"); } catch (e) { /* */ }
  const tr = current(); if (!P.al || !tr) return;
  const k = P.al.id + ":" + tr.i; if (k === metaKey) return; metaKey = k;
  try {
    const art = P.al.cover ? [{src: P.al.cover.replace(/\/\d+x\d+bb\./, "/600x600bb."), sizes: "600x600", type: "image/jpeg"}] : [];
    ms.metadata = new MediaMetadata({title: tr.t, artist: tr.a || P.al.a, album: P.al.t + " · " + T("Face {0}", {0: P.sides[P.side] ? P.sides[P.side].l : "A"}), artwork: art});
  } catch (e) { /* */ }
}
function position() { if (!ms || !ms.setPositionState) return; try { const {t, d} = time(); if (d > 0 && t <= d) ms.setPositionState({duration: d, position: t, playbackRate: 1}); } catch (e) { /* */ } }
export const sourceLabel = (al?: Album | null) => (al && (al.src || srcOf(al)) === "deezer") ? "Deezer" : "Apple Music";
