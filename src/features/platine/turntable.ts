/* =====================================================================
   LA PLATINE. Modèles au choix : models.ts ; l'Audiophile (par défaut) : belt.ts ; Automatique, Console, Rétro : trio.ts ; ici, la Classique (« dj » dans le code).
   PLATINE à entraînement direct (vue de dessus, en SVG) — dessin Tuneaway, aucune marque réelle.
   Châssis en métal brossé, plateau à points stroboscopiques, bras en S avec contrepoids,
   START/STOP, 33/45, POWER, anti-skate, levier, lampe et pitch : vraies commandes, dans controls.ts (on ne modifie jamais le son des extraits).
   Finition = couleur + matériau (finish.ts) : variables --tt-* posées sur .rega, data-color / data-mat,
   texture du socle (bois, aluminium brossé, mat) dans <image class="tt-tex">, reflets du laqué / de l'acrylique en SVG.
   Bras : arm.ts (gros tube en S, tête carrée). Axe (300,62) ; repos 5°, début du sillon 37°, fin de face 50° (variable CSS --arm, sur .rg-arm) :
   la pointe tombe alors sur le disque (rayon 90 → 50 pour un disque de 94), pas sur le bord du plateau.
   Gabarit 360×280 inchangé : le disque (.rg-flip) et la géométrie du bras restent valables.
   ===================================================================== */
import {el} from "../../core/dom";
import type {Album} from "../../core/types";
import {addControls, addPanel, addTouch, CONTROLS, DOTS, type ControlOpts} from "./controls";
import {GAUGE, placeModel, type DeckModel} from "./models";
import {beltArm, beltBase} from "./belt";
import {panelArm, panelBase} from "./trio";
import {armArt, armBase, armDefs, armShadow} from "./arm";
import {DEFAULT_LOOK, TEXTURED, finishVars, finishTexture, readyTexture, type Look} from "./finish";

/** pose une finition sur une platine déjà dessinée (variables, reflets, texture du socle) */
export function applyFinish(w: HTMLElement, l: Look) {
  w.dataset.color = l.color; w.dataset.mat = l.mat;
  const v = finishVars(l); for (const k in v) w.style.setProperty(k, v[k]);
  const img = w.querySelector<SVGImageElement>(".tt-tex"); if (!img) return;
  const key = l.mat + "|" + l.color; img.dataset.k = key;
  if (!TEXTURED.has(l.mat)) { img.classList.remove("on"); img.removeAttribute("href"); return; }
  const ready = readyTexture(l);
  if (ready) { img.setAttribute("href", ready); img.classList.add("on"); return; }
  img.classList.remove("on");
  void finishTexture(l).then(url => { if (!url || img.dataset.k !== key) return; img.setAttribute("href", url); requestAnimationFrame(() => img.classList.add("on")); });
}
export {armAngle} from "./models";

export {turntableSpeed, setTurntableSpeed} from "./controls";

let uid = 0;
/** graduations du fader de pitch : 17 traits de +8 à −8 */
const ticks = () => Array.from({length: 17}, (_, k) => { const y = 152 + k * 6.6, long = k % 4 === 0; return `<path class="tt-grad" d="M${long ? 324 : 327} ${y.toFixed(1)}h${long ? 8 : 5}"/>`; }).join("");

/** le disque : mêmes couches sur toutes les platines */
const DISC = `<i class="rg-cast"></i><div class="rg-flip"><div class="rg-disc"><div class="rg-press"></div><div class="rg-fine"></div><div class="rg-grooves"></div><div class="rg-label"></div><i class="rg-spindle"></i></div></div>
<div class="rg-sheen"></div>`;

/** still : image seule (vignettes, aperçu), rien à toucher */
export function turntable(al: Album | null, look: Look = DEFAULT_LOOK, opts: ControlOpts & {model?: DeckModel; still?: boolean} = {}) {
  const w = el("div", "rega"), model = opts.model || "dj"; placeModel(w, model);
  const b = "ttb" + (++uid);
  w.innerHTML = model === "ref" ? beltBase(b) + DISC + beltArm(b) : model !== "dj" ? panelBase(b, model) + DISC + panelArm(b, model) : `<svg class="rg-base" viewBox="0 0 360 280" aria-hidden="true">
<defs><clipPath id="${b}c"><rect x="2" y="2" width="356" height="272" rx="8"/></clipPath>
<linearGradient id="${b}g" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".42" stop-color="#fff" stop-opacity=".03"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
<linearGradient id="${b}r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="${b}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient>
<linearGradient id="${b}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".14"/></linearGradient>
<linearGradient id="${b}e" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset=".35" stop-color="#fff" stop-opacity=".16"/><stop offset=".7" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#fff" stop-opacity=".45"/></linearGradient>
${armDefs(b)}</defs>
<rect class="tt-shadow" x="6" y="10" width="350" height="268" rx="9"/>
<g class="tt-inner"><rect x="12" y="15" width="340" height="255" rx="6" fill="none" stroke="#fff" stroke-opacity=".16"/><g fill="#fff" fill-opacity=".1" stroke="#fff" stroke-opacity=".24"><circle cx="26" cy="28" r="11"/><circle cx="336" cy="28" r="11"/><circle cx="26" cy="250" r="11"/><circle cx="336" cy="250" r="11"/></g><path d="M300 62C318 90 330 120 333 150M60 240C90 236 110 236 128 230" fill="none" stroke="#fff" stroke-opacity=".13" stroke-width="2"/><rect x="246" y="224" width="58" height="36" rx="2" fill="#fff" fill-opacity=".05" stroke="#fff" stroke-opacity=".13"/></g>
<rect class="tt-plinth" x="2" y="2" width="356" height="272" rx="8"/>
<image class="tt-tex" x="2" y="2" width="356" height="272" preserveAspectRatio="none" clip-path="url(#${b}c)"/>
<g class="tt-fx tt-fx-mat"><rect x="2" y="2" width="356" height="272" rx="8" fill="url(#${b}m)"/></g>
<g class="tt-fx tt-fx-laque" clip-path="url(#${b}c)"><rect x="2" y="2" width="356" height="272" fill="url(#${b}g)"/><path d="M40 2H118L46 274H-32z" fill="url(#${b}r)"/><path d="M150 2H172L100 274H78z" fill="url(#${b}r)" opacity=".55"/><rect x="3" y="3" width="354" height="270" rx="7" fill="none" stroke="#fff" stroke-opacity=".24"/></g>
<g class="tt-fx tt-fx-bois" clip-path="url(#${b}c)"><rect x="2" y="2" width="356" height="272" fill="url(#${b}s)"/><rect x="3" y="3" width="354" height="270" rx="7" fill="none" stroke="#ffeedd" stroke-opacity=".14"/></g>
<g class="tt-fx tt-fx-alu"><rect x="3.2" y="3.2" width="353.6" height="269.6" rx="6.8" fill="none" stroke="#fff" stroke-opacity=".38" stroke-width=".8"/></g>
<g class="tt-fx tt-fx-acryl" clip-path="url(#${b}c)"><rect x="9" y="12" width="346" height="258" rx="6" fill="#fff" fill-opacity=".045" stroke="#fff" stroke-opacity=".12"/><path d="M60 2H130L58 274H-12z" fill="url(#${b}r)"/><path d="M176 2H190L118 274H104z" fill="url(#${b}r)" opacity=".6"/><rect x="6.5" y="6.5" width="347" height="263" rx="5" fill="none" stroke="#fff" stroke-opacity=".24"/><rect x="3" y="3" width="354" height="270" rx="7.2" fill="none" stroke="url(#${b}e)" stroke-width="2.4"/></g>
<rect class="tt-top" x="2" y="2" width="356" height="272" rx="8"/>
<rect class="tt-edge" x="2.5" y="2.5" width="355" height="271" rx="7.5"/>
<g class="tt-screw"><circle cx="8" cy="8" r="2.4"/><circle cx="352" cy="8" r="2.4"/><circle cx="8" cy="268" r="2.4"/><circle cx="352" cy="268" r="2.4"/></g>
<text class="tt-brand" x="16" y="16">TUNEAWAY</text><text class="tt-sub" x="72" y="15.6">DIRECT DRIVE TURNTABLE SYSTEM</text>
<circle class="tt-platter" cx="130" cy="140" r="113"/>
<rect class="tt-key" x="8" y="240" width="40" height="30" rx="2"/><rect class="tt-keytop" x="10" y="242" width="36" height="26" rx="1.5"/>
<text class="tt-keytxt" x="28" y="254" text-anchor="middle">START<tspan x="28" dy="6.6">STOP</tspan></text>
<g class="tt-k33"><rect class="tt-key" x="54" y="254" width="20" height="14" rx="1.5"/><text class="tt-keytxt" x="64" y="263.5" text-anchor="middle">33</text><circle class="tt-kled" cx="64" cy="250" r="1.6"/></g>
<g class="tt-k45"><rect class="tt-key" x="78" y="254" width="20" height="14" rx="1.5"/><text class="tt-keytxt" x="88" y="263.5" text-anchor="middle">45</text><circle class="tt-kled" cx="88" cy="250" r="1.6"/></g>
<g transform="translate(300 62)">${armBase()}</g>
<g transform="translate(293.6 134) rotate(5)"><circle class="tt-base" r="6.4"/><circle class="tt-ring" r="6.4"/><path class="tt-rest" d="M-6.6 -3.6h2.6v3.2q0 2.6 2.6 2.6h2.8q2.6 0 2.6 -2.6v-3.2h2.6v4q0 5 -5 5h-3.2q-5 0 -5 -5z"/></g>
<rect class="tt-slot" x="337" y="150" width="7" height="110" rx="3"/>${ticks()}
<text class="tt-lbl" x="322" y="154" text-anchor="end">+8</text><text class="tt-lbl" x="322" y="207" text-anchor="end">0</text><text class="tt-lbl" x="322" y="260" text-anchor="end">−8</text>
</svg>${DOTS}${CONTROLS}
${DISC}
<svg class="rg-arm" viewBox="0 0 360 280" aria-hidden="true"><defs><radialGradient id="${b}lamp"><stop offset="0" stop-color="#fff1d6" stop-opacity=".62"/><stop offset=".35" stop-color="#ffe3b3" stop-opacity=".26"/><stop offset="1" stop-color="#ffe3b3" stop-opacity="0"/></radialGradient></defs><g class="rg-armg"><circle class="tt-lamp" cx="300" cy="243" r="34" fill="url(#${b}lamp)"/>
${armShadow()}
<g class="rg-lift"><g transform="translate(300 62)">${armArt(b)}</g></g>
</g></svg>`;
  applyFinish(w, look); w.querySelector<SVGElement>(".rg-arm")!.style.setProperty("--arm", GAUGE[model].rest + "deg");
  /* « retourner le disque » : l'animation joue une fois puis s'efface, la rotation n'est jamais bloquée */
  const flip = w.querySelector<HTMLElement>(".rg-flip")!;
  flip.addEventListener("animationend", () => { flip.classList.remove("flipping"); w.classList.remove("flipping"); });
  const lab = w.querySelector<HTMLElement>(".rg-label")!;
  /* sans pochette : macaron sombre ; le mot Tuneaway seulement si un disque tourne (pour voir la rotation), jamais sur la platine vide */
  if (al && al.cover) lab.style.backgroundImage = `url("${al.cover}")`; else { lab.classList.add("blank"); if (al) lab.appendChild(el("span", "", "Tuneaway")); }
  if (opts.still) w.classList.add("still"); else if (model === "dj") addControls(w, opts); else if (model === "ref") addTouch(w, opts); else addPanel(w, opts, model);
  return w;
}
