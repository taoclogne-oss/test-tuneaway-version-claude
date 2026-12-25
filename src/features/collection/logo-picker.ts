/* LOGO : Style (uni, nuancé, dégradé, lumière) puis Couleur (15). Dans les Réglages et dans le tuto d'installation. */
import "./logo-picker.css";
import {el, btn, openSheet, toast} from "../../core/dom";
import {currentLogo, logoImg, logoLink, setLogo} from "../../core/logo";
import {LOGO_ART, type LogoStyle} from "../../design/logo-art";
import {t as T, tk, nb} from "../../i18n/i18n";

const STYLES: [LogoStyle, string][] = [["uni", tk("Uni")], ["nuance", tk("Nuancé")], ["degrade", tk("Dégradé")], ["lumiere", tk("Lumière")]];
tk("Orange"); tk("Noir"); tk("Blanc"); tk("Rouge"); tk("Rose"); tk("Jaune"); tk("Vert"); tk("Turquoise"); tk("Bleu ciel"); tk("Bleu"); tk("Bleu nuit"); tk("Violet"); tk("Bordeaux"); tk("Marron"); tk("Gris");   // noms de logo-art.ts

export function logoPicker(o: {preview?: boolean} = {}): HTMLElement {
  const box = el("div", "lgset"), rows = el("div");
  if (o.preview) { const p = el("div", "lgprev"); p.append(logoImg(132)); box.appendChild(p); }
  const row = (label: string, cls: string, kids: HTMLElement[]) => {
    const r = el("div", "lgrow " + cls); r.setAttribute("role", "group"); r.setAttribute("aria-label", label); r.append(...kids); rows.append(el("p", "ttlab", label), r);
  };
  const chip = (id: string, name: string, on: boolean) => {
    const b = btn("ttth" + (on ? " on" : ""), null, () => { setLogo(id); draw(); }); b.setAttribute("aria-pressed", String(on)); b.dataset.k = id;
    b.append(logoImg(46, id), el("span", "", T(name))); return b;
  };
  const draw = () => {
    const was = document.activeElement as HTMLElement | null, group = was && box.contains(was) ? [...rows.querySelectorAll(".lgrow")].findIndex(r => r.contains(was)) : -1;
    const [c, s] = currentLogo().split("-"); rows.textContent = "";
    row(T("Style"), "lgs", STYLES.map(([id, name]) => chip(c + "-" + id, name, id === s)));
    row(T("Couleur"), "lgc", LOGO_ART.map(a => chip(a[0] + "-" + s, a[1], a[0] === c)));
    if (group >= 0) rows.querySelectorAll(".lgrow")[group]?.querySelector<HTMLElement>(".on")?.focus({preventScroll: true});   // clavier : on garde sa place
  };
  box.appendChild(rows); draw();
  return box;
}

/** tuto d'installation : l'icône qui va arriver sur l'écran d'accueil, et de quoi la changer */
export function logoChoice(): HTMLElement {
  const box = el("div", "lgpick"), line = el("div", "lgline"); let open: HTMLElement | null = null;
  const b = btn("pill", T("Changer la couleur"), () => {
    if (open) { open.remove(); open = null; } else { open = logoPicker(); box.appendChild(open); }
    b.setAttribute("aria-expanded", String(!!open)); b.textContent = open ? T("Valider") : T("Changer la couleur");
  });
  b.setAttribute("aria-expanded", "false");
  line.append(logoImg(52), el("b", "", T("Ton icône")), b); box.appendChild(line);
  return box;
}

/** iPhone, app déjà installée : Apple ne laisse pas une app web changer son icône. On pose la nouvelle À CÔTÉ de l'ancienne, on y remet ses données, et on ne supprime l'ancienne qu'à la fin : rien n'est jamais perdu. */
export function openIconSwap(o: {account?: boolean; save?: () => void} = {}) {
  const root = el("div", "sh-pad lgswap"), pic = el("div", "lgprev"), ol = el("ol", "inst-steps"); pic.append(logoImg(96));
  root.append(el("div", "kick", "iPhone"), el("h2", "sh-h", T("Changer l'icône")), pic);
  const step = (text: string, act?: HTMLElement) => { const li = el("li"), d = el("div"); d.appendChild(el("p", "", nb(text))); if (act) d.appendChild(act); li.append(el("i", "", String(ol.children.length + 1).padStart(2, "0")), d); ol.appendChild(li); };
  const copy = async () => { const u = logoLink(); try { await navigator.clipboard.writeText(u); toast(T("Lien copié")); } catch (e) { prompt(T("Copie ce lien :"), u); } };
  if (!o.account && o.save) step(T("Exporte tes données et garde le fichier dans « Fichiers »."), btn("pill", T("Exporter"), o.save));
  step(T("Copie ce lien, puis ouvre-le dans Safari."), btn("pill", T("Copier le lien"), () => { void copy(); }));
  step(T("Dans Safari : ≡ › Partager › Sur l'écran d'accueil › Ajouter. La nouvelle icône arrive à côté de l'ancienne."));
  if (o.account) step(T("Ouvre-la et connecte-toi à ton compte : tes données reviennent."));
  else if (o.save) step(T("Ouvre-la, puis Collection › Réglages › Importer : choisis ton fichier."));
  step(T("Vérifie que tout est là, puis supprime l'ancienne icône."));
  root.appendChild(ol); openSheet(root, {closeButton: true});
}
