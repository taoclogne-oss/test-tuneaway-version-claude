/* =====================================================================
   ZOOM DE L'ATLAS : pincer zoome le globe, jamais la page.
   Le globe (globe.ts, inchangé) gère déjà le pincement quand les deux doigts sont sur lui. Ici, le reste :
   · un doigt sur un bouton, une étiquette ou l'encart → on zoome le globe quand même, et la page ne bouge pas ;
   · iPhone : le geste « loupe » de Safari (gesturestart) est refusé sur cet écran.
   Si la page est DÉJÀ agrandie (zoom fait dans un autre onglet), on laisse le geste à Safari : sinon, impossible d'en sortir.
   Les autres écrans gardent leur zoom (accessibilité).
   ===================================================================== */
import {clampK} from "./globe-math";

interface GlobeZoom { state: {lon: number; lat: number; k: number}; redraw(): void; flyTo(lon: number, lat: number, k: number, ms?: number): void }

export function pinchGlobeOnly(wrap: HTMLElement, gh: HTMLElement, globe: () => GlobeZoom | null, active: () => boolean) {
  const pageZoomed = () => (window.visualViewport?.scale || 1) > 1.01;
  const mark = () => wrap.classList.toggle("pagezoom", pageZoomed());
  window.visualViewport?.addEventListener("resize", mark); mark();

  const inside = (t: EventTarget | null, box: HTMLElement) => t instanceof Node && box.contains(t);
  const gap = (l: TouchList) => Math.hypot(l[0].clientX - l[1].clientX, l[0].clientY - l[1].clientY) || 1;
  const setK = (k: number) => { const g = globe(); if (!g) return; g.state.k = clampK(k); g.redraw(); };

  /* doigts posés sur le globe : si on prend la main sur le pincement, le globe doit les oublier (sinon il tourne en même temps) */
  const onGlobe = new Set<number>();
  gh.addEventListener("pointerdown", e => { onGlobe.add(e.pointerId); }, true);
  for (const ev of ["pointerup", "pointercancel"] as const) gh.addEventListener(ev, e => { onGlobe.delete(e.pointerId); }, true);

  let own: {d: number; k: number} | null = null;
  document.addEventListener("touchstart", e => {
    if (e.touches.length < 2 || !active() || pageZoomed()) return;
    const ts = [...e.touches]; if (!ts.some(t => inside(t.target, wrap))) return;
    if (e.cancelable) e.preventDefault();
    const g = globe(); if (!g || ts.slice(0, 2).every(t => inside(t.target, gh))) return;
    [...onGlobe].forEach(pointerId => gh.dispatchEvent(new PointerEvent("pointercancel", {pointerId})));
    g.flyTo(g.state.lon, g.state.lat, g.state.k, 1);   // coupe une animation de caméra en cours
    own = {d: gap(e.touches), k: g.state.k};
  }, {passive: false});
  document.addEventListener("touchmove", e => {
    if (!own || e.touches.length < 2) return;
    if (e.cancelable) e.preventDefault();
    setK(own.k * gap(e.touches) / own.d);
  }, {passive: false});
  const end = (e: TouchEvent) => { if (e.touches.length < 2) own = null; };
  document.addEventListener("touchend", end); document.addEventListener("touchcancel", end);

  /* Safari (iPhone, iPad, Mac) : son propre geste de zoom */
  for (const ev of ["gesturestart", "gesturechange"]) document.addEventListener(ev, e => { if (active() && !pageZoomed() && inside(e.target, document.body)) e.preventDefault(); }, {passive: false});
  /* pavé tactile d'ordinateur (Ctrl + molette) au-dessus d'un bouton : le globe, pas la page */
  wrap.addEventListener("wheel", e => {
    if (!e.ctrlKey || inside(e.target, gh)) return;
    e.preventDefault(); const g = globe(); if (g) setK(g.state.k * Math.exp(-e.deltaY * .0016));
  }, {passive: false});
}
