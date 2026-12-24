/* =====================================================================
   ÉCRAN PLATINE : le rituel. Touche lecture → le plateau tourne → le bras se pose → la musique part.
   Face A → le disque se retourne tout seul → face B. Pas de bouton « poser le diamant », pas d'aléatoire.
   Glisser la pochette vers le haut = notes de pochette (crédits, histoire, label, année).
   ===================================================================== */
import {appleAff} from "../money/money";
import "./platine.css";
import {el, btn, svgBtn, link, ICON, cover, toast, fmtTime, emptyState} from "../../core/dom";
import {playWanted, unlock, P, on, toggle, next, prev, skipDisc, goSide, playTrack, seekFrac, time, sourceLabel, setCrackle, setSkate, engineInfo, current, isRadio, stage, ARM_SWING_MS, CUE_DROP_MS, type PlayerModel} from "./player";
import {openListen, closeListen, ICON_LISTEN} from "./listen-out";
import {openPressage} from "./vinyl-panel";
import {startRadio, stopRadio, stationFor, wholeAlbum, sleepSheet, sleepLeft, initRadio, WORLD_FM} from "./radio";
import {openFinish, onModel} from "./finish-panel";
import {SET, saveSet, isHeart, toggleHeart, onChange, isOwned, toggleOwned, isWanted, toggleWanted} from "../../core/store";
import {keepBtn, crateSheet} from "../../shared/ui-common";
import {dayCard} from "../bac/ui-day";
import {SC} from "../discovery/curation";
import {NAV} from "../../app/nav";
import type {Album} from "../../core/types";
import {turntable, armAngle} from "./turntable";
import {DECK, pickSpeed, settle, setPower, syncDeck} from "./controls";
import {lookFor, ttModel} from "./models";
import {linerSheet} from "./liner-sheet";
import {pickForReview} from "../community/ui-community";
import {t as T, tk, tn} from "../../i18n/i18n";

/** contexte d'écoute (scène, vol, disque du jour…) transmis par l'écran qui a lancé le disque
    (lk / lv : texte français et variables, pour retraduire l'étiquette si la langue change) */
interface PlayCtx { label?: string; kind?: string; lk?: string; lv?: Record<string, string | number> }
/** disque en cours enregistré avant les langues (étiquette française seule) : on retrouve sa clé pour la retraduire */
const OLD_CTX: Record<string, [RegExp, string]> = {
  bac: [/^Bac (.+)$/, tk("Bac {0}")], crate: [/^Bac · (.+)$/, tk("Playlist · {0}")], far: [/^Ailleurs · (.+)$/, tk("Ailleurs · {0}")], review: [/^Avis · (.+)$/, tk("Avis · {0}")],
  day: [/^Disque du jour$/, tk("Disque du jour")], side: [/^Mis de côté$/, tk("Mis de côté")], heart: [/^Coup de cœur$/, tk("Coup de cœur")], shop: [/^Scanné en magasin$/, tk("Scanné en magasin")]};
function ctxLabel(c: PlayCtx): string {
  if (c.lk) return T(c.lk, c.lv);
  const o = c.kind ? OLD_CTX[c.kind] : undefined, m = o && c.label ? o[0].exec(c.label) : null;
  return o && m ? T(o[1], {0: m[1] || ""}) : c.label || "";
}

/* ---------- textes affichés (purs : testés dans tests/deck.test.ts) ---------- */
const hasPreview = (p: PlayerModel) => p.tracks.some(t => t.src);
const sideL = (p: PlayerModel, s = p.side) => p.sides[s] ? p.sides[s].l : "A";

/** message sous les commandes, selon l'état du lecteur */
export function deckMessage(p: PlayerModel): string {
  const s = p.state;
  if (s === "loading") return playWanted() ? T("La musique part dès que le disque est prêt.") : T("Je sors le disque de sa pochette…");
  if (s === "starting") return T("Le bras se pose…");
  if (s === "ready") return hasPreview(p) ? T("Touche lecture : le disque tourne, le bras se pose, la musique part.") : p.msg;
  if (s === "end" && (p.ctx as PlayCtx | null)?.kind === "radio") return p.msg;
  if (s === "flip") return p.msg;
  if (s === "end") return T("Fin du disque. Touche lecture pour le réécouter.");
  if (s === "paused" && p.msg) return p.msg;     // problème signalé (son bloqué, lecture refusée…)
  if (s === "paused" && p.pendingSeek != null) {
    const side = p.sides[p.side] || {idx: []}, n = Math.max(0, side.idx.indexOf(p.i)) + 1;
    return T("Reprise · face {0}, piste {1}", {0: sideL(p), 1: n}) + (p.pendingSeek > 2 ? T(" à {0}", {0: fmtTime(p.pendingSeek)}) : "");
  }
  return "";
}
/** pourquoi ce disque est là */
export function contextLine(p: PlayerModel): string {
  const ctx = p.ctx as PlayCtx | null;
  if (ctx && (ctx.lk || ctx.label)) return ctxLabel(ctx) + (p.al && p.al.why && ctx.kind !== "day" ? " · " + p.al.why : "");
  return p.al && p.al.why ? T("Pourquoi ce disque : {0}", {0: p.al.why}) : "";
}
/** badge de source : on dit honnêtement « Extrait 30 s » */
export function sourceBadge(al: Album, full: boolean) {
  if (full) return T("Écoute intégrale");
  void al;   // la source (Apple Music / Deezer) est déjà dite par le lien juste dessous
  return T("Extrait 30 s");
}
/** avancée du bras dans la face (0 → 1) */
export function sideProgress(p: PlayerModel, t: number, d: number) {
  const s = p.sides[p.side]; if (!s) return 0;
  const f = Math.max(0, Math.min(1, d ? t / d : 0)), k = Math.max(0, s.idx.indexOf(p.i));
  return (k + f) / Math.max(1, s.idx.length);
}

/* ---------- écran ---------- */
interface Refs { crk?: HTMLButtonElement; own?: HTMLButtonElement; want?: HTMLButtonElement; h2?: HTMLElement; by?: HTMLElement;
  head?: HTMLElement; deck?: HTMLElement; ctx?: HTMLElement;
  bar?: HTMLElement; t1?: HTMLElement; t2?: HTMLElement; tt?: HTMLElement; pp?: HTMLButtonElement; msg?: HTMLElement; heart?: HTMLButtonElement;
  sides?: HTMLElement; list?: HTMLOListElement; nextUp?: HTMLElement; sleep?: HTMLElement;
}
let V: HTMLElement | null = null, R: Refs = {};
export function mountDeck(view: HTMLElement) {
  V = view;
  on("load", () => render()); on("state", () => updState()); on("track", () => { updTrack(); updState(); });
  on("time", () => updTime());
  on("flip", () => { const w = R.deck, d = w?.querySelector(".rg-flip"); if (!w || !d) return; [w, d].forEach(x => x.classList.remove("flipping")); void w.offsetWidth; [w, d].forEach(x => x.classList.add("flipping")); });
  stage.seen = () => view.classList.contains("on");
  on("error", (m: string) => toast(m));
  on("advance", (al: Album) => { if (!isRadio()) toast(T("Escale suivante : {0}", {0: al.t})); });
  on("queue", () => { drawNext(); updTrack(); }); initRadio();
  onChange(w => { if (w === "heart") updHeart(); if (w === "vinyl") updMine(); });   // retiré depuis l'onglet Coups de cœur : le cœur s'éteint
  onModel(m => { settle(m); setSkate(DECK.skate); render(); });   // autre platine : même disque, même lecture
  render();
}

/** langue changée : on redessine la platine (même disque, même lecture) */
export function refreshDeck() { render(); }

function header(sub: string) {
  const h = el("header", "vhead dk-head"), t = el("div");
  t.append(el("div", "kick", sub), el("h1", "", T("Platine")));
  /* « Pressage » : la matière du disque, réglée en direct (on remonte pour voir la platine au-dessus du tiroir) */
  const vy = svgBtn("ib dk-press", ICON.vinyl, T("Pressage du vinyle"), () => openPressage());
  /* « Finition » : couleur + matériau de la platine, réglés en direct de la même façon */
  const fin = svgBtn("ib dk-finish", ICON.deck, T("Finition de la platine"), () => openFinish());
  const acts = el("div", "dk-acts"); acts.append(vy, fin); h.append(t, acts); return h;
}
/** « Écouter en entier » : le morceau en cours (ou le disque) sur Deezer, Spotify, Apple Music ou YouTube Music */
function listenBtn(al: Album) {
  const b = btn("pill lbtn", null) as HTMLButtonElement; b.innerHTML = ICON_LISTEN + "<span>" + T("Écouter en entier") + "</span>";
  b.setAttribute("aria-haspopup", "menu"); b.setAttribute("aria-expanded", "false");
  b.addEventListener("click", () => {
    const t = current();
    openListen(b, {a: (t && t.a) || al.a, t: t ? t.t : al.t, url: t ? t.url : null},
      () => { if (P.state === "playing" || P.state === "starting") toggle(); });   // jamais deux sons en même temps
  });
  return b;
}

/** pochette : toucher ou glisser vers le haut = notes de pochette */
function sleeve(al: Album) {
  const sl = el("button", "dk-sleeve"); sl.type = "button"; sl.setAttribute("aria-label", T("Notes de pochette"));
  sl.append(cover(al, true), el("i", "sw", "↑"));
  let y0: number | null = null;
  sl.addEventListener("pointerdown", e => { y0 = e.clientY; });
  sl.addEventListener("pointermove", e => { if (y0 != null && y0 - e.clientY > 36) { y0 = null; linerSheet(al); } });
  sl.addEventListener("pointerup", () => { if (y0 != null) linerSheet(al); y0 = null; });
  sl.addEventListener("pointercancel", () => { y0 = null; });
  return sl;
}

let lastId: string | null | undefined = null;
function render() {
  if (!V) return; closeListen(); V.textContent = ""; R = {};
  if ((P.al && P.al.id) !== lastId) { lastId = P.al && P.al.id; V.scrollTop = 0; }
  const al = P.al;
  if (!al) {
    V.appendChild(header(T("Aucun disque")));
    const st = el("div", "dk-stage idle"); st.appendChild(turntable(null, lookFor(SET), {model: ttModel(SET)})); V.appendChild(st);
    /* message + les deux chemins (bac, atlas) groupés sous le message, puis le disque du jour */
    const ways = el("div", "deck-ways");
    ways.append(btn("pill cop", T("Découvrir des artistes"), () => void startRadio({sc: WORLD_FM, dec: null})), btn("pill ghost", T("Ouvrir le Bac"), () => NAV.go("bac")), btn("pill ghost", T("Ouvrir l'Atlas"), () => NAV.go("atlas")));
    V.append(emptyState({cls: "deck-empty", title: T("La platine attend un disque."), text: T("Sors-en un du bac, ou commence par celui du jour."), action: ways}), dayCard("indeck"));
    return;
  }
  const sc = al.sc ? SC.get(al.sc) : null;
  V.style.setProperty("--a", (sc && sc.acc) || "var(--cop)");
  R.head = header(T("Face {0}", {0: sideL(P)})); V.appendChild(R.head);
  const plate = el("div", "dk-stage"); R.deck = turntable(al, lookFor(SET), {model: ttModel(SET), onStartStop: startStop, onPower: power, onCue: cueLever, onSkate: setSkate, onPrev: () => prev(), onNext: () => next(), onFace: otherSide, onCrackle: () => R.crk?.click()}); plate.appendChild(R.deck);
  V.appendChild(plate);

  /* pochette + titre */
  const now = el("div", "dk-now");
  const m = el("div", "dk-meta"); R.h2 = el("h2"); R.by = el("p"); m.append(R.h2, R.by); names();
  const srcl = el("div", "srcline");
  srcl.appendChild(el("span", "badge", sourceBadge(al, engineInfo().full)));
  if (al.url) srcl.appendChild(link("srclink", (sourceLabel(al) === "Deezer" ? "Deezer" : "Apple Music") + " ↗", appleAff(al.url)));
  m.append(srcl, listenBtn(al)); now.append(sleeve(al), m); V.appendChild(now);   // (« Mettre de côté » est passé à côté de « Suivant »)
  R.ctx = el("p", "dk-ctx", ""); V.appendChild(R.ctx);

  /* progression + commandes */
  const prog = el("div", "dk-prog"), tr = el("div", "tr"); R.bar = el("i"); tr.appendChild(R.bar);
  tr.addEventListener("click", e => { const r = tr.getBoundingClientRect(); seekFrac(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width))); });
  const tm = el("div", "tm"); R.t1 = el("span", "", "0:00"); R.t2 = el("span", "", "0:30"); R.tt = el("span", "tt", ""); tm.append(R.t1, R.tt, R.t2); prog.append(tr, tm); V.appendChild(prog);
  /* une seule ligne, sous le pouce : ❤ coup de cœur · ⏮ · ⏯ · ⏭ · 🔖 mettre de côté */
  const ctl = el("div", "dk-ctl"); R.pp = svgBtn("pp", ICON.play, T("Lecture / pause"), () => toggle());
  R.heart = svgBtn("rb heart", ICON.heart, T("Coup de cœur"), () => {
    const t = current(); if (!P.al) return;
    const on = toggleHeart(P.al, t ? {i: t.i, t: t.t} : null);
    R.heart!.classList.remove("pop"); void R.heart!.offsetWidth; if (on) R.heart!.classList.add("pop");
    try { if (on && navigator.vibrate) navigator.vibrate(10); } catch (x) { /* non géré (iPhone) */ }
    toast(on ? T("Coup de cœur{0}", {0: (t ? " · " + t.t : "")}) : T("Retiré de tes coups de cœur")); updHeart();
  }) as HTMLButtonElement;
  ctl.append(R.heart, svgBtn("rb", ICON.prev, T("Piste précédente"), () => prev()), R.pp, svgBtn("rb", ICON.next, T("Piste suivante"), () => next()), keepBtn(() => P.al, "rb"));
  V.appendChild(ctl);
  R.nextUp = el("div", "dk-nextup"); V.appendChild(R.nextUp); drawNext();
  R.msg = el("p", "dk-msg", ""); V.appendChild(R.msg);

  /* faces + pistes */
  R.sides = el("div", "seg sides"); V.appendChild(R.sides);
  R.list = el("ol", "tracks"); V.appendChild(R.list);
  V.appendChild(el("p", "fine", P.sides.length > 1 ? T("Faces estimées d'après la durée des pistes (le découpage réel du vinyle peut différer).") : ""));

  /* réglages rapides */
  const foot = el("div", "dk-foot");
  const cr = btn("tog" + (SET.crackle ? " on" : ""), T("Craquement"), () => { SET.crackle = !SET.crackle; saveSet(); setCrackle(SET.crackle); cr.classList.toggle("on", SET.crackle); if (R.deck) syncDeck(R.deck); });
  R.crk = cr; foot.append(cr, btn("tog", T("Notes de pochette"), () => linerSheet(al)), btn("tog", T("Playlist"), () => crateSheet(al)), btn("tog", T("Shop"), () => NAV.shop(al)), btn("tog", T("Mon avis"), () => pickForReview()));
  /* platine sans boutons : 33/45 se choisit ici */
  if (ttModel(SET) === "ref") { const sp = btn("tog", T("{0} tours", {0: 45}), () => { pickSpeed(DECK.speed === 45 ? 33 : 45); show(); }), show = () => { sp.classList.toggle("on", DECK.speed === 45); sp.setAttribute("aria-pressed", String(DECK.speed === 45)); }; show(); foot.prepend(sp); }
  V.appendChild(foot);
  /* ce disque chez moi : sans passer par le Shop (qui reste l'endroit pour préciser l'édition) */
  const mine = el("div", "dk-foot dk-mine");
  R.own = btn("tog", "", () => toast(toggleOwned(al) ? T("Ajouté à tes vinyles") : T("Retiré de tes vinyles")));
  R.want = btn("tog", "", () => toast(toggleWanted(al) ? T("Ajouté à ta wishlist vinyle") : T("Retiré de ta wishlist")));
  mine.append(R.own, R.want); V.appendChild(mine); updMine();
  renderTracks(); updTrack(); updState(); updTime();
}

/** « Je l'ai en vinyle » / « Wishlist vinyle » : l'état du disque posé (le même que dans le Shop) */
function updMine() {
  const o = isOwned(P.al), w = isWanted(P.al); if (!R.own || !R.want) return;
  R.own.textContent = o ? T("✓ Je l'ai en vinyle") : T("Je l'ai en vinyle"); R.want.textContent = w ? T("★ Dans ta wishlist") : T("Wishlist vinyle");
  ([[R.own, o], [R.want, w]] as [HTMLElement, boolean][]).forEach(([b, on]) => { b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); });
}
/** le grand titre : l'album ; en mode découverte, le morceau d'abord (on découvre un artiste, pas un album) */
function names() {
  const al = P.al, t = isRadio() ? current() : null, y = al && (al.y0 || al.year); if (!al || !R.h2 || !R.by) return;
  R.h2.textContent = t ? t.t : al.t; R.by.textContent = al.a + (t ? " · " + al.t : "") + (y ? " · " + y : "");
  if (R.ctx) R.ctx.textContent = contextLine(P);                    // découverte lancée ou arrêtée : la ligne suit
}
/** sous les commandes : le disque suivant (avion, bac, découverte), et le mode découverte à lancer ou à arrêter */
function drawNext() {
  if (!R.nextUp) return; names(); R.nextUp.textContent = "";
  if (P.queue.length) {
    const nx = P.queue[0], nsc = nx.sc ? SC.get(nx.sc) : null, vol = (P.ctx as PlayCtx | null)?.kind === "vol";
    const sk = btn("pill ghost dk-skip", null, () => skipDisc());
    sk.append(el("span", "", vol ? T("Passer à l'escale suivante · {0}", {0: nsc ? nsc.lieu.split(" · ")[0] : nx.t}) : isRadio() ? T("Artiste suivant · {0}", {0: nx.a}) : T("Disque suivant · {0}", {0: nx.t})), el("i", "", "→"));
    R.nextUp.appendChild(sk);
  }
  const s = stationFor(P.al), r = el("div", "dk-radio"), radio = isRadio();
  if (radio && P.al) {
    const who = P.al.a, more = el("div", "dk-radio"), x = btn("tog", null, () => NAV.artist(who)), w = btn("tog", null, () => wholeAlbum());
    x.append(el("span", "", T("Plus de {0}", {0: who}))); w.append(el("span", "", T("Tout l'album"))); more.append(x, w); R.nextUp.appendChild(more);
  }
  const b = btn("tog" + (radio ? " on" : ""), null, () => { if (isRadio()) stopRadio(); else void startRadio(s || {sc: WORLD_FM, dec: null}, P.al); }); b.innerHTML = ICON.compass; b.append(el("span", "", T("Découverte"))); b.setAttribute("aria-pressed", String(radio));
  const z = btn("tog", null, () => sleepSheet(() => updSleep())); z.innerHTML = ICON.moon; R.sleep = el("span"); z.appendChild(R.sleep); updSleep();
  r.append(b, z); R.nextUp.appendChild(r);
}
function updSleep() { if (!R.sleep) return; const n = sleepLeft(), s = n ? T("Encore {0} min", {0: n}) : T("Minuteur"); if (R.sleep.textContent !== s) { R.sleep.textContent = s; R.sleep.parentElement!.classList.toggle("on", !!n); } }

/** égaliseur de la piste en cours : trois barres (animées en transform) */
const eqBars = () => { const u = el("u", "eq"); u.append(el("i"), el("i"), el("i")); return u; };
function renderTracks() {
  if (!R.list || !R.sides) return;
  R.sides.textContent = "";
  P.sides.forEach((s, k) => { const b = btn(k === P.side ? "on" : "", T("Face {0}", {0: s.l}), () => { if (k === P.side) return; if (P.state === "ready") { P.side = k; P.i = s.idx[0]; renderTracks(); updState(); } else goSide(k); }); R.sides!.appendChild(b); });
  R.sides.hidden = P.sides.length < 2;
  R.list.textContent = "";
  const side = P.sides[P.side]; if (!side) { if (!P.tracks.length) R.list.appendChild(el("li", "empty sm", P.state === "loading" ? T("Je sors la liste des pistes…") : (P.msg || ""))); return; }
  side.idx.forEach((i, k) => {
    const t = P.tracks[i], li = el("li", "trk" + (t.src ? "" : " off") + (i === P.i ? " cur" : "")); li.dataset.i = String(i);
    li.append(el("i", "", side.l + (k + 1)), el("b", "", t.t), el("span", "", t.ms ? fmtTime(t.ms / 1000) : ""), eqBars());
    if (t.src) li.addEventListener("click", () => playTrack(i)); R.list!.appendChild(li);
  });
}
/** le cœur s'allume si le morceau en cours est un coup de cœur */
function updHeart() {
  if (!R.heart || !P.al) return;
  const t = current(), on = isHeart(P.al, t ? {i: t.i, t: t.t} : null);
  R.heart.classList.toggle("on", on); R.heart.setAttribute("aria-pressed", String(on));
  R.heart.setAttribute("aria-label", on ? T("Retirer des coups de cœur") : T("Coup de cœur"));
}
function updTrack() {
  updHeart(); names();
  if (!R.list) return;
  R.list.querySelectorAll<HTMLElement>(".trk").forEach(li => li.classList.toggle("cur", +(li.dataset.i || -1) === P.i));
  const t = current(), s = P.sides[P.side]; if (R.tt) R.tt.textContent = t ? (s ? s.l + (s.idx.indexOf(t.i) + 1) + " · " : "") + t.t : "";
  if (R.head) R.head.querySelector(".kick")!.textContent = T("Face {0}", {0: s ? s.l : "A"}) + (isRadio() ? " · " + T("Découverte") : P.queue.length ? " · " + tn(P.queue.length, "{n} escale ensuite", "{n} escales ensuite") : "");
  if (R.sides && s && !R.sides.querySelector(".on")?.textContent?.endsWith(s.l)) renderTracks();
}
/* lancement : bras levé pendant le pivot (ARM_SWING_MS), puis il se pose (CUE_DROP_MS), puis le son part (player.ts) */
/* ---------- levier CUE, POWER ----------
   air : null = bras posé ; "spin" = levé, le disque tourne toujours ; "still" = levé, disque arrêté ; "down" = il redescend, la musique va reprendre.
   Pour le lecteur, bras levé = pause : écran verrouillé, reprise et minuteur ne changent pas. */
let air: null | "spin" | "still" | "down" = null, airT: ReturnType<typeof setTimeout> | undefined;
function setAir(a: typeof air) { clearTimeout(airT); air = a; updState(); }
function cueLever() {
  if (P.state === "playing") { air = "spin"; toggle(); updState(); return; }
  if (P.state !== "paused" || !P.started) { toast(ttModel(SET) !== "ref" ? T("Le bras est au repos : START · STOP le pose sur le disque") : T("Le bras est au repos : touche le disque pour lancer la musique")); return; }
  if (air === "still") { setAir(null); return; }
  if (air !== "spin") { setAir(air ? "spin" : "still"); return; }
  unlock(); setAir("down");
  airT = setTimeout(() => { if (air === "down" && P.state === "paused") toggle(); }, CUE_DROP_MS);
}
/** bras levé et disque qui tourne : START · STOP arrête le plateau ; sinon, comme le bouton lecture */
function startStop() { if (P.state === "paused" && (air === "spin" || air === "down")) setAir("still"); else toggle(); }
/** touche A/B de la Console : l'autre face, tout de suite */
function otherSide() {
  if (P.sides.length < 2) { toast(T("Ce disque n'a qu'une face ici")); return; }
  goSide((P.side + 1) % P.sides.length);
}
function power(on: boolean) {
  if (on) return;
  if (P.state === "playing" || P.state === "starting" || P.state === "flip" || (P.state === "loading" && playWanted())) toggle();
  if (air === "spin" || air === "down") setAir("still");
}

let cueT: ReturnType<typeof setTimeout> | undefined, cueFor: HTMLElement | null = null;
function cue(deck: HTMLElement, s: string) {
  if (s !== "starting") { clearTimeout(cueT); cueFor = null; deck.classList.toggle("cue-up", s === "flip" || air === "spin" || air === "still"); return; }   // face finie : le bras se lève et s'écarte
  if (cueFor === deck) return;                      // déjà en cours pour ce lancement
  cueFor = deck; deck.classList.add("cue-up");
  clearTimeout(cueT); cueT = setTimeout(() => deck.classList.remove("cue-up"), ARM_SWING_MS);
}
function updState() {
  if (!V) return;
  const s = P.state, deck = R.deck;
  document.body.classList.toggle("playing", s === "playing");
  if (!deck || !R.pp || !R.msg) return;
  if (s !== "paused") { clearTimeout(airT); air = null; }
  if (s === "playing" || s === "starting" || s === "flip") setPower(true);          // lancer un disque rallume la platine
  cue(deck, s);
  deck.classList.toggle("spin", s === "playing" || s === "starting" || air === "spin" || air === "down"); syncDeck(deck); deck.classList.toggle("armdown", s === "playing" || s === "paused" || s === "starting");
  R.pp.innerHTML = s === "playing" || s === "starting" || s === "flip" ? ICON.pause : ICON.play;
  R.pp.classList.toggle("resume", (s === "paused" && P.pendingSeek != null) || (s === "ready" && hasPreview(P)));
  R.msg.textContent = air === "spin" ? (["dj", "mix", "retro"].includes(ttModel(SET)) ? T("Bras levé : touche CUE pour le reposer au même endroit") : T("Bras levé : touche le petit levier pour le reposer au même endroit")) : deckMessage(P);
  if (R.ctx) R.ctx.textContent = contextLine(P);
  updTime();
}
function updTime() {
  updSleep();
  if (!R.bar || !R.t1 || !R.t2) return; const {t, d} = time(); const f = Math.max(0, Math.min(1, d ? t / d : 0));
  R.bar.style.width = (f * 100).toFixed(2) + "%"; R.t1.textContent = fmtTime(t); R.t2.textContent = fmtTime(d || 30);
  if (!P.sides[P.side] || !R.deck) return;
  const down = P.state === "playing" || P.state === "paused" || P.state === "starting";
  /* posé sur le bras seul : sur la platine entière, ses 200 éléments étaient recalculés 4 fois par seconde (micro-saccades) */
  R.deck.querySelector<SVGElement>(".rg-arm")?.style.setProperty("--arm", armAngle(down, P.state === "starting" ? 0 : sideProgress(P, t, d), ttModel(SET)) + "deg");
}
