/* =====================================================================
   PAGE D'UN ARTISTE (demande de Tao, 26/12) : la même depuis l'Atlas, la Platine et le Shop.
   Photo · présentation (Wikipédia) · ses albums · ses titres les plus écoutés · ses genres dans l'Atlas.
   shop = toucher un album ouvre sa fiche vinyle ; sinon sa fiche d'écoute.
   ===================================================================== */
import "./artist.css";
import {el, btn, link, cover, openSheet, closeSheet, sec} from "../../core/dom";
import {loadArtist} from "../../services/data";
import {artistCard, artistBio} from "../../services/artist-info";
import {albumSheet} from "../../shared/ui-common";
import {NAV} from "../../app/nav";
import type {Album} from "../../core/types";
import type {Artist} from "../discovery/types";
import {t as T, tn, langNote} from "../../i18n/i18n";
const albumsOf = loadArtist as unknown as (a: Artist, prio?: number) => Promise<Album[]>;
const COMP = /best of|greatest|collection|essential|anthology|hits|karaoke/i;
/** présentation affichée d'abord ; le reste avec « Lire la suite » */
export const BIO_SHORT = 380, ALBUMS_FIRST = 12;
export interface ArtistPage { dz?: number; ja?: string | null; shop?: boolean; genres?: {id: string; nom: string}[]; /** « A & B » introuvable → A */ retry?: (n: string) => void }
/** coupe à la fin d'une phrase (sinon d'un mot) */
export function shortBio(s: string, max = BIO_SHORT) {
  if (s.length <= max + 80) return s;
  const cut = s.slice(0, max), i = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("。")); return i > max * .45 ? cut.slice(0, i + 1) : cut.replace(/\s+\S*$/, "") + "…";
}
export function artistPage(n: string, o: ArtistPage = {}) {
  const root = el("div", "art-page"), hero = el("div", "art-hero"), id = el("div", "art-id"), kick = el("div", "kick", T("Artiste"));
  id.append(kick, el("h2", "", n)); hero.append(el("i"), id); root.appendChild(hero);
  const bio = el("div", "art-bio"); bio.appendChild(el("p", "muted", "…")); root.appendChild(bio);
  if (o.genres && o.genres.length) { const g = el("div", "art-g"); o.genres.slice(0, 6).forEach(x => g.appendChild(btn("dchip", x.nom, () => { closeSheet(); setTimeout(() => NAV.scene(x.id), 280); }))); root.appendChild(g); }
  const discs = el("div"), grid = el("div", "wg-albums"), tops = el("div"); grid.appendChild(el("p", "muted", "…")); discs.append(sec("", T("Albums")), grid); root.append(discs, tops);
  openSheet(root, {tall: true, closeButton: true});
  const open = (al: Album, why: string) => { if (o.shop) { closeSheet(); NAV.shop(al); } else albumSheet({...al, why}, {ctx: {kind: "search", label: n}}); };
  const card = artistCard(n, o.dz, o.ja).catch(() => null);
  void card.then(c => {
    if (!c) return;
    if (c.fans) kick.textContent = T("Artiste") + " · " + tn(c.fans, "{n} fan", "{n} fans") + " Deezer";
    if (c.pic) { const im = new Image(); im.alt = ""; im.decoding = "async"; im.referrerPolicy = "no-referrer"; im.onload = () => hero.classList.add("ok"); im.onerror = () => im.remove(); im.src = c.pic; hero.prepend(im); }
    if (c.top.length) {
      tops.appendChild(sec("", T("Titres les plus écoutés")));
      c.top.forEach(x => { const r = btn("lrow", null, () => open(x.al, x.t)), d = el("div"); d.append(el("b", "", x.t), el("span", "", x.al.t)); r.append(cover(x.al), d); tops.appendChild(r); });
    }
    if (c.dz) root.appendChild(link("srcbtn", T("Ouvrir dans Deezer") + " ↗", "https://www.deezer.com/artist/" + c.dz));
  });
  /* présentation : la fiche de CET artiste (son identifiant Deezer), jamais celle d'un homonyme */
  void card.then(c => artistBio(n, (c && c.dz) || o.dz, o.ja)).then(h => {
    bio.textContent = ""; if (!h) { bio.appendChild(el("p", "muted", T("Pas d'article trouvé pour cet artiste."))); return; }
    const p = el("p", "", shortBio(h.text)); bio.appendChild(p);
    if (p.textContent !== h.text) { const more = btn("lnk", T("Lire la suite"), () => { p.textContent = h.text; more.remove(); }); bio.appendChild(more); }
    bio.appendChild(link("src", T("Wikipédia") + langNote(h.lang) + " · CC BY-SA ↗", h.url));
  }, () => { bio.textContent = ""; bio.appendChild(el("p", "muted", T("Wikipédia ne répond pas pour l'instant."))); });
  /* ses albums, du plus récent au plus ancien */
  void card.then(c => albumsOf({n, ja: o.ja || null, c: "", dec: [], tier: 2, m: [], dz: o.dz || (c && c.dz) || undefined, am: null, anyEra: true}, -4)).then(list => {
    grid.textContent = "";
    const L = list.filter(al => !COMP.test(al.t)).sort((a, b) => (Number(b.year) || 0) - (Number(a.year) || 0)), lead = n.split(/\s*(?:&|,|\bfeat\.?|\band\b|\s[x×]\s)\s*/i)[0];
    if (!L.length && !o.dz && lead && lead !== n && o.retry) { if (root.isConnected) o.retry(lead); return; }
    if (!L.length) { grid.appendChild(el("p", "muted", T("Pas trouvé en écoute pour l'instant."))); return; }
    const one = (al: Album) => { const b = btn("acard", null, () => open(al, n)), m = el("div", "am"); m.append(el("b", "", al.t), el("span", "", al.year ? String(al.year) : al.a)); b.append(cover(al), m); return b; };
    L.slice(0, ALBUMS_FIRST).forEach(al => grid.appendChild(one(al)));
    if (L.length > ALBUMS_FIRST) { const more = btn("lnk art-more", T("Voir les {n} autres", {n: L.length - ALBUMS_FIRST}), () => { more.remove(); L.slice(ALBUMS_FIRST).forEach(al => grid.appendChild(one(al))); }); discs.appendChild(more); }
  }).catch(() => { grid.textContent = ""; grid.appendChild(el("p", "muted", T("Pas trouvé en écoute pour l'instant."))); });
}
