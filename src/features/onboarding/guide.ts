/* =====================================================================
   TUTO GUIDÉ D'INSTALLATION (« Lancer le tuto ») : une étape à la fois, plein écran.
   Un cadre orange montre OÙ toucher. Les boutons du navigateur (Partager, menu, barre d'adresse) sont hors de la page :
   le cadre se pose donc au bord de l'écran, juste à côté d'eux, avec une flèche ; pour les menus et fenêtres du
   navigateur, il montre à quoi ressemble la ligne à toucher. Mêmes consignes que la liste (installSteps).
   ===================================================================== */
import {el, btn} from "../../core/dom";
import {t as T, tk, nb} from "../../i18n/i18n";
import {installSteps, INSTALL_ICONS, BRANDS, COMPUTERS, type Brand} from "./install";

/** où se trouve la chose à toucher : au bord de l'écran (bouton du navigateur) ou dans un menu / une fenêtre du navigateur */
export type Spot = "bottom" | "bottom-left" | "bottom-right" | "top-right" | "top-left" | "bar" | "menu-top" | "sheet" | "dialog" | "done";
export interface GuideSpot { spot: Spot; label?: string }

const CHROME_PHONE: GuideSpot[] = [{spot: "top-right", label: "⋮"}, {spot: "menu-top", label: tk("Ajouter à l'écran d'accueil")}, {spot: "dialog", label: tk("Installer")}];
/** l'endroit de chaque étape, dans l'ordre de installSteps (null : pas de tuto guidé, ce navigateur n'installe pas) */
export function guideSpots(b: Brand): GuideSpot[] | null {
  if (b === "apple") return [{spot: "bottom-left"}, {spot: "sheet", label: tk("Partager")}, {spot: "sheet", label: tk("Sur l'écran d'accueil")}, {spot: "top-right", label: tk("Ajouter")}];
  if (b === "samsung") return [{spot: "bottom-right", label: "☰"}, {spot: "sheet", label: tk("Ajouter la page à")}, {spot: "dialog", label: tk("Ajouter")}];
  if (b === "edge") return [{spot: "bar", label: tk("Application disponible")}, {spot: "menu-top", label: tk("Installer")}, {spot: "done"}];
  if (b === "chrome") return [{spot: "bar"}, {spot: "menu-top", label: tk("Installer")}, {spot: "done"}];
  if (b === "safari") return [{spot: "top-left", label: tk("Fichier")}, {spot: "menu-top", label: tk("Ajouter au Dock")}, {spot: "dialog", label: tk("Ajouter")}];
  if (b === "pcother") return null;
  return CHROME_PHONE;
}
/** le cadre est au bord de l'écran : la flèche montre le bouton du navigateur juste derrière */
const EDGE: Partial<Record<Spot, "up" | "down">> = {"bottom": "down", "bottom-left": "down", "bottom-right": "down", "top-right": "up", "top-left": "up", "bar": "up"};

let open: HTMLElement | null = null;
/** ouvre le tuto guidé pour un téléphone / un navigateur ; onClose : quand on le quitte (fini ou non) */
export function openGuide(b: Brand, o: {onClose?: () => void} = {}) {
  const spots = guideSpots(b); if (!spots) return;
  const steps = installSteps(b), n = Math.min(steps.length, spots.length);
  const back = document.activeElement as HTMLElement | null;
  if (open) open.remove();
  const ov = el("div", "guide"); ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true");
  const name = [...BRANDS, ...COMPUTERS].find(x => x.id === b)!.name;
  let i = 0;
  const close = () => { document.removeEventListener("keydown", onKey, true); ov.remove(); if (open === ov) open = null; back?.focus?.(); if (o.onClose) o.onClose(); };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  };
  const go = (d: number) => { const j = i + d; if (j >= n) { close(); return; } if (j < 0) return; i = j; draw(); };
  function draw() {
    ov.textContent = "";
    const s = steps[i], sp = spots![i], dir = EDGE[sp.spot];
    ov.dataset.spot = sp.spot;
    /* le cadre orange */
    const spot = el("div", "gd-spot gd-" + sp.spot); spot.setAttribute("aria-hidden", "true");
    const frame = el("div", "gd-frame"), ic = el("span", "gd-ic"); ic.innerHTML = INSTALL_ICONS[s.icon];
    frame.appendChild(ic); if (sp.label) frame.appendChild(el("b", "", T(sp.label)));
    if (sp.spot === "sheet" || sp.spot === "menu-top" || sp.spot === "dialog") {   // une ligne de menu / un bouton du navigateur, entre deux lignes grisées
      const mock = el("div", "gd-mock"); mock.append(el("i"), frame, el("i")); spot.appendChild(mock);
    } else spot.appendChild(frame);
    if (dir) { const ar = el("span", "gd-arrow " + dir); ar.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 4v15M6 13l6 6 6-6"/></svg>'; spot.appendChild(ar); }
    /* la consigne */
    const card = el("div", "gd-card");
    const top = el("div", "gd-top");
    top.append(el("span", "kick", T("Étape {0} / {1}", {0: i + 1, 1: n}) + " · " + T(name)), btn("gd-x", T("Quitter"), close));
    const txt = el("p", "gd-txt", nb(T(s.text))); txt.id = "gd-txt"; ov.setAttribute("aria-labelledby", "gd-txt");
    const dots = el("div", "gd-dots"); for (let k = 0; k < n; k++) dots.appendChild(el("i", k === i ? "on" : k < i ? "done" : ""));
    const nav = el("div", "gd-nav");
    const prev = btn("big ghost gd-prev", T("Précédent"), () => go(-1)); (prev as HTMLButtonElement).disabled = i === 0;
    const next = btn("big cop gd-next", i === n - 1 ? T("Terminer") : T("Suivant"), () => go(1));
    nav.append(prev, next);
    card.append(top, txt, dots, nav);
    ov.append(spot, card);
    requestAnimationFrame(() => (next as HTMLButtonElement).focus());
  }
  draw();
  document.addEventListener("keydown", onKey, true);
  document.body.appendChild(ov); open = ov;
}
