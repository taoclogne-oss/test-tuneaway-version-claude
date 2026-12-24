/* =====================================================================
   PLATINE DJ à entraînement direct (vue de dessus, en SVG) — dessin Tuneaway, aucune marque réelle.
   Châssis en métal brossé, plateau à points stroboscopiques, bras en S avec contrepoids,
   START/STOP, sélecteurs 33/45, fader de pitch gradué (décor : on ne modifie jamais le son des extraits).
   Finition = couleur + matériau (finish.ts) : variables --tt-* posées sur .rega, data-color / data-mat,
   texture du socle (bois, aluminium brossé, mat) dans <image class="tt-tex">, reflets du laqué / de l'acrylique en SVG.
   Bras (24/12, plus de relief) : contrepoids moleté et gradué, cardan à vis, tube en S, porte-cellule ; les reliefs sont des
   dégradés noir/blanc transparents posés sur --tt-metal / --tt-arm, donc valables sur toutes les finitions.
   Axe (300,62) ; repos 5°, début du sillon 31°, fin de face 45° (variable CSS --arm).
   Gabarit 360×280 inchangé : le disque (.rg-flip) et la géométrie du bras restent valables.
   ===================================================================== */
import {el, toast} from "../../core/dom";
import type {Album} from "../../core/types";
import {t as T} from "../../i18n/i18n";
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
export const ARM = {rest: 5, start: 31, sweep: 14} as const;

/** angle du bras : au repos, ou posé et avançant dans la face (prog de 0 à 1) */
export const armAngle = (down: boolean, prog: number) => down ? ARM.start + Math.max(0, Math.min(1, prog)) * ARM.sweep : ARM.rest;

/** vitesse du plateau à l'écran (33 ou 45 tours) : seule la rotation du disque change, jamais le son */
let speed: 33 | 45 = 33, speedTold = false;
export const turntableSpeed = () => speed;
export function setTurntableSpeed(n: 33 | 45) {
  speed = n;
  document.querySelectorAll<HTMLElement>(".rega").forEach(r => {
    r.dataset.speed = String(n);
    r.querySelectorAll<HTMLElement>(".tt-hit.k33,.tt-hit.k45").forEach(b => b.setAttribute("aria-pressed", String(b.classList.contains("k" + n))));
  });
}

let uid = 0;
/** graduations du fader de pitch : 17 traits de +8 à −8 */
const ticks = () => Array.from({length: 17}, (_, k) => { const y = 152 + k * 6.6, long = k % 4 === 0; return `<path class="tt-grad" d="M${long ? 324 : 327} ${y.toFixed(1)}h${long ? 8 : 5}"/>`; }).join("");

export function turntable(al: Album | null, look: Look = DEFAULT_LOOK, opts: {onStartStop?: () => void} = {}) {
  const w = el("div", "rega"); w.dataset.speed = String(speed);
  const b = "ttb" + (++uid);
  w.innerHTML = `<svg class="rg-base" viewBox="0 0 360 280" aria-hidden="true">
<defs><clipPath id="${b}c"><rect x="2" y="2" width="356" height="272" rx="8"/></clipPath>
<linearGradient id="${b}g" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".42" stop-color="#fff" stop-opacity=".03"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
<linearGradient id="${b}r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="${b}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient>
<linearGradient id="${b}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".14"/></linearGradient>
<linearGradient id="${b}e" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset=".35" stop-color="#fff" stop-opacity=".16"/><stop offset=".7" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#fff" stop-opacity=".45"/></linearGradient>
<linearGradient id="${b}y"><stop offset="0" stop-color="#000" stop-opacity=".62"/><stop offset=".16" stop-color="#000" stop-opacity=".22"/><stop offset=".3" stop-color="#fff" stop-opacity=".7"/><stop offset=".42" stop-color="#fff" stop-opacity=".12"/><stop offset=".7" stop-color="#000" stop-opacity=".26"/><stop offset=".9" stop-color="#000" stop-opacity=".56"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient>
<linearGradient id="${b}z" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".3" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>
<radialGradient id="${b}k" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".4" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs>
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
<circle class="tt-dots" cx="130" cy="140" r="111.2" stroke-width="1.7" stroke-dasharray=".9 2.98"/>
<circle class="tt-dots" cx="130" cy="140" r="108.3" stroke-width="1.5" stroke-dasharray=".85 2.9"/>
<circle class="tt-dots" cx="130" cy="140" r="105.8" stroke-width="1.2" stroke-dasharray=".8 2.8" opacity=".6"/>
<path class="tt-strobe" d="M83.9 238.8 A109 109 0 0 1 31.2 186.1"/>
<circle class="tt-rim" cx="130" cy="140" r="112.5"/>
<path class="tt-glint" d="M36 92 A106 106 0 0 1 112 35"/>
<g transform="translate(20 46)"><circle class="tt-knobring" r="12"/><circle class="tt-knob" r="9.5"/><path class="tt-knobmark" d="M0 -8.5V-4"/></g>
<text class="tt-lbl" x="20" y="67" text-anchor="middle">POWER</text>
<g transform="translate(33 229)"><circle class="tt-base" r="8"/><circle class="tt-ring" r="8"/><circle class="rg-led" r="3.4"/></g>
<rect class="tt-key" x="8" y="240" width="40" height="30" rx="2"/><rect class="tt-keytop" x="10" y="242" width="36" height="26" rx="1.5"/>
<text class="tt-keytxt" x="28" y="257.5" text-anchor="middle">START · STOP</text>
<g class="tt-k33"><rect class="tt-key" x="54" y="254" width="20" height="14" rx="1.5"/><text class="tt-keytxt" x="64" y="263.5" text-anchor="middle">33</text><circle class="tt-kled" cx="64" cy="250" r="1.6"/></g>
<g class="tt-k45"><rect class="tt-key" x="78" y="254" width="20" height="14" rx="1.5"/><text class="tt-keytxt" x="88" y="263.5" text-anchor="middle">45</text><circle class="tt-kled" cx="88" cy="250" r="1.6"/></g>
<g transform="translate(300 62)"><circle cy="2" r="28.5" fill="#000" fill-opacity=".28"/><circle class="tt-base" r="27.5"/><circle r="27.5" fill="url(#${b}k)" opacity=".28"/><circle class="tt-ring" r="27.5"/><circle class="tt-knurl" r="22.6"/><circle class="tt-base" r="20.4"/><circle r="20.4" fill="url(#${b}k)" opacity=".4"/><circle class="tt-ring" r="20.4"/><g class="tt-tinyscrew"><circle cx="-21.6" cy="12.6" r="1.7"/><circle cx="21.6" cy="12.6" r="1.7"/><circle cy="-25" r="1.7"/><path d="M-22.7 13.6l2.2 -2M20.5 11.6l2.2 2M-1.1 -26l2.2 2"/></g></g>
<g transform="translate(334 30)"><circle class="tt-knobring" r="7"/><circle class="tt-knob" r="5.5"/><path class="tt-knobmark" d="M0 -5V-2"/></g>
<text class="tt-lbl" x="334" y="44" text-anchor="middle">ANTI-SKATE</text>
<g transform="translate(293.6 134) rotate(5)"><circle class="tt-base" r="6.4"/><circle class="tt-ring" r="6.4"/><path class="tt-rest" d="M-6.6 -3.6h2.6v3.2q0 2.6 2.6 2.6h2.8q2.6 0 2.6 -2.6v-3.2h2.6v4q0 5 -5 5h-3.2q-5 0 -5 -5z"/></g>
<g transform="translate(323 204) rotate(-30)"><rect class="tt-key" x="-2" y="-9" width="4" height="14" rx="1.5"/></g>
<g transform="translate(282 258)"><circle class="tt-base" r="6"/><circle class="tt-ring" r="6"/><circle class="tt-target" r="2.2"/></g>
<rect class="tt-slot" x="337" y="150" width="7" height="110" rx="3"/>${ticks()}
<text class="tt-lbl" x="322" y="154" text-anchor="end">+8</text><text class="tt-lbl" x="322" y="207" text-anchor="end">0</text><text class="tt-lbl" x="322" y="260" text-anchor="end">−8</text>
<g transform="translate(340.5 205)"><rect class="tt-fader" x="-10" y="-6" width="20" height="12" rx="1.5"/><path class="tt-fadermark" d="M-8 0h16"/></g>
<circle class="tt-qled" cx="354" cy="205" r="1.6"/>
<text class="tt-lbl" x="340" y="271" text-anchor="middle">PITCH</text>
</svg>
<i class="rg-cast"></i><div class="rg-flip"><div class="rg-disc"><div class="rg-press"></div><div class="rg-fine"></div><div class="rg-grooves"></div><div class="rg-label"></div><i class="rg-spindle"></i></div></div>
<div class="rg-sheen"></div>
<svg class="rg-arm" viewBox="0 0 360 280" aria-hidden="true"><g class="rg-armg">
<g class="tt-armshadow"><path d="M304 66 L304 152 C304 184 296 192 296 210 C296 219 301 224 304 233"/><path d="M304 22V44" stroke-width="18" stroke-linecap="butt"/><path d="M304 231l3 12" stroke-width="12" stroke-linecap="butt"/></g>
<g class="rg-lift">
<path class="tt-tubeo" d="M300 40V60" stroke-width="6"/><path class="tt-tube" d="M300 40V60"/>
<g transform="translate(300 28)">
<rect class="tt-weight" x="-6" y="-18" width="12" height="5" rx="1.6"/><rect x="-6" y="-18" width="12" height="5" rx="1.6" fill="url(#${b}y)"/>
<rect class="tt-weight" x="-10.5" y="-14.5" width="21" height="19" rx="2.2"/><path class="tt-ridge" d="M-9.7 -13v9M-8.7 -13v9M-7.4 -13v9M-5.7 -13v9M-3.7 -13v9M-1.3 -13v9M1.3 -13v9M3.7 -13v9M5.7 -13v9M7.4 -13v9M8.7 -13v9M9.7 -13v9"/>
<rect x="-10.5" y="-14.5" width="21" height="19" rx="2.2" fill="url(#${b}y)"/><path class="tt-groove" d="M-10.5 -3.2h21M-10.5 2.6h21"/>
<rect class="tt-dial" x="-9.2" y="4.8" width="18.4" height="6.4" rx="1"/><path class="tt-dialtick" d="M-7.8 4.8v2.2M-6 4.8v2.2M-3.8 4.8v2.2M-2 4.8v2.2M0 4.8v3.8M2 4.8v2.2M3.8 4.8v2.2M6 4.8v2.2M7.8 4.8v2.2"/><rect x="-9.2" y="4.8" width="18.4" height="6.4" rx="1" fill="url(#${b}y)" opacity=".7"/>
<rect class="tt-weight" x="-5" y="11.2" width="10" height="4" rx="1"/><rect x="-5" y="11.2" width="10" height="4" rx="1" fill="url(#${b}y)"/></g>
<path class="tt-tubeo" d="M300 76 L300 150 C300 182 292 190 292 208 C292 216 297.4 220.5 299.4 228"/>
<path class="tt-tube" d="M300 76 L300 150 C300 182 292 190 292 208 C292 216 297.4 220.5 299.4 228"/>
<path class="tt-tubelo" d="M301.3 76 L301.3 150 C301.3 182 293.3 190 293.3 208 C293.3 215.5 298.6 220 300.6 227.6"/>
<path class="tt-tubehi" d="M299 76 L299 150 C299 181.6 291 189.6 291 208 C291 216.4 296.4 221 298.4 228.4"/>
<rect class="tt-yoke" x="286.5" y="54.5" width="27" height="15" rx="4"/><rect x="286.5" y="54.5" width="27" height="15" rx="4" fill="url(#${b}z)"/>
<rect class="tt-weight" x="294" y="47" width="12" height="31" rx="2.4"/><rect x="294" y="47" width="12" height="31" rx="2.4" fill="url(#${b}y)"/><path class="tt-groove" d="M294 50.2h12M294 74.6h12"/>
<g class="tt-tinyscrew"><circle cx="289.8" cy="62" r="1.9"/><circle cx="310.2" cy="62" r="1.9"/><path d="M288.6 63.2l2.4 -2.4M309 63.2l2.4 -2.4"/></g>
<circle class="tt-cap" cx="300" cy="62" r="7.2"/><circle cx="300" cy="62" r="7.2" fill="url(#${b}k)"/><circle class="tt-capring" cx="300" cy="62" r="4.9"/><g class="tt-tinyscrew"><circle cx="300" cy="62" r="2.1"/><path d="M298.7 63.3l2.6 -2.6"/></g>
<g transform="translate(300 231) rotate(-14) scale(1.22)">
<path class="tt-lifto" d="M5.4 -1.5C10 -1.7 12.4 -4 14.6 -7.4"/><path class="tt-lift" d="M5.4 -1.5C10 -1.7 12.4 -4 14.6 -7.4"/>
<rect class="tt-cart" x="-4.4" y="1.5" width="8.8" height="8.6" rx="1"/><rect x="-4.4" y="1.5" width="8.8" height="8.6" rx="1" fill="url(#${b}y)" opacity=".6"/><path class="tt-stylus" d="M0 8.2v2.6"/>
<path class="tt-shell" d="M-3.9 -8.4h7.8l1.9 3.6v9.2q0 1.6 -1.6 1.6h-8.4q-1.6 0 -1.6 -1.6v-9.2z"/><path d="M-3.9 -8.4h7.8l1.9 3.6v9.2q0 1.6 -1.6 1.6h-8.4q-1.6 0 -1.6 -1.6v-9.2z" fill="url(#${b}y)" opacity=".75"/>
<path class="tt-slit" d="M-2.5 -3.4v6.2M2.5 -3.4v6.2"/><g class="tt-tinyscrew"><circle cx="-2.5" cy="1" r="1.35"/><circle cx="2.5" cy="1" r="1.35"/></g>
<rect class="tt-weight" x="-3.6" y="-13.2" width="7.2" height="5.4" rx="1"/><path class="tt-ridge" d="M-2.8 -12.8v4.6M-1.5 -12.8v4.6M0 -12.8v4.6M1.5 -12.8v4.6M2.8 -12.8v4.6"/><rect x="-3.6" y="-13.2" width="7.2" height="5.4" rx="1" fill="url(#${b}y)"/></g>
</g>
</g></svg>`;
  applyFinish(w, look);
  /* « retourner le disque » : l'animation joue une fois puis s'efface, la rotation n'est jamais bloquée */
  const flip = w.querySelector<HTMLElement>(".rg-flip")!;
  flip.addEventListener("animationend", () => { flip.classList.remove("flipping"); w.classList.remove("flipping"); });
  const lab = w.querySelector<HTMLElement>(".rg-label")!;
  /* sans pochette : macaron sombre ; le mot Tuneaway seulement si un disque tourne (pour voir la rotation), jamais sur la platine vide */
  if (al && al.cover) lab.style.backgroundImage = `url("${al.cover}")`; else { lab.classList.add("blank"); if (al) lab.appendChild(el("span", "", "Tuneaway")); }
  /* vraies commandes, posées sur le dessin (zones tactiles généreuses) */
  const hit = (cls: string, label: string, fn: () => void) => { const h = el("button", "tt-hit " + cls); h.type = "button"; h.setAttribute("aria-label", label); h.addEventListener("click", fn); w.appendChild(h); return h; };
  hit("ss", T("Démarrer / arrêter la lecture"), () => { if (opts.onStartStop) opts.onStartStop(); else toast(T("Pose d'abord un disque : ouvre le Bac ou l'Atlas")); });
  ([33, 45] as const).forEach(n => {
    const h = hit("k" + n, T("{0} tours", {0: n}), () => {
      setTurntableSpeed(n);
      if (n === 45 && !speedTold) { speedTold = true; toast(T("45 tours : le disque tourne plus vite à l'écran, le son ne change pas")); }
    });
    h.setAttribute("aria-pressed", String(speed === n));
  });
  return w;
}
