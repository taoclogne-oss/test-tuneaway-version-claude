/* =====================================================================
   IMPORTER UNE LISTE dans la wishlist ou la collection (selon l'onglet) : coller, vérifier, ajouter.
   Les albums reconnus sont cochés ; un doute reste décoché ; ce qui n'est pas trouvé est écrit. Rien n'est ajouté sans l'accord de la personne.
   ===================================================================== */
import {el, btn, cover, openSheet, closeSheet, toast, sec} from "../../core/dom";
import {dzFind, searchAlbumsAny} from "../../services/data";
import {mergeVinyl, slim, type Owned, type Wanted} from "../../core/store";
import {platform} from "../onboarding/install";
import type {Album} from "../../core/types";
import {t as T, tn} from "../../i18n/i18n";
import {parseList, matchLines, type Found} from "./list-import";
const find = (q: string) => (dzFind as unknown as (q: string, n: number, only: string) => Promise<{albums: Album[]}>)(q, 10, "album").then(d => d.albums);
export function importSheet(tab: "wish" | "coll") {
  const root = el("div", "sh-pad imp"), ta = el("textarea", "imp-in"), work = el("div"); let open = true;
  root.append(el("div", "kick", tab === "wish" ? T("Wishlist") : T("Collection")), el("h2", "sh-h", T("Importer une liste")));
  ta.rows = 7; ta.placeholder = "Daft Punk - Discovery\nSade - Love Deluxe\nMiles Davis - Kind of Blue"; ta.spellcheck = false; ta.setAttribute("autocapitalize", "none"); ta.setAttribute("aria-label", T("Ta liste, un album par ligne"));
  const go = btn("big cop", T("Chercher mes albums"), () => void run()); go.disabled = true;
  const ready = () => { go.disabled = !parseList(ta.value).length; }; ta.addEventListener("input", ready);
  root.append(el("p", "sh-sub", T("Un album par ligne : artiste et titre.")), ta);
  if (navigator.clipboard && typeof navigator.clipboard.readText === "function") root.appendChild(btn("big ghost", T("Coller"), async () => { try { const s = await navigator.clipboard.readText(); if (s) { ta.value = (ta.value.trim() ? ta.value.trim() + "\n" : "") + s; ready(); } } catch (e) { ta.focus(); } }));
  root.append(go, work);
  /* l'iPhone lit déjà le texte des images : une capture d'écran peut donc servir tout de suite, sans rien envoyer nulle part */
  if (platform() === "ios") root.appendChild(el("p", "fine", T("Depuis une capture d'écran : ouvre-la dans Photos, appuie longtemps sur le texte, puis Copier.")));
  openSheet(root, {tall: true, closeButton: true, onClose: () => { open = false; }});
  const run = async () => {
    const lines = parseList(ta.value); if (!lines.length) return; ta.blur(); go.disabled = true;
    const p = el("p", "sh-sub", ""); work.replaceChildren(p); let got: Found[] = [];
    try { got = await matchLines(lines, find, (k, n) => { p.textContent = T("Je cherche… {0}/{1}", {0: k, 1: n}); }, () => open, q => (searchAlbumsAny as unknown as (q: string) => Promise<Album[]>)(q)); }
    catch (e) { work.replaceChildren(el("p", "sh-sub", T("Recherche impossible pour l'instant (réseau ?)."))); go.disabled = false; return; }
    if (open) result(got);
  };
  const result = (got: Found[]) => {
    const ok = got.filter(x => x.al), none = got.filter(x => !x.al), pick = new Set(ok.filter(x => x.sure)); work.textContent = "";
    [...root.children].forEach(c => { if (c !== work && !c.matches(".kick,.sh-h")) c.remove(); });
    const add = btn("big cop imp-go", "", () => {
      const at = Date.now(), items = [...pick].map((x, i) => ({...slim(x.al!), at: at - i})), r = tab === "wish" ? mergeVinyl([], items.map(x => ({...x, target: null})) as Wanted[]) : mergeVinyl(items.map(x => ({...x, ed: null})) as Owned[], []);
      const n = tab === "wish" ? r.want : r.own; closeSheet(); toast(n ? tn(n, "{n} disque ajouté", "{n} disques ajoutés") : T("Tu les avais déjà tous."));
    });
    const paint = () => { add.textContent = tn(pick.size, "Ajouter {n} disque", "Ajouter {n} disques"); add.disabled = !pick.size; };
    ok.forEach(x => {
      const b = btn("lrow imp-row", null, () => { if (pick.has(x)) pick.delete(x); else pick.add(x); look(); paint(); }), d = el("div"), tick = el("i", "imp-tick");
      const look = () => { const on = pick.has(x); b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); tick.textContent = on ? "✓" : ""; };
      d.append(el("b", "", x.al!.t), el("span", "", x.al!.a + (x.sure ? "" : " · " + T("à vérifier")))); b.append(cover(x.al!), d, tick); look(); work.appendChild(b);
    });
    if (none.length) { work.appendChild(sec("", T("Pas trouvés"), none.length)); none.forEach(x => work.appendChild(el("p", "imp-no", x.line))); }
    if (ok.length) { paint(); work.appendChild(add); } else work.prepend(el("p", "sh-sub", T("Aucun album reconnu dans cette liste.")));
    document.getElementById("sheet")!.scrollTop = 0;
  };
}
