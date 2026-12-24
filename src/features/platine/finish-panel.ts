/* =====================================================================
   CHOIX DE LA FINITION DE LA PLATINE (matériau puis couleur) — un seul composant, deux endroits :
   · Collection › Réglages › Platine : avec un aperçu de la platine au-dessus ;
   · onglet Platine, bouton à côté du « Pressage » : tiroir sans voile, la vraie platine reste visible au-dessus
     et change en direct.
   ===================================================================== */
import {el, btn, openSheet, toast} from "../../core/dom";
import {SET, saveSet} from "../../core/store";
import {t as T, tk} from "../../i18n/i18n";
import {turntable, applyFinish} from "./turntable";
import {TT_MATS, colorsFor, fixLook, ttLook, swatchFill, finishThumb, type Look} from "./finish";

/** les deux rangées (Matériau, Couleur), redessinées sur place à chaque choix ; preview = petite platine au-dessus */
export function finishPicker(opts: {preview?: boolean; toast?: boolean} = {}): HTMLElement {
  const box = el("div", "ttfinish"), rows = el("div", "ttrows");
  if (opts.preview) {
    const prev = el("div", "ttprev"); prev.setAttribute("aria-hidden", "true"); prev.appendChild(turntable(null, ttLook(SET))); box.appendChild(prev);
  }
  box.appendChild(rows);
  const set = (l: Look) => {
    SET.ttColor = l.color; SET.ttMat = l.mat; saveSet();
    document.querySelectorAll<HTMLElement>(".rega").forEach(r => applyFinish(r, l));   // platine(s) affichée(s), aperçu compris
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
    const look = ttLook(SET), focused = (document.activeElement as HTMLElement | null)?.dataset?.k;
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
  head.append(el("div", "kick", T("Finition de la platine")), el("h2", "sh-h", T("Couleur et matériau")));
  root.append(head, finishPicker());
  openSheet(root, {clear: true, closeButton: true});
}
