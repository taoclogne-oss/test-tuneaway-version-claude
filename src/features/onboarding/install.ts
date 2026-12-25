/* =====================================================================
   INSTALLER Tuneaway SUR L'ÉCRAN D'ACCUEIL (application web en plein écran, gratuite, sans App Store)
   · D'abord « Quel téléphone as-tu ? » : iPhone, Samsung, Xiaomi, OPPO, vivo (les 5 plus grandes marques) ou autre Android.
   · iPhone : Safari n'a pas d'invite automatique → tuto pas à pas (Partager › Sur l'écran d'accueil › Ajouter).
   · Samsung : Samsung Internet (☰ › Ajouter la page à › Écran d'accueil). Autres Android : Chrome (⋮ › Installer),
     plus l'invite du système si elle est prête (beforeinstallprompt).
   · Déjà ouverte depuis l'écran d'accueil : rien à proposer.
   ===================================================================== */
import "./onboarding.css";
import {el, btn, openSheet, closeSheet, toast, infoNote, ICON} from "../../core/dom";
import {hasUserData} from "../../core/store";
import {t as T, tk, nb} from "../../i18n/i18n";
import {logoChoice} from "../collection/logo-picker";
import {openGuide, guideSpots} from "./guide";

export type Platform = "ios" | "android" | "other";
/** iPhone / iPad (iPadOS se présente comme un Mac tactile), Android, ou autre (ordinateur) */
export function platformOf(ua: string, touchPoints = 0): Platform {
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && touchPoints > 1)) return "ios";
  if (/Android/i.test(ua)) return "android";
  return "other";
}
export const platform = (): Platform => typeof navigator === "undefined" ? "other" : platformOf(navigator.userAgent || "", navigator.maxTouchPoints || 0);
/** ouverte depuis l'écran d'accueil (app installée) */
export function isStandalone(): boolean {
  try { if (typeof matchMedia === "function" && matchMedia("(display-mode: standalone)").matches) return true; } catch (e) { /* */ }
  return typeof navigator !== "undefined" && (navigator as Navigator & {standalone?: boolean}).standalone === true;
}
/** proposer l'installation : téléphone ou ordinateur, tant qu'on est dans le navigateur */
export const canOfferInstall = () => !isStandalone();
/** sur ordinateur : les textes parlent de l'ordinateur au lieu de l'écran d'accueil */
export const onComputer = () => platform() === "other";

/* ---------- invite d'installation d'Android (Chrome) : gardée pour le bon moment, pas de bandeau surprise ---------- */
type InstallPrompt = Event & {prompt: () => Promise<void>; userChoice: Promise<{outcome: "accepted" | "dismissed"}>};
let deferred: InstallPrompt | null = null, listening = false;
export function listenInstall() {
  if (listening || typeof window === "undefined") return; listening = true;
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferred = e as InstallPrompt; });
  window.addEventListener("appinstalled", () => { deferred = null; });
}
export const hasInstallPrompt = () => !!deferred;
async function promptInstall(): Promise<boolean> {
  const d = deferred; if (!d) return false; deferred = null;
  try { await d.prompt(); return (await d.userChoice).outcome === "accepted"; } catch (e) { return false; }
}

/* ---------- les étapes (texte français = clé de traduction ; les libellés suivent ceux du téléphone) ---------- */
const SVG = {
  share: ICON.share,
  add: '<svg viewBox="0 0 24 24"><path d="M4 4h16v16H4z"/><path d="M12 8v8M8 12h8"/></svg>',
  dots: '<svg viewBox="0 0 24 24"><circle cx="12" cy="5.5" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="18.5" r="1.3" fill="currentColor"/></svg>',
  menu: '<svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h14"/></svg>',
  install: '<svg viewBox="0 0 24 24"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/></svg>',
  bar: '<svg viewBox="0 0 24 24"><rect x="2.5" y="6" width="19" height="12" rx="1.5"/><path d="M15.5 10v4M13.5 12.2l2 2 2-2"/></svg>',
  dots3: '<svg viewBox="0 0 24 24"><circle cx="5.5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="18.5" cy="12" r="1.3" fill="currentColor"/></svg>',
  dock: '<svg viewBox="0 0 24 24"><path d="M3 18.5h18"/><rect x="5" y="12" width="4" height="4" rx="1"/><rect x="10" y="12" width="4" height="4" rx="1"/><rect x="15" y="12" width="4" height="4" rx="1"/><path d="M12 4v5M10 7l2 2 2-2"/></svg>',
  web: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 2.6 14.6 0 17M12 3.5c-2.6 2.4-2.6 14.6 0 17"/></svg>',
  check: ICON.check
};
export const INSTALL_ICONS = SVG;
export interface InstallStep { icon: keyof typeof SVG; text: string }

/* ---------- le téléphone : les 5 plus grandes marques (2026 : Samsung, Apple, Xiaomi, OPPO, vivo) + les autres ----------
   iPhone → Safari. Samsung → Samsung Internet (navigateur installé d'office). Les autres Android → Chrome. */
export type Brand = "apple" | "samsung" | "xiaomi" | "oppo" | "vivo" | "other" | Computer;
/* ---------- l'ordinateur : le navigateur décide (Edge et Chrome installent ; Safari « Ajouter au Dock » sur Mac ; Firefox non) ---------- */
export type Computer = "edge" | "chrome" | "safari" | "pcother";
export const COMPUTERS: {id: Computer; name: string; sub?: string}[] = [
  {id: "edge", name: "Microsoft Edge", sub: tk("Déjà installé sur Windows")},
  {id: "chrome", name: "Google Chrome", sub: "Windows · Mac · Linux"},
  {id: "safari", name: "Safari", sub: "Mac"},
  {id: "pcother", name: tk("Firefox ou autre"), sub: "Opera, Brave…"}
];
/** le navigateur de cet ordinateur, d'après son nom (Edge se présente aussi comme Chrome : on le teste d'abord) */
export function browserOf(ua: string): Computer {
  if (/Edg\//.test(ua)) return "edge";
  if (/Firefox\/|OPR\/|Opera/.test(ua)) return "pcother";
  if (/Chrome\/|Chromium\//.test(ua)) return "chrome";
  if (/Safari\//.test(ua) && /Macintosh/.test(ua)) return "safari";
  return "pcother";
}
const isComputer = (b: Brand): b is Computer => COMPUTERS.some(x => x.id === b);
const DONE_PC: InstallStep = {icon: "check", text: tk("Tuneaway s'ouvre dans sa propre fenêtre, comme un logiciel. Pour la garder sous la main : clic droit sur son icône › « Épingler à la barre des tâches ».")};
export const BRANDS: {id: Brand; name: string; sub?: string}[] = [
  {id: "apple", name: "iPhone"},
  {id: "samsung", name: "Samsung", sub: "Galaxy"},
  {id: "xiaomi", name: "Xiaomi", sub: "Redmi · POCO"},
  {id: "oppo", name: "OPPO", sub: "OnePlus · realme"},
  {id: "vivo", name: "vivo", sub: "iQOO"},
  {id: "other", name: tk("Autre Android"), sub: tk("Google Pixel, Motorola, Honor, Huawei…")}
];
const CHROME: InstallStep[] = [
  {icon: "dots", text: tk("Dans Chrome, ouvre le menu ⋮ : en haut à droite, ou en bas à droite si ta barre d'adresse est en bas.")},
  {icon: "install", text: tk("Touche « Ajouter à l'écran d'accueil ». Selon la version : « Installer l'application » ou « Installer et créer un raccourci ».")},
  {icon: "check", text: tk("Choisis « Installer » (pas « Créer un raccourci ») : Tuneaway arrive sur ton écran d'accueil et s'ouvre en plein écran.")}];
export function installSteps(p: Brand | Platform): InstallStep[] {
  const b: Brand = p === "ios" ? "apple" : p === "android" ? "other" : p;
  if (b === "apple") return [
    {icon: "menu", text: tk("Dans Safari, touche les 3 petits traits (≡) en bas à gauche, à côté de l'adresse. Ancien iPhone, sans ≡ ? Touche directement Partager (le carré avec une flèche), puis passe à l'étape 3.")},
    {icon: "share", text: tk("Dans le menu, touche « Partager ».")},
    {icon: "add", text: tk("Fais défiler et touche « Sur l'écran d'accueil ».")},
    {icon: "check", text: tk("Touche « Ajouter » : Tuneaway s'ouvre ensuite en plein écran, comme une app.")}];
  if (b === "edge") return [
    {icon: "bar", text: tk("Dans la barre d'adresse, à droite (à côté de l'étoile), clique sur « Application disponible ». Pas visible ? Menu ⋯ › « Applications » (parfois dans « Plus d'outils ») › « Installer ce site en tant qu'application ».")},
    {icon: "install", text: tk("Clique sur « Installer ».")}, DONE_PC];
  if (b === "chrome") return [
    {icon: "bar", text: tk("Dans la barre d'adresse, à droite, clique sur l'icône d'installation (un écran avec une flèche). Pas visible ? Menu ⋮ › « Caster, enregistrer et partager » › « Installer la page en tant qu'application ».")},
    {icon: "install", text: tk("Clique sur « Installer ».")}, DONE_PC];
  if (b === "safari") return [
    {icon: "share", text: tk("Dans Safari, ouvre le menu « Fichier » en haut de l'écran (ou clique sur Partager).")},
    {icon: "dock", text: tk("Choisis « Ajouter au Dock ».")},
    {icon: "check", text: tk("Clique sur « Ajouter » : Tuneaway arrive dans ton Dock et s'ouvre dans sa propre fenêtre.")}];
  if (b === "pcother") return [
    {icon: "web", text: tk("Firefox et la plupart des autres navigateurs ne savent pas installer d'application web.")},
    {icon: "bar", text: tk("Ouvre tuneaway.github.io dans Microsoft Edge (déjà installé sur Windows) ou Google Chrome.")},
    {icon: "install", text: tk("Puis suis les étapes « Microsoft Edge » ou « Google Chrome » : bouton « Changer » ci-dessus.")}];
  if (b === "samsung") return [
    {icon: "menu", text: tk("Dans Samsung Internet (appelé aussi « Samsung Browser », le navigateur déjà installé), touche le menu ☰ en bas à droite.")},
    {icon: "add", text: tk("Touche « Ajouter la page à » (ou « Ajouter à »), puis « Écran d'accueil ».")},
    {icon: "check", text: tk("Touche « Ajouter » : Tuneaway arrive sur ton écran d'accueil.")}];
  return CHROME;
}
/** un conseil propre à la marque (ou rien) */
export function installTip(b: Brand): string | null {
  if (b === "samsung") return tk("Tu as ouvert Tuneaway dans Chrome ? Choisis plutôt « Autre Android » : les étapes sont celles de Chrome.");
  if (b === "xiaomi" || b === "oppo" || b === "vivo") return tk("L'icône n'apparaît pas ? Autorise Chrome à créer des raccourcis : Paramètres › Applications › Chrome › Autorisations (le nom exact change selon le téléphone).");
  if (b === "other") return tk("Autre navigateur (Huawei, Firefox…) : cherche « Installer » ou « Ajouter à l'écran d'accueil » dans son menu.");
  if (b === "safari") return tk("Il faut macOS Sonoma (14) ou plus récent. Sinon, ouvre Tuneaway dans Chrome ou Edge.");
  if (b === "edge" || b === "chrome") return tk("Ton compte Tuneaway te suit : connecte-toi dans l'application pour retrouver tes disques et tes avis.");
  return null;
}

/** le tuto (dans l'écran d'accueil ou dans une fiche des Réglages) : d'abord « Quel téléphone as-tu ? », puis les étapes */
export function installView(o: {onDone?: () => void; again?: boolean} = {}): HTMLElement {
  const box = el("div", "inst");
  if (isStandalone() && !o.again) { box.appendChild(el("p", "inst-ok", onComputer() ? T("C'est fait : tu utilises Tuneaway installée sur ton ordinateur.") : T("C'est fait : tu utilises Tuneaway installée sur ton écran d'accueil."))); return box; }
  let b: Brand | null = null, pc = onComputer();
  const mine = pc && typeof navigator !== "undefined" ? browserOf(navigator.userAgent || "") : null;
  const draw = () => {
    box.textContent = "";
    if (!b) {
      box.appendChild(el("p", "inst-ask", pc ? T("Quel navigateur utilises-tu ?") : T("Quel téléphone as-tu ?")));
      const grid = el("div", "inst-brands"); grid.setAttribute("role", "list");
      (pc ? COMPUTERS : BRANDS).forEach(x => {
        const k = btn("inst-brand" + (x.id === mine ? " here" : ""), "", () => { b = x.id; draw(); }); k.setAttribute("role", "listitem"); k.dataset.b = x.id;
        const sub = x.id === mine ? T("C'est ton navigateur") : x.sub ? T(x.sub) : "";
        k.append(el("b", "", T(x.name)), ...(sub ? [el("small", "", sub)] : []));
        grid.appendChild(k);
      });
      box.append(grid, btn("inst-change inst-switch", pc ? T("Tu es sur téléphone ?") : T("Tu es sur ordinateur ?"), () => { pc = !pc; draw(); }));
      return;
    }
    const cur = [...BRANDS, ...COMPUTERS].find(x => x.id === b)!;
    const top = el("div", "inst-top");
    top.append(el("b", "inst-cur", T(cur.name)), btn("inst-change", isComputer(b) ? T("Changer") : T("Changer de téléphone"), () => { b = null; draw(); }));
    const list = el("ol", "inst-steps"), more = el("div", "inst-more");
    installSteps(b).forEach((s, i) => { const li = el("li"), ic = el("span", "inst-ic"); ic.innerHTML = SVG[s.icon]; li.append(el("i", "", String(i + 1).padStart(2, "0")), ic, el("p", "", nb(T(s.text)))); list.appendChild(li); });
    const tip = installTip(b); if (tip) more.appendChild(el("p", "inst-tip", nb(T(tip))));
    if (b !== "apple" && b !== "safari" && b !== "pcother" && hasInstallPrompt()) more.appendChild(btn("big cop", T("Installer maintenant"), async () => { if (await promptInstall()) { toast(isComputer(b!) ? T("Tuneaway est installée sur ton ordinateur.") : T("Tuneaway est sur ton écran d'accueil.")); if (o.onDone) o.onDone(); } }));
    /* sur iPhone, l'app installée a sa propre mémoire : on le dit avant, et comment y passer ses disques */
    if (b === "apple" && hasUserData()) more.appendChild(infoNote(T("Sur iPhone, l'app installée a sa propre mémoire."), nb(T("Tes disques, playlists et coups de cœur de Safari n'y passent pas tout seuls. Pour les retrouver : Collection › Réglages › Exporter mes données ici, puis Importer une sauvegarde dans l'app installée."))));
    /* « Lancer le tuto » : les mêmes étapes, une à la fois, avec un cadre orange sur l'endroit à toucher */
    const guide = guideSpots(b) ? btn((hasInstallPrompt() && b !== "apple" && b !== "safari" ? "big ghost" : "big cop") + " inst-guide", T("Lancer le tuto"), () => openGuide(b!)) : null;
    /* l'icône est prise par le téléphone au moment de l'installation : la couleur se choisit donc ici, avant */
    box.append(top, ...(b === "pcother" ? [] : [logoChoice()]), ...(guide ? [guide] : []), list, more);
  };
  draw();
  return box;
}

/** fiche « Installer Tuneaway » (Collection › Réglages) */
export function openInstall(o: {again?: boolean} = {}) {
  const root = el("div", "sh-pad");
  const pc = onComputer();
  root.append(el("div", "kick", pc ? T("Ordinateur") : T("Écran d'accueil")), el("h2", "sh-h", T("Installer Tuneaway")),
    el("p", "inst-lead", pc ? T("Tuneaway dans sa propre fenêtre, avec son icône dans le menu Démarrer ou le Dock, comme un vrai logiciel. Gratuit.") : T("Une icône sur ton écran d'accueil, et Tuneaway s'ouvre en plein écran, comme une vraie application. Gratuit, sans App Store.")));
  /* déjà installée : « Revoir le tuto » (pour le retester, ou aider quelqu'un) */
  if (o.again && isStandalone()) root.appendChild(el("p", "inst-tip", T("Tuneaway est déjà installée ici : voici le tuto pour le revoir ou aider quelqu'un.")));
  root.appendChild(installView({onDone: () => closeSheet(), again: o.again}));
  openSheet(root, {closeButton: true});
}
