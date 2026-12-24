/* =====================================================================
   PLATINES PROPOSÉES À TAO (24/12) : dessins seulement, l'application n'est pas touchée.
   D'après des photos de vraies platines très haut de gamme ; aucune marque ni logo dessiné.
   Gabarit de l'application gardé (360 × 280 ; disque 130,140 rayon 94 ; axe du bras 300,62) : n'importe laquelle peut être branchée.
   ===================================================================== */
import {armBase, armDefs} from "/src/features/platine/arm.ts";
const u = n => `calc(var(--u)*${+n.toFixed(2)})`;
/** rond centré ; boîte par son coin */
const o = (x, y, r, css, inner = "", c = "") => `<i class="${c}" style="left:${u(x - r)};top:${u(y - r)};width:${u(2 * r)};height:${u(2 * r)};border-radius:50%;${css}">${inner}</i>`;
const b = (x, y, w, h, css, inner = "", c = "") => `<i class="${c}" style="left:${u(x)};top:${u(y)};width:${u(w)};height:${u(h)};${css}">${inner}</i>`;
const t = (x, y, s, col, size = 4.4, w = 120, al = "center") => `<b style="left:${u(al === "center" ? x - w / 2 : x)};top:${u(y - size * .6)};width:${u(w)};font-size:${u(size)};text-align:${al};color:${col}">${s}</b>`;
const svg = s => `<svg viewBox="0 0 360 280" class="ov">${s}</svg>`;

/* ---------- matières ---------- */
/** métal tourné : reflets en étoile */
const spun = (a, m, h, k = 24) => `conic-gradient(from ${k}deg,${a},${m} 5%,${h} 10%,${m} 15%,${a} 24%,${m} 31%,${a} 38%,${m} 46%,${a} 50%,${m} 55%,${h} 60%,${m} 65%,${a} 74%,${m} 81%,${a} 88%,${m} 96%,${a})`;
const STEEL = spun("#6f7277", "#b4b7bc", "#fbfbfc"), BRASS = spun("#94682a", "#d9ae5b", "#fff6d6"), COPPER = spun("#6f3420", "#bd6f4b", "#ffd9bf"), DARK = spun("#0d0e0f", "#232528", "#565a60"), CHAMP = spun("#8f897c", "#c2bcad", "#f6f2e8");
const lift = (n = 1) => `box-shadow:0 ${u(1.2 * n)} ${u(2.4 * n)} rgba(0,0,0,.55),inset 0 0 0 ${u(.35)} rgba(255,255,255,.35),0 0 0 ${u(.35)} rgba(0,0,0,.6);`;
const cut = `box-shadow:inset 0 ${u(.8)} ${u(1.4)} rgba(0,0,0,.65),0 ${u(.4)} 0 rgba(255,255,255,.25);`;
/** grain : bossé / brossé / pierre / bois, fabriqué par un filtre */
const grain = (id, freq, oct, matrix, op, seed = 3) => svg(`<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="${oct}" seed="${seed}"/><feColorMatrix values="${matrix}"/></filter><rect width="360" height="280" filter="url(#${id})" opacity="${op}"/>`);
const BW = "0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  3.2 0 0 0 -1.35", WB = "0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -3.2 0 0 0 1.45";
const relief = (id, freq, oct, scale, col, seed) => svg(`<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="${oct}" seed="${seed}" result="n"/><feDiffuseLighting in="n" surfaceScale="${scale}" lighting-color="${col}"><feDistantLight azimuth="235" elevation="52"/></feDiffuseLighting></filter><rect width="360" height="280" filter="url(#${id})"/>`);

/** châssis : tranche avant visible (épaisseur), dessus, chant qui prend la lumière */
const body = (top, front, inner = "", r = 7, h = 12) => b(2, 4, 356, 272, `border-radius:${u(r)};background:${front} bottom/100% ${u(h + 2)} no-repeat,#08080a;box-shadow:0 ${u(9)} ${u(20)} rgba(0,0,0,.7)`) +
  b(2, 2, 356, 272 - h, `border-radius:${u(r)};background:${top};overflow:hidden;box-shadow:0 ${u(.8)} ${u(1.6)} rgba(0,0,0,.8)`, `<i style="left:0;top:0;width:${u(360)};height:${u(280)}">${inner}</i>`) +
  b(2, 2, 356, 272 - h, `border-radius:${u(r)};box-shadow:inset 0 ${u(.7)} 0 rgba(255,255,255,.5),inset ${u(.5)} 0 0 rgba(255,255,255,.18),inset 0 ${u(-.7)} 0 rgba(0,0,0,.4)`);
/** plateau : ombre, bord massif, marche, tapis sous le disque */
const platter = (metal, {mat = "#0c0c0d", r = 113, step = 98, extra = "", gap = "#060607"} = {}) => o(130, 142, r + 3, `background:rgba(0,0,0,.55);filter:blur(${u(3)})`) + o(130, 140, r + 1.8, `background:${gap}`) +
  o(130, 140, r, `background:${metal};box-shadow:inset 0 0 0 ${u(.5)} rgba(255,255,255,.5),inset 0 0 0 ${u(1.6)} rgba(0,0,0,.18),inset 0 0 ${u(5)} rgba(0,0,0,.35)`) + extra +
  o(130, 140, step + 1, `background:rgba(0,0,0,.55)`) + o(130, 140, step, `background:${mat};box-shadow:inset 0 0 0 ${u(.4)} rgba(255,255,255,.12)`);
const ring = (n, r, f) => Array.from({length: n}, (_, i) => { const a = (i + .5) / n * Math.PI * 2; return f(130 + Math.cos(a) * r, 140 + Math.sin(a) * r, i / n * 360); }).join("");
const dots = (r, col, d = ".9 2.98", w = 1.7) => svg(`<circle cx="130" cy="140" r="${r}" fill="none" stroke="${col}" stroke-width="${w}" stroke-dasharray="${d}"/>`);

/* ---------- commandes ---------- */
const LED = "#FF6B1F", led = (x, y, r = 1.5, on = 1) => o(x, y, r, on ? `background:${LED};box-shadow:0 0 ${u(3)} ${LED}` : "background:rgba(0,0,0,.45)");
const knob = (x, y, r, m, a = 0, mark = LED) => o(x, y, r + 1.6, "background:rgba(0,0,0,.5)") + o(x, y, r, `background:${m};${lift()}`, `<i style="left:calc(50% - ${u(.6)});top:8%;width:${u(1.2)};height:34%;background:${mark};transform-origin:50% ${42 / .34}%;transform:rotate(${a}deg)"></i>`) + o(x, y, r * .8, `box-shadow:inset 0 0 0 ${u(.3)} rgba(0,0,0,.28)`);
const push = (x, y, r, m, s = "", col = "#111", size = 4.6) => o(x, y, r + 1.4, "background:rgba(0,0,0,.55)") + o(x, y, r, `background:${m};${lift()}`) + (s ? t(x, y, s, col, size, 40) : "");
const key = (x, y, w, h, m, s, col, size = 4.4, rad = 1) => b(x - .8, y - .8, w + 1.6, h + 1.6, `background:rgba(0,0,0,.55);border-radius:${u(rad + .6)}`) + b(x, y, w, h, `background:${m};border-radius:${u(rad)};${lift(.7)}`) + (s ? t(x + w / 2, y + h / 2, s, col, size, w + 8) : "");
const fader = (x, y, h, slot, cap, line, ink) => b(x - 2.6, y, 5.2, h, `background:${slot};border-radius:${u(2.6)};${cut}`) + svg(Array.from({length: 9}, (_, i) => `<path d="M${x - 14 + (i % 4 ? 3 : 0)} ${y + 4 + i * (h - 8) / 8}h${i % 4 ? 5 : 8}" stroke="${ink}" stroke-width=".6"/>`).join("")) + b(x - 9, y + h / 2 - 5.5, 18, 11, `background:${cap};border-radius:${u(1.2)};${lift(.9)}`, `<i style="left:8%;right:8%;top:calc(50% - ${u(.5)});height:${u(1)};background:${line}"></i>`) + t(x - 18, y + 4, "+8", ink, 4, 12) + t(x - 18, y + h / 2, "0", ink, 4, 12) + t(x - 18, y + h - 4, "−8", ink, 4, 12);
const lever = (x, y, m, tip) => b(x - 5, y - 5, 10, 10, `background:rgba(0,0,0,.5);border-radius:${u(2)};${cut}`) + b(x - 1.5, y - 2, 3, 13, `background:${m};border-radius:${u(1.5)};transform-origin:50% 15%;transform:rotate(-20deg);${lift(.6)}`, `<i style="left:-20%;right:-20%;bottom:0;height:40%;background:${tip};border-radius:${u(1.2)}"></i>`);
const lamp = (x, y, m) => o(x, y, 6, `background:${m};${lift(.8)}`) + o(x, y, 2.8, "background:#fff1d6;box-shadow:inset 0 0 0 .5px #000");
const arm = k => svg(`<defs>${armDefs(k)}</defs><g transform="translate(300 62)">${armBase()}</g>`);
const rest = (m, dark = "#0d0e0f") => b(289, 129, 10, 10, `background:${m};border-radius:${u(2.4)};transform:rotate(5deg);${lift(.6)}`, `<i style="left:28%;right:28%;top:0;height:62%;background:${dark};border-radius:0 0 ${u(2)} ${u(2)}"></i>`);
const brand = (x, y, col, size = 9, sub = "") => `<b class="br" style="left:${u(x)};top:${u(y)};font-size:${u(size)};color:${col}">TUNEAWAY</b>` + (sub ? t(x, y + size * 1.35, sub, col, 3.8, 160, "left") : "");
const ALU = "linear-gradient(135deg,#d3d5d8,#a9acb1 38%,#c3c6ca 62%,#8f9297)", BLK = "linear-gradient(180deg,#3a3c40,#1a1b1d)";

export const PLATINES = [
{id: "or", nom: "Plateau d'or", esprit: "façon Technics SL-1000R", art: () => {
  const ink = "rgba(20,21,23,.78)", K = "linear-gradient(160deg,#e3e5e7,#b2b5ba)";
  return body(ALU, "linear-gradient(180deg,#0c0d0e,#6a6d72 16%,#3a3c40 45%,#1c1d1f)", grain("ga", ".003 1.6", 2, BW, .16) + grain("gb", ".003 1.6", 2, WB, .2, 9) + b(250, 0, .7, 280, "background:rgba(0,0,0,.5);box-shadow:1px 0 0 rgba(255,255,255,.5)") + b(251, 154, 110, .7, "background:rgba(0,0,0,.4);box-shadow:0 1px 0 rgba(255,255,255,.45)")) +
    brand(12, 9, "#1a1b1d", 9) + platter(BRASS, {step: 97, extra: ring(12, 105.6, (x, y) => o(x, y, 2.5, `background:radial-gradient(circle at 40% 35%,#4a3a1c,#120d05);box-shadow:0 0 0 ${u(.5)} rgba(255,240,200,.7)`))}) +
    key(9, 229, 33, 27, K, "START<br>STOP", ink, 4.6) + key(47, 243, 15, 13, K, "33", ink, 4.8) + key(66, 243, 15, 13, K, "45", ink, 4.8) + led(54.5, 238.6) + led(73.5, 238.6, 1.5, 0) + knob(20, 45, 9.5, STEEL) + t(20, 60, "POWER", ink) +
    arm("p1") + rest(STEEL) + lever(317, 122, STEEL, "#17181a") + t(317, 140, "CUE", ink) + knob(340, 104, 6.4, STEEL, 30) + t(338, 119, "ANTI-SKATE", ink, 3.8) + fader(341, 162, 92, "#0b0b0c", K, "#111", ink) + led(355, 208) + lamp(270, 249, STEEL); }},

{id: "laque", nom: "Argent et laque rouge", esprit: "façon Luxman PD-191A", art: () => {
  const ink = "rgba(40,42,46,.8)", S = "linear-gradient(150deg,#e9eaec,#c9ccd0 45%,#dcdee1 70%,#b6b9be)";
  return body(S, "linear-gradient(180deg,#3a0507,#c5343a 14%,#8d181d 40%,#5a0b0f 85%,#3a0507)", grain("la", ".006 1.4", 2, BW, .07), 11, 15) +
    svg(`<path d="M14 265.4H346" stroke="#ffd9cc" stroke-opacity=".5" stroke-width=".8"/>`) + brand(14, 10, "#33353a", 8.4) + platter(STEEL, {step: 105.5, mat: "repeating-radial-gradient(circle,#101112 0 1.1%,#1b1c1e 1.1% 2.2%)"}) +
    push(21, 233, 11, STEEL) + t(23, 250, "START · STOP", ink, 3.6) + push(45, 243, 6, STEEL) + t(45, 233.4, "33", ink, 4.6) + push(63, 249.4, 6, STEEL) + t(63, 239.8, "45", ink, 4.6) + led(45, 243, 1.4) + led(63, 249.4, 1.4, 0) +
    push(20, 44, 9, STEEL) + led(20, 44, 1.6) + t(20, 58.6, "POWER", ink) + arm("p2") + rest(STEEL) + lever(317, 122, STEEL, "#6b0f13") + t(317, 140, "CUE", ink) + knob(340, 104, 6.4, STEEL, 30) + t(338, 119, "ANTI-SKATE", ink, 3.8) + fader(341, 158, 88, "#2a2b2e", "linear-gradient(180deg,#f6f7f8,#a9acb1)", "#7c1216", ink) + led(355, 202) + lamp(268, 244, STEEL); }},

{id: "piano", nom: "Piano noir", esprit: "façon Yamaha GT-5000", art: () => {
  const ink = "rgba(238,238,240,.72)", C = "linear-gradient(160deg,#fafafa,#8b8e93 45%,#d8dadd 60%,#6a6d72)";
  return body("linear-gradient(150deg,#3b3e43,#17181b 30%,#0b0b0d 62%,#26282c)", "linear-gradient(180deg,#0a0a0b,#85888e 13%,#2c2e32 24%,#17181a 70%,#3a3c40)", svg(`<defs><linearGradient id="pg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><path d="M-30 280L70 0h74L44 280z" fill="url(#pg)"/><path d="M196 280L296 0h26L222 280z" fill="url(#pg)" opacity=".6"/>`), 6, 15) +
    brand(12, 9, "#d9dadd", 9) + platter(STEEL, {step: 101, mat: "repeating-radial-gradient(circle,#0a0a0b 0 1.6%,#1a1b1d 1.6% 3.2%)", extra: o(130, 140, 107, `box-shadow:0 0 0 ${u(.6)} rgba(0,0,0,.55),0 0 0 ${u(1.1)} rgba(255,255,255,.4)`)}) +
    push(23, 235, 13.4, C) + o(23, 235, 11.4, `box-shadow:inset 0 0 0 ${u(.4)} rgba(0,0,0,.35)`) + t(23, 235, "START<br>STOP", "#0c0d0f", 4.6, 40) + push(49, 245, 6.4, C, "33", "#0c0d0f", 4.8) + push(67, 250.6, 6.4, C, "45", "#0c0d0f", 4.8) + led(45, 234.6) + led(63, 240.4, 1.5, 0) +
    knob(21, 46, 11, STEEL) + t(21, 62.6, "POWER", ink) + arm("p3") + rest(STEEL) + lever(317, 122, STEEL, "#050506") + t(317, 140, "CUE", ink) + knob(340, 104, 7, STEEL, 30) + t(338, 119.6, "ANTI-SKATE", ink, 3.8) + fader(341, 160, 90, "#000", C, "#111", ink) + led(355, 205) + lamp(268, 247, STEEL); }},

{id: "cuivre", nom: "Cuivre massif", esprit: "façon Micro Seiki, tapis de cuivre", art: () => {
  const ink = "rgba(240,232,226,.72)", P = "linear-gradient(160deg,#4a4d52,#17181a)", CP = "linear-gradient(150deg,#f6c3a4,#b96a47 42%,#dd9a78 62%,#8a452c)";
  const pod = (x, y, r) => o(x, y + 3, r + 2, `background:rgba(0,0,0,.6);filter:blur(${u(4)})`) + o(x, y, r, `background:${DARK};${lift(1.6)}`) + o(x, y, r - 4, `background:linear-gradient(150deg,#33353a,#141517);box-shadow:inset 0 0 0 ${u(.4)} rgba(255,255,255,.18)`);
  /* pas de coffre rectangulaire : un socle ajouré et quatre colonnes */
  const shape = "M34 6H226Q240 6 246 18L256 34H344Q356 34 356 46V262Q356 274 344 274H262Q252 274 248 266L238 252H120L108 268Q104 274 94 274H16Q4 274 4 262V36Q4 6 34 6Z";
  return svg(`<defs><linearGradient id="cs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a3c41"/><stop offset=".5" stop-color="#1a1b1e"/><stop offset="1" stop-color="#26282b"/></linearGradient><filter id="cn"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="4"/><feColorMatrix values="${WB}"/><feComposite in2="SourceGraphic" operator="in"/></filter><filter id="cb"><feGaussianBlur stdDeviation="6"/></filter></defs><path d="${shape}" transform="translate(0 8)" fill="#000" fill-opacity=".7" filter="url(#cb)"/><path d="${shape}" transform="translate(0 4.5)" fill="#5a2e1c"/><path d="${shape}" transform="translate(0 3)" fill="#08090a"/><path d="${shape}" fill="url(#cs)"/><path d="${shape}" fill="#fff" filter="url(#cn)" opacity=".13"/><path d="${shape}" fill="none" stroke="#fff" stroke-opacity=".26" stroke-width=".8"/>`) +
    pod(300, 62, 34) + o(300, 62, 31, `box-shadow:inset 0 0 0 ${u(1)} #b0694a,inset 0 0 0 ${u(1.4)} rgba(0,0,0,.6)`) + platter(COPPER, {step: 97, mat: "#0b0a0a", extra: ring(60, 109.6, (x, y, a) => b(x - 2.2, y - .5, 4.4, 1, `background:rgba(40,14,6,.7);transform:rotate(${a + 3}deg)`)) + o(130, 140, 105.5, `box-shadow:0 0 0 ${u(.5)} rgba(40,14,6,.6),0 0 0 ${u(.9)} rgba(255,226,205,.5)`)}) +
    brand(12, 13, "#e7c3ae", 7.6) + push(24, 246, 13.6, CP) + o(24, 246, 11.6, `box-shadow:inset 0 0 0 ${u(.4)} rgba(60,20,8,.6)`) + t(24, 246, "START<br>STOP", "#1d0903", 4.6, 40) + push(52, 254, 6.8, P, "33", "#f3e6dd", 4.8) + push(72, 259, 6.8, P, "45", "#f3e6dd", 4.8) + led(48, 243.4) + led(69, 248.6, 1.5, 0) +
    knob(21, 46, 10, COPPER, 0, "#2b1007") + t(21, 61.6, "POWER", ink) + arm("p4") + rest(DARK, "#000") + lever(317, 124, STEEL, "#bd6f4b") + t(317, 142, "CUE", ink) + knob(341, 112, 6.6, COPPER, 30, "#2b1007") + t(338, 127, "ANTI-SKATE", ink, 3.8) + fader(341, 164, 92, "#000", COPPER.replace("24deg", "80deg"), "#2b1007", ink) + led(355, 210) + lamp(268, 257, DARK); }},

{id: "ligne", nom: "Ligne pure", esprit: "façon Bang & Olufsen Beogram 4000c", art: () => {
  const ink = "rgba(48,44,36,.8)", W = "rgba(240,236,226,.82)", A = "linear-gradient(140deg,#dcd6c8,#bfb8a8 50%,#d2ccbd 75%,#aaa392)";
  const touch = (y, h, s, on) => b(304, y, 48, h, `border-top:${u(.4)} solid rgba(255,255,255,.2)`) + t(309, y + h / 2, s, W, 4.5, 44, "left") + led(346.5, y + h / 2, 1.4, on);
  return b(2, 4, 356, 272, `border-radius:${u(4)};background:linear-gradient(180deg,#6d4526,#3b2212);box-shadow:0 ${u(9)} ${u(20)} rgba(0,0,0,.7)`) + b(2, 2, 356, 270, `border-radius:${u(4)};overflow:hidden;background:linear-gradient(100deg,#8a5a34,#6b4224 40%,#94633b 70%,#5c371d)`, `<i style="left:0;top:0;width:${u(360)};height:${u(280)}">${grain("wa", ".006 .5", 3, BW, .3, 6)}</i>`) +
    b(9, 9, 342, 256, `background:${A};box-shadow:0 0 0 ${u(.8)} rgba(0,0,0,.6),inset 0 ${u(.6)} 0 rgba(255,255,255,.7);overflow:hidden`, `<i style="left:0;top:0;width:${u(360)};height:${u(280)}">${grain("wb", ".004 1.6", 2, BW, .1, 5)}</i>`) +
    b(256, 9, .6, 256, "background:rgba(0,0,0,.4)") + brand(15, 14, "#3a352b", 7.6) + platter(CHAMP, {step: 40, mat: "#b7b0a0", gap: "#4b463b", extra: ring(24, 80, (x, y, a) => b(x - 31, y - 1.5, 62, 3, `background:#111112;border-radius:${u(1.5)};transform:rotate(${a + 7.5}deg);box-shadow:0 ${u(.4)} 0 rgba(255,255,255,.5)`))}) +
    o(130, 140, 95, "background:#0b0b0c") + arm("p5") + rest(STEEL) + lever(317, 114, STEEL, "#111") + t(331, 117, "CUE", ink, 4.2, 20) +
    b(303, 146, 45, 112, `background:linear-gradient(150deg,#26272a,#08080a 40%,#101113);box-shadow:0 0 0 ${u(.7)} rgba(0,0,0,.7),inset 0 ${u(.5)} 0 rgba(255,255,255,.35)`) + "" +
    ["POWER", "START·STOP", "33", "45", "LAMP"].map((s, i) => { const y = 147 + i * 13.4; return (i ? b(306, y, 39, .4, "background:rgba(255,255,255,.2)") : "") + t(307, y + 6.9, s, W, 4.3, 34, "left") + led(343, y + 6.9, 1.3, i < 3); }).join("") +
    b(306, 214, 39, .4, "background:rgba(255,255,255,.2)") + t(325, 221, "PITCH", W, 4.2, 34) + b(308, 230, 35, 1, "background:rgba(255,255,255,.35)") + b(324, 226, 3, 9, `background:${LED}`) + b(306, 241, 39, .4, "background:rgba(255,255,255,.2)") + t(307, 249.6, "SKATE  2", W, 4.2, 34, "left") + led(343, 249.6, 1.3); }},

{id: "ardoise", nom: "Ardoise et émail", esprit: "façon Garrard 301 sur ardoise", art: () => {
  const ink = "rgba(35,34,30,.82)", INK2 = "rgba(236,234,228,.72)", E = "linear-gradient(150deg,#f3efe4,#dcd6c6 50%,#ece7da 72%,#c9c2b0)", BK = "radial-gradient(circle at 36% 30%,#55575b,#17181a 55%,#0a0a0b)";
  return b(2, 4, 356, 272, `border-radius:${u(3)};background:linear-gradient(180deg,#08090a,#7b8289 14%,#4a5056 40%,#2c3034) bottom/100% ${u(15)} no-repeat,#0b0c0d;box-shadow:0 ${u(9)} ${u(20)} rgba(0,0,0,.7)`) + b(2, 2, 356, 259, `border-radius:${u(3)};overflow:hidden;background:#34383d`, `<i style="left:0;top:0;width:${u(360)};height:${u(280)};filter:brightness(.6) contrast(1.05)">${relief("sa", ".022 .03", 5, 2.6, "#8b939a", 21)}${grain("sb", ".5", 3, BW, .22, 12)}</i>`) + b(2, 2, 356, 259, `border-radius:${u(3)};box-shadow:inset 0 ${u(.8)} 0 rgba(255,255,255,.35),inset 0 ${u(-.8)} 0 rgba(0,0,0,.6)`) +
    b(8, 18, 236, 237, `border-radius:${u(18)};background:${E};box-shadow:0 ${u(2)} ${u(4)} rgba(0,0,0,.7),inset 0 ${u(.8)} 0 #fff,inset 0 ${u(-1)} ${u(1.4)} rgba(0,0,0,.35)`) + [[226, 32], [230, 243]].map(([x, y], i) => o(x, y, 3, `background:${STEEL};${lift(.5)}`, `<i style="left:15%;right:15%;top:44%;height:12%;background:#222;transform:rotate(${i * 50}deg)"></i>`)).join("") +
    platter(STEEL, {r: 110, step: 98, mat: "repeating-radial-gradient(circle,#0c0c0d 0 1.4%,#1a1b1c 1.4% 2.8%)", extra: dots(106.5, "#1a1a1b", "1.5 2.68", 2.4) + dots(102.6, "#1a1a1b", "1.1 2.48", 1.8)}) +
    knob(27, 229, 11, BK, 28) + t(28, 246.4, "START · STOP", ink, 3.6) + push(56, 243, 5.6, BK, "33", "#fff", 4) + push(72, 247.4, 5.6, BK, "45", "#fff", 4) + led(53, 234) + led(70, 238.6, 1.4, 0) +
    knob(23, 44, 8, BK) + t(23, 57.4, "POWER", ink, 3.6) + brand(252, 11.5, INK2, 7) + arm("p6") + rest(STEEL) + lever(317, 122, STEEL, "#dcd6c6") + t(317, 140, "CUE", INK2) + knob(340, 104, 6.6, BK, 30) + t(338, 119, "ANTI-SKATE", INK2, 3.8) + fader(341, 158, 88, "#050506", E, "#222", INK2) + led(355, 202) + lamp(270, 244, STEEL); }},
];

/* ---------- 2e planche (24/12, « Fais style Audio-Technica ») : l'esprit de six vraies platines, sans marque ni logo ---------- */
const RUB = "repeating-radial-gradient(circle,#0b0b0c 0 1.5%,#19191b 1.5% 3%)", BTN = "linear-gradient(160deg,#4d5055,#1b1c1e)", SIL = "linear-gradient(160deg,#fbfbfc,#a5a8ad 45%,#dfe1e3 62%,#84878c)";
const strobe = (r, col) => dots(r, col, "1.35 2.85", 2.2) + dots(r - 4, col, "1 2.6", 1.4);
/** commandes communes ; m = métal des boutons, tx = encre des boutons, ink = encre du châssis */
const right = ({m, ink, tip, cap, line = LED, slot = "#050506", kb = STEEL, y = 160, h = 90, lx = 355, ly = y + h / 2}) => lever(317, 122, STEEL, tip) + t(317, 140, "CUE", ink) + knob(340, 104, 6.4, kb, 30) + t(338, 119, "ANTI-SKATE", ink, 3.8) + fader(341, y, h, slot, cap, line, ink) + led(lx, ly) + lamp(268, 247, m);
const dj = (top, front, noise, ink, m, tx, dot, name) => body(top, front, noise, 9, 13) + brand(12, 9, name, 9) +
  platter(STEEL, {step: 99, mat: RUB, extra: o(130, 140, 109.4, `background:${dot === "#fff" ? "linear-gradient(135deg,#2a2b2e,#111213)" : "linear-gradient(135deg,#f2f3f4,#b9bcc1)"}`) + strobe(107.6, dot)}) +
  key(9, 226, 31, 27, m, "START<br>STOP", tx, 4.8, 2) + key(45, 241, 16, 12, m, "33", tx, 5, 2) + key(65, 246, 16, 12, m, "45", tx, 5, 2) + led(53, 236.4) + led(73, 241.6, 1.5, 0) +
  o(21, 46, 13, "background:rgba(0,0,0,.35)") + knob(21, 46, 10.6, m === SIL ? STEEL : DARK) + t(21, 63.6, "POWER", ink);

export const AUDIO = [
{id: "nuit", nom: "Noir total", esprit: "façon AT-LP7X", art: () => {
  const ink = "rgba(235,235,238,.66)";
  return body("linear-gradient(150deg,#313337,#1c1d1f 40%,#161718 70%,#232427)", "linear-gradient(180deg,#060607,#54575c 12%,#26282b 30%,#141516 78%,#2e3033)", grain("na", "1.1", 2, WB, .1) + grain("nb", "1.1", 2, BW, .22, 9), 15, 17) + brand(17, 11, "#e4e4e7", 8.6) +
    platter(spun("#101113", "#2a2c2f", "#7b7f85"), {step: 100, mat: "#0a0a0b", extra: o(130, 140, 108.6, `box-shadow:0 0 0 ${u(.5)} rgba(0,0,0,.8),0 0 0 ${u(.9)} rgba(255,255,255,.22)`)}) +
    push(24, 232, 13, BTN) + o(24, 232, 10.8, `box-shadow:inset 0 0 0 ${u(.4)} rgba(255,255,255,.2)`) + t(24, 232, "START<br>STOP", "#f4f4f5", 4.4, 40) + push(50, 243, 6.4, BTN, "33", "#f4f4f5", 4.8) + push(68, 248.6, 6.4, BTN, "45", "#f4f4f5", 4.8) + led(46, 232.8) + led(64, 238.6, 1.5, 0) +
    knob(23, 48, 10, DARK) + t(23, 63.6, "POWER", ink) + arm("a1") + rest(DARK, "#000") + right({m: DARK, ink, tip: "#050506", cap: BTN, kb: DARK, y: 156, h: 88}); }},

{id: "cristal", nom: "Cristal", esprit: "façon AT-LP2022, transparente", art: () => {
  const ink = "rgba(240,244,248,.8)", G = "linear-gradient(135deg,rgba(226,236,244,.34),rgba(190,204,216,.13) 30%,rgba(206,220,232,.22) 55%,rgba(180,196,210,.1) 75%,rgba(230,240,248,.3))";
  const foot = (x, y) => o(x, y + 1.5, 13.4, "background:rgba(0,0,0,.5)") + o(x, y, 11.5, `background:${STEEL};box-shadow:inset 0 0 0 ${u(.5)} rgba(255,255,255,.6),inset 0 0 0 ${u(2.6)} rgba(0,0,0,.22)`) + o(x, y, 4, `background:#1b1c1e;box-shadow:0 0 0 ${u(.4)} rgba(255,255,255,.5)`);
  return b(2, 4, 356, 272, `border-radius:${u(9)};background:linear-gradient(180deg,rgba(210,224,236,.5),rgba(150,168,184,.35) 94%,rgba(240,248,255,.95) 96%,rgba(170,188,204,.6));box-shadow:0 ${u(9)} ${u(20)} rgba(0,0,0,.7)`) + b(2, 2, 356, 259, `border-radius:${u(9)};background:#17191c`) + b(2, 2, 356, 259, `border-radius:${u(9)};background:${G}`) +
    svg(`<path d="M3 236L120 2h44L34 260H3z" fill="#fff" opacity=".07"/><path d="M211 260L340 2h14L226 260z" fill="#fff" opacity=".08"/>`) +
    /* ce qu'on voit à travers : moteur, courroie, circuit, câble */
    b(250, 172, 62, 48, `background:linear-gradient(150deg,#2b2e33,#0f1012);border-radius:${u(3)};box-shadow:0 ${u(2)} ${u(4)} rgba(0,0,0,.6),inset 0 0 0 ${u(.4)} rgba(255,255,255,.3)`) + [[254, 176], [308, 176], [254, 216], [308, 216]].map(([x, y]) => o(x, y, 1.6, `background:${STEEL}`)).join("") +
    svg(`<g fill="none" stroke-linecap="round"><path d="M262 188h16v9h20M262 204h10v6h28M284 182v8h14" stroke="#c9a46a" stroke-width=".7" opacity=".85"/><path d="M290 92C280 116 262 138 268 172" stroke="#0a0a0b" stroke-width="3"/><path d="M290 92C280 116 262 138 268 172" stroke="#5b5f66" stroke-width=".6"/></g><circle cx="288" cy="203" r="2.2" fill="#0a0a0b" stroke="#888" stroke-width=".4"/><rect x="263" y="191" width="8" height="8" fill="#08080a" stroke="#777" stroke-width=".4"/>`) +
    b(3, 3, 354, 257, `border-radius:${u(8)};box-shadow:inset 0 0 0 ${u(.8)} rgba(245,250,255,.75),inset 0 0 0 ${u(2.6)} rgba(200,216,230,.16),inset 0 0 ${u(10)} rgba(220,236,250,.22)`) +
    foot(18, 18) + foot(342, 18) + foot(18, 246) + brand(36, 9, "#f4f7fa", 8.6) +
    o(130, 143, 116, `background:rgba(0,0,0,.4);filter:blur(${u(3)})`) + o(130, 140, 113, `background:conic-gradient(from 30deg,rgba(190,206,220,.5),rgba(245,250,255,.95) 8%,rgba(190,206,220,.45) 18%,rgba(150,168,184,.4) 34%,rgba(225,238,248,.8) 50%,rgba(250,253,255,.98) 58%,rgba(190,206,220,.45) 68%,rgba(150,168,184,.4) 84%,rgba(190,206,220,.5));box-shadow:inset 0 0 0 ${u(.7)} #fff,inset 0 0 0 ${u(3)} rgba(40,48,56,.28),inset 0 0 0 ${u(3.5)} rgba(255,255,255,.55)`) + o(130, 140, 108, `box-shadow:0 0 0 ${u(1.1)} rgba(12,13,14,.75)`) + o(130, 140, 97, "background:rgba(8,9,10,.75)") +
    push(28, 219, 11.6, SIL) + t(28, 219, "START<br>STOP", "#0c0d0f", 4.2, 40) + push(46, 241, 6.2, SIL, "33", "#0c0d0f", 4.6) + push(63.6, 249, 6.2, SIL, "45", "#0c0d0f", 4.6) + led(39.6, 249.6) + led(56, 255.6, 1.5, 0) +
    knob(22, 54, 8.6, STEEL) + t(22, 68, "POWER", ink) + arm("a2") + rest(STEEL) + lever(317, 122, STEEL, "#17181a") + t(317, 140, "CUE", ink) + knob(340, 104, 6.4, STEEL, 30) + t(338, 119, "ANTI-SKATE", ink, 3.8) + fader(341, 158, 90, "rgba(5,6,7,.9)", SIL, "#111", ink) + led(355, 203) + lamp(268, 244, STEEL); }},

{id: "dj", nom: "DJ noire", esprit: "façon AT-LP120X", art: () => dj("linear-gradient(150deg,#3b3d41,#232427 45%,#1a1b1d 75%,#2b2c2f)", "linear-gradient(180deg,#060607,#4b4e53 14%,#232528 45%,#101112)", grain("da", "1.2", 2, WB, .16), "rgba(238,238,240,.72)", BTN, "#f4f4f5", "#fff", "#e4e4e7") + arm("a3") + rest(STEEL) + right({m: STEEL, ink: "rgba(238,238,240,.72)", tip: "#050506", cap: SIL, line: "#111"})},

{id: "djargent", nom: "DJ argent", esprit: "façon AT-LP120X argentée", art: () => dj("linear-gradient(150deg,#d9dbde,#b2b5ba 45%,#c4c7cb 70%,#989ba1)", "linear-gradient(180deg,#0b0c0d,#4a4d52 14%,#232528 45%,#101112)", grain("ea", "1.2", 2, WB, .3) + grain("eb", "1.2", 2, BW, .1, 8), "rgba(24,25,28,.82)", SIL, "#111214", "#141416", "#1a1b1d") + arm("a4") + rest(STEEL) + right({m: STEEL, ink: "rgba(24,25,28,.82)", tip: "#111", cap: SIL, line: "#111", slot: "#0b0b0c"})},

{id: "palissandre", nom: "Palissandre", esprit: "façon AT-LPW50", art: () => {
  const ink = "rgba(255,236,222,.76)";
  return body("linear-gradient(100deg,#6a2c1c,#4a1a11 35%,#77331f 62%,#451710)", "linear-gradient(180deg,#120503,#8a4029 13%,#54200f 45%,#2c0e07)", `<i style="left:0;top:0;width:${u(360)};height:${u(280)};mix-blend-mode:multiply">${grain("pa", ".0045 .22", 4, "0 0 0 0 .07  0 0 0 0 .01  0 0 0 0 0  5 0 0 0 -2.1", .95, 11)}</i>` + grain("pb", ".006 1.1", 3, "0 0 0 0 .05  0 0 0 0 .01  0 0 0 0 0  3.4 0 0 0 -1.5", .6, 4) + `<i style="left:0;top:0;width:${u(360)};height:${u(280)};background:linear-gradient(125deg,rgba(255,220,190,.2),rgba(255,220,190,0) 34%,rgba(255,220,190,.1) 60%,rgba(0,0,0,.16))"></i>`, 4, 15) + brand(12, 9, "#ffe9dc", 9) +
    platter(STEEL, {step: 103, mat: RUB}) + push(24, 233, 13.4, SIL) + o(24, 233, 11.2, `box-shadow:inset 0 0 0 ${u(.4)} rgba(0,0,0,.35)`) + t(24, 233, "START<br>STOP", "#0c0d0f", 4.5, 40) + push(50, 244, 6.4, SIL, "33", "#0c0d0f", 4.8) + push(68, 249.8, 6.4, SIL, "45", "#0c0d0f", 4.8) + led(46, 233.6) + led(64, 239.6, 1.5, 0) +
    knob(21, 46, 10.4, STEEL) + t(21, 62.4, "POWER", ink) + arm("a5") + rest(STEEL) + right({m: STEEL, ink, tip: "#1a0805", cap: SIL, line: "#111", y: 158}); }},

{id: "halo", nom: "Halo", esprit: "façon Hotaru, plateau lumineux", art: () => {
  const ink = "rgba(240,238,236,.7)";
  return body("radial-gradient(circle at 36% 51%,#5a2a10 0 42%,#2a1810 52%,#151516 68%,#101011)", "linear-gradient(180deg,#060607,#4a4540 13%,#1f1e1e 45%,#0e0e0f)", grain("ha", "1.1", 2, WB, .08), 24, 15) + brand(24, 11, "#f1ece8", 8) +
    o(130, 140, 121, `background:rgba(255,107,31,.55);filter:blur(${u(8)})`) + o(130, 140, 115.4, `background:radial-gradient(circle,#ff6b1f 0 80%,#ff7d36 86%,#ffc49c 92%,#ff8a48 96%,#e2520c 100%);box-shadow:inset 0 0 0 ${u(.6)} rgba(255,240,228,.85),0 0 ${u(5)} rgba(255,107,31,.8)`) + o(130, 140, 106, `box-shadow:0 0 0 ${u(.5)} rgba(255,240,228,.6)`) + o(130, 140, 98.6, `background:rgba(60,18,2,.65);filter:blur(${u(1.4)})`) + o(130, 140, 97, "background:#0b0b0c") +
    push(27, 236, 12.4, BTN) + t(27, 236, "START<br>STOP", "#f4f4f5", 4.3, 40) + push(51, 246, 6.2, BTN, "33", "#f4f4f5", 4.7) + push(68.4, 250.4, 6.2, BTN, "45", "#f4f4f5", 4.7) + led(43.8, 253.4) + led(60, 257, 1.5, 0) +
    knob(26, 47, 9, DARK) + t(26, 61.4, "POWER", ink) + arm("a6") + rest(DARK, "#000") + right({m: DARK, ink, tip: "#050506", cap: BTN, kb: DARK, y: 154, h: 86}); }},
];

/* ---------- 3e planche (24/12, « façon Rega Planar, différents modèles ») : châssis fin, plateau en verre, barrette percée ; ni marque ni logo ---------- */
/** plateau en verre : la tranche verte prend la lumière, on voit le châssis au travers ; f = verre fumé, k = nombre d'épaisseurs */
const glass = ({felt = "#101011", f = 0, k = 1, r = 105} = {}) => o(130, 144, 116, `background:rgba(0,0,0,.5);filter:blur(${u(3.4)})`) +
  Array.from({length: k}, (_, i) => o(130, 140 + (k - i) * 1.5, 113, `background:${f ? "linear-gradient(180deg,#22302e,#5c8a80)" : "linear-gradient(180deg,#2f6a5d,#9df0dc 92%)"};box-shadow:inset 0 0 0 ${u(.4)} rgba(220,255,246,.75)`)).join("") +
  o(130, 140, 113, `background:${f ? "#1d2224" : "#6f9c93"}`) + o(130, 140, 113, `background:conic-gradient(from 28deg,rgba(214,240,234,${f ? .1 : .3}),rgba(255,255,255,${f ? .62 : .95}) 7%,rgba(200,236,228,${f ? .12 : .35}) 16%,rgba(60,110,100,.35) 34%,rgba(226,250,244,${f ? .3 : .7}) 50%,rgba(255,255,255,${f ? .7 : .98}) 57%,rgba(200,236,228,${f ? .12 : .35}) 67%,rgba(60,110,100,.35) 85%,rgba(214,240,234,${f ? .1 : .3}));box-shadow:inset 0 0 0 ${u(.7)} rgba(236,255,250,.95),inset 0 0 0 ${u(2.4)} rgba(20,70,60,.28)`) +
  o(130, 140.8, r + .6, "background:rgba(0,0,0,.6)") + o(130, 140, r, `background:${felt};overflow:hidden;box-shadow:inset 0 0 0 ${u(.5)} rgba(255,255,255,.1)`) + svg(`<filter id="ft${k}${f}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="7"/><feColorMatrix values="${WB}"/><feComposite in2="SourceGraphic" operator="in"/></filter><circle cx="130" cy="140" r="${r}" fill="#fff" filter="url(#ft${k}${f})" opacity=".16"/>`);
/** barrette percée entre l'axe du disque et le bras */
let bn = 0;
const brace = (a, c, hole) => { const id = "br" + (++bn); return svg(`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${a}"/></linearGradient></defs><g transform="translate(300 62) rotate(155.4)"><path d="M-6 -21H20L34 -13H190V13H34L20 21H-6A21 21 0 0 1 -6 -21Z" transform="translate(-1.2 -2.6)" fill="#000" fill-opacity=".45"/><path fill-rule="evenodd" d="M-6 -21H20L34 -13H190V13H34L20 21H-6A21 21 0 0 1 -6 -21ZM35 0a7.6 7.6 0 1 0 15.2 0a7.6 7.6 0 1 0 -15.2 0ZM55.4 0a7.6 7.6 0 1 0 15.2 0a7.6 7.6 0 1 0 -15.2 0Z" fill="url(#${id})" stroke="#fff" stroke-opacity=".5" stroke-width=".5"/><g fill="none" stroke="#000" stroke-opacity=".55" stroke-width=".9"><circle cx="42.6" r="7.9"/><circle cx="63" r="7.9"/></g>${hole ? `<g fill="${hole}"><circle cx="42.6" r="7.6"/><circle cx="63" r="7.6"/></g>` : ""}</g>`); };
/** châssis fin : une planche */
const slab = (top, front, inner = "", r = 3.5) => body(top, front, inner, r, 9);
/** boutons de gauche : petits, ton sur ton */
const left = (m, tx, ink, name, kb = STEEL) => brand(12, 9, name, 8.4) + knob(21, 45, 8.6, kb) + t(21, 58.6, "POWER", ink) + push(23, 240, 11.6, m) + t(23, 240, "START<br>STOP", tx, 4.1, 40) + push(47, 250, 6.2, m, "33", tx, 4.7) + push(65, 255.4, 6.2, m, "45", tx, 4.7) + led(43.4, 240) + led(61, 246, 1.4, 0);
/** châssis squelette : seules les branches utiles, évidées */
const SKEL = "M8 36Q8 18 26 18H74L104 34H232L252 14Q258 8 268 8H338Q354 8 354 24V250Q354 266 338 266H262Q252 266 246 258L232 240H112L94 262Q89 268 80 268H24Q8 268 8 252V226Q8 220 12 214L30 188V92L12 66Q8 60 8 54ZM246 158Q240 172 240 186L252 222Q255 230 264 230H300Q310 230 310 220V164Q310 154 300 152L262 145Q251 144 246 158Z";
const skeleton = (a, c, edge, noise) => { const id = "sk" + (++bn); return svg(`<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${a}"/></linearGradient><filter id="${id}b"><feGaussianBlur stdDeviation="6"/></filter><filter id="${id}n"><feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="2" seed="5"/><feColorMatrix values="${WB}"/><feComposite in2="SourceGraphic" operator="in"/></filter></defs><g fill-rule="evenodd"><path d="${SKEL}" transform="translate(0 9)" filter="url(#${id}b)" fill-opacity=".75"/><path d="${SKEL}" transform="translate(0 6)" fill="#050506"/><path d="${SKEL}" transform="translate(0 4.6)" fill="${edge}"/><path d="${SKEL}" transform="translate(0 2)" fill="#0a0a0b"/><path d="${SKEL}" fill="url(#${id})"/><path d="${SKEL}" fill="#fff" filter="url(#${id}n)" opacity="${noise}"/></g><path d="${SKEL}" fill="none" stroke="${edge}" stroke-width="1.3"/>`); };
const skelLeft = (m, tx, ink, name, kb) => brand(17, 22.4, name, 7) + knob(24, 48, 8.4, kb) + t(24, 61.2, "POWER", ink) + push(25, 239, 11.6, m) + t(25, 239, "START<br>STOP", tx, 4.1, 40) + push(49, 249, 6.2, m, "33", tx, 4.7) + push(67, 254.4, 6.2, m, "45", tx, 4.7) + led(45.4, 239) + led(63, 245, 1.4, 0);

export const REGA = [
{id: "p3noir", nom: "Verre et laque noire", esprit: "façon Planar 3", art: () => { const ink = "rgba(238,238,240,.72)";
  return slab("linear-gradient(150deg,#34363a,#121315 32%,#08080a 64%,#1f2023)", "linear-gradient(180deg,#050506,#7d8086 16%,#2a2c2f 34%,#121314)", svg(`<path d="M-30 280L70 0h60L30 280z" fill="#fff" opacity=".09"/><path d="M206 280L306 0h22L228 280z" fill="#fff" opacity=".08"/>`)) +
    brace("#8b8e93", "#eceded", "#0b0b0c") + left(BTN, "#f4f4f5", ink, "#e4e4e7") + glass() + arm("r1") + rest(STEEL) + right({m: STEEL, ink, tip: "#050506", cap: BTN, y: 160, h: 90}); }},

{id: "p3blanc", nom: "Verre et laque blanche", esprit: "façon Planar 3 blanche", art: () => { const ink = "rgba(28,29,32,.8)";
  return slab("linear-gradient(150deg,#ffffff,#e9eaec 40%,#f6f7f8 66%,#d6d8dc)", "linear-gradient(180deg,#6d7076,#fff 18%,#d3d5d9 50%,#a9acb1)", svg(`<path d="M-30 280L70 0h60L30 280z" fill="#fff" opacity=".6"/>`)) +
    brace("#7d8086", "#f4f5f6", "#c9cbcf") + left(SIL, "#0c0d0f", ink, "#1a1b1d") + glass({felt: "#1a1a1c"}) + arm("r2") + rest(STEEL) + right({m: STEEL, ink, tip: "#111", cap: SIL, line: "#111", slot: "#17181a", y: 160, h: 90}); }},

{id: "p3rs", nom: "Aluminium brossé sombre", esprit: "façon Planar 3 RS", art: () => { const ink = "rgba(244,244,246,.8)";
  return slab("linear-gradient(140deg,#7b7e83,#54575c 38%,#6a6d72 62%,#43464a)", "linear-gradient(180deg,#08090a,#8f9297 14%,#1b1c1e 24%,#0d0d0e)", grain("rs1", ".003 1.6", 2, WB, .2) + grain("rs2", ".003 1.6", 2, BW, .26, 9)) +
    brace("#9a9da2", "#fafafa", "#26282b") + left(BTN, "#f4f4f5", ink, "#fafafa") + glass() + arm("r3") + rest(STEEL) + right({m: STEEL, ink, tip: "#0c0d0e", cap: BTN, y: 160, h: 90}); }},

{id: "p6", nom: "Gris mat, verre fumé", esprit: "façon Planar 6", art: () => { const ink = "rgba(240,240,242,.72)";
  return slab("linear-gradient(150deg,#4b4e53,#393b3f 45%,#303236 75%,#43464a)", "linear-gradient(180deg,#0a0a0b,#7a7d83 16%,#33353a 36%,#1a1b1d)", grain("p61", "1.2", 2, WB, .1) + grain("p62", "1.2", 2, BW, .16, 8)) +
    brace("#8d9095", "#ffffff", "#232529") + left(SIL, "#0c0d0f", ink, "#ececee") + glass({f: 1, k: 2}) + arm("r4") + rest(STEEL) + right({m: STEEL, ink, tip: "#111", cap: SIL, line: "#111", y: 160, h: 90}); }},

{id: "p8", nom: "Squelette et triple verre", esprit: "façon Planar 8", art: () => { const ink = "rgba(240,240,242,.74)";
  return skeleton("#34363a", "#17181a", "#e8eaec", .1) + brace("#8d9095", "#ffffff", "") + skelLeft(BTN, "#f4f4f5", ink, "#f1f1f3", DARK) + glass({k: 3}) + arm("r5") + rest(STEEL) + right({m: DARK, ink, tip: "#050506", cap: BTN, kb: DARK, y: 162, h: 88, lx: 341, ly: 155}); }},

{id: "p10", nom: "Squelette et céramique", esprit: "façon Planar 10 et Naia", art: () => { const ink = "rgba(240,240,242,.74)";
  return skeleton("#2b2d30", "#111214", "#a9adb3", .16) + brace("#8d9095", "#ffffff", "") + skelLeft(SIL, "#0c0d0f", ink, "#f1f1f3", STEEL) +
    o(130, 145, 117, `background:rgba(0,0,0,.55);filter:blur(${u(3.6)})`) + o(130, 143.6, 113, "background:linear-gradient(180deg,#77797d,#b9bbbf 92%)") + o(130, 140, 113, `background:linear-gradient(145deg,#ffffff,#eceae6 45%,#f8f7f5 62%,#cfcdc9);box-shadow:inset 0 0 0 ${u(.7)} #fff,inset 0 0 0 ${u(2.6)} rgba(0,0,0,.05)`) + o(130, 140, 105.4, `box-shadow:0 0 0 ${u(.5)} rgba(0,0,0,.2),0 ${u(.9)} 0 rgba(255,255,255,.9)`) + o(130, 141, 95.6, `background:rgba(0,0,0,.4);filter:blur(${u(1)})`) +
    arm("r6") + rest(STEEL) + right({m: STEEL, ink, tip: "#0c0d0e", cap: SIL, line: "#111", y: 162, h: 88, lx: 341, ly: 155}); }},
];
