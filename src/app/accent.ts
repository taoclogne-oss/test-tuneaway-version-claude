/* Couleur de l'appli choisie dans les Réglages : SET.accent (SET.accentNext sur /next/ ; dans « ph17:set »). Le globe ne change jamais ; les images à partager gardent l'orange officiel. */
import {SET, saveSet, lookKey} from "../core/store";
import {el, btn} from "../core/dom";
import {ACCENTS, ACCENT_DEFAULT, accentVars} from "../design/accents";
import {t as T} from "../i18n/i18n";
const KEYS = Object.keys(accentVars("bleu")!);
export const currentAccent = () => { const own = SET[lookKey("accent")]; return ACCENTS.some(a => a[0] === own) ? own as string : ACCENT_DEFAULT; };
export function applyAccent(root: HTMLElement = document.documentElement) {
  const v = accentVars(currentAccent()); KEYS.forEach(k => v ? root.style.setProperty(k, v[k]) : root.style.removeProperty(k));
}
export function setAccent(id: string) { if (!ACCENTS.some(a => a[0] === id)) return; SET[lookKey("accent")] = id; saveSet(); applyAccent(); }
export function accentPicker(): HTMLElement {
  const box = el("div", "lgrow lgc acset"); box.setAttribute("role", "group"); box.setAttribute("aria-label", T("Couleur de l'appli"));
  const mark = () => [...box.children].forEach(b => { const on = (b as HTMLElement).dataset.k === currentAccent(); b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); });
  ACCENTS.forEach(([id, name, c]) => { const b = btn("ttth", null, () => { setAccent(id); mark(); }), s = el("i", "acdot"); b.dataset.k = id; s.style.background = c; b.append(s, el("span", "", T(name))); box.appendChild(b); });
  mark(); return box;
}
