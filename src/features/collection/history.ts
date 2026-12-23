/* Journal d'écoute : tous les disques passés sur la platine, jour par jour, à relancer d'un appui.
   Bandeau « Écoutés récemment » (Bibliothèque) et fiche complète avec recherche. Tout vient de ph17:log, sur le téléphone. */
import {el, btn, cover, openSheet, closeSheet, toast} from "../../core/dom";
import {log, type LogEntry} from "../../core/store";
import {resolveItem} from "../../services/data";
import {albumSheet} from "../../shared/ui-common";
import {NAV} from "../../app/nav";
import type {Album} from "../../core/types";
import {t as T, tk, tn, lbl, fmtDate, locale} from "../../i18n/i18n";
import {cname} from "./ui-coll";

const resolve = resolveItem as unknown as (it: {a: string; t: string; y?: number | null}, prio?: number) => Promise<Album | null>;
const CTX = () => ({kind: "log", ...lbl(tk("Déjà écouté"))});
/** l'entrée du journal redevient un disque ; les vieilles entrées (sans identifiant) sont recherchées */
export async function entryAlbum(e: LogEntry): Promise<Album | null> {
  const more = {y0: e.y, year: e.y, sc: e.sc, genre: e.g, cc2: e.c};
  if (e.id) return {id: e.id, t: e.al, a: e.a, cover: e.cover, src: e.src || null, url: null, ...more} as unknown as Album;
  const al = await resolve({a: e.a, t: e.al, y: e.y}, -9).catch(() => null); return al ? {...al, ...more} : null;
}
async function open(e: LogEntry, play: boolean) {
  const al = await entryAlbum(e); if (!al) { toast(T("Disque introuvable en écoute pour l'instant")); return; }
  if (play) { closeSheet(); NAV.play(al, {autoplay: true, ctx: CTX()}); } else albumSheet(al, {ctx: CTX()});
}
/** les derniers disques différents */
export function recent(n: number, L: readonly LogEntry[] = log()) { const seen = new Set<string>(), out: LogEntry[] = []; for (const e of L) { if (seen.has(e.k)) continue; seen.add(e.k); out.push(e); if (out.length === n) break; } return out; }

export function recentRow() {
  const row = el("div", "hs-row");
  recent(12).forEach(e => { const b = btn("hs-card", null, () => void open(e, false)); b.append(cover({cover: e.cover, a: e.a, t: e.al}), el("b", "", e.al), el("span", "", e.a)); row.appendChild(b); });
  return row;
}
/** une ligne du journal : un appui relance le disque */
export function logRow(e: LogEntry) {
  const r = btn("lrow", null, () => void open(e, true)), d = el("div"); r.setAttribute("aria-label", T("Écouter {0} sur la platine", {0: e.al}));
  d.append(el("b", "", e.al), el("span", "", [e.a, e.y, e.c ? cname(e.c) : null].filter(Boolean).join(" · "))); r.append(cover({cover: e.cover, a: e.a, t: e.al}), d, el("i", "hs-t", new Date(e.t).toLocaleTimeString(locale(), {hour: "2-digit", minute: "2-digit"}))); return r;
}
const dayOf = (t: number) => { const d = new Date(t); return +new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
function dayName(d: number) {
  const n = Math.round((dayOf(Date.now()) - d) / 864e5);
  return n === 0 ? T("Aujourd'hui") : n === 1 ? T("Hier") : fmtDate(d, {weekday: "long", day: "numeric", month: "long", ...(new Date(d).getFullYear() !== new Date().getFullYear() ? {year: "numeric"} : {})});
}
export function historySheet() {
  const L = log(), root = el("div", "hs"), pad = el("div", "sh-pad");
  pad.append(el("div", "kick", tn(L.length, "{n} écoute", "{n} écoutes")), el("h2", "sh-h", T("Journal d'écoute")));
  const inp = el("input"); inp.type = "search"; inp.placeholder = T("Artiste, disque, pays, année…"); inp.setAttribute("aria-label", inp.placeholder); inp.enterKeyHint = "search"; inp.autocomplete = "off"; const f = el("div", "inrow"); f.appendChild(inp); pad.appendChild(f);
  const box = el("div"); root.append(pad, box); let shown = 60;
  const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const draw = () => {
    box.textContent = ""; const words = plain(inp.value).split(/\s+/).filter(Boolean);
    const hit = words.length ? L.filter(e => { const h = plain([e.al, e.a, e.y, e.c ? cname(e.c) : ""].join(" ")); return words.every(w => h.includes(w)); }) : L;
    let day = 0; hit.slice(0, shown).forEach(e => { const d = dayOf(e.t); if (d !== day) { day = d; box.appendChild(el("div", "kick hs-day", dayName(d))); } box.appendChild(logRow(e)); });
    if (!hit.length) box.appendChild(el("p", "empty sm", T("Rien dans ton journal pour cette recherche.")));
    if (hit.length > shown) box.appendChild(btn("big ghost", T("Voir plus"), () => { shown += 100; draw(); }));
  };
  inp.addEventListener("input", () => { shown = 60; draw(); }); draw(); openSheet(root, {tall: true, closeButton: true});
}
