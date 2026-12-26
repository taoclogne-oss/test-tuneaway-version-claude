/* =====================================================================
   « MES GOÛTS » : l'écran. La question du jour (Collection, sous l'XP), la réponse, puis la liste de tes réponses.
   Questions et mémoire : tastes.ts · extraits : sound.ts · bilan : ui-portrait.ts.
   ===================================================================== */
import "./tastes.css";
import {el, btn, svgBtn, ICON, cover, sheetIsOpen, toast} from "../../core/dom";
import {dzFind} from "../../services/data";
import {sceneById} from "../discovery/discover";
import {ukey} from "../../core/util";
import {hearts, owned} from "../../core/store";
import {t as T, tk, tn, nb, fmtDate} from "../../i18n/i18n";
import {answers, addAnswer, removeAnswer, nextQuestion, answeredToday, questionById, onTastes, openYear, openDay, shortTitle, PORTRAIT_MIN, WHY_MAX, TEXT_MAX, type Answer, type Kind, type Question} from "./tastes";
import {hear, hush, hearing, onEnded} from "./sound";
import {openPortrait} from "./ui-portrait";

type Pick = Omit<Answer, "q" | "at" | "why"> & {sub: string};
interface Found { artists: {n: string; dz: number; pic: string | null; fans: number}[]; tracks: {t: string; a: string; id: number; al: {t: string; cover?: string | null}}[] }
/** une demande ; ratée (réseau), une seconde un instant après */
const find = (q: string, only: "artist" | "track") => { const go = () => dzFind(q, 12, only) as unknown as Promise<Found>; return go().catch(() => new Promise<void>(r => setTimeout(r, 900)).then(go)); };
/** la recherche de genres vient de l'Atlas (donnée au démarrage) : la Collection n'a pas à charger l'Atlas */
type GenreSearch = (q: string, fam: string | null, max: number) => {id: string; nom: string; sub: string}[];
let genres: GenreSearch = () => [];
export const setGenreSearch = (f: GenreSearch) => { genres = f; };
const HINT: Record<Kind, string> = {song: tk("Un titre, un artiste…"), artist: tk("Le nom de l'artiste…"), genre: tk("Un genre, une ville, un pays…"), text: tk("Écris ta réponse…")};
/** le genre dans la langue affichée ; les autres réponses telles quelles */
export const answerText = (a: Pick2) => (a.k === "genre" && a.g && sceneById(a.g)?.nom) || a.t;
type Pick2 = {k: Kind; t: string; g?: string};
/** l'image d'une réponse : pochette, photo de l'artiste, ou rien */
export const answerPic = (a: {k: Kind; t: string; a?: string; cover?: string | null}, cls = "") => cover({cover: a.cover, t: a.t, a: a.a || a.t}, true, "tq-pic " + (a.k === "artist" ? "round " : "") + cls);

async function search(k: Kind, q: string): Promise<Pick[]> {
  if (k === "genre") return genres(q, null, 12).map(h => ({k, t: h.nom, g: h.id, sub: h.sub}));
  const d = await find(q, k === "artist" ? "artist" : "track");
  if (k === "artist") return d.artists.map(a => ({k, t: a.n, dz: a.dz, cover: a.pic, sub: a.fans ? tn(a.fans, "{n} fan", "{n} fans") : T("Artiste")}));
  const seen = new Set<string>();       // le même morceau sort souvent sur plusieurs disques : une seule ligne
  return d.tracks.filter(x => { const u = ukey(shortTitle(x.t)) + "|" + ukey(x.a); return !seen.has(u) && !!seen.add(u); }).map(x => ({k, t: shortTitle(x.t), a: x.a, dz: x.id, cover: x.al.cover, sub: x.a}));
}

let layer: HTMLElement | null = null;
export const tastesOpen = () => !!layer;
/** ouvre la question du jour ; déjà répondue → la liste de tes réponses */
export function openTastes() {
  if (layer) return;
  const w = el("section", "tq"); w.setAttribute("role", "dialog"); w.setAttribute("aria-modal", "true"); w.setAttribute("aria-label", T("Mes goûts"));
  (document.getElementById("app") || document.body).appendChild(w); layer = w;
  const under = ["views", "mini", "tabs"].map(id => document.getElementById(id)).filter((n): n is HTMLElement => !!n); under.forEach(n => { n.inert = true; });
  const top = el("header", "tq-top"), kick = el("span", "kick"), body = el("div", "tq-body"), foot = el("div", "tq-foot"); let timer: ReturnType<typeof setTimeout> | undefined, tok = 0;
  const end = () => { clearTimeout(timer); tok++; hush(); w.remove(); layer = null; under.forEach(n => { n.inert = false; }); document.removeEventListener("keydown", key); };
  const key = (e: KeyboardEvent) => { if (e.key === "Escape" && !sheetIsOpen() && !document.querySelector(".recap")) { e.preventDefault(); end(); } };
  document.addEventListener("keydown", key);
  top.append(kick, svgBtn("ib", ICON.x, T("Fermer"), end)); w.append(top, body, foot);
  const clear = (k: string) => { clearTimeout(timer); tok++; hush(); kick.textContent = k; body.textContent = ""; foot.textContent = ""; body.scrollTop = 0; };

  /* ---------- la question ---------- */
  const ask = (q: Question) => {
    clear(T("Question du jour") + " · " + fmtDate(new Date(), {day: "numeric", month: "long"}));
    body.dataset.k = q.k; body.append(el("h1", "", nb(T(q.q))), el("p", "tq-lead", T("Chaque jour, une nouvelle question.")));
    const mineBtn = () => answers().length ? [btn("big ghost", T("Mes réponses"), () => list())] : [];
    if (q.k === "text") {
      const ta = el("textarea", "tq-text"); ta.maxLength = TEXT_MAX; ta.rows = 4; ta.placeholder = T(HINT.text); ta.setAttribute("aria-label", T(q.q));
      const ok = btn("big cop", T("C'est ma réponse"), () => { addAnswer({q: q.id, at: Date.now(), k: "text", t: ta.value}); saved(); }); ok.disabled = true;
      ta.addEventListener("input", () => { ok.disabled = !ta.value.trim(); }); body.appendChild(ta); foot.append(ok, ...mineBtn()); return;
    }
    const inp = el("input", "gs-in"); inp.type = "search"; inp.placeholder = T(HINT[q.k]); inp.enterKeyHint = "search"; inp.autocapitalize = "none"; inp.autocomplete = "off"; inp.spellcheck = false; inp.setAttribute("aria-label", T(HINT[q.k]));
    const res = el("div", "tq-res"); body.append(inp, res); foot.append(...mineBtn());
    const say = (s: string) => { res.replaceChildren(el("p", "tq-say", s)); };
    const run = () => {
      const my = ++tok, v = inp.value.trim(); if (v.length < 2 && q.k !== "genre") { mine(); return; }
      if (q.k !== "genre" && !res.childElementCount) say(T("Recherche…"));
      search(q.k, v).then(L => {
        if (my !== tok) return; if (!L.length) { say(q.k === "song" ? T("Rien trouvé. Essaie avec le nom de l'artiste.") : T("Rien trouvé.")); return; }
        res.replaceChildren(...L.map(p => { const r = btn("gs-row", null, () => chosen(q, p)), d = el("div"); d.append(el("b", "", p.t), el("span", "", p.sub)); if (p.k === "genre") r.append(el("i", "gs-dot"), d); else r.append(answerPic(p, "sm"), d); return r; }));
      }, () => { if (my === tok) say(T("Recherche impossible pour l'instant (réseau ?).")); });
    };
    /* avant d'écrire : les artistes de tes disques (morceau, artiste), les genres de l'Atlas (genre) */
    const mine = () => {
      res.textContent = ""; const seen = new Set<string>(), L = [...hearts().map(h => h.a), ...owned().map(o => o.a)].filter(n => { const u = ukey(n); return u && !seen.has(u) && !!seen.add(u); }).slice(0, 8); if (!L.length) return;
      const c = el("div", "tq-chips"); L.forEach(n => c.appendChild(btn("dchip", n, () => { inp.value = n; run(); }))); res.append(el("p", "gs-sec", T("Dans tes disques")), c);
    };
    if (q.k === "genre") run(); else mine();
    inp.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(run, q.k === "genre" ? 60 : 320); });
    inp.addEventListener("keydown", e => { if (e.key === "Enter") { clearTimeout(timer); run(); inp.blur(); } });
  };

  /* ---------- le choix : on l'entend, on dit pourquoi si on veut ---------- */
  const chosen = (q: Question, p: Pick) => {
    clear(T(q.s)); const {sub, ...a} = p;
    const card = el("div", "tq-card"), m = el("div", "tq-meta"); m.append(el("b", "", p.t), el("span", "", sub));
    if (p.k !== "genre") card.appendChild(answerPic(p)); card.appendChild(m); body.appendChild(card);
    if (a.dz) { const b = btn("scbtn wide tq-hear", null, () => { if (hearing()) { hush(); draw(false); } else go(); }), draw = (on: boolean) => { b.innerHTML = (on ? ICON.pause : ICON.play) + "<span></span>"; b.querySelector("span")!.textContent = on ? T("Mettre en pause") : T("Écouter l'extrait"); };
      const go = () => { draw(true); void hear(a).then(ok => { if (!ok && b.isConnected) { draw(false); toast(T("Pas d'extrait pour ce choix")); } }); }; onEnded(() => { if (b.isConnected) draw(false); }); body.appendChild(b); go(); }
    const why = el("input", "gs-in"); why.maxLength = WHY_MAX; why.placeholder = T("Pourquoi ? (si tu veux)"); why.setAttribute("aria-label", T("Pourquoi ? (si tu veux)")); why.autocomplete = "off"; body.appendChild(why);
    const row = el("div", "tq-two"); row.append(btn("big ghost", T("Changer"), () => ask(q)));
    foot.append(btn("big cop", T("C'est ma réponse"), () => { addAnswer({...a, q: q.id, at: Date.now(), why: why.value}); saved(); }), row);
  };
  const saved = () => { try { if (navigator.vibrate) navigator.vibrate(10); } catch (e) { /* iPhone */ } list(); };

  /* ---------- tes réponses ---------- */
  const list = () => {
    clear(T("Mes goûts")); const L = answers(), done = answeredToday(), ready = openYear(), year = new Date().getFullYear();
    body.appendChild(el("h1", "", L.length ? tn(L.length, "{n} réponse", "{n} réponses") : T("Mes goûts")));
    body.appendChild(el("p", "tq-lead", done ? T("Une question par jour : la prochaine arrive demain.") : T("Ta question du jour t'attend.")));
    if (ready !== year) { const c = el("div", "tq-soon"); c.append(el("span", "kick", T("Bilan {0}", {0: year})), el("b", "", T("Bilan accessible à la fin de l'année")), el("span", "", T("Il s'ouvre le {0}, à partir de {1} réponses.", {0: fmtDate(openDay(year), {day: "numeric", month: "long"}), 1: PORTRAIT_MIN}))); body.appendChild(c); }
    L.forEach(a => {
      const r = el("div", "tq-row"), d = el("div"); d.append(el("span", "kick", T(questionById(a.q)!.s)), el("b", "", answerText(a))); if (a.a) d.appendChild(el("span", "", a.a)); if (a.why) d.appendChild(el("span", "tq-why", "« " + a.why + " »"));
      if (a.k === "song" || a.k === "artist") r.appendChild(answerPic(a, "sm")); r.append(d, svgBtn("ib", ICON.x, T("Supprimer cette réponse"), () => { removeAnswer(a); toast(T("Réponse supprimée")); list(); })); body.appendChild(r);
    });
    if (!done) foot.appendChild(btn("big cop", T("Répondre à la question du jour"), () => ask(nextQuestion())));
    if (ready) foot.appendChild(btn("big " + (done ? "cop" : "ghost"), T("Voir mon bilan {0}", {0: ready}), () => openPortrait(ready)));
  };
  if (answeredToday()) list(); else ask(nextQuestion());
}

/** « Mes goûts » dans la Collection, sous le pseudo et l'XP : la question du jour, puis (une fois répondu) l'accès à tes réponses */
let bar: HTMLElement | null = null;
const drawBar = () => {
  if (!bar) return; const n = answers().length, ask = !answeredToday(), d = el("div"), now = new Date(), y = openYear(now), fresh = y && now.getTime() - openDay(y).getTime() < 32 * 864e5;   // bilan tout neuf : annoncé jusqu'à fin janvier
  d.append(el("span", "kick", T("Mes goûts") + " · " + (ask ? T("Question du jour") : tn(n, "{n} réponse", "{n} réponses"))), el("b", "", ask ? nb(T(nextQuestion().q)) : fresh ? T("Ton bilan {0} est prêt", {0: y}) : T("Prochaine question demain")));
  bar.replaceChildren(d, el("i", "", "→"));
};
export function tastesBar() { bar = btn("tq-bar", null, () => openTastes()); drawBar(); return bar; }
onTastes(drawBar); document.addEventListener("visibilitychange", () => { if (!document.hidden) drawBar(); });   // rouverte le lendemain : la nouvelle question
