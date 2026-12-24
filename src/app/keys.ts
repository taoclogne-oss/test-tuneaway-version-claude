/* CLAVIER (ordinateur) : espace = lecture / pause partout ; ← → = piste d'avant / d'après, sur la Platine.
   Jamais pendant la saisie d'un texte, ni quand une fiche ou un écran est ouvert au-dessus ; un bouton choisi au clavier garde sa touche espace. */
import {LAYERS} from "./back";
export interface Keys { has: () => boolean; view: () => string; toggle: () => void; next: () => void; prev: () => void }
export function initKeys(k: Keys) {
  document.addEventListener("keydown", e => {
    if (e.defaultPrevented || e.repeat || e.ctrlKey || e.metaKey || e.altKey || !k.has() || document.querySelector(LAYERS + ",.welcome")) return;
    const t = e.target as HTMLElement | null;
    if (t && t.closest && t.closest("input,textarea,select,[contenteditable]")) return;
    if (e.key === " ") { if (t && t.matches && t.matches("button:focus-visible,a:focus-visible,[role=button]:focus-visible")) return; e.preventDefault(); k.toggle(); }
    else if (k.view() === "deck" && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { e.preventDefault(); if (e.key === "ArrowRight") k.next(); else k.prev(); }
  });
}
