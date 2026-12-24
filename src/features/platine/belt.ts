/* =====================================================================
   PLATINES À COURROIE (vue de dessus, en SVG) : Audiophile, Squelette, Céramique. Aucun bouton, comme les vraies : on touche le disque (marche / arrêt)
   et le petit levier du bras. Dessin Tuneaway, proportions relevées sur des platines haut de gamme, aucune marque (choix de Tao, 24/12).
   Repère : axe du disque (130,140), disque r 121,5, plateau r 126, pivot du bras (304,71), pointe à 205. Études : tools/platines/rega.js.
   Le châssis suit la finition (couleur + matériau) : mêmes calques .tt-plinth / .tt-tex / .tt-fx que la platine DJ, découpés à sa forme.
   ===================================================================== */
import type {DeckModel} from "./models";
import {GAUGE} from "./models";

export type BeltModel = Exclude<DeckModel, "dj">;
type Stops = [number, string][];
const f = (v: number) => +v.toFixed(2);
const lg = (id: string, st: Stops, a = "x2='1' y2='0'") => `<linearGradient id="${id}" x1="0" y1="0" ${a}>${st.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`;
const white = (id: string, st: [number, number, string?][], a: string) => `<linearGradient id="${id}" x1="0" y1="0" ${a}>${st.map(([o, k, c]) => `<stop offset="${o}" stop-color="${c || "#fff"}" stop-opacity="${k}"/>`).join("")}</linearGradient>`;
const BK: Stops = [[0, "#08080a"], [.14, "#26282c"], [.3, "#70757d"], [.42, "#3b3e43"], [.7, "#17181b"], [.92, "#34363b"], [1, "#0a0a0b"]], AL: Stops = [[0, "#5b5e64"], [.16, "#a9adb3"], [.32, "#ffffff"], [.48, "#d0d3d8"], [.78, "#7d8087"], [.92, "#c3c6cb"], [1, "#55585e"]];
const PO: Stops = [[0, "#3f4247"], [.14, "#8a8e95"], [.27, "#ffffff"], [.38, "#e3e6ea"], [.54, "#80848b"], [.72, "#5a5e65"], [.88, "#c4c8ce"], [1, "#4a4d53"]];
const E = `stroke="#000" stroke-opacity=".6" stroke-width=".5"`;
/** métal tourné : reflets en étoile */
const star = (cx: number, cy: number, r: number, c: string, o = 1) => {
  const p = (q: number) => `${f(cx + Math.cos(q * Math.PI / 180) * r)} ${f(cy + Math.sin(q * Math.PI / 180) * r)}`;
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}"/>` + [[-68, 34, .11], [112, 34, .1], [18, 26, .05], [198, 26, .05]].map(([a, w, k]) => Array.from({length: 8}, (_, i) => { const h = w * (i + 1) / 8; return `<path d="M${cx} ${cy}L${p(a - h)}A${r} ${r} 0 0 1 ${p(a + h)}z" fill="#fff" fill-opacity="${k * o}"/>`; }).join("")).join("");
};

/* ---------- châssis ajouré et barrette : tracés dans leur propre échelle, ramenés au repère ---------- */
const PX = 'transform="translate(130 140) scale(.378) translate(-498 -462)"';
const OUT = "M640 140Q660 125 685 125Q710 126 735 137L940 232Q1002 245 1003 300Q1000 345 950 375L949 600Q949 650 930 680Q905 708 870 705L545 632Q515 624 488 634L330 698Q300 709 270 704Q235 695 221 660Q214 635 222 608L303 385Q309 368 311 340Q318 270 370 238Q430 205 490 235Q530 255 560 228Z";
const HOLES = "M600 232Q612 214 638 219Q650 245 685 245Q718 240 728 205Q745 188 772 200L806 235Q820 255 800 274L590 356Q572 360 570 345ZM338 455Q352 436 378 444L400 520L466 580L365 643Q352 648 351 630Q345 585 295 582Q268 582 274 562ZM612 506L880 402Q914 392 914 425L917 572Q916 595 898 590Q835 575 820 630Q815 660 788 655L556 582Z";
const RING = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const BH = RING(838, 338, 45) + RING(727, 382, 53) + RING(615, 425, 46);
const BAR = "M498 393L915 246Q1000 236 998 300Q990 352 945 370L498 545Z";
const brace = (u: string) => `<g ${PX}><path d="${BAR}" transform="translate(3 9)" fill="#000" fill-opacity=".38"/><path fill-rule="evenodd" d="${BAR + BH}" fill="url(#${u}bar)" stroke="#fff" stroke-opacity=".55" stroke-width="1.4"/><path d="${BH}" fill="none" stroke="#000" stroke-opacity=".55" stroke-width="4"/><path d="${BH}" transform="translate(0 2.5)" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.2"/></g>`;
/** moyeu, poulie du moteur, courroie : vus à travers le verre */
const hub = `<g ${PX}><circle cx="498" cy="470" r="120" fill="#000" fill-opacity=".45"/><path d="M418 325Q390 400 383 455M447 320L548 362" stroke="#0b0b0c" stroke-width="5" fill="none"/>${star(498, 464, 115, "#8d9095")}<circle cx="498" cy="464" r="114" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2.4"/><circle cx="498" cy="464" r="45" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3"/><circle cx="433" cy="341" r="22" fill="#000" fill-opacity=".5"/>${star(433, 338, 20, "#a3a6ab")}<circle cx="433" cy="338" r="6" fill="#33353a"/></g>`;
/** plateau en verre : reflets, tranche verte ; steps = étages collés dessous */
const glass = (u: string, steps: number[]) => `<circle cx="130" cy="142.6" r="126" fill="none" stroke="url(#${u}ed)" stroke-width="2.4"/><circle cx="130" cy="140" r="126" fill="url(#${u}gl)" fill-opacity=".16"/><g clip-path="url(#${u}cg)"><path d="M-10 236L96 4h54L30 270z" fill="#fff" opacity=".12"/><path d="M120 272L236 20h18L142 272z" fill="#fff" opacity=".09"/></g>${steps.map(r => `<circle cx="130" cy="141" r="${r}" fill="#fff" fill-opacity=".04" stroke="#8fd9c8" stroke-opacity=".5" stroke-width="1.6"/><circle cx="130" cy="140" r="${r}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width=".5"/>`).join("")}<circle cx="130" cy="140" r="125.6" fill="none" stroke="#f2fffb" stroke-width=".9"/><circle cx="130" cy="140" r="123.6" fill="none" stroke="#5fae9d" stroke-opacity=".7" stroke-width="1.1"/>`;
const ceramic = (u: string) => `<circle cx="130" cy="143.4" r="126" fill="#a9a8a5"/><circle cx="130" cy="140" r="126" fill="url(#${u}ce)" stroke="#fff" stroke-width=".8"/><circle cx="130" cy="140" r="123.4" fill="none" stroke="#000" stroke-opacity=".1" stroke-width=".8"/>`;
const spindle = `<circle cx="130" cy="140" r="5" fill="#1a1b1d"/><circle cx="130" cy="140" r="2.6" fill="#cfd2d6" stroke="#000" stroke-opacity=".6" stroke-width=".5"/>`;

/* ---------- châssis dans la finition choisie ---------- */
const X = -10.5, Y = -4.7, W = 366, H = 293, SLAB = `M${X + 1.6} ${Y}H${X + W - 1.6}q1.6 0 1.6 1.6V${Y + H - 1.6}q0 1.6 -1.6 1.6H${X + 1.6}q-1.6 0 -1.6 -1.6V${Y + 1.6}q0 -1.6 1.6 -1.6Z`;
const AREA = `x="${X}" y="${Y}" width="${W}" height="${H}"`;
/** calques de matière, découpés à la forme (d) ; at = transformation de cette forme */
const finish = (u: string, d: string, at: string, k: number) => `<g ${at} fill-rule="evenodd"><path class="tt-plinth" d="${d}"/></g><g clip-path="url(#${u}sh)"><image class="tt-tex" ${AREA} preserveAspectRatio="none"/>
<g class="tt-fx tt-fx-mat"><rect ${AREA} fill="url(#${u}m)"/></g><g class="tt-fx tt-fx-bois"><rect ${AREA} fill="url(#${u}s)"/></g>
<g class="tt-fx tt-fx-laque"><rect ${AREA} fill="url(#${u}g)"/><path d="M-60 300L70 -10h66L6 300z" fill="#fff" opacity=".1"/><path d="M214 300L344 -10h20L234 300z" fill="#fff" opacity=".08"/></g>
<g class="tt-fx tt-fx-acryl"><path d="M60 -8H130L58 290H-12z" fill="url(#${u}r)"/><path d="M296 -8H318L246 290H224z" fill="url(#${u}r)" opacity=".7"/></g><rect class="tt-top" ${AREA}/></g><g ${at}><path class="tt-line" d="${d}" stroke-width="${k}"/></g>`;
const hinges = [-6, 296].map(x => `<rect x="${x}" y="-9.4" width="57" height="6" rx="1" fill="#1c1d20" stroke="#4d5056" stroke-width=".5"/><rect x="${x + 3}" y="-10.6" width="8" height="4" rx="1" fill="#33353a"/><rect x="${x + 46}" y="-10.6" width="8" height="4" rx="1" fill="#33353a"/>`).join("");
const slab = (u: string) => `${hinges}<path class="tt-lip" d="M${X} ${Y + H - 3}h${W}v6.4q0 1.6 -1.6 1.6H${X + 1.6}q-1.6 0 -1.6 -1.6z"/>${finish(u, SLAB, "", .8)}${brace(u)}<text class="tt-brand" x="-3" y="280.5">TUNEAWAY</text>`;
const skeleton = (u: string, edge: string) => `<g ${PX} fill-rule="evenodd"><path d="${OUT + HOLES}" transform="translate(0 15)" fill="#0b0b0c" stroke="#3a3c40" stroke-width="1.5"/><path d="${OUT + HOLES}" transform="translate(0 10)" fill="${edge}"/><path d="${OUT + HOLES}" transform="translate(0 3)" fill="#121315"/></g>${finish(u, OUT + HOLES, PX, 3)}
<g ${PX}><path d="${BH}" fill="#070708"/>${[[370, 363], [493, 311], [682, 190]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="#0e0f10" stroke="#fff" stroke-opacity=".3" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="7" fill="#b9bcc1"/>`).join("")}</g>${brace(u)}<text class="tt-brand tt-brand2" x="277" y="211" text-anchor="middle">TUNEAWAY</text>`;

/* ---------- bras droit d'une seule pièce (pivot en 0,0) ---------- */
/** ce qui ne tourne pas : embase, repose-bras, levier */
const armBase = (u: string) => `<g transform="translate(304 71)"><circle cx="1" cy="4" r="21" fill="#000" fill-opacity=".45"/><path d="M-20 -6Q-18 -20 0 -20Q20 -19 20 0Q20 15 9 19V50H-4V24Q-20 18 -20 -6Z" fill="url(#${u}bk)" ${E}/><circle r="14" fill="#0c0c0e" fill-opacity=".55"/><circle cx="-14" cy="11" r="4.6" fill="#141517" ${E}/><circle cx="-14" cy="11" r="2.3" fill="none" stroke="#9a9da3" stroke-width=".8"/><circle cx="-10.5" cy="26" r="6.4" fill="url(#${u}bk)" ${E}/><circle cx="-10.5" cy="26" r="3.6" fill="none" stroke="#a6a9af" stroke-width=".8"/>
<path d="M-9 27Q-25 22 -31 1" fill="none" stroke="#000" stroke-width="5"/><path d="M-9 27Q-25 22 -31 1" fill="none" stroke="#3a3d42" stroke-width="3.6"/><path d="M-9.6 26Q-25.4 21 -31.6 1" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width=".7"/>
<path d="M7 27L29 49" stroke="#000" stroke-width="3.2" stroke-linecap="round"/><path d="M7 27L20 40" stroke="#c9ccd1" stroke-width="1.5"/><path d="M19 39L29 49" stroke="#c3c6cb" stroke-width="2.2" stroke-linecap="round"/><path d="M-7.5 50H9.5V58H6.4V53.6H-4.6V58H-7.5Z" fill="#17181b" ${E}/></g>`;
const WEIGHT: Record<BeltModel, (u: string) => string> = {
  ref: u => `<rect x="-14.8" y="-34.5" width="29.6" height="17" rx="1.6" fill="url(#${u}bk)" ${E}/><path d="M-14.8 -26h29.6" stroke="#000" stroke-width="1"/><path d="M-14 -25.2h28" stroke="#fff" stroke-opacity=".16" stroke-width=".5"/>`,
  skel: u => `<rect x="-15" y="-35" width="30" height="16.5" rx="1" fill="url(#${u}al)" ${E}/><path d="M-15 -30.4h30M-15 -29h30" stroke="#000" stroke-opacity=".55" stroke-width=".6"/>`,
  ceram: u => `<rect x="-14.6" y="-30.5" width="29.2" height="9.6" rx="1" fill="url(#${u}al)" ${E}/><path d="M-14.6 -23h29.2" stroke="#000" stroke-opacity=".35" stroke-width=".5"/>`
};
const SHAPE = "M-5.7 60C-5.8 34 -7.4 18 -17 8L-18.6 -9Q-18.6 -13 -14 -13.4L8 -13.4Q12 -9 14 -3L22.5 0L24 15Q22 19 13.6 18C8 22 5.9 36 5.7 60L4.3 172C4.6 178 9.8 186 10.4 193L10 201.4L6.4 207.4L-.4 209.4L-7.2 201.6L-6.4 191.6C-5.4 185 -4.4 178 -4.3 172Z";
const CUTS = [[1.2, 203.8, 1.2], [3, 198.2, 1.8], [5.2, 190.8, 2.3], [1, 183.6, 2.5]].map(([x, y, r]) => RING(x, y, r)).join("") + "M-4.4 200.6a1.3 1.3 0 0 0 2.5 .7L.3 193.4a1.3 1.3 0 0 0 -2.5 -.7ZM5.8 204a1.1 1.1 0 0 0 2.1 .6L9 199.4a1.1 1.1 0 0 0 -2.1 -.5Z";
const LIFT = "M9.4 193C15 194.6 21 198 27.6 203.4";
const metal = (m: BeltModel) => (m === "ceram" ? "al" : "bk");

/** dégradés, dans le socle : les deux dessins sont dans la même page */
const defs = (u: string, m: BeltModel) => `<defs>${lg(u + "bk", BK)}${lg(u + "al", AL)}${lg(u + "bkh", BK, "x2='0' y2='1'")}${lg(u + "alh", AL, "x2='0' y2='1'")}<linearGradient id="${u}tube" gradientUnits="userSpaceOnUse" x1="-5.4" x2="5.4" y1="0" y2="0">${(m === "ceram" ? PO : BK).map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient><linearGradient id="${u}mk" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="6" y2="58"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="${u}ms" maskUnits="userSpaceOnUse" x="-30" y="0" width="60" height="215"><rect x="-30" y="0" width="60" height="180" fill="url(#${u}mk)"/></mask><clipPath id="${u}cl"><path d="${SHAPE}"/></clipPath>
<clipPath id="${u}sh">${m === "ref" ? `<path d="${SLAB}"/>` : `<path d="${OUT + HOLES}" ${PX} clip-rule="evenodd"/>`}</clipPath><clipPath id="${u}cg"><circle cx="130" cy="140" r="126"/></clipPath>
${lg(u + "bar", m === "skel" ? [[0, "#9da0a5"], [.45, "#e6e8ea"], [.7, "#9da0a5"], [1, "#e6e8ea"]] : [[0, "#c4c7cb"], [.45, "#fff"], [.7, "#c4c7cb"], [1, "#fff"]], "x2='1' y2='.35'")}${lg(u + "gl", [[0, "#fff"], [.3, "#dff5ef"], [.55, "#fff"], [1, "#dff5ef"]], "x2='1' y2='1'")}${lg(u + "ed", [[0, "#cfeee6"], [.5, "#6fb3a4"], [1, "#a6f7e4"]], "x2='0' y2='1'")}${lg(u + "ce", [[0, "#fff"], [.5, "#eae8e4"], [1, "#d3d1cc"]], "x2='1' y2='1'")}
${white(u + "g", [[0, .18], [.42, .03], [1, .22, "#000"]], "x2='.6' y2='1'")}${white(u + "r", [[0, 0], [.5, .16], [1, 0]], "x2='1' y2='0'")}${white(u + "s", [[0, .1], [.4, 0], [1, .16, "#000"]], "x2='1' y2='1'")}${white(u + "m", [[0, .05], [1, .14, "#000"]], "x2='0' y2='1'")}<radialGradient id="${u}ds"><stop offset=".9" stop-opacity=".42"/><stop offset="1" stop-opacity="0"/></radialGradient></defs>`;

const frame = (m: BeltModel, cls: string, body: string) => { const [x, y, w, h] = GAUGE[m].view; return `<svg class="${cls}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><g transform="translate(${-x} ${-y})">${body}</g></svg>`; };
/** tout ce qui est sous le disque */
export const beltBase = (u: string, m: BeltModel) => frame(m, "rg-base", defs(u, m) + (m === "ref" ? slab(u) : skeleton(u, m === "skel" ? "#2a2c30" : "#c9ccd0")) + (m === "ceram" ? "" : hub) +
  (m === "skel" ? "" : `<circle cx="131" cy="147" r="134" fill="url(#${u}ds)"/>`) + (m === "ceram" ? ceramic(u) : glass(u, m === "skel" ? [102, 75] : [])) + spindle + armBase(u));
/** le bras : le <svg> entier pivote (--arm), .rg-lift se lève */
export function beltArm(u: string, m: BeltModel) {
  const k = metal(m), dark = k === "bk";
  return frame(m, "rg-arm", `<g transform="translate(304 71)"><g class="tt-armshadow"><g transform="translate(5 6)" style="fill:var(--tt-armshadow);stroke:none"><path d="${SHAPE}"/><path d="M-14 -34h28v17h-28z"/></g></g><g class="rg-lift">
<path d="${LIFT}" fill="none" stroke="#000" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/><path d="${LIFT}" fill="none" stroke="${dark ? "#2b2d31" : "#b9bcc2"}" stroke-width="2" stroke-linecap="round"/><path d="M10 192.7C15.4 194.2 21 197.3 27.4 202.6" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width=".5" stroke-linecap="round"/>
<g transform="rotate(6 1.5 196)"><rect class="tt-cart" x="-4.2" y="187" width="11" height="24.6" rx="1.2" stroke="#000" stroke-opacity=".6" stroke-width=".5"/></g>
<rect x="-5.2" y="-40.5" width="10.4" height="8" rx="1" fill="url(#${u}al)" ${E}/>${WEIGHT[m](u)}<rect x="-5.6" y="-19" width="11.2" height="7" fill="url(#${u}al)" ${E}/>
<rect x="-21" y="-9" width="4" height="7" rx="1" fill="url(#${u}alh)" ${E}/><rect x="22" y="2" width="4.4" height="8" rx="1" transform="rotate(8 24 6)" fill="url(#${u}alh)" ${E}/>
<path fill-rule="evenodd" d="${SHAPE + CUTS}" fill="url(#${u}${k})" ${E}/>
<g clip-path="url(#${u}cl)"><path d="M-18.6 -13.4H-8.6V9H-18.6Z" fill="url(#${u}${k}h)"/><path d="M12.6 -4H24.4V19H12.6Z" fill="url(#${u}${k}h)"/>${Array.from({length: 13}, (_, i) => `<path d="M17 ${f(8 - Math.cos(Math.PI * (i + .5) / 13) * 9.4)}h5.6" stroke="#000" stroke-opacity=".55" stroke-width=".6"/>`).join("")}<path d="M-8.6 -13.4V9M12.6 -4V19" stroke="#000" stroke-opacity=".6" stroke-width=".7"/><path d="M-12 6H12V180H-12Z" fill="url(#${u}tube)" mask="url(#${u}ms)"/><path d="M-8 176L12 181V212H-9Z" fill="${dark ? "#232529" : "#c4c7cc"}" opacity=".55"/></g>
<path d="${CUTS}" fill="none" stroke="${dark ? "#6d7178" : "#f5f6f7"}" stroke-opacity=".7" stroke-width=".4"/><circle cx="-1" cy="196.8" r="1.7" fill="#d9dbdf" ${E}/><circle cx="7.4" cy="201.6" r="1.6" fill="#d9dbdf" ${E}/></g></g>`);
}
