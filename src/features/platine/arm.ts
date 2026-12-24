/* =====================================================================
   BRAS DE LA PLATINE (choix de Tao, 24/12) : tube en S et contrepoids strié, tête = bloc carré noir (C). Dessin Tuneaway, aucune marque.
   Repère : pivot en (0,0), pointe du diamant vers (0,182) ; la tête est tournée vers le centre du disque, comme sur une vraie platine.
   Métal fixe (chromé / aluminium), lisible sur toutes les finitions. Autres modèles proposés : tools/bras/modeles.js.
   ===================================================================== */
type Stops = [number, string][];
const METAL: Record<string, Stops> = {
  ch: [[0, "#4d5056"], [.12, "#8b8f96"], [.27, "#ffffff"], [.4, "#e6e8ec"], [.56, "#999da5"], [.76, "#63676e"], [.9, "#b3b7be"], [1, "#54575d"]],
  al: [[0, "#5f6268"], [.18, "#aeb1b7"], [.33, "#f3f4f6"], [.5, "#c6c9ce"], [.8, "#878a91"], [1, "#5d6066"]],
  bk: [[0, "#050506"], [.16, "#24262a"], [.29, "#777b83"], [.4, "#36383d"], [.7, "#141517"], [.92, "#33353a"], [1, "#0a0a0b"]],
};
const n2 = (n: number) => +n.toFixed(2);
const S_TUBE = "M0 10V85C0 112 13 118 13 138C13 148 10 153 7.4 160";

/** dégradés du bras (à mettre dans le <defs> du socle : les deux dessins sont dans la même page) */
export const armDefs = (u: string) => Object.entries(METAL).map(([k, st]) => `<linearGradient id="${u}${k}" x1="0" y1="0" x2="${k === "bk" ? 0 : 1}" y2="${k === "bk" ? 1 : 0}">${st.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`).join("") +
  `<radialGradient id="${u}dm" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".35" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
<linearGradient id="${u}pl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".4" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>
<linearGradient id="${u}cy"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset=".18" stop-color="#000" stop-opacity=".2"/><stop offset=".32" stop-color="#fff" stop-opacity=".5"/><stop offset=".44" stop-color="#fff" stop-opacity=".06"/><stop offset=".75" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity=".65"/></linearGradient>`;

const line = (d: string, c = "#000", o = .5, w = .6) => `<path d="${d}" fill="none" stroke="${c}" stroke-opacity="${o}" stroke-width="${n2(w)}" stroke-linecap="round"/>`;
const screw = (x: number, y: number, r: number, a = 40) => `<g transform="translate(${x} ${y}) rotate(${a})"><circle r="${r}" fill="#d5d8dc" stroke="#000" stroke-opacity=".65" stroke-width=".5"/>${line(`M${n2(-r * .6)} 0h${n2(r * 1.2)}`, "#000", .75, r * .34)}</g>`;
/** traits resserrés vers les bords, comme sur un cylindre vu de dessus */
const around = (x: number, w: number, n: number, one: (px: number, i: number) => string) => Array.from({length: n}, (_, i) => one(n2(x + w / 2 - Math.cos(Math.PI * (i + .5) / n) * (w / 2 - .5)), i)).join("");

/** socle du bras, fixe, dessiné sur le châssis (aux couleurs de la finition) */
export const armBase = (u: string) => {
  const ticks = Array.from({length: 72}, (_, i) => { const a = i / 72 * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a); return `M${n2(c * 22)} ${n2(s * 22)}L${n2(c * 25.6)} ${n2(s * 25.6)}`; }).join("");
  return `<circle cy="2.4" r="29" fill="#000" fill-opacity=".34"/><circle class="tt-base" r="28"/><circle r="28" fill="url(#${u}pl)" opacity=".7"/><circle r="27.6" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width=".7"/><path class="tt-armticks" d="${ticks}"/>
<circle class="tt-base" r="20"/><circle r="20" fill="url(#${u}pl)"/><circle r="20" fill="none" stroke="#000" stroke-opacity=".5"/>${screw(-21, 14.6, 1.7)}${screw(21, 14.6, 1.7)}`;
};

/** ombre portée sur le disque et le châssis (deux <g> : le CSS déplace le premier quand le bras est levé) */
export const armShadow = () => `<g class="tt-armshadow"><g transform="translate(304 66)"><path d="${S_TUBE}" stroke-width="6"/><path d="M0 -42V-24" stroke-width="22" stroke-linecap="butt"/><path d="M6 164L0 182" stroke-width="13" stroke-linecap="butt"/></g></g>`;

/** le bras lui-même, pivot en (0,0) */
export function armArt(u: string) {
  const edge = `stroke="#000" stroke-opacity=".6" stroke-width=".55"`;
  const box = (x: number, y: number, w: number, h: number, m: string, r: number) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#${u}${m})" ${edge}/>`;
  const knurl = (x: number, y: number, w: number, h: number, n: number) => line(around(x, w, n, px => `M${px} ${y}v${h}`), "#000", .5, .5);
  /* tube : traits empilés, reflet décalé vers la gauche */
  const tube = (d: string, w: number) => ([["#000", w + 1.1, 0, .6], ["#5a5d63", w, 0, 1], ["#a4a8af", w * .74, -w * .05, 1], ["#eceef1", w * .38, -w * .13, 1], ["#fff", w * .13, -w * .17, .95], ["#a4a8af", w * .1, w * .38, .8]] as const)
    .map(([c, sw, dx, o]) => `<path d="${d}" transform="translate(${n2(dx)} 0)" fill="none" stroke="${c}" stroke-opacity="${o}" stroke-width="${n2(sw)}"/>`).join("");
  const plate = "M-5.9 3.1H5.9V21.3H-5.9z", slot = (x: number) => line(`M${x} 9.4v8`, "#000", .8, 1.7);
  const head = `<g transform="translate(7.4 159) rotate(18)">${line("M6 14.6H15.4", "#000", .6, 3.5)}${line("M6 14.6H15.4", "#dfe1e5", 1, 2.4)}${line("M6 14.6H15.4", "#fff", .7, .7)}
<rect class="tt-cart" x="-4.7" y="10" width="9.4" height="15.8" rx="1"/><rect x="-4.7" y="10" width="9.4" height="15.8" rx="1" fill="url(#${u}cy)" opacity=".5"/><path class="tt-stylus" d="M0 24.2v3"/>
<path d="M-7 2H7V22.4H-7z" fill="#1f2023" ${edge}/><path d="${plate}" fill="#3d3f44"/><path d="${plate}" fill="url(#${u}pl)" opacity=".35"/>${slot(-3)}${slot(3)}${screw(-3, 15, 1.6)}${screw(3, 15, 1.6, 90)}
${box(-4.4, -5.6, 8.8, 8, "ch", 1.1)}${knurl(-4.4, -5, 8.8, 6.8, 11)}</g>`;
  return `${tube("M0 -40V12", 5.4)}${box(-5.6, -49, 11.2, 5, "al", 1.4)}${box(-11.4, -45.5, 22.8, 18, "ch", 2)}${knurl(-11.4, -44, 22.8, 10.5, 21)}${line("M-11.4 -32.4h22.8M-11.4 -29.6h22.8", "#000", .45)}
<rect x="-9.8" y="-27.5" width="19.6" height="6.8" rx=".8" fill="#141517"/>${line(around(-9.8, 19.6, 11, (px, i) => `M${px} -27.1v${i % 5 ? 2.6 : 4.4}`), "#fff", .9, .5)}<rect x="-9.8" y="-27.5" width="19.6" height="6.8" rx=".8" fill="url(#${u}cy)" opacity=".55"/>
${tube(S_TUBE, 5)}${box(-15.5, -8, 31, 16, "bk", 4)}${screw(-12, 0, 2)}${screw(12, 0, 2, 100)}${box(-6.6, -17, 13.2, 35, "al", 2.2)}${line("M-6.6 -13.6h13.2M-6.6 14.4h13.2")}
<circle r="7.6" fill="#c9ccd2" stroke="#000" stroke-opacity=".6" stroke-width=".6"/><circle r="7.6" fill="url(#${u}dm)"/>${line("M-4 4L4 -4", "#000", .7, 1.2)}${head}`;
}
