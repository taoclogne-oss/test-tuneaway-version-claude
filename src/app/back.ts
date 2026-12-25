/* =====================================================================
   BOUTON « RETOUR » (Android, navigateur de l'ordinateur, glissement depuis le bord sur iPhone).
   Avant : il quittait l'app, même avec une fiche ouverte. Maintenant : il ferme ce qui est ouvert au-dessus
   (fiche, défi, bilan…), sinon il revient à l'écran d'avant, puis à l'Atlas ; de là, il quitte comme d'habitude.
   Une seule entrée d'historique « garde », posée après un toucher quand il y a quelque chose à refermer :
   aucun écran n'a besoin de le savoir. Fermer passe par la touche Échap, que tous les écrans comprennent déjà.
   ===================================================================== */
export const LAYERS = ".tour,.guide,#lpop,.quiz,.recap,.tq,#sheet.on";
const isGuard = (s: unknown) => !!s && typeof s === "object" && (s as {t2back?: number}).t2back === 1;
export interface Screens { canStep: () => boolean; step: () => void }

export function initBack(sc: Screens) {
  let guard = isGuard(history.state);
  const layer = () => !!document.querySelector(LAYERS);
  const arm = () => { if (guard || (!layer() && !sc.canStep())) return; try { history.pushState({t2back: 1}, ""); guard = true; } catch (e) { /* */ } };
  /* après chaque toucher : la fiche ou l'écran demandé vient de s'ouvrir */
  const later = () => { setTimeout(arm, 0); setTimeout(arm, 400); };
  document.addEventListener("click", later); document.addEventListener("keyup", e => { if (e.key === "Enter" || e.key === " ") later(); });
  window.addEventListener("popstate", e => {
    if (isGuard(e.state)) { guard = true; return; }     // « suivant » du navigateur : rien à faire
    const was = guard; guard = false; if (!was) return;
    if (layer()) document.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape", bubbles: true, cancelable: true}));
    else if (sc.canStep()) sc.step();
    else { history.back(); return; }                    // plus rien d'ouvert : on quitte, sans demander un 2e appui
    arm();
  });
}
