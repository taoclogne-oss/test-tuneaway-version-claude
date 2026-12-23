/* TAILLE DU TEXTE : trois crans (SET.text, dans « ph17:set »). Seuls les tokens --fs-* changent (tokens.css) ; le globe et la platine restent tels quels. */
import {SET, saveSet} from "../core/store";
import {el, btn} from "../core/dom";
import {t as T, tk} from "../i18n/i18n";
export const TEXT_SIZES = [["m", tk("Normal")], ["l", tk("Grand")], ["xl", tk("Très grand")]] as const;
export function applyText() { const s = SET.text === "l" || SET.text === "xl" ? SET.text : ""; if (s) document.documentElement.dataset.text = s; else delete document.documentElement.dataset.text; }
export function textPicker(): HTMLElement {
  const box = el("div", "langs"); box.setAttribute("role", "radiogroup"); box.setAttribute("aria-label", T("Taille du texte"));
  const draw = () => {
    box.textContent = ""; const cur = SET.text === "l" || SET.text === "xl" ? SET.text : "m";
    TEXT_SIZES.forEach(([id, name]) => {
      const b = btn("lang tsz tsz-" + id + (id === cur ? " on" : ""), null, () => { SET.text = id; saveSet(); applyText(); draw(); });
      b.setAttribute("role", "radio"); b.setAttribute("aria-checked", String(id === cur)); b.append(el("b", "", "Aa"), el("i", "", T(name))); box.appendChild(b);
    });
  };
  draw(); return box;
}
