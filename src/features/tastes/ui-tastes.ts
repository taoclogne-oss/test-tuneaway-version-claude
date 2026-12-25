/* =====================================================================
   « MES GOÛTS » : l'écran. La question du jour (barre de l'Atlas), la réponse, puis la liste de tes réponses.
   Questions et mémoire : tastes.ts · extraits : sound.ts · bilan : ui-portrait.ts.
   ===================================================================== */
import "./tastes.css";
import {el, btn, svgBtn, ICON, cover, sheetIsOpen, toast} from "../../core/dom";
import {dzFind} from "../../services/data";
import {sceneById} from "../discovery/discover";
import {ukey} from "../../core/util";
import {hearts, owned} from "../../core/store";
import {t as T, tk, tn, nb, fmtDate, onLang} from "../../i18n/i18n";
import {answers, addAnswer, removeAnswer, skipToday, nextQuestion, answeredToday, waiting, questionById, onTastes, portrait, shortTitle, PORTRAIT_MIN, WHY_MAX, TEXT_MAX, type Answer, type Kind, type Question} from "./tastes";
import {hear, hush, hearing, onEnded} from "./sound";
import {openPortrait} from "./ui-portrait";

type Pick = Omit<Answer, "q" | "at" | "why"> & {sub: string};
interface Found { artists: {n: string; dz: number; pic: string | null; fans: number}[]; tracks: {t: string; a: string; id: number; al: {t: string; cover?: string | null}}[] }
const find = (q: string, limit: number) => dzFind(q, limit) as unknown as Promise<Found>;
/** la recherche de genres vient de l'Atlas (donnée par tastesBar) : la Collection n'a pas à charger l'Atlas */
type GenreSearch = (q: string, fam: string | null, max: number) => {id: string; nom: string; sub: string}[];
let genres: GenreSearch = () => [];
const HINT: Record<Kind, string> = {song: tk("Un titre, un artiste…"), artist: tk("Le nom de l'artiste…"), genre: tk("Un genre, une ville, un pays…"), text: tk("Écris ta réponse…")};
/** le genre dans la langue affichée ; les autres réponses telles quelles */
export const answerText = (a: Pick2) => (a.k === "genre" && a.g && sceneById(a.g)?.nom) || a.t;
type Pick2 = {k: Kind; t: string; g?: string};
/** l'image d'une réponse : pochette, photo de l'artiste, ou rien */
export const answerPic = (a: {k: Kind; t: string; a?: string; cover?: string | null}, cls = "") => cover({cover: a.cover, t: a.t, a: a.a || a.t}, true, "tq-pic " + (a.k === "artist" ? "round " : "") + cls);

async function search(k: Kind, q: string): Promise<Pick[]> {
  if (k === "genre") return genres(q, null, 12).map(h => ({k, t: h.nom, g: h.id, sub: h.sub}));
  const d = await find(q, 12);
  if (k === "artist") return d.artists.map(a => ({k, t: a.n, dz: a.dz, cover: a.pic, sub: a.fans ? tn(a.fans, "{n} fan", "{n} fans") : T("Artiste")}));
  const seen = new Set<string>();       // le même morceau sort souvent sur plusieurs disques : une seule ligne
  return d.tracks.filter(x => { const u = ukey(shortTitle(x.t)) + "|" + ukey(x.a); return !seen.has(u) && !!seen.add(u); }).map(x => ({k, t: shortTitle(x.t), a: x.a, dz: x.id, cover: x.al.cover, sub: x.a}));
}

let layer: HTMLElement | null = null;
export const tastesOpen = () => !!layer;
/** ouvre la question du jour ; déjà répondue → la liste de tes réponses */
export function openTastes(start: "auto" | "list" = "auto") {
  if (layer) return;
  const w = el("section", "tq"); w.setAttribute("role", "dialog"); w.setAttribute("aria-modal", "true"); w.setAttribute("aria-label", T("Mes goûts"));
  (document.getElementById("app") || document.body).appendChild(w); layer = w;
  const under = ["views", "mini", "tabs"].map(id => document.getElementById(id)).filter((n): n is HTMLElement => !!n); under.forEach(n => { n.inert = true; });
  const top = el("header", "tq-top"), kick = el("span", "kick"), body = el("div", "tq-body"), foot = el("div", "tq-foot"), pass: string[] = []; let timer: ReturnType<typeof setTimeout> | undefined, tok = 0;
  const end = () => { clearTimeout(timer); tok++; hush(); w.remove(); layer = null; under.forEach(n => { n.inert = false; }); document.removeEventListener("keydown", key); };
  const key = (e: KeyboardEvent) => { if (e.key === "Escape" && !sheetIsOpen() && !document.querySelector(".recap")) { e.preventDefault(); end(); } };
  document.addEventListener("keydown", key);
  top.append(kick, svgBtn("ib", ICON.x, T("Fermer"), end)); w.append(top, body, foot);
  const clear = (k: string) => { clearTimeout(timer); tok++; hush(); kick.textContent = k; body.textContent = ""; foot.textContent = ""; body.scrollTop = 0; };

  /* ---------- la question ---------- */
  const ask = (q: Question) => {
    clear(answeredToday() ? T("Mes goûts") : T("Question du jour") + " · " + fmtDate(new Date(), {day: "numeric", month: "long"}));
    body.dataset.k = q.k; body.appendChild(el("h1", "", nb(T(q.q))));
    const other = btn("big ghost", T("Une autre question"), () => { pass.push(q.id); ask(nextQuestion(new Date(), answers(), pass)); });
    const quit = answeredToday() ? btn("big ghost", T("Mes réponses"), () => list()) : btn("big ghost", T("Pas aujourd'hui"), () => { skipToday(); end(); });
    const both = () => { const r = el("div", "tq-two"); r.append(other, quit); return r; };
    if (q.k === "text") {
      const ta = el("textarea", "tq-text"); ta.maxLength = TEXT_MAX; ta.rows = 4; ta.placeholder = T(HINT.text); ta.setAttribute("aria-label", T(q.q));
      const ok = btn("big cop", T("C'est ma réponse"), () => { addAnswer({q: q.id, at: Date.now(), k: "text", t: ta.value}); saved(); }); ok.disabled = true;
      ta.addEventListener("input", () => { ok.disabled = !ta.value.trim(); }); body.appendChild(ta); foot.append(ok, both()); return;
    }
    const inp = el("input", "gs-in"); inp.type = "search"; inp.placeholder = T(HINT[q.k]); inp.enterKeyHint = "search"; inp.autocapitalize = "none"; inp.autocomplete = "off"; inp.spellcheck = false; inp.setAttribute("aria-label", T(HINT[q.k]));
    const res = el("div", "tq-res"); body.append(inp, res); foot.append(both());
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
    clear(T("Mes goûts")); const L = answers(), n = portrait().n, left = PORTRAIT_MIN - n;
    body.appendChild(el("h1", "", L.length ? tn(L.length, "{n} réponse", "{n} réponses") : T("Mes goûts")));
    body.appendChild(el("p", "tq-lead", nb(left > 0 ? tn(left, "Encore {n} réponse pour ouvrir ton bilan.", "Encore {n} réponses pour ouvrir ton bilan.") : T("Ton bilan est prêt. Il change à chaque réponse."))));
    L.forEach(a => {
      const r = el("div", "tq-row"), d = el("div"); d.append(el("span", "kick", T(questionById(a.q)!.s)), el("b", "", answerText(a))); if (a.a) d.appendChild(el("span", "", a.a)); if (a.why) d.appendChild(el("span", "tq-why", "« " + a.why + " »"));
      if (a.k === "song" || a.k === "artist") r.appendChild(answerPic(a, "sm")); r.append(d, svgBtn("ib", ICON.x, T("Supprimer cette réponse"), () => { removeAnswer(a); toast(T("Réponse supprimée")); list(); })); body.appendChild(r);
    });
    const more = btn("big " + (left > 0 ? "cop" : "ghost"), T("Une autre question"), () => ask(nextQuestion(new Date(), answers(), pass)));
    if (left <= 0) foot.appendChild(btn("big cop", T("Voir mon bilan"), () => openPortrait())); foot.appendChild(more);
  };
  if (start === "list" || answeredToday()) list(); else ask(nextQuestion());
}

/** la barre de l'Atlas, au-dessus des trois boutons ; elle s'en va quand la question du jour a sa réponse */
export function tastesBar(dock: HTMLElement, wrap: HTMLElement, search: GenreSearch) {
  genres = search;
  const b = btn("tq-bar", null, () => openTastes()), k = el("span", "kick"), q = el("b"), d = el("div"); d.append(k, q); b.append(d, el("i", "", "→"));
  const draw = () => { const on = waiting(); wrap.classList.toggle("asks", on); if (!on) { b.remove(); return; } k.textContent = T("Question du jour"); q.textContent = nb(T(nextQuestion().q)); if (!b.isConnected) dock.prepend(b); };
  onTastes(draw); onLang(() => draw()); document.addEventListener("visibilitychange", () => { if (!document.hidden) draw(); }); draw();   // rouverte le lendemain : la nouvelle question
}
/** la carte de la Collection (Passeport) */
export function tastesCard() {
  const n = portrait().n, left = PORTRAIT_MIN - n, b = btn("rc-card tq-pass", null, () => openTastes("list")), d = el("div");
  d.append(el("span", "kick", T("Mes goûts")), el("b", "", T("Ce que j'aime vraiment")), el("span", "", left > 0 ? tn(left, "Encore {n} réponse pour ouvrir ton bilan.", "Encore {n} réponses pour ouvrir ton bilan.") : tn(n, "{n} réponse", "{n} réponses")));
  b.append(d, el("i", "", left > 0 ? n + "/" + PORTRAIT_MIN : "→")); return b;
}
