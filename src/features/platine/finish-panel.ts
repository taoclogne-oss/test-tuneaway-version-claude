/* =====================================================================
   CHOIX DE LA PLATINE (modèle, matériau, couleur) — un seul composant, deux endroits :
   · Collection › Réglages › Platine : avec un aperçu de la platine au-dessus ;
   · onglet Platine, bouton à côté du « Pressage » : tiroir sans voile, la vraie platine reste visible au-dessus
     et change en direct.
   ===================================================================== */
import {el, btn, openSheet, toast} from "../../core/dom";
import {SET, saveSet} from "../../core/store";
import {t as T, tk} from "../../i18n/i18n";
import {turntable, applyFinish} from "./turntable";
import {TT_MATS, colorsFor, fixLook, swatchFill, finishThumb, type Look} from "./finish";
import {TT_MODELS, keepLook, lookFor, ttModel, type DeckModel} from "./models";

let changed: (m: DeckModel) => void = () => { /* l'écran Platine s'abonne */ };
/** l'écran Platine redessine la sienne quand on en choisit une autre */
export const onModel = (fn: (m: DeckModel) => void) => { changed = fn; };

/** les platines au choix, puis Matériau et Couleur de celle choisie, redessinés sur place ; preview = la platine au-dessus */
export function finishPicker(opts: {preview?: boolean; toast?: boolean} = {}): HTMLElement {
  const box = el("div", "ttfinish"), rows = el("div", "ttrows"), prev = el("div", "ttprev"), mods = el("div", "ttmods");
  const shot = (m: DeckModel) => turntable(null, lookFor(SET, m), {model: m, still: true});
  if (opts.preview) { prev.setAttribute("aria-hidden", "true"); prev.appendChild(shot(ttModel(SET))); box.appendChild(prev); }
  mods.setAttribute("role", "group"); mods.setAttribute("aria-label", T("Modèle"));
  const cards = TT_MODELS.map(([m, name]) => {
    const c = btn("ttth ttm", null, () => pick(m)); c.dataset.m = m; const im = shot(m); im.setAttribute("aria-hidden", "true"); c.append(im, el("span", "", T(name))); mods.appendChild(c); return c;
  });
  const mark = () => cards.forEach(c => { const on = c.dataset.m === ttModel(SET); c.classList.toggle("on", on); c.setAttribute("aria-pressed", String(on)); });
  const pick = (m: DeckModel) => {
    if (m === ttModel(SET)) return;
    SET.ttModel = m; saveSet(); if (opts.preview) prev.replaceChildren(shot(m));
    mark(); draw(); changed(m);
    if (opts.toast) toast(T("Platine : {0}", {0: T(TT_MODELS.find(x => x[0] === m)![1])}));
  };
  mark(); box.append(el("p", "ttlab", T("Modèle")), mods, rows);
  const set = (l: Look) => {
    const m = ttModel(SET); keepLook(SET, m, l); saveSet();
    document.querySelectorAll<HTMLElement>(".rega").forEach(r => { if ((r.dataset.model || m) === m) applyFinish(r, l); });   // platine(s) affichée(s), aperçu et vignette compris
    draw();
    if (opts.toast) {
      const m = TT_MATS.find(x => x[0] === l.mat)!, c = colorsFor(l.mat).find(x => x[0] === l.color)!;
      toast(T("Finition : {0}, {1}", {0: T(m[1]), 1: T(c[1])}));
    }
  };
  const chip = (key: string, l: Look, name: string, on: boolean) => {
    const t = btn("ttth" + (on ? " on" : ""), null, () => set(l)); t.setAttribute("aria-pressed", String(on)); t.dataset.k = key;
    const sw = el("i", "ttsw"); sw.dataset.mat = l.mat; sw.style.setProperty("--c", swatchFill(l));
    const img = finishThumb(l); if (img) sw.style.backgroundImage = `url("${img}")`;
    t.append(sw, el("span", "", T(name))); return t;
  };
  const row = (label: string, kids: HTMLElement[]) => {
    rows.appendChild(el("p", "ttlab", T(label)));
    const r = el("div", "ttthemes"); r.setAttribute("role", "group"); r.setAttribute("aria-label", T(label)); r.append(...kids); rows.appendChild(r);
  };
  function draw() {
    const look = lookFor(SET), focused = (document.activeElement as HTMLElement | null)?.dataset?.k;
    rows.textContent = "";
    row(tk("Matériau"), TT_MATS.map(([m, name]) => chip("m:" + m, fixLook(m === "bois" && look.mat !== "bois" ? "noyer" : look.color, m), name, m === look.mat)));
    row(tk("Couleur"), colorsFor(look.mat).map(([c, name]) => chip("c:" + c, {color: c, mat: look.mat}, name, c === look.color)));
    if (look.mat === "bois") rows.appendChild(el("p", "ttnote", T("Le bois prend la couleur choisie comme une teinture ; « Noyer », c'est le bois naturel.")));
    if (focused) rows.querySelector<HTMLElement>(`[data-k="${focused}"]`)?.focus();   // clavier : on garde sa place
  }
  draw();
  return box;
}

/** onglet Platine : ouvre le choix de finition, platine visible au-dessus (l'écran remonte en haut) */
export function openFinish() {
  const V = document.getElementById("v-deck");
  if (V && V.scrollTop > 0) { try { V.scrollTo({top: 0, behavior: "smooth"}); } catch (e) { V.scrollTop = 0; } }
  const root = el("div", "sh-pad vyp ttsheet"), head = el("div");
  head.append(el("div", "kick", T("Finition de la platine")), el("h2", "sh-h", T("Modèle, matériau et couleur")));
  root.append(head, finishPicker());
  openSheet(root, {clear: true, closeButton: true});
}
