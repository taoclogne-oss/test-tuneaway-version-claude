/* Modèles de bras (propositions du 24/12). Repère : le pivot est en (0,0), la pointe vers (0,182).
   La tête est tournée vers le centre du disque, comme sur une vraie platine. Aucun nom de marque dessiné. */
const M = {
  ch: [[0, "#4d5056"], [.12, "#8b8f96"], [.27, "#ffffff"], [.4, "#e6e8ec"], [.56, "#999da5"], [.76, "#63676e"], [.9, "#b3b7be"], [1, "#54575d"]],
  al: [[0, "#5f6268"], [.18, "#aeb1b7"], [.33, "#f3f4f6"], [.5, "#c6c9ce"], [.8, "#878a91"], [1, "#5d6066"]],
  bk: [[0, "#050506"], [.16, "#24262a"], [.29, "#777b83"], [.4, "#36383d"], [.7, "#141517"], [.92, "#33353a"], [1, "#0a0a0b"]],
  wd: [[0, "#2e160a"], [.18, "#74401f"], [.33, "#d29560"], [.5, "#9c5a2e"], [.8, "#582c14"], [1, "#2c1408"]],
  wh: [[0, "#8f9093"], [.16, "#cfd0d2"], [.32, "#ffffff"], [.6, "#e4e4e3"], [.86, "#b4b4b4"], [1, "#858689"]],
};
const T = {ch: ["#5a5d63", "#a4a8af", "#eceef1", "#fff"], al: ["#6a6d73", "#a9acb2", "#dfe1e5", "#fff"], bk: ["#0b0b0c", "#26282c", "#53565d", "#a5a9b1"]};
const f = n => +n.toFixed(2);

export function kit(u) {
  const url = k => `url(#${u}${k})`;
  const grad = (k, stops, v) => `<linearGradient id="${u}${k}" x1="0" y1="0" x2="${v ? 0 : 1}" y2="${v ? 1 : 0}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`;
  const defs = `<defs>${Object.keys(M).map(k => grad(k, M[k]) + grad(k + "h", M[k], 1)).join("")}
<radialGradient id="${u}dm" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".35" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
<linearGradient id="${u}pl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".4" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>
<linearGradient id="${u}cy"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset=".18" stop-color="#000" stop-opacity=".2"/><stop offset=".32" stop-color="#fff" stop-opacity=".5"/><stop offset=".44" stop-color="#fff" stop-opacity=".06"/><stop offset=".75" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity=".65"/></linearGradient>
<pattern id="${u}cb" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3" height="3" fill="#17181b"/><rect width="1.5" height="1.5" fill="#4a4d54"/><rect x="1.5" y="1.5" width="1.5" height="1.5" fill="#3a3d43"/></pattern></defs>`;
  const S = `stroke="#000" stroke-opacity=".6" stroke-width=".55"`;
  const box = (x, y, w, h, m, r = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${url(m)}" ${S}/>`;
  const shape = (d, m, extra = "") => `<path d="${d}" fill="${url(m)}" ${S} ${extra}/>`;
  const line = (d, c = "#000", o = .5, w = .6) => `<path d="${d}" fill="none" stroke="${c}" stroke-opacity="${o}" stroke-width="${w}" stroke-linecap="round"/>`;
  /* stries d'un cylindre vu de dessus : resserrées vers les bords */
  const knurl = (x, y, w, h, n = 15, o = .5) => line(Array.from({length: n}, (_, i) => `M${f(x + w / 2 - Math.cos(Math.PI * (i + .5) / n) * (w / 2 - .4))} ${y}v${h}`).join(""), "#000", o, .5);
  const screw = (x, y, r = 1.6, a = 40, c = "#d5d8dc") => `<g transform="translate(${x} ${y}) rotate(${a})"><circle r="${r}" fill="${c}" stroke="#000" stroke-opacity=".65" stroke-width=".5"/><path d="M${-r * .7} 0h${r * 1.4}" stroke="#000" stroke-opacity=".75" stroke-width="${f(r * .34)}"/></g>`;
  const dome = (x, y, r, c = "#c9ccd2") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#000" stroke-opacity=".6" stroke-width=".6"/><circle cx="${x}" cy="${y}" r="${r}" fill="${url("dm")}"/>`;
  const dial = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".8" fill="#141517"/>` + line(Array.from({length: 11}, (_, i) => `M${f(x + w / 2 - Math.cos(Math.PI * (i + .5) / 11) * (w / 2 - .7))} ${y + .4}v${i % 5 ? h * .38 : h * .65}`).join(""), "#fff", .9, .5) + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".8" fill="${url("cy")}" opacity=".55"/>`;
  /* tube courbe : traits empilés, reflet décalé vers la gauche */
  const tube = (d, w, m) => { const [a, b, c, e] = T[m]; const p = (col, ww, dx = 0, o = 1) => `<path d="${d}" transform="translate(${f(dx)} 0)" fill="none" stroke="${col}" stroke-opacity="${o}" stroke-width="${f(ww)}" stroke-linecap="butt"/>`; return p("#000", w + 1.1, 0, .6) + p(a, w) + p(b, w * .74, -w * .05) + p(c, w * .38, -w * .13) + p(e, w * .13, -w * .17, .95) + p(b, w * .1, w * .38, .8); };
  const lift = (d, c = "#dfe1e5", w = 1.6) => line(d, "#000", .6, w + 1.1) + line(d, c, 1, w) + line(d, "#fff", .7, w * .3);
  /* cellule (l'accent orange), vue sous la tête */
  const cart = (w = 9, y = 9, h = 16.5) => `<rect x="${-w / 2}" y="${y}" width="${w}" height="${h}" rx="1" fill="#FF6B1F" stroke="#000" stroke-opacity=".6" stroke-width=".5"/><rect x="${-w / 2}" y="${y}" width="${w}" height="${h}" rx="1" fill="${url("cy")}" opacity=".5"/><path d="M0 ${y + h - 1.6}v3" stroke="#fff" stroke-width="1"/>`;
  const slit = (x, y, h, w = 1.7) => `<path d="M${x} ${y}v${h}" stroke="#000" stroke-opacity=".8" stroke-width="${w}" stroke-linecap="round"/>`;
  return {url, defs, box, shape, line, knurl, screw, dome, dial, tube, lift, cart, slit};
}

const base = (r, c1 = "var(--tt-base)", extra = "") => k => `<circle cy="2.4" r="${r + 1}" fill="#000" fill-opacity=".34"/><circle r="${r}" fill="${c1}"/><circle r="${r}" fill="${k.url("pl")}" opacity=".7"/><circle r="${r - .4}" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width=".7"/>${extra}`;
const ringTicks = (r, n, len, o = .55) => Array.from({length: n}, (_, i) => { const a = i / n * 2 * Math.PI; return `M${f(Math.cos(a) * r)} ${f(Math.sin(a) * r)}L${f(Math.cos(a) * (r + len))} ${f(Math.sin(a) * (r + len))}`; }).join("");
const at = (x, y, a, s) => `<g transform="translate(${x} ${y}) rotate(${a})">${s}</g>`;

/* tête amovible classique (coquille ajourée + bague striée) */
const shellHS = (k, m, collar = m) => k.lift("M7 7C11.5 7 14.5 4.5 17 .4") + k.cart(9.6, 9.5) +
  k.shape("M-4.6 2.5H4.6L7.2 7.5V20.4Q7.2 22.2 5.4 22.2H-5.4Q-7.2 22.2 -7.2 20.4V7.5z", m) + k.slit(-3.4, 9.5, 8.6) + k.slit(3.4, 9.5, 8.6) + k.screw(-3.4, 15.4, 1.7) + k.screw(3.4, 15.4, 1.7, 70) + k.line("M-4 5h8", "#fff", .4, .6) +
  k.box(-4.4, -5.6, 8.8, 8, collar, 1.1) + k.knurl(-4.4, -5, 8.8, 6.8, 11);

/* tête carrée (esprit du modèle 9) sur la bague striée du modèle 1 ; coque « plate » : aplat, chanfrein clair, deux vis */
const carre = (k, d1, d2, c1, c2, vis) => k.lift("M6 14.6H15.4", "#dfe1e5", 2.4) + k.cart(9.4, 10, 15.8) +
  `<path d="${d1}" fill="${c1}" stroke="#000" stroke-opacity=".65" stroke-width=".55"/><path d="${d2}" fill="${c2}"/><path d="${d2}" fill="${k.url("pl")}" opacity=".35"/>` + vis + k.box(-4.4, -5.6, 8.8, 8, "ch", 1.1) + k.knurl(-4.4, -5, 8.8, 6.8, 11);
const EP = ["M-4 1H4L7 5.6V22.4H-7V5.6z", "M-3.4 2.2H3.4L5.9 6V21.3H-5.9V6z"], DR = ["M-7 2H7V22.4H-7z", "M-5.9 3.1H5.9V21.3H-5.9z"];
const vis2 = k => k.screw(-3, 15, 1.6) + k.screw(3, 15, 1.6, 90);
const fentes = k => k.slit(-3, 9.4, 8) + k.slit(3, 9.4, 8) + vis2(k);
export const FUSIONS = [["fa", "Tête carrée noire", "fusion exacte 1 + 9", k => carre(k, ...EP, "#1f2023", "#3d3f44", vis2(k))],
  ["fb", "Tête carrée métal", "tout en métal", k => carre(k, ...EP, "#75787e", k.url("al"), fentes(k))],
  ["fc", "Bloc tout carré", "le plus carré", k => carre(k, ...DR, "#1f2023", "#3d3f44", fentes(k))]]
  .map(([id, nom, esprit, tete]) => ({id, nom, esprit, tete}));

export const MODELES = [
{ id: "s", nom: "S studio", esprit: "platine DJ des années 70", rest: 0, base: k => base(28)(k) + k.line(ringTicks(22, 72, 3.6), "#fff", .5, .6) + `<circle r="20" fill="var(--tt-base)"/><circle r="20" fill="${k.url("pl")}"/><circle r="20" fill="none" stroke="#000" stroke-opacity=".5"/>` + k.screw(-21, 14.6, 1.7) + k.screw(21, 14.6, 1.7),
  ombre: ["M0 10V85C0 112 13 118 13 138C13 148 10 153 7.4 160", 6, 22],
  art: k => k.tube("M0 -40V12", 5.4, "ch") + k.box(-5.6, -49, 11.2, 5, "al", 1.4) + k.box(-11.4, -45.5, 22.8, 18, "ch", 2) + k.knurl(-11.4, -44, 22.8, 10.5, 21) + k.line("M-11.4 -32.4h22.8M-11.4 -29.6h22.8", "#000", .45) + k.dial(-9.8, -27.5, 19.6, 6.8) +
    k.tube("M0 10V85C0 112 13 118 13 138C13 148 10 153 7.4 160", 5, "ch") +
    k.box(-15.5, -8, 31, 16, "bkh", 4) + k.screw(-12, 0, 2) + k.screw(12, 0, 2, 100) + k.box(-6.6, -17, 13.2, 35, "al", 2.2) + k.line("M-6.6 -13.6h13.2M-6.6 14.4h13.2") + k.dome(0, 0, 7.6) + k.line("M-4 4L4 -4", "#000", .7, 1.2) +
    at(7.4, 159, 18, shellHS(k, "al", "ch"))},

{ id: "rega", nom: "Droit monobloc", esprit: "façon Rega", rest: 3, base: k => base(18)(k) + `<circle r="13.5" fill="#17181b"/><circle r="13.5" fill="${k.url("pl")}" opacity=".5"/>` + [30, 150, 270].map(a => k.screw(f(Math.cos(a * Math.PI / 180) * 15.6), f(Math.sin(a * Math.PI / 180) * 15.6), 1.4)).join(""),
  ombre: ["M0 6L7.4 160", 8, 20],
  art: k => `<g transform="rotate(-2.66)">` + k.box(-3, -34, 6, 24, "al", 1) + k.box(-11, -39, 22, 17.5, "bk", 2.4) + k.line("M-11 -25h22", "#fff", .22, .7) + k.line("M-11 -36h22", "#fff", .16, .6) +
    /* tube et tête d'une seule pièce, qui s'affine */
    `<g transform="translate(0 159) rotate(20.66)">${k.lift("M6.4 11C11 11 14 8.6 16.6 4.4", "#c9ccd1", 1.4)}${k.cart(9.4, 12.6, 15.4)}</g>` +
    k.shape("M-6.8 6L-3.2 150C-3.2 156 -5.4 159 -7.6 163.4L-13.2 178.6Q-13.8 180.4 -12 181.1L-1 185.2Q.7 185.8 1.4 184L6.4 170.6C7.6 166.6 4.2 160 3.4 150L6.8 6z", "al") +
    `<g transform="translate(0 159) rotate(20.66)">${k.slit(-2.9, 12, 8)}${k.slit(2.9, 12, 8)}${k.screw(-2.9, 17, 1.6)}${k.screw(2.9, 17, 1.6, 80)}</g>` + k.line("M-2.1 10L-1 148", "#fff", .75, 1) +
    k.shape("M-15 -9Q-15 -13 -11 -13H11Q15 -13 15 -9V6Q15 10 11 10H8.6V-3H-8.6V10H-11Q-15 10 -15 6z", "bk") + k.box(-8.2, -11, 16.4, 20, "al", 3) + k.line("M-8.2 5.6h16.4") +
    k.box(15, -8.4, 5.4, 14.8, "bkh", 1) + k.line("M15.4 -6h4.6M15.4 -4h4.6M15.4 -2h4.6M15.4 0h4.6M15.4 2h4.6M15.4 4h4.6", "#fff", .35, .5) + k.screw(-11.8, -1.6, 1.7) + k.line("M-3 -7h6", "#000", .5, .8) + `</g>`},

{ id: "at", nom: "J classique", esprit: "façon Audio-Technica", rest: 5, base: k => base(25)(k) + `<circle r="19.5" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="1.4"/>` + k.line(ringTicks(20.6, 40, 2.4), "#fff", .45, .5) + `<circle r="16" fill="var(--tt-base)"/><circle r="16" fill="${k.url("pl")}" opacity=".8"/>`,
  ombre: ["M1 12L10.4 134C11.8 148 10.4 153 7.4 160", 5.6, 20],
  art: k => `<g transform="rotate(-4.4)">` + k.tube("M0 -38V8", 5, "al") + k.box(-10.4, -43, 20.8, 14.6, "bk", 1.8) + k.knurl(-10.4, -42, 20.8, 5, 19, .8) + k.line("M-10.4 -35.6h20.8", "#fff", .3, .7) + k.dial(-10, -28.2, 20, 5.4) + `</g>` +
    k.tube("M1 12L10.4 134C11.8 148 10.4 153 7.4 160", 4.8, "al") + `<g transform="rotate(-4.4)">` +
    `<circle r="13.6" fill="none" stroke="#000" stroke-opacity=".6" stroke-width="5.6"/><circle r="13.6" fill="none" stroke="${k.url("al")}" stroke-width="4.6"/>` + k.box(-4.8, -19, 9.6, 38, "al", 2) + k.box(-16.4, -2.4, 5.6, 4.8, "alh", 1) + k.box(10.8, -2.4, 5.6, 4.8, "alh", 1) + k.dome(0, 0, 5.6) + k.screw(0, 0, 2.2) + `</g>` +
    at(7.4, 159, 18, shellHS(k, "bk", "al"))},

{ id: "sme", nom: "Tête perforée", esprit: "façon SME, années 60", rest: 3, base: k => `<rect x="-13" y="-25" width="26" height="54" rx="13" fill="#000" fill-opacity=".34" transform="translate(0 2.4)"/><rect x="-13" y="-25" width="26" height="54" rx="13" fill="#26282c"/><rect x="-13" y="-25" width="26" height="54" rx="13" fill="${k.url("pl")}"/>` + k.line("M-7 -14V20M7 -14V20", "#000", .7, 2) + k.screw(0, -20.5, 2) + k.screw(0, 24.5, 2, 80),
  ombre: ["M0 6L7.4 160", 5, 16],
  art: k => `<g transform="rotate(-2.66)">` + k.box(-2.1, -48, 4.2, 42, "ch", 1) + k.box(-8.6, -46, 17.2, 11, "ch", 1.4) + k.knurl(-8.6, -45.4, 17.2, 3.4, 17) + k.box(-7.4, -33.5, 14.8, 9.6, "ch", 1.2) + k.line("M-7.4 -28.6h14.8", "#000", .5) +
    /* tige latérale et son curseur (réglage de la force d'appui) */
    k.box(6, -20.6, 19, 2.2, "chh", .8) + k.box(13.4, -23.4, 6.4, 7.8, "chh", 1.2) + k.line("M8 -21v2.8M10 -21v2.8M12 -21v2.8M21.4 -21v2.8M23.2 -21v2.8", "#000", .6, .4) +
    k.box(-2.7, 8, 5.4, 148, "ch", 1) + k.box(-12.4, -7, 24.8, 13, "chh", 2) + k.box(-6.4, -21, 12.8, 33, "ch", 1.6) + k.line("M-6.4 -9h12.8M-6.4 8.4h12.8") + k.screw(-9.6, -.4, 1.6) + k.screw(9.6, -.4, 1.6, 90) + k.dome(0, -.6, 4.4) +
    `<g transform="translate(0 159) rotate(20.66)">` + k.lift("M6.6 8C11 8 14 5.6 17 2", "#eceef1", 1.5) + k.cart(9.6, 9.5) +
    k.shape("M-2.9 -4H2.9L7.4 5V20.8Q7.4 22.6 5.6 22.6H-5.6Q-7.4 22.6 -7.4 20.8V5z", "al") + [[0, 2], [-3.8, 6.4], [0, 6.4], [3.8, 6.4], [-3.8, 10.8], [0, 10.8], [3.8, 10.8], [-3.8, 15.2], [0, 15.2], [3.8, 15.2], [0, 19.4]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.45" fill="#0b0b0c" stroke="#fff" stroke-opacity=".5" stroke-width=".35"/>`).join("") + k.screw(-3.8, 19.4, 1.4) + k.screw(3.8, 19.4, 1.4, 90) + `</g></g>`},

{ id: "fus", nom: "Fuselé noir", esprit: "haut de gamme anglais, années 80", rest: 3, base: k => base(23, "#1b1c1f")(k) + `<circle r="17" fill="none" stroke="#000" stroke-width="2" stroke-opacity=".6"/>` + [0, 90, 180, 270].map(a => k.screw(f(Math.cos((a + 45) * Math.PI / 180) * 20), f(Math.sin((a + 45) * Math.PI / 180) * 20), 1.5, a)).join(""),
  ombre: ["M0 6L7.4 160", 11, 26],
  art: k => `<g transform="rotate(-2.66)">` + k.box(-13, -37, 26, 21, "bk", 3) + k.line("M-13 -31.5h26M-13 -21.5h26", "#fff", .25, .7) + k.box(-4.6, -41, 9.2, 5, "al", 1.4) + k.knurl(-4.6, -40.6, 9.2, 4, 9) +
    `<g transform="translate(0 159) rotate(20.66)">${k.lift("M6.6 9C11.4 9 14.6 6.4 17 2.4", "#8d9199", 1.6)}${k.cart(9.4, 12.6, 15.4)}</g>` +
    k.shape("M-9.6 4C-9.2 60 -5 120 -4 150C-4 156 -6 159 -8 163.4L-13.4 178.4Q-14 180.4 -12 181.2L-1 185.3Q.9 186 1.6 184L6.8 170.4C8 166.4 5 160 4.2 150C5 120 9.2 60 9.6 4z", "bk") + k.line("M-3.6 10C-3.2 60 -1.8 120 -1.4 148", "#fff", .5, 1.1) +
    `<g transform="translate(0 159) rotate(20.66)">${[3, 7.2].map(y => `<circle cy="${y}" r="1.5" fill="#000" stroke="#fff" stroke-opacity=".35" stroke-width=".4"/>`).join("")}${k.slit(-3, 12.4, 7.6)}${k.slit(3, 12.4, 7.6)}${k.screw(-3, 17, 1.6)}${k.screw(3, 17, 1.6, 80)}</g>` +
    k.shape("M-16 -13H16Q18 -13 18 -11V7Q18 9 16 9H11L8 14H-8L-11 9H-16Q-18 9 -18 7V-11Q-18 -13 -16 -13z", "bk") + k.line("M-16 -11.6H16", "#fff", .3, .7) + k.box(-9, -10, 18, 17, "bkh", 2) + k.dome(-13.4, -2, 3.2, "#a9adb4") + k.dome(13.4, -2, 3.2, "#a9adb4") + k.screw(0, -1.6, 3, 45, "#b9bcc2") + `</g>`},

{ id: "carb", nom: "Carbone", esprit: "façon Pro-Ject", rest: 3, base: k => base(20, "#1d1e21")(k) + `<circle r="15" fill="#0d0d0e"/><circle r="15" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width=".7"/>`,
  ombre: ["M0 6L7.4 160", 8, 20],
  art: k => `<g transform="rotate(-2.66)">` + k.box(-2.6, -41, 5.2, 30, "al", 1) + k.box(-10.4, -40, 20.8, 17, "al", 1.6) + [-36.4, -32.4, -28.4].map(y => `<rect x="-10.4" y="${y}" width="20.8" height="1.7" fill="#0c0c0d"/>`).join("") +
    `<g transform="translate(0 159) rotate(20.66)">${k.lift("M6.4 10C11 10 13.8 7.6 16.4 3.6", "#dfe1e5", 1.5)}${k.cart(9.4, 12.6, 15.4)}</g>` +
    ["cb", "cy"].map(m => k.shape("M-6 8L-3.6 150C-3.6 156 -5.6 159 -7.8 163.4L-13.2 178.4Q-13.8 180.4 -12 181.1L-1 185.2Q.9 185.9 1.5 184L6.6 170.4C7.8 166.4 4.4 160 3.6 150L6 8z", m)).join("") +
    `<g transform="translate(0 159) rotate(20.66)">${k.slit(-3, 12, 8)}${k.slit(3, 12, 8)}${k.screw(-3, 16.8, 1.6)}${k.screw(3, 16.8, 1.6, 80)}</g>` +
    /* grand anneau ouvert du cardan */
    `<circle r="15.4" fill="none" stroke="#000" stroke-opacity=".65" stroke-width="6.6"/><circle r="15.4" fill="none" stroke="${k.url("al")}" stroke-width="5.4"/><circle r="17.4" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".6"/>` + k.box(-7, -9, 14, 21, "al", 2) + k.line("M-7 8.6h14") + k.box(-15, -2, 8, 4, "alh", .8) + k.box(7, -2, 8, 4, "alh", .8) + k.screw(0, -15.4, 1.7) + k.screw(0, 15.4, 1.7, 90) + k.dome(0, 0, 4) + `</g>`},

{ id: "bois", nom: "Bois et métal", esprit: "artisanal, tube en noyer", rest: 3, base: k => base(22, "#b9bcc2")(k) + `<circle r="16.6" fill="#8d9097"/><circle r="16.6" fill="${k.url("pl")}"/><circle r="16.6" fill="none" stroke="#000" stroke-opacity=".5" stroke-width=".7"/>`,
  ombre: ["M0 6L7.4 160", 9, 20],
  art: k => { const grain = "M-3.4 24C-3 60 -3.4 100 -1.8 146M-1 24C-.4 70 -1.4 110 -.4 146M1.8 24C1.2 64 2.2 104 1.2 146M4 24C3.6 60 3.8 90 2.6 132"; return `<g transform="rotate(-2.66)">` + k.box(-2.6, -42, 5.2, 32, "ch", 1) + k.box(-10.6, -41, 21.2, 8, "ch", 1.6) + k.box(-10.6, -32, 21.2, 9, "ch", 1.6) + k.knurl(-10.6, -31.2, 21.2, 7.4, 21) +
    `<g transform="translate(0 159) rotate(20.66)">${k.lift("M6.8 9C11.4 9 14.4 6.6 17 2.6", "#eceef1", 1.5)}${k.cart(9.6, 10, 15.6)}${k.shape("M-3.6 -5.5H3.6C4.4 1 7.4 3 7.4 7V20.6Q7.4 22.4 5.6 22.4H-5.6Q-7.4 22.4 -7.4 20.6V7C-7.4 3 -4.4 1 -3.6 -5.5z", "wd")}${k.line("M-4.4 7C-4 12 -4.8 17 -4.4 21M-1.4 3C-1 10 -1.8 16 -1.2 21.6M1.6 3C1.2 10 2 16 1.4 21.6M4.6 7C4.2 12 5 17 4.6 21", "#2a1206", .5, .5)}${k.screw(-3.6, 15.6, 1.8)}${k.screw(3.6, 15.6, 1.8, 80)}</g>` +
    k.shape("M-6.2 20L-3.6 150H3.6L6.2 20z", "wd") + k.line(grain, "#2a1206", .55, .5) + k.line("M-1.9 22L-1.1 148", "#ffe2c2", .5, .8) + k.box(-4.4, 148, 8.8, 7.6, "ch", 1) + k.line("M-4.4 151.8h8.8") + k.box(-7.2, 13, 14.4, 8, "ch", 1.2) + k.line("M-7.2 15.4h14.4M-7.2 18.6h14.4") +
    k.box(-15, -7, 30, 14, "chh", 3) + k.box(-7.2, -14, 14.4, 28, "ch", 2) + k.screw(-11.4, 0, 1.8) + k.screw(11.4, 0, 1.8, 90) + k.dome(0, 0, 6) + k.screw(0, 0, 2.2) + `</g>`; }},

{ id: "uni", nom: "Unipivot", esprit: "bras posé sur une seule pointe", rest: 3, base: k => base(24, "#1a1b1e")(k) + `<circle r="19" fill="none" stroke="${k.url("ch")}" stroke-width="3"/><circle r="16" fill="#0c0c0d"/>`,
  ombre: ["M0 6L7.4 160", 6, 18],
  art: k => `<g transform="rotate(-2.66)">` + k.box(-1.9, -44, 3.8, 34, "ch", 1) + k.box(-9.4, -41, 18.8, 14, "ch", 6) + k.line("M-9.4 -34h18.8", "#000", .55, .8) +
    /* balancier : deux masselottes au bout d'une tige */
    k.box(-25, -1.3, 50, 2.6, "chh", 1) + k.box(-26.6, -5, 8, 10, "chh", 2.4) + k.box(18.6, -5, 8, 10, "chh", 2.4) + k.line("M-22.6 -5v10M22.6 -5v10", "#000", .5) +
    k.box(-3.1, 10, 6.2, 146, "ch", 1) + [44, 78, 112].map(y => `<rect x="-3.5" y="${y}" width="7" height="2.4" rx=".6" fill="#111214"/>`).join("") +
    `<circle r="12.6" fill="#0f1011"/>` + k.dome(0, 0, 12, "#b6bac1") + `<circle r="8.4" fill="none" stroke="#000" stroke-opacity=".45" stroke-width=".7"/>` + k.dome(0, 0, 3.4, "#e9ebee") +
    `<g transform="translate(0 159) rotate(20.66)">${k.lift("M5 6C10 6 13 4 16 0", "#eceef1", 1.5)}${k.cart(9.6, 8.5, 17)}${k.box(-7, 5, 14, 15.4, "bk", 1.2)}${k.slit(-3.6, 8, 9)}${k.slit(3.6, 8, 9)}${k.screw(-3.6, 13.6, 1.7)}${k.screw(3.6, 13.6, 1.7, 80)}${k.box(-3.6, -4, 7.2, 9.4, "ch", 1)}</g></g>`},

{ id: "carre", nom: "Carré minimal", esprit: "design allemand des années 60", rest: 3, base: k => `<circle cy="2.4" r="27" fill="#000" fill-opacity=".34"/><circle r="26" fill="#dcdcda"/><circle r="26" fill="${k.url("pl")}" opacity=".5"/><circle r="25.4" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width=".8"/>`,
  ombre: ["M0 6L7.4 160", 8, 22],
  art: k => { const plat = (x, y, w, h, r = .6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${k.url("wh")}" stroke="#000" stroke-opacity=".5" stroke-width=".5"/><rect x="${x + 1.1}" y="${y + .6}" width="${w - 2.2}" height="${h - 1.2}" rx="${r}" fill="#e9e9e7"/>`; return `<g transform="rotate(-2.66)">` + plat(-3.4, -24, 6.8, 20) + `<rect x="-10" y="-40" width="20" height="18" rx="1.2" fill="#2a2b2e" stroke="#000" stroke-opacity=".6" stroke-width=".5"/><rect x="-8.8" y="-38.8" width="17.6" height="15.6" rx=".6" fill="#3a3c40"/>` + k.line("M-8.8 -31h17.6", "#000", .6, .8) + k.line("M-8.8 -30.2h17.6", "#fff", .2, .5) +
    `<g transform="translate(0 159) rotate(20.66)">${k.lift("M6 14H15.6", "#e9e9e7", 2.6)}${k.cart(9, 10, 15.6)}</g>` + plat(-3.7, 8, 7.4, 152) +
    `<g transform="translate(0 159) rotate(20.66)">${`<path d="M-3.7 -3.4L3.7 -3.4L6.8 4V22H-6.8V4z" fill="#2a2b2e" stroke="#000" stroke-opacity=".6" stroke-width=".5"/><path d="M-2.9 -2.2H2.9L5.7 4.4V20.9H-5.7V4.4z" fill="#3d3f44"/>`}${k.screw(-2.8, 14, 1.4)}${k.screw(2.8, 14, 1.4, 90)}</g>` +
    `<circle r="14.4" fill="#000" fill-opacity=".3" cy="1.4"/><circle r="13.6" fill="#ececea" stroke="#000" stroke-opacity=".45" stroke-width=".5"/><circle r="13.6" fill="${k.url("pl")}" opacity=".35"/><circle r="9.4" fill="none" stroke="#000" stroke-opacity=".22" stroke-width=".7"/><circle cy="-6" r="1.5" fill="#FF6B1F"/></g>`; }},
];

FUSIONS.forEach(m => { const s = MODELES[0], old = k => at(7.4, 159, 18, shellHS(k, "al", "ch")); Object.assign(m, {rest: s.rest, base: s.base, ombre: s.ombre, art: k => s.art(k).replace(old(k), at(7.4, 159, 18, m.tete(k)))}); });

let n = 0;
/** pose un modèle sur une platine déjà dessinée */
export function poser(w, m) {
  const k = kit("bm" + (++n) + "_"), b = w.querySelector(".rg-base"), a = w.querySelector(".rg-arm");
  const [d, tw, ww] = m.ombre;
  const g = t => [...b.querySelectorAll("g")].find(e => (e.getAttribute("transform") || "").startsWith(t));
  b.insertAdjacentHTML("afterbegin", k.defs);
  g("translate(300 62)").innerHTML = m.base(k);
  const r = g("translate(293.6 134)"); r.setAttribute("transform", `translate(${f(293.7 + m.rest)} 134) rotate(5)`);
  /* anti-skate sorti du chemin du contrepoids */
  g("translate(338 98)").setAttribute("transform", "translate(338 98)");
  const lab = [...b.querySelectorAll("text")].find(e => e.textContent === "ANTI-SKATE"); lab.setAttribute("x", "338"); lab.setAttribute("y", "112");
  a.innerHTML = `<g class="rg-armg"><g class="tt-armshadow" transform="translate(304 66)"><path d="${d}" stroke-width="${tw}"/><path d="M0 -42V-24" stroke-width="${ww}" stroke-linecap="butt"/><path d="M6 164L0 182" stroke-width="13" stroke-linecap="butt"/></g><g class="rg-lift"><g transform="translate(300 62)">${m.art(k)}</g></g></g>`;
}
