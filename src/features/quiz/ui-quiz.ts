/* =====================================================================
   DÉFI « à l'aveugle » : l'écran (plein écran, au-dessus des onglets). Règles et points : quiz.ts · carte : map.ts.
   Écouter → poser l'épingle et choisir la décennie → le genre → l'artiste → la réponse, avec la pochette (à garder ou à écouter) → au suivant.
   ===================================================================== */
import "./quiz.css";
import {el, btn, svgBtn, ICON, cover, openSheet, closeSheet, sheetIsOpen, toast} from "../../core/dom";
import {deezerFirst, resolveItem, albumTracks, loadArtist, refreshTrack} from "../../services/data";
import {P, toggle as deckToggle} from "../platine/player";
import {worldScene, inArtistEra} from "../discovery/discover";
import {keepBtn} from "../../shared/ui-common";
import {NAV} from "../../app/nav";
import {rng} from "../../core/util";
import {SET} from "../../core/store";
import type {Album, Track} from "../../core/types";
import type {Artist, CurItem} from "../discovery/types";
import {t as T, tk, tn, lbl, nb, fmtNum, fmtDate, countryName} from "../../i18n/i18n";
import {COUNTRIES} from "../../data/countries";
import {quizMap, type QuizMap} from "./map";
import {planDay, planSelection, planWorld, dayKey, km, placeScore, yearScore, placeMax, pickMax, genreChoices, artistChoices, placeName, placeCity, saveGame, quizMem, streak, squares, ROUNDS, TOTAL, YEAR_MAX, type Mode, type Plan, type Choice} from "./quiz";

const resolve = resolveItem as unknown as (it: CurItem, prio?: number) => Promise<Album | null>;
const tracksOf = albumTracks as unknown as (al: Album) => Promise<Track[]>;
const artistAlbums = loadArtist as unknown as (a: Artist, prio?: number) => Promise<Album[]>;
const freshUrl = refreshTrack as unknown as (t: Track) => Promise<string | null>;
const FR = new Map((COUNTRIES as unknown as {c: string; name: string}[]).map(c => [c.c, c.name]));
const land = (c: string) => countryName(c, FR.get(c) || c);
const COMP = /best of|greatest|collection|essential|anthology|hits|karaoke|tribute|live/i;
const DECS = [1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020];
const decName = (d: number) => (d >= 2000 ? String(d) : String(d).slice(2)) + "s";
const TITLE: Record<Mode, string> = {day: tk("Défi du jour"), sel: tk("Partie libre"), world: tk("Monde entier")};

interface Round { place: Plan["place"]; al: Album; tr: Track; y: number | null; /** le nom à trouver */ who: string; /** même disque = mêmes réponses proposées à tout le monde */ pick: number }
interface Done extends Round { pts: number }

/* un seul lecteur, à part de la platine, réveillé par le geste « Commencer » (règle de l'iPhone) */
const SILENT = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
let aud: HTMLAudioElement | null = null;
const player = () => { if (!aud) { aud = new Audio(); aud.preload = "auto"; aud.setAttribute("playsinline", ""); } return aud; };

/* ---------- préparer une manche : un extrait qui marche ---------- */
async function firstTrack(al: Album | null | undefined, pick: number): Promise<Track | null> {
  if (!al) return null;
  try { const tr = (await tracksOf(al)).filter(x => x.src && (!x.ms || x.ms > 60000)).slice(0, 6); return tr.length ? tr[pick % tr.length] : null; } catch (e) { return null; }
}
async function prepSelection(p: Plan): Promise<Round | null> {
  for (const it of p.items) {
    const al = await deezerFirst(() => resolve(it, -9)).catch(() => null) as Album | null, tr = await firstTrack(al, p.pick);
    if (al && tr) return {place: p.place, al: {...al, y0: it.y, year: it.y, sc: it.sc, cc2: p.place.pays}, tr, y: it.y, who: it.a, pick: p.pick};
  }
  return null;
}
async function prepWorld(p: {place: Plan["place"]; pick: number}): Promise<Round | null> {
  const sc = worldScene(p.place.id), arts = sc?.arts || [], r = rng(p.pick);
  for (const a of arts.slice(0, 8).sort(() => r() - .5).slice(0, 3)) {
    const list = (await artistAlbums(a, -9).catch(() => [])).filter(al => inArtistEra(al, a) && !COMP.test(al.t)), al = list[p.pick % Math.max(1, list.length)], tr = await firstTrack(al, p.pick);
    if (al && tr) return {place: p.place, al: {...al, sc: p.place.id, cc2: p.place.pays}, tr, y: null, who: a.n, pick: p.pick};
  }
  return null;
}

/** les cinq manches en carrés : plus c'est plein, mieux c'est joué */
const marks = (r: number[]) => { const d = el("div", "qz-sq"); d.setAttribute("aria-hidden", "true"); r.forEach(x => { const i = el("i"); i.style.setProperty("--f", Math.round(Math.min(1, x / 200) * 100) + "%"); d.appendChild(i); }); return d; };

/* ---------- le menu du défi (fiche) ---------- */
export function quizMenu() {
  const M = quizMem(), today = M.days[dayKey()], s = streak(), root = el("div", "sh-pad qz-menu");
  root.append(el("div", "kick", T("Défi")), el("h2", "sh-h", T("Reconnais-tu d'où ça vient ?")),
    el("p", "qz-how", nb(T("Écoute 30 secondes sans rien voir. Pose l'épingle là où cette musique est née, puis devine l'époque, le genre et l'artiste. {0} disques, {1} points.", {0: ROUNDS, 1: fmtNum(TOTAL)}))));
  const day = btn("qz-day" + (today ? " done" : ""), null, () => { if (today) { shareSheet("day", today.r, today.s); return; } closeSheet(); openQuiz("day"); });
  const d = el("div"); d.append(el("span", "kick", fmtDate(new Date(), {weekday: "long", day: "numeric", month: "long"})), el("b", "", T("Défi du jour")), el("span", "qz-sub", today ? T("Fait : {0} points. Reviens demain.", {0: fmtNum(today.s)}) : T("Les mêmes 5 disques pour tout le monde")));
  day.append(d, today ? marks(today.r) : el("i", "", "→")); root.appendChild(day);
  if (s) root.appendChild(el("p", "qz-streak", tn(s, "{n} jour de suite", "{n} jours de suite")));
  const free = (mode: "sel" | "world", sub: string) => { const b = btn("scbtn wide", null, () => { closeSheet(); openQuiz(mode); }); b.append(el("b", "", mode === "sel" ? T("Les 10 scènes") : T("Monde entier")), el("span", "", M.best[mode] ? T("Record : {0}", {0: fmtNum(M.best[mode])}) : sub)); return b; };
  root.append(el("div", "kick qz-lab", T("Parties libres")), free("sel", T("Lieu, époque, genre et artiste")), free("world", T("Difficile · lieu, genre et artiste")));
  openSheet(root, {closeButton: true});
}

/* ---------- la partie ---------- */
let layer: HTMLElement | null = null, stop: (() => void) | null = null;
export const quizOpen = () => !!layer;
export const closeQuiz = () => stop?.();
export function openQuiz(mode: Mode) {
  if (layer) return;
  if (P.state === "playing" || P.state === "starting") deckToggle();            // la platine se tait pendant le défi
  const a = player(); a.src = SILENT; a.play().catch(() => {});
  const w = el("section", "quiz"); w.setAttribute("role", "dialog"); w.setAttribute("aria-modal", "true"); w.setAttribute("aria-label", T(TITLE[mode]));
  (document.getElementById("app") || document.body).appendChild(w); layer = w; document.body.classList.add("quizzing");
  const under = ["views", "mini", "tabs"].map(id => document.getElementById(id)).filter((n): n is HTMLElement => !!n); under.forEach(n => { n.inert = true; });
  const key = dayKey(), seed = Date.now() % 2147483647;
  const plans: (() => Promise<Round | null>)[] = mode === "world" ? planWorld(seed).map(p => () => prepWorld(p)) : (mode === "day" ? planDay(key) : planSelection(seed)).map(p => () => prepSelection(p));
  const prepared = new Map<number, Promise<Round | null>>(), prep = (i: number) => { if (!prepared.has(i) && plans[i]) prepared.set(i, plans[i]()); return prepared.get(i) || Promise.resolve(null); };
  const done: Done[] = []; let next = 0, cur: Round | null = null, map: QuizMap | null = null, tok = 0, retried = false;

  /* en-tête fixe : fermer · titre · avancement · points */
  const top = el("header", "qz-top"), bar = el("div", "qz-bar"), pts = el("b", "qz-pts", "0");
  const quit = () => { if (done.length && done.length < ROUNDS && !w.classList.contains("end")) { const r = el("div", "sh-pad"); r.append(el("h2", "sh-h", T("Quitter la partie ?")), el("p", "qz-how", mode === "day" ? T("Le défi du jour restera à faire : tu pourras le recommencer aujourd'hui.") : T("Les points de cette partie seront perdus.")), btn("big cop", T("Continuer la partie"), () => closeSheet()), btn("big ghost", T("Quitter"), () => { closeSheet(); end(); })); openSheet(r, {closeButton: true}); } else end(); };
  top.append(svgBtn("ib qz-x", ICON.x, T("Fermer le défi"), quit)); const tt = el("div"); tt.append(el("span", "kick", T(TITLE[mode])), bar); top.append(tt, pts);
  for (let i = 0; i < ROUNDS; i++) bar.appendChild(el("i"));
  const body = el("div", "qz-body"); w.append(top, body);
  const drawBar = () => { [...bar.children].forEach((x, i) => { x.className = i < done.length ? "ok" : i === done.length ? "on" : ""; }); pts.textContent = fmtNum(done.reduce((t, r) => t + r.pts, 0)); };

  const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && !sheetIsOpen()) { e.preventDefault(); quit(); } };
  document.addEventListener("keydown", onKey);
  const end = () => { tok++; a.pause(); a.onerror = a.ontimeupdate = a.onplay = a.onpause = a.onended = null; map?.destroy(); w.remove(); layer = null; stop = null; document.body.classList.remove("quizzing"); under.forEach(n => { n.inert = false; }); document.removeEventListener("keydown", onKey); };
  stop = end;

  /* ---------- écouter ---------- */
  const disc = btn("qz-disc", null, () => { if (!cur) return; if (a.paused) play(); else a.pause(); });
  const spin = el("i", "qz-vinyl"), ic = el("span", "qz-ic"); disc.append(spin, ic);
  const ring = el("div", "qz-time"); ring.appendChild(el("i"));
  const paint = () => { const on = !a.paused; disc.classList.toggle("on", on); ic.innerHTML = on ? ICON.pause : ICON.play; disc.setAttribute("aria-label", on ? T("Mettre en pause") : T("Écouter l'extrait")); };
  const play = () => { if (a.ended) a.currentTime = 0; a.play().catch(() => paint()); };
  const listen = (tr: Track) => {
    retried = false; a.src = tr.src!; a.onplay = a.onpause = paint; a.onended = paint;
    a.ontimeupdate = () => { (ring.firstChild as HTMLElement).style.transform = `scaleX(${a.duration ? Math.min(1, a.currentTime / a.duration) : 0})`; };
    a.onerror = async () => { if (retried || !cur) return; retried = true; const u = await freshUrl(tr).catch(() => null); if (u && cur?.tr === tr) { tr.src = u; a.src = u; play(); } else toast(T("Extrait indisponible : passe au suivant.")); };
    play(); paint();
  };

  const round = async () => {
    const my = ++tok; cur = null; a.pause(); a.ontimeupdate = null; drawBar(); body.textContent = ""; body.className = "qz-body";
    /* le jeu s'ouvre tout de suite, carte comprise : pas d'écran d'attente. Le son suit dès qu'il est trouvé. */
    (ring.firstChild as HTMLElement).style.transform = "scaleX(0)"; paint();
    const num = T("Disque {0} sur {1}", {0: done.length + 1, 1: ROUNDS}) + " · 1/3", kick = el("span", "kick", num);
    const ask = el("div", "qz-ask"), q = el("div", "qz-q"); q.append(kick, el("b", "", T("Où est née cette musique ?")), ring); ask.append(disc, q);
    const where = el("p", "qz-where", T("Touche la carte pour poser l'épingle")), low = el("div", "qz-low"); let dec: number | null = null;
    const ok = btn("big cop qz-ok", T("Valider"), () => pickBoth(dec)); ok.disabled = true;
    const ready = () => { ok.disabled = !cur || !map!.point() || (mode !== "world" && dec == null); };
    map?.destroy(); map = quizMap({plus: T("Zoomer"), minus: T("Dézoomer")}, p => { where.textContent = p.name || T("En pleine mer"); where.classList.add("on"); ready(); });
    low.appendChild(where);
    if (mode !== "world") {
      const row = el("div", "qz-decs"); row.setAttribute("role", "radiogroup"); row.setAttribute("aria-label", T("Quelle époque ?"));
      DECS.forEach(d => { const b = btn("qz-dec", decName(d), () => { dec = d; [...row.children].forEach(x => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-checked", String(on)); }); ready(); }); b.setAttribute("role", "radio"); b.setAttribute("aria-checked", "false"); row.appendChild(b); });
      low.append(el("span", "kick", T("Quelle époque ?")), row);
    }
    low.appendChild(ok); body.append(ask, map.el, low);
    const slow = setTimeout(() => { if (my === tok) kick.textContent = T("Je pose le disque…"); }, 1000);          // réseau lent : on le dit, sans rien cacher
    let r: Round | null = null;
    while (!r && next < plans.length) { r = await prep(next++); if (my !== tok) { clearTimeout(slow); return; } }
    clearTimeout(slow); kick.textContent = num;
    if (!r) {
      map?.destroy(); map = null; body.className = "qz-body wait"; body.textContent = "";
      body.append(el("p", "qz-wait", T("Pas assez d'extraits pour l'instant (réseau ?). Réessaie dans un moment.")), btn("big cop", T("Fermer"), end)); return;
    }
    cur = r; void prep(next); ready(); listen(r.tr);                                // la manche suivante se prépare pendant l'écoute
  };

  /* ---------- le genre, puis l'artiste : un appui répond. Le lieu et l'époque sont déjà validés (les genres diraient le pays). ---------- */
  const pickBoth = (dec: number | null) => {
    const r = cur!, low = body.querySelector<HTMLElement>(".qz-low")!, q = body.querySelector(".qz-q")!; body.classList.add("asking");
    const ask = (n: number, title: string, list: Choice[], then: (c: Choice) => void) => {
      q.replaceChildren(el("span", "kick", T("Disque {0} sur {1}", {0: done.length + 1, 1: ROUNDS}) + " · " + n + "/3"), el("b", "", title), ring);
      const box = el("div", "qz-opts"); box.setAttribute("role", "group"); box.setAttribute("aria-label", title);
      list.forEach(c => box.appendChild(btn("qz-opt", c.label, () => then(c)))); low.replaceChildren(box); body.scrollTop = 0;
    };
    ask(2, T("Quel genre ?"), genreChoices(r.place, r.pick), g => ask(3, T("Qui joue ?"), artistChoices(r.place, r.who, r.pick), who => answer(dec, g, who)));
  };

  /* ---------- la réponse ---------- */
  const answer = (dec: number | null, g: Choice, who: Choice) => {
    const r = cur!, p = map!.point()!, d = km(p.ll, r.place.ll), same = p.c === r.place.pays, max = placeMax(mode), pm = pickMax(mode);
    const a1 = placeScore(max, d, same), a2 = mode === "world" ? 0 : yearScore(r.y, dec), a3 = g.id === r.place.id ? pm : 0, a4 = who.id === r.who ? pm : 0;
    body.classList.remove("asking"); done.push({...r, pts: a1 + a2 + a3 + a4}); map!.reveal(r.place.ll, r.place.pays); drawBar();
    try { if (navigator.vibrate) navigator.vibrate(a1 === max && a3 && a4 ? [12, 40, 12] : 10); } catch (e) { /* iPhone */ }
    const ask = body.querySelector(".qz-ask")!, low = body.querySelector(".qz-low")!; body.classList.add("told");
    ask.querySelector(".qz-q")!.replaceChildren(el("span", "kick", placeName(r.place)), el("b", "", [placeCity(r.place), land(r.place.pays)].filter((x, i, l) => x && l.indexOf(x) === i).join(", ")), ring);
    const card = el("div", "qz-card"), m = el("div", "qz-meta"); m.append(el("b", "", r.tr.t), el("span", "", r.al.a), el("span", "", r.al.t + (r.y ? " · " + r.y : ""))); card.append(cover(r.al), m, keepBtn(() => r.al, "rb"));
    const line = (kind: string, label: string, n: number, of: number) => { const x = el("div", "qz-line2" + (n === of ? " full" : "")), t = el("div"); t.append(el("span", "kick", kind), el("span", "", label)); x.append(t, el("b", "", "+" + n)); return x; };
    const res = el("div", "qz-res"); res.appendChild(line(T("Lieu"), same || d <= 300 ? T("Bon endroit !") : T("À {0} km", {0: fmtNum(d)}), a1, max));
    if (mode !== "world") res.appendChild(line(T("Époque"), a2 === YEAR_MAX ? T("Bonne époque !") : T("Sorti en {0}", {0: r.y || "?"}), a2, YEAR_MAX));
    res.append(line(T("Genre"), a3 ? T("Bon genre !") : T("Tu as dit {0}", {0: g.label}), a3, pm), line(T("Artiste"), a4 ? T("Bon artiste !") : T("Tu as dit {0}", {0: who.label}), a4, pm));
    low.replaceChildren(card, res, btn("big cop", done.length < ROUNDS ? T("Disque suivant") : T("Voir mon score"), () => { if (done.length < ROUNDS) { a.play().catch(() => {}); void round(); } else finish(); }));
  };

  /* ---------- la fin ---------- */
  const finish = () => {
    tok++; a.pause(); cur = null; w.classList.add("end"); map?.destroy(); map = null;
    const rs = done.map(x => x.pts), first = mode === "day" && !quizMem().days[key], g = saveGame(mode, rs, key), s = streak();
    body.textContent = ""; body.className = "qz-body fin"; drawBar();
    const word = g.score >= 900 ? T("Oreille absolue") : g.score >= 700 ? T("Grand voyageur") : g.score >= 450 ? T("Bonne oreille") : T("Premier tour du monde");
    const head = el("div", "qz-end"); head.append(el("span", "kick", g.record ? T("Nouveau record") : word), el("b", "", fmtNum(g.score)), el("span", "kick", T("sur {0}", {0: fmtNum(TOTAL)})), marks(rs));
    if (mode === "day") head.appendChild(el("p", "qz-sub", (s > 1 ? tn(s, "{n} jour de suite", "{n} jours de suite") + " · " : "") + (first ? T("+15 XP dans ton passeport") : T("Déjà joué aujourd'hui"))));
    body.append(head, btn("big cop", T("Partager mon score"), () => void share(mode, rs, g.score)));
    if (mode !== "day") body.appendChild(btn("big ghost", T("Rejouer"), () => { end(); openQuiz(mode); }));
    body.appendChild(el("div", "kick qz-lab", T("Les disques de la partie")));
    done.forEach(r => {
      const row = el("div", "qz-row"), b = btn("qz-rowb", null, () => { end(); NAV.play(r.al, {autoplay: true, at: {i: r.tr.i}, ctx: {kind: "quiz", ...lbl(tk("Défi"))}}); });
      b.setAttribute("aria-label", T("Écouter {0} sur la platine", {0: r.al.t}));
      const m = el("div"); m.append(el("b", "", r.al.t), el("span", "", r.al.a + " · " + placeName(r.place))); b.append(cover(r.al), m, el("i", "", "+" + r.pts)); row.append(b, keepBtn(() => r.al)); body.appendChild(row);
    });
    body.appendChild(btn("big ghost", T("Fermer"), end)); body.scrollTop = 0;
  };
  void prep(0); void round();
}

/* ---------- partager : le score et cinq carrés, sans dévoiler les réponses ---------- */
async function share(mode: Mode, r: number[], score: number) {
  const url = location.origin + location.pathname.replace(/[^/]*$/, ""), what = T(TITLE[mode]) + (mode === "day" ? " · " + fmtDate(new Date(), {day: "numeric", month: "short"}) : "");
  const text = "Tuneaway · " + what + "\n" + squares(r) + "  " + fmtNum(score) + " / " + fmtNum(TOTAL) + (SET.name ? "\n" + SET.name : "");
  try { if (navigator.share) { await navigator.share({text: text + "\n" + url}); return; } await navigator.clipboard.writeText(text + "\n" + url); toast(T("Score copié : colle-le où tu veux")); }
  catch (e) { if ((e as {name?: string})?.name !== "AbortError") toast(T("Partage impossible ici")); }
}
function shareSheet(mode: Mode, r: number[], s: number) {
  const root = el("div", "sh-pad"), h = el("div", "qz-end"); h.append(el("span", "kick", T("Défi du jour")), el("b", "", fmtNum(s)), el("span", "kick", T("sur {0}", {0: fmtNum(TOTAL)})), marks(r));
  root.append(h, btn("big cop", T("Partager mon score"), () => void share(mode, r, s)), btn("big ghost", T("Retour"), () => quizMenu())); openSheet(root, {closeButton: true});
}
