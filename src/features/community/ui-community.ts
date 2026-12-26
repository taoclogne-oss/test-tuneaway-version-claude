/* =====================================================================
   COMMUNAUTÉ : des avis notés sur 10, entre vraies personnes, sans serveur.
   · J'écris un avis (album ou morceau, note au demi-point, courte chronique) : +25 XP, il s'affiche sur la fiche du disque.
   · Je le partage par LIEN (comme les bacs) : mon pseudo, mon grade et ma variété voyagent avec (calculés sur mon téléphone).
   · Un proche m'envoie le sien : je l'ajoute à mon fil. Aucun faux profil, aucun avis inventé.
   · Depuis chaque avis : écouter sur la platine, coup de cœur, fiche vinyle (Shop).
   ===================================================================== */
import "./community.css";
import {appealLink} from "../legal/legal";
import {el, btn, svgBtn, ICON, cover, openSheet, closeSheet, toast, infoNote, emptyState} from "../../core/dom";
import {myReviews, receivedReviews, saveReview, deleteReview, owned, addReceived, removeReceived, reviewLink, myReviewOf, reviewsFor, hearts, side,
  toggleHeart, isHeart, onChange, profile, SET, REVIEW_MAX, setReviewPub, type Review, type ReviewBy} from "../../core/store";
import {resolveItem, searchAlbumsAny, albumTracks} from "../../services/data";
import {myProgress} from "../collection/progress";
import {P, current} from "../platine/player";
import {NAV} from "../../app/nav";
import type {Album, Track} from "../../core/types";
import {ukey} from "../../core/util";
import {pubReady, myId, unpublishId, likesOf, setLike, syncGrade, type PubReview, type Likes} from "./public";
import {publicFeed, meRow, pubAvatar, openProfile, moreSheet, publishFlow, unpublishFlow, localOf, needLogin, invalidateFeed} from "./ui-public";
import {accountUser} from "../account/account";
import {t as T, tk, lbl, locale, fmtNum} from "../../i18n/i18n";

const resolve = resolveItem as unknown as (it: {a: string; t: string; y?: number | null}, prio?: number) => Promise<Album | null>;
const searchAny = searchAlbumsAny as unknown as (q: string) => Promise<Album[]>;
/** « 8,5 » */
export const noteText = (n: number) => fmtNum(n);
const when = (t: number) => { const d = Math.round((Date.now() - t) / 864e5); return d < 1 ? T("aujourd'hui") : d === 1 ? T("hier") : d < 31 ? T("il y a {0} j", {0: d}) : new Date(t).toLocaleDateString(locale(), {day: "numeric", month: "short", year: "numeric"}); };
/** mon identité d'auteur, telle qu'elle voyage dans un lien */
export function myBy(): ReviewBy { const g = myProgress(); return {name: SET.name || T("Anonyme"), grade: g.grade.name, gi: g.grade.tier, v: g.variety}; }

type Filter = "pub" | "all" | "mine" | "in";
let V: HTMLElement | null = null, filter: Filter | null = null;
export function mountCommunity(view: HTMLElement) { V = view; onChange(w => { if (w === "review" && NAV.view() === "comm") showCommunity(); }); }

export function showCommunity() {
  if (!V) return;
  const view = V; view.textContent = "";
  const mine = myReviews(), got = receivedReviews();
  const h = el("header", "vhead"), t = el("div"); t.append(el("div", "kick", T("Avis notés sur 10")), el("h1", "", T("Communauté"))); h.appendChild(t); view.appendChild(h);
  const pub = pubReady();
  if (!filter || (filter === "pub" && !pub) || (filter === "all" && pub)) filter = pub ? "pub" : "all";
  view.appendChild(pub
    ? infoNote(T("Tout le monde peut lire les avis publiés."), T("Avec un compte, tu publies tes avis dans « Tout le monde » : chacun peut les lire, même sans compte. Sinon, ils restent sur ton téléphone et voyagent par lien. Un avis signalé par 3 personnes est masqué."))
    : infoNote(T("Sans compte : tes avis restent ici et voyagent par lien."),
      T("Pas de serveur ni de compte : tes avis restent sur ton téléphone et voyagent par lien. Ceux que tes proches t'envoient s'ajoutent ici, avec leur grade.")));
  const w = btn("big cop write", null, () => pickForReview()); w.innerHTML = ICON.plus + "<span>" + T("Écrire un avis") + "</span>"; view.appendChild(w);
  if (pub) { view.appendChild(meRow()); const b = myBy(); void syncGrade({grade: b.grade, gi: b.gi, v: b.v}).catch(() => {}); }
  const chips = el("div", "sc-decs cm-chips");
  const C: [Filter, string, number][] = pub ? [["pub", tk("Tout le monde"), 0], ["mine", tk("Mes avis"), mine.length], ["in", tk("Reçus"), got.length]]
    : [["all", tk("Tout"), mine.length + got.length], ["mine", tk("Mes avis"), mine.length], ["in", tk("Reçus"), got.length]];
  C.forEach(([id, name, n]) => chips.appendChild(btn("dchip" + (filter === id ? " on" : ""), T(name) + (n ? " · " + n : ""), () => { filter = id; showCommunity(); })));
  view.appendChild(chips);
  if (filter === "pub") { const box = el("div"); view.appendChild(box); publicFeed(box, () => { if (V === view && NAV.view() === "comm" && filter === "pub") showCommunity(); }); return; }
  const list = (filter === "mine" ? mine : filter === "in" ? got : mine.concat(got)).slice().sort((x, y) => y.at - x.at);
  if (!list.length) {
    view.appendChild(emptyState({cls: "cm-empty", icon: ICON.star,
      title: filter === "in" ? T("Aucun avis reçu pour l'instant") : T("Ton premier avis t'attend"),
      text: filter === "in" ? T("Quand un proche te partage un avis Tuneaway, ouvre son lien : tu pourras l'ajouter ici.") : T("Note un disque ou un morceau sur 10, écris quelques lignes, puis partage le lien à tes proches.")}));
    return;
  }
  const feed = el("div", "cm-feed"); list.forEach(r => feed.appendChild(reviewCard(r))); view.appendChild(feed);
}

/* ---------- une carte d'avis ---------- */
function avatarOf(r: Review, pub?: PubReview) {
  if (pub) return pubAvatar(pub.author);
  const a = el("div", "avatar sm"), p = profile();
  if (!r.by && p.photo) { const im = new Image(); im.alt = ""; im.src = p.photo; a.appendChild(im); }
  else a.textContent = ((r.by ? r.by.name : SET.name) || "?").slice(0, 1).toUpperCase();
  return a;
}
export function reviewCard(r: Review, o: {compact?: boolean; pub?: PubReview} = {}) {
  const pb = o.pub || null, me = pb ? pb.user_id === myId() : !r.by;
  const by = me ? {...myBy(), ...(pb && r.by ? {name: r.by.name} : {})} : r.by || myBy(), c = el("article", "cm-card" + (me ? " mine" : "") + (o.compact ? " compact" : ""));
  const head = el("div", "cm-head"), who = el("div", "cm-who");
  const name = pb ? btn("cm-name", by.name + (me ? T(" (toi)") : ""), () => openProfile(pb.user_id)) : el("b", "", by.name + (r.by ? "" : T(" (toi)")));
  who.append(name, (() => { const l = el("div", "cm-line"); l.append(el("span", "gbadge g" + by.gi, T(by.grade)), el("span", "cm-var", T("variété {0}/100", {0: by.v})), el("span", "cm-when", when(r.at)));
    if (!pb && !r.by && r.pub && pubReady()) l.appendChild(el("span", "cm-pub", T("Public"))); return l; })());
  /* la note en grand, à côté du disque : c'est ce qu'on lit en premier */
  const note = el("div", "cm-note"); note.append(el("b", "", noteText(r.note)), el("span", "", "/10"));
  if (!o.compact) {
    const top = el("div", "cm-top"), disc = btn("cm-disc", null, () => { void listen(r, disc); }), cv = cover({cover: r.cover, a: r.a, t: r.t} as Album);
    /* toucher le disque = l'écouter (triangle sur la pochette) */
    disc.setAttribute("aria-label", T("Écouter {0} sur la platine", {0: r.tr || r.t})); const tri = el("i", "cm-tri"); tri.innerHTML = ICON.play; cv.appendChild(tri); disc.appendChild(cv);
    const d = el("div"); d.append(el("b", "", r.tr || r.t), el("span", "", (r.tr ? r.t + " · " : "") + r.a + (r.y ? " · " + r.y : ""))); disc.appendChild(d);
    top.append(disc, note); c.appendChild(top);
    if (r.text) c.appendChild(el("p", "cm-text", r.text));
    head.append(avatarOf(r, pb || undefined), who); c.appendChild(head);                       // qui l'a écrit : en bas, plus discret
  } else {
    head.append(avatarOf(r, pb || undefined), who, note); c.appendChild(head);
    if (r.tr) c.appendChild(el("p", "cm-tr", T("Morceau : {0}", {0: r.tr})));
    if (r.text) c.appendChild(el("p", "cm-text", r.text));
  }
  if (pb && pb.hidden) { const h = el("p", "cm-hidden", T("Masqué après des signalements : visible seulement par toi, en attendant la modération.") + " "); h.appendChild(appealLink()); c.appendChild(h); }
  if (r.by && !pb) c.appendChild(el("p", "cm-fine", T("Grade et variété calculés sur le téléphone de {0}.", {0: by.name})));
  const acts = el("div", "cm-acts");
  const al = (): Album => (r.al as Album) || {t: r.t, a: r.a, year: r.y, cover: r.cover};
  acts.appendChild(svgBtn("hb play", ICON.play, T("Écouter sur la platine"), () => { void listen(r); }));
  /* ⊕ : ajouter le son à MES coups de cœur (sur mon téléphone) */
  const fav0 = isHeart(al(), null);
  const hb = svgBtn("hb fav" + (fav0 ? " on" : ""), fav0 ? ICON.addcOn : ICON.addc, fav0 ? T("Retirer de mes coups de cœur") : T("Ajouter à mes coups de cœur"), () => {
    const on = toggleHeart(al(), null); hb.classList.toggle("on", on); hb.innerHTML = on ? ICON.addcOn : ICON.addc;
    hb.setAttribute("aria-label", on ? T("Retirer de mes coups de cœur") : T("Ajouter à mes coups de cœur"));
    toast(on ? T("Ajouté à tes coups de cœur") : T("Retiré de tes coups de cœur"));
  });
  acts.appendChild(hb);
  /* ♥ : « j'ai aimé ton avis » — seulement sur les avis publics ; la personne voit le nombre de cœurs reçus */
  if (pb && !pb.hidden) acts.appendChild(likeBtn(pb, me));
  acts.append(svgBtn("hb", ICON.shop, T("Fiche vinyle (Shop)"), () => { closeSheet(); NAV.shop(al()); }));
  if (pb) {
    if (me) acts.append(svgBtn("hb", ICON.notes, T("Modifier mon avis"), () => { const loc = localOf(pb); reviewEditor(loc && loc.al ? loc.al as Album : al(), r.tr); }),
      svgBtn("hb", ICON.x, T("Retirer de la Communauté"), async () => {
        if (!confirm(T("Retirer ton avis sur « {0} » de la Communauté ? Il reste sur ton téléphone.", {0: r.tr || r.t}))) return;
        try { await unpublishId(pb.id); const loc = localOf(pb); if (loc) setReviewPub(loc.id, false); invalidateFeed(); toast(T("Retiré de la Communauté")); showCommunity(); }
        catch (e) { toast((e as Error).message); }
      }));
    else acts.appendChild(svgBtn("hb", ICON.more, T("Plus d'options"), () => moreSheet(pb)));
  } else if (!r.by) {
    acts.append(svgBtn("hb", ICON.share, T("Partager mon avis"), () => shareReview(r)), svgBtn("hb", ICON.notes, T("Modifier mon avis"), () => reviewEditor(al(), r.tr)));
    if (pubReady()) { const g = svgBtn("hb globe" + (r.pub ? " on" : ""), ICON.globe, r.pub ? T("Retirer de la Communauté") : T("Publier dans la Communauté"), () => { void (r.pub ? unpublishFlow(r) : publishFlow(r)); }); acts.appendChild(g); }
    acts.appendChild(svgBtn("hb", ICON.x, T("Supprimer mon avis"), () => removeMine(r)));
  } else acts.appendChild(svgBtn("hb", ICON.x, T("Retirer de mon fil"), () => { removeReceived(r.id); toast(T("Avis retiré de ton fil")); }));
  c.appendChild(acts);
  return c;
}
/** le cœur d'un avis public (caché tant que le nombre n'est pas arrivé, ou si la table n'existe pas encore) */
function likeBtn(pb: PubReview, me: boolean): HTMLElement {
  const b = btn("hb like" + (me ? " own" : ""), null), n = el("span", "cm-likes");
  b.innerHTML = ICON.heart; b.appendChild(n); b.hidden = true;
  let L: Likes = {n: 0, mine: false}, busy = false;
  const paint = () => {
    b.classList.toggle("on", L.mine); n.textContent = L.n ? fmtNum(L.n) : "";
    b.setAttribute("aria-label", me ? T("Cœurs reçus : {0}", {0: L.n}) : L.mine ? T("Retirer mon cœur ({0})", {0: L.n}) : T("J'aime cet avis ({0})", {0: L.n}));
    b.setAttribute("aria-pressed", String(L.mine));
  };
  b.addEventListener("click", async () => {
    if (me) { toast(L.n ? T("Ton avis a reçu {0} cœur(s).", {0: L.n}) : T("Les cœurs que les autres donnent à ton avis s'affichent ici.")); return; }
    if (!accountUser()) { needLogin(T("Connecte-toi pour donner un cœur à cet avis.")); return; }
    if (busy) return; busy = true;
    const was = L; L = {n: Math.max(0, L.n + (L.mine ? -1 : 1)), mine: !L.mine}; paint();   // tout de suite, sans attendre la base
    try { L = await setLike(pb.id, L.mine); } catch (e) { L = was; toast((e as Error).message); }
    busy = false; paint();
  });
  void likesOf(pb.id).then(x => { if (!x) return; L = x; b.hidden = false; paint(); });
  return b;
}
/** supprimer mon avis : s'il est publié, il est d'abord retiré de la Communauté */
async function removeMine(r: Review) {
  if (r.pub && pubReady()) {
    if (!confirm(T("Supprimer ton avis sur « {0} » ? Il sera aussi retiré de la Communauté.", {0: r.tr || r.t}))) return;
    if (!accountUser()) { needLogin(T("Connecte-toi pour retirer cet avis de la Communauté.")); return; }
    if (!(await unpublishFlow(r))) return;
  } else if (!confirm(T("Supprimer ton avis sur « {0} » ?", {0: r.tr || r.t}))) return;
  deleteReview(r.id); toast(T("Avis supprimé"));
}
/** écouter le disque d'un avis : la musique part toute seule, au morceau noté s'il y en a un */
let listening = false;
async function listen(r: Review, b?: HTMLButtonElement) {
  if (listening) return; listening = true; b?.classList.add("wait");
  try {
    let al = r.al && r.al.id ? r.al as Album : null;
    if (!al) { toast(T("Je cherche le disque…")); al = await resolve({a: r.a, t: r.t, y: r.y}, -6).catch(() => null); }
    if (!al) { toast(T("Pas trouvé en écoute pour l'instant")); return; }
    let i = -1;
    if (r.tr) { const k = ukey(r.tr), tr = await (albumTracks as unknown as (x: Album) => Promise<Track[]>)(al).catch(() => [] as Track[]); i = tr.findIndex(x => !!x.src && ukey(x.t) === k); }
    closeSheet();
    NAV.play(al, {ctx: {kind: "review", ...lbl(tk("Avis · {0}"), {0: r.by ? r.by.name : T("toi")})}, autoplay: true, ...(i >= 0 ? {at: {i}} : {})});
  } finally { listening = false; b?.classList.remove("wait"); }
}

/* ---------- écrire un avis ---------- */
/** choisir quoi noter : le disque sur la platine (ou son morceau en cours), un coup de cœur, un disque mis de côté, une recherche */
export function pickForReview() {
  const root = el("div", "sh-pad");
  root.append(el("div", "kick", T("Écrire un avis")), el("h2", "sh-h", T("Quel disque ?")));
  const row = (cv: Album, title: string, sub: string, fn: () => void) => { const r = btn("lrow", null, fn); const d = el("div"); d.append(el("b", "", title), el("span", "", sub)); r.append(cover(cv), d); return r; };
  const sb = el("label", "search"); sb.innerHTML = ICON.search; const inp = el("input"); inp.type = "search"; inp.placeholder = T("Artiste ou album…"); inp.enterKeyHint = "search"; inp.setAttribute("aria-label", T("Chercher un disque à noter")); sb.appendChild(inp);
  const stick = el("div", "stick"); stick.appendChild(sb); root.appendChild(stick);
  /* rien de tapé : ses vinyles d'abord (un appui = on le note), puis le reste */
  const res = el("div"), mine = el("div"); root.append(res, mine);
  const O = owned();
  if (O.length) { mine.appendChild(el("p", "cm-sec", T("Mes vinyles"))); O.slice(0, 30).forEach(o => { const al = o as unknown as Album; mine.appendChild(row(al, al.t, al.a, () => reviewEditor(al, null))); }); }
  if (P.al) {
    const al = P.al as Album, tr = current();
    mine.appendChild(el("p", "cm-sec", T("Sur la platine")));
    mine.appendChild(row(al, al.t, al.a + " · " + T("l'album"), () => reviewEditor(al, null)));
    if (tr) mine.appendChild(row(al, tr.t, T("Morceau de {0}", {0: al.t}), () => reviewEditor(al, tr.t)));
  }
  const H = hearts().slice(0, 8);
  if (H.length) { mine.appendChild(el("p", "cm-sec", T("Coups de cœur"))); H.forEach(hh => { const al = hh as unknown as Album; mine.appendChild(row(al, hh.tr ? hh.tr.t : hh.t, (hh.tr ? hh.t + " · " : "") + hh.a, () => reviewEditor(al, hh.tr ? hh.tr.t : null))); }); }
  const S = side().slice(0, 6);
  if (S.length) { mine.appendChild(el("p", "cm-sec", T("Mis de côté"))); S.forEach(s => { const al = s as unknown as Album; mine.appendChild(row(al, al.t, al.a, () => reviewEditor(al, null))); }); }
  let tm: ReturnType<typeof setTimeout> | undefined, tok = 0;
  inp.addEventListener("input", () => { mine.hidden = inp.value.trim().length >= 2; clearTimeout(tm); tm = setTimeout(async () => {
    const q = inp.value.trim(), my = ++tok; res.textContent = ""; if (q.length < 2) return;
    let L: Album[] = []; try { L = await searchAny(q); } catch (e) { if (my === tok) res.appendChild(el("p", "muted", T("Recherche impossible pour l'instant (réseau ?)."))); return; } if (my !== tok) return;
    if (!L.length) { res.appendChild(el("p", "muted", T("Rien trouvé."))); return; }
    L.slice(0, 8).forEach(al => res.appendChild(row(al, al.t, al.a + (al.year ? " · " + al.year : ""), () => reviewEditor(al, null))));
  }, 380); });
  openSheet(root, {tall: true, find: true, closeButton: true});
}
/** éditeur : note sur 10 (au demi-point) + chronique ; publie (ou met à jour) mon avis */
export function reviewEditor(al: Album, tr: string | null) {
  const old = myReviewOf(al, tr);
  const root = el("div", "sh-pad cm-edit");
  root.append(el("div", "kick", old ? T("Modifier mon avis") : T("Mon avis")));
  const top = el("div", "cm-disc"); top.appendChild(cover(al)); const d = el("div"); d.append(el("b", "", tr || al.t), el("span", "", (tr ? al.t + " · " : "") + al.a)); top.appendChild(d); root.appendChild(top);
  const big = el("div", "cm-big"), val = el("b", "", "7"); big.append(val, el("span", "", "/10")); root.appendChild(big);
  const rg = el("input", "cm-range"); rg.type = "range"; rg.min = "0"; rg.max = "10"; rg.step = "0.5"; rg.value = String(old ? old.note : 7); rg.setAttribute("aria-label", T("Note sur 10"));
  const upd = () => { val.textContent = noteText(+rg.value); rg.style.setProperty("--v", (+rg.value * 10) + "%"); };
  rg.addEventListener("input", upd); upd(); root.appendChild(rg);
  const ta = el("textarea", "cm-ta"); ta.rows = 5; ta.maxLength = REVIEW_MAX; ta.placeholder = T("Ta chronique en quelques lignes : ce qui t'a marqué, le moment où l'écouter…"); ta.value = old ? old.text : ""; ta.setAttribute("aria-label", T("Ta chronique"));
  const cnt = el("p", "cm-count"); const updC = () => { cnt.textContent = ta.value.length + " / " + REVIEW_MAX; }; ta.addEventListener("input", updC); updC();
  root.append(ta, cnt);
  /* Communauté publique : un interrupteur (visible par tous, avec mon pseudo) */
  let pubOn = false;
  const fine = el("p", "fine");
  const updF = () => { fine.textContent = pubOn ? T("Visible par tous dans la Communauté, avec ton pseudo public et ton grade.") : T("Ton avis reste sur ton téléphone. Il ne part que si tu partages son lien."); };
  if (pubReady()) {
    pubOn = old ? !!old.pub : !!accountUser();
    const row = el("div", "cm-pubrow"), txt = el("div");
    txt.append(el("b", "", T("Publier dans la Communauté")), el("span", "", accountUser() ? T("Tout le monde pourra le lire.") : T("Avec un compte Tuneaway (gratuit).")));
    const sw = btn("sw" + (pubOn ? " on" : ""), null, () => { pubOn = !pubOn; sw.classList.toggle("on", pubOn); sw.setAttribute("aria-pressed", String(pubOn)); updF(); });
    sw.setAttribute("aria-pressed", String(pubOn)); sw.setAttribute("aria-label", T("Publier dans la Communauté")); sw.appendChild(el("i"));
    row.append(txt, sw); root.appendChild(row);
  }
  root.appendChild(btn("big cop", old ? T("Mettre à jour") : T("Publier (+25 XP)"), async () => {
    const was = !!(old && old.pub);
    const r = saveReview(al, tr, +rg.value, ta.value); closeSheet();
    toast(old ? T("Avis mis à jour") : T("Avis publié · +25 XP"));
    if (pubOn) { if (!(await publishFlow(r))) return; }
    else if (was && accountUser()) await unpublishFlow(r);
    setTimeout(() => sharePrompt(r), 300);
  }));
  updF(); root.appendChild(fine);
  openSheet(root, {tall: true, closeButton: true});
}
function sharePrompt(r: Review) {
  const root = el("div", "sh-pad");
  root.append(el("div", "kick", T("Avis publié")), el("h2", "sh-h", T("Le partager ?")), el("p", "sh-sub", T("Tes proches reçoivent un lien : ils voient ta note, ta chronique, ton pseudo et ton grade, et peuvent l'ajouter à leur fil.")));
  root.appendChild(reviewCard(r, {compact: true}));
  root.append(btn("big cop", T("Partager le lien"), () => { closeSheet(); shareReview(r); }), btn("big ghost", T("Plus tard"), () => closeSheet()));
  openSheet(root, {closeButton: true});
}
async function shareReview(r: Review) {
  const url = reviewLink(r, myBy()), text = T("Mon avis Tuneaway sur « {0} » : {1}/10", {0: r.tr || r.t, 1: noteText(r.note)});
  try { if (navigator.share) { await navigator.share({title: text, text, url}); return; } } catch (e) { if ((e as DOMException)?.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(url); toast(T("Lien copié")); } catch (e) { prompt(T("Copie ce lien :"), url); }
}

/* ---------- avis reçu par lien ---------- */
export function importReview(r: Review) {
  const root = el("div", "sh-pad");
  root.append(el("div", "kick", T("Avis partagé par {0}", {0: r.by ? r.by.name : T("un proche")})), el("h2", "sh-h", (r.tr || r.t)));
  root.appendChild(reviewCard(r));
  const already = receivedReviews().some(x => x.id === r.id) || myReviews().some(x => x.id === r.id);
  root.appendChild(btn("big cop", already ? T("Déjà dans ton fil") : T("Ajouter à mon fil"), () => { if (addReceived(r)) toast(T("Avis ajouté à ton fil Communauté")); closeSheet(); NAV.go("comm"); }));
  openSheet(root, {tall: true, closeButton: true});
}

/* ---------- sur la fiche d'un disque ---------- */
export function reviewsBlock(al: Album) {
  const box = el("div", "as-reviews"), R = reviewsFor(al), mine = myReviewOf(al, null);
  const h = el("div", "kick"); h.textContent = R.length ? T("Avis · {0}", {0: R.length}) : T("Avis"); box.appendChild(h);
  R.slice(0, 3).forEach(r => box.appendChild(reviewCard(r, {compact: true})));
  box.appendChild(btn("pill", mine ? T("Modifier mon avis") : T("Donner mon avis"), () => reviewEditor(al, null)));
  return box;
}
