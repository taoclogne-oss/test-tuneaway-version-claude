/* LOGO CHOISI PAR CHACUN : SET.logo (SET.logoNext sur /next/ ; dans « ph17:set ») = « couleur-style », voir design/logo-art.ts. Officiel = orange nuancé.
   Dans l'app, il change tout de suite. Sur l'écran d'accueil, le téléphone prend l'icône au moment de l'installation : les liens de la page suivent le choix.
   Sur iPhone, l'app installée a sa propre mémoire : elle connaît sa couleur par « ?logo= » (start_url de sa fiche, public/logos/). */
import {SET, saveSet, lookKey} from "./store";
import {LOGO_DEFAULT, LOGO_IDS, logoSvg} from "../design/logo-art";

const known = (s: unknown): s is string => typeof s === "string" && LOGO_IDS.includes(s);
export function currentLogo(search = typeof location === "undefined" ? "" : location.search): string {
  const own = SET[lookKey("logo")]; if (known(own)) return own;
  const q = new URLSearchParams(search).get("logo"); return known(q) ? q : LOGO_DEFAULT;
}
export const logoUrl = (id: string) => "data:image/svg+xml," + encodeURIComponent(logoSvg(id, {round: true}));
/** le logo de l'app, à la taille voulue ; il suit les changements de couleur */
export function logoImg(size: number, id?: string): HTMLImageElement {
  const im = new Image(); im.src = logoUrl(id || currentLogo()); im.alt = ""; im.width = im.height = size; im.decoding = "async"; im.draggable = false; im.className = "lgimg";
  if (!id) im.dataset.logo = ""; return im;
}
/** liens de la page lus par le téléphone ou le navigateur à l'installation (icône iPhone, fiche Android, onglet) */
export function applyLogo(doc: Document = document) {
  const id = currentLogo(), own = id !== LOGO_DEFAULT;
  const put = (sel: string, file: string) => doc.querySelectorAll<HTMLLinkElement>(sel).forEach(l => {
    const first = l.dataset.first || (l.dataset.first = l.getAttribute("href") || ""), to = own ? file : first; if (l.getAttribute("href") !== to) l.setAttribute("href", to);
  });
  put('link[rel="manifest"]', `logos/${id}.webmanifest`);
  put('link[rel="apple-touch-icon"]', `logos/${id}-192.png`);
  put('link[rel="icon"][type="image/png"]', `logos/${id}-192.png`);
  put('link[rel="icon"][type="image/svg+xml"]', logoUrl(id));
  const u = logoUrl(id); doc.querySelectorAll<HTMLImageElement>("img[data-logo]").forEach(im => { im.src = u; });
}
/** lien « ?logo=… » ouvert dans le navigateur : la couleur demandée devient le choix, puis l'adresse redevient normale (dans l'app installée, l'adresse reste) */
export function adoptLogo(installed: boolean) {
  const u = new URL(location.href), q = u.searchParams.get("logo"); if (installed || q === null) return;
  if (known(q)) { SET[lookKey("logo")] = q; saveSet(); }
  u.searchParams.delete("logo"); try { history.replaceState(history.state, "", u.pathname + u.search + u.hash); } catch (e) { /* */ }
}
export const logoLink = () => location.origin + location.pathname.replace(/index\.html$/, "") + "?logo=" + currentLogo();
export function setLogo(id: string) { if (!known(id)) return; SET[lookKey("logo")] = id; saveSet(); applyLogo(); }
