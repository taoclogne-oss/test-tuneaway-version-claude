/* =====================================================================
   BRAS DE LA PLATINE (choix de Tao, 24/12 : « E » avec la tête de « C ») : gros tube en S et cylindres d'inox, bande du contrepoids et bagues grises (E1, gris léger),
   tête = bloc carré noir à deux fentes et deux vis. Dessin Tuneaway d'après des bras très haut de gamme, aucune marque.
   Repère : pivot en (0,0), pointe du diamant vers (0,182) ; la tête est tournée vers le centre du disque, comme sur une vraie platine.
   Métal fixe, lisible sur toutes les finitions. Autres modèles proposés : tools/bras/modeles.js.
   ===================================================================== */
type Stops = [number, string][];
/** inox et gris ; « h » = même métal, cylindre couché (dégradé de haut en bas) */
const INOX: Stops = [[0, "#5f6268"], [.18, "#aeb1b7"], [.33, "#f3f4f6"], [.5, "#c6c9ce"], [.8, "#878a91"], [1, "#5d6066"]];
const METAL: Record<string, Stops> = {
  al: INOX, alh: INOX,
  gr: [[0, "#232529"], [.17, "#4d5157"], [.32, "#a3a8b0"], [.46, "#70757c"], [.8, "#3d4046"], [1, "#26282c"]],
  bkh: [[0, "#050506"], [.16, "#24262a"], [.29, "#777b83"], [.4, "#36383d"], [.7, "#141517"], [.92, "#33353a"], [1, "#0a0a0b"]],
};
const n2 = (n: number) => +n.toFixed(2);
const S_TUBE = "M0 10V85C0 112 13 118 13 138C13 148 10 153 7.4 160";

/** dégradés du bras (à mettre dans le <defs> du socle : les deux dessins sont dans la même page) */
export const armDefs = (u: string) => Object.entries(METAL).map(([k, st]) => { const v = k.endsWith("h"); return `<linearGradient id="${u}${k}" x1="0" y1="0" x2="${v ? 0 : 1}" y2="${v ? 1 : 0}">${st.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`; }).join("") +
  `<linearGradient id="${u}pl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".4" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>
<linearGradient id="${u}cy"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset=".18" stop-color="#000" stop-opacity=".2"/><stop offset=".32" stop-color="#fff" stop-opacity=".5"/><stop offset=".44" stop-color="#fff" stop-opacity=".06"/><stop offset=".75" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity=".65"/></linearGradient>`;

const EDGE = `stroke="#000" stroke-opacity=".6" stroke-width=".55"`;
const line = (d: string, c = "#000", o = .5, w = .6) => `<path d="${d}" fill="none" stroke="${c}" stroke-opacity="${o}" stroke-width="${n2(w)}" stroke-linecap="round"/>`;
const screw = (x: number, y: number, r: number, a = 40) => `<g transform="translate(${x} ${y}) rotate(${a})"><circle r="${r}" fill="#d5d8dc" stroke="#000" stroke-opacity=".65" stroke-width=".5"/>${line(`M${n2(-r * .6)} 0h${n2(r * 1.2)}`, "#000", .75, r * .34)}</g>`;
/** disque plat brossé vu de dessus : reflets en étoile, fondus */
const disc = (r: number, c: string) => {
  const p = (q: number) => `${n2(Math.cos(q * Math.PI / 180) * (r - .5))} ${n2(Math.sin(q * Math.PI / 180) * (r - .5))}`;
  const shine = [[-62, 39, .095], [118, 39, .08], [28, 33, .034], [208, 33, .034]].map(([a, w, o]) => Array.from({length: 7}, (_, i) => { const h = w * (i + 1) / 7; return `<path d="M0 0L${p(a - h)}A${r - .5} ${r - .5} 0 0 1 ${p(a + h)}z" fill="#fff" fill-opacity="${o}"/>`; }).join("")).join("");
  return `<circle r="${r}" fill="${c}" ${EDGE}/>${shine}<circle r="${n2(r - .7)}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".5"/>`;
};

/** socle du bras, fixe, dessiné sur le châssis */
export const armBase = () => `<circle cy="2.6" r="23" fill="#000" fill-opacity=".38"/>${disc(22, "#2a2b2f")}${disc(18.4, "#8b8f96")}${screw(-15, 9, 1.4)}${screw(15, 9, 1.4, 90)}`;

/** ombre portée sur le disque et le châssis (deux <g> : le CSS déplace le premier quand le bras est levé) */
export const armShadow = () => `<g class="tt-armshadow"><g transform="translate(304 66)"><path d="${S_TUBE}" stroke-width="7.4"/><path d="M0 -48V-28" stroke-width="26" stroke-linecap="butt"/><path d="M6 164L0 182" stroke-width="13" stroke-linecap="butt"/></g></g>`;

/** le bras lui-même, pivot en (0,0) */
export function armArt(u: string) {
  const box = (x: number, y: number, w: number, h: number, m: string, r: number) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#${u}${m})" ${EDGE}/>`;
  /* tube : traits empilés, reflet décalé vers la gauche */
  const tube = (d: string, w: number) => ([["#000", w + 1.1, 0, .6], ["#50535a", w, 0, 1], ["#8d9198", w * .74, -w * .05, 1], ["#c9ccd2", w * .38, -w * .13, 1], ["#f3f4f6", w * .13, -w * .17, .95], ["#8d9198", w * .1, w * .38, .8]] as const)
    .map(([c, sw, dx, o]) => `<path d="${d}" transform="translate(${n2(dx)} 0)" fill="none" stroke="${c}" stroke-opacity="${o}" stroke-width="${n2(sw)}"/>`).join("");
  const slot = (x: number) => line(`M${x} 9.4v8`, "#000", .8, 1.7), LIFT = "M6 15H15.6";
  /* stries de la bague, resserrées vers les bords comme sur un cylindre vu de dessus */
  const knurl = line(Array.from({length: 11}, (_, i) => `M${n2(-Math.cos(Math.PI * (i + .5) / 11) * 4)} -5.2v7`).join(""), "#000", .5, .5);
  const head = `<g transform="translate(7.4 159) rotate(18)">${line(LIFT, "#000", .6, 3.3)}${line(LIFT, "#a9adb4", 1, 2.2)}${line(LIFT, "#fff", .7, .66)}
<rect class="tt-cart" x="-4.7" y="10" width="9.4" height="16.2" rx="1"/><rect x="-4.7" y="10" width="9.4" height="16.2" rx="1" fill="url(#${u}cy)" opacity=".5"/><path class="tt-stylus" d="M0 24.6v3"/>
<rect x="-7" y="2" width="14" height="20.6" rx=".5" fill="#1b1c1f" ${EDGE}/><rect x="-6" y="3" width="12" height="18.6" rx=".3" fill="#393b40"/><rect x="-6" y="3" width="12" height="18.6" rx=".3" fill="url(#${u}pl)" opacity=".35"/>
${slot(-3)}${slot(3)}${screw(-3, 15, 1.6)}${screw(3, 15, 1.6, 90)}${box(-4.4, -5.8, 8.8, 8.2, "gr", 1)}${knurl}</g>`;
  /* contrepoids à bande grise */
  return `${box(-3, -55, 6, 6, "al", 1)}${box(-13.2, -51, 26.4, 21, "al", 1.4)}${box(-13.4, -45.4, 26.8, 9.4, "gr", .6)}${line("M-13.2 -48.8h26.4M-13.2 -32.2h26.4", "#000", .3, .5)}
${tube("M0 -30V12", 6)}${tube(S_TUBE, 6.6)}
${/* grand disque du ressort vu par la tranche, son bouton en face, corps en inox entre deux bagues grises, chapeau brossé */""}${box(-20.4, -15.5, 8, 31, "alh", 1.6)}${line("M-18.4 -15v30", "#000", .35)}${box(-22.4, -6, 2.4, 12, "bkh", .8)}${box(11, -7, 8, 14, "alh", 1.4)}${box(19, -4, 3.4, 8, "alh", 1)}
${box(-12.6, -11.6, 25.2, 23.2, "al", 2.6)}${box(-5, -18, 10, 7, "gr", 1.4)}${box(-5, 11, 10, 8, "gr", 1.4)}${line("M-5 14.6h10", "#000", .4, .5)}${disc(9.2, "#a4a7ad")}<circle r="5.6" fill="none" stroke="#000" stroke-opacity=".4" stroke-width=".55"/>${screw(0, 0, 1.8)}${head}`;
}
