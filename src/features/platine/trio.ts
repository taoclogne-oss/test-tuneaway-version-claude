/* =====================================================================
   TROIS PLATINES D'APRÈS LES PHOTOS DE TAO (24/12), vues de dessus, en SVG ; aucune marque, seulement TUNEAWAY.
   · auto   = Automatique : noire et fine, bras noir droit, petite plaque avec LIFT, 33/45 et START/STOP sur le bord ;
   · mix    = Console : argentée, tour de bras en métal tourné, six boutons noirs, trois touches, petit écran ;
   · retro  = Rétro : cadre épais, plaque noire encastrée, quatre rangées de points, bras argenté dans son étrier blanc.
   Le châssis suit la finition choisie ; les pièces techniques gardent leur couleur. Repère de belt.ts : axe du disque (130,140).
   Commandes : zones à toucher dans HITS (repère du dessin), comportement dans controls.ts.
   ===================================================================== */
import {AL, BK, E, f, finish, frame, fxDefs, lg, star} from "./belt";
import {GAUGE, type PanelModel} from "./models";

const box = (x: number, y: number, w: number, h: number, r: number) => `M${x + r} ${y}H${x + w - r}q${r} 0 ${r} ${r}V${y + h - r}q0 ${r} ${-r} ${r}H${x + r}q${-r} 0 ${-r} ${-r}V${y + r}q0 ${-r} ${r} ${-r}Z`;
type Box = [number, number, number, number];
const txt = (x: number, y: number, s: string, a = "middle", c = "tt-lbl") => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
const white = (x: number, y: number, s: string, a = "middle") => txt(x, y, s, a, "tt-lbl tt-wl");
const defs = (u: string, [x, y, w, h]: Box, r: number) => `<defs>${lg(u + "bk", BK)}${lg(u + "al", AL)}${lg(u + "bkh", BK, "x2='0' y2='1'")}${lg(u + "alh", AL, "x2='0' y2='1'")}
${lg(u + "pl", [[0, "#2a2b2e"], [.5, "#1c1d1f"], [1, "#141516"]], "x2='.7' y2='1'")}${lg(u + "kn", [[0, "#4b4d52"], [.35, "#1d1e21"], [1, "#050506"]], "x2='.8' y2='1'")}<radialGradient id="${u}ds"><stop offset=".88" stop-opacity=".5"/><stop offset="1" stop-opacity="0"/></radialGradient>
<clipPath id="${u}sh"><path d="${box(x, y, w, h, r)}"/></clipPath>${fxDefs(u)}</defs>`;
/** châssis : tranche avant sombre + dessus dans la finition choisie */
const body = (u: string, b: Box, r: number) => `<path class="tt-lip" d="${box(b[0], b[1] + 4.6, b[2], b[3], r)}"/>${finish(u, box(...b, r), "", .8, b)}`;
const shadow = (u: string, r: number) => `<circle cx="132" cy="147" r="${r}" fill="url(#${u}ds)"/>`;
const rows = (rs: number[], w: number, dash: number, gap: number, cls = "tt-dots") => rs.map((r, i) => `<circle class="${cls}" cx="130" cy="140" r="${r}" stroke-width="${w}" stroke-dasharray="${dash} ${gap}" transform="rotate(${i % 2 ? f(90 * (dash + gap) / (Math.PI * r)) : 0} 130 140)"/>`).join("");
const screw = (x: number, y: number, r = 2.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#0c0c0d" stroke="#6c6f75" stroke-width=".7"/><path d="M${x - r * .5} ${y}h${r}" stroke="#8d9096" stroke-width=".7"/>`;
/** vis de cellule, cerclée de blanc */
const ring = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="1.9" fill="#0b0b0c" stroke="#e8eaed" stroke-width=".8"/><circle cx="${x}" cy="${y}" r=".6" fill="#8f9399"/>`;
const armWrap = (m: PanelModel, sh: string, art: string, under = "") => { const [x, y] = GAUGE[m].pivot; return frame(m, "rg-arm", `<g transform="translate(${x} ${y})">${under}<g class="tt-armshadow"><g transform="translate(5 6)" style="fill:var(--tt-armshadow);stroke:none"><path d="${sh}"/></g></g><g class="rg-lift">${art}</g></g>`); };
const ctl = (m: PanelModel, s: string) => frame(m, "rg-ctl", s);

/* ---------- AUTOMATIQUE ---------- */
const A: Box = [-10.5, -4.7, 366, 293];
const autoBase = (u: string) => defs(u, A, 1.6) + body(u, A, 1.6) + [16, 306].map(x => `<rect x="${x}" y="1.5" width="30" height="8.5" rx="1" fill="#101113" stroke="#44474c" stroke-width=".5"/><path d="M${x + 9} 8V4.6h11V8" fill="none" stroke="#000" stroke-width="1.8"/><path d="M${x + 9} 8.6h11" stroke="#fff" stroke-opacity=".12" stroke-width=".6"/>`).join("") +
  txt(-2, 280.5, "TUNEAWAY", "start", "tt-brand") +
  /* plaque des commandes : une marche d'ombre, puis le bord clair */
  `<rect x="234" y="34" width="105" height="240" rx="1" fill="#000" fill-opacity=".5"/><rect x="232" y="30" width="104" height="240" rx="1" fill="url(#${u}pl)"/><path d="M232.4 269.6H335.6V30.4" fill="none" stroke="#000" stroke-width="1.2"/><path d="M335 30.4H232.4V269" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width=".7"/><path d="M334.4 31V268.6" stroke="#fff" stroke-opacity=".13" stroke-width=".6"/><path d="M232 252H335.4" stroke="#000" stroke-width="1"/><path d="M232 252.8H335.4" stroke="#fff" stroke-opacity=".12" stroke-width=".5"/><circle cx="318" cy="100" r="2.6" fill="#000"/><path d="M316 102a2.6 2.6 0 0 0 4 0" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width=".5"/>` +
  white(306, 126.5, "SPEED", "start") + white(330, 122, "33", "end") + white(330, 134, "45", "end") + white(306, 172, "LIFT", "start") + white(306, 224, "START", "start") + white(306, 236, "STOP", "start") +
  [[332.6, 120.5], [332.6, 132.5], [332.6, 222.5], [332.6, 234.5]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9" fill="#d9dce0"/>`).join("") +
  /* plateau en acier noir, fine tranche brillante */
  shadow(u, 136) + `<circle cx="130" cy="142.4" r="125.4" fill="#050506"/><circle cx="130" cy="140" r="125.4" fill="#17181a"/><circle cx="130" cy="140" r="124.9" fill="none" stroke="#8d9198" stroke-opacity=".75" stroke-width=".9"/><circle cx="130" cy="140" r="122.4" fill="none" stroke="#000" stroke-width="2.6"/><path d="M17 88A125 125 0 0 1 96 20" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.1"/>` +
  /* embase du bras, repose-bras */
  `<g transform="translate(296 58)"><path d="M-17 -8L-6 -22H17L23 -8V17L15 25H-12L-20 14Z" transform="translate(3 6)" fill="#000" fill-opacity=".5"/><path d="M-17 -8L-6 -22H17L23 -8V17L15 25H-12L-20 14Z" fill="url(#${u}bk)" ${E}/><path d="M-13 -5L-4 -18H14L19 -6V14L12 21H-10L-16 12Z" fill="#101113"/><path d="M-13 -5L-4 -18H14L19 -6" fill="none" stroke="#fff" stroke-opacity=".24" stroke-width=".6"/></g>
<g transform="translate(296 206)"><rect x="-10" y="-5" width="17" height="13" rx="1.4" transform="translate(2 4)" fill="#000" fill-opacity=".5"/><rect x="-10" y="-5" width="17" height="13" rx="1.4" fill="url(#${u}bk)" ${E}/><path d="M-10 1Q-17 3 -19 -3" fill="none" stroke="#000" stroke-width="4" stroke-linecap="round"/><path d="M-10 1Q-17 3 -19 -3" fill="none" stroke="#54575d" stroke-width="2" stroke-linecap="round"/><path d="M-5.4 -4v7.6h10.8V-4" fill="none" stroke="#7b7f86" stroke-opacity=".7" stroke-width=".7"/></g>`;
const nub = `<path d="M-9 -2h6v4h-6z" fill="#0b0b0c"/><rect x="-3.4" y="-5.4" width="11" height="11.4" rx="1.4" transform="translate(1.6 2.6)" fill="#000" fill-opacity=".5"/><rect x="-3.4" y="-5.4" width="11" height="10.8" rx="1.4" fill="#1b1c1f" stroke="#000" stroke-width=".6"/><path d="M-2.4 -4.4h9" stroke="#fff" stroke-opacity=".45" stroke-width=".7"/><path d="M2 -2.4v4.8" stroke="#fff" stroke-opacity=".3" stroke-width=".7"/>`;
const autoCtl = () => `<g transform="translate(343 120.5)"><g class="tt-nub sp">${nub}</g></g><g transform="translate(343 222.5)"><g class="tt-nub st">${nub}</g></g>
<rect x="321.4" y="152" width="7" height="33" rx="1" fill="#000" stroke="#4a4d52" stroke-width=".5"/><path d="M314.6 160.6l2 -3 2 3zM314.6 177l2 3 2 -3z" fill="#d9dce0" fill-opacity=".8"/><g transform="translate(324.9 175)"><g class="tt-slide"><rect x="-2.6" y="-9" width="5.2" height="16" rx="1.6" transform="translate(2.4 3)" fill="#000" fill-opacity=".55"/><rect x="-2.6" y="-9" width="5.2" height="16" rx="1.6" fill="#2b2d31" stroke="#000" stroke-width=".5"/><path d="M-1.2 -7.6v12.6" stroke="#fff" stroke-opacity=".5" stroke-width=".7"/><rect x="-2.6" y="-9" width="5.2" height="3" rx="1" fill="#7d8188"/></g></g>`;
const autoArm = (u: string) => {
  const head = "M-2.7 168L-6.6 180V197.5L-4.8 202H6.4L7.6 196V181.6L2.7 172Z";
  return armWrap("auto", "M-2.8 -20H2.8V170L7.6 182V203H-6.6V180L-2.8 168ZM-9 -46H9V-20H-9Z",
    `<path d="M7 188C13 188 17 191 21 196" fill="none" stroke="#000" stroke-width="2.8" stroke-linecap="round"/><path d="M7 188C13 188 17 191 21 196" fill="none" stroke="#6a6e75" stroke-width="1.2" stroke-linecap="round"/>
<path d="M-5.4 194h11.4v11.4q0 1.2 -1.2 1.2h-9q-1.2 0 -1.2 -1.2z" fill="#0e0f10" ${E}/><rect class="tt-cart" x="-1.8" y="203" width="4.2" height="4"/>
<rect x="-9.4" y="-47" width="18.8" height="26" rx="2.4" fill="url(#${u}bk)" ${E}/><path d="M-9.4 -28.6h18.8M-9.4 -41.6h18.8" stroke="#000" stroke-width=".9"/><path d="M-9 -28h18" stroke="#fff" stroke-opacity=".2" stroke-width=".5"/>
<rect x="-14.6" y="-3.6" width="29.2" height="7.6" rx="1.6" fill="url(#${u}bkh)" ${E}/><rect x="-17" y="-5" width="5.4" height="10.4" rx="1.4" fill="url(#${u}bkh)" ${E}/><rect x="11.6" y="-5" width="5.4" height="10.4" rx="1.4" fill="url(#${u}bkh)" ${E}/>
<rect x="-2.8" y="-22" width="5.6" height="194" fill="url(#${u}bk)" ${E}/><rect x="-4.2" y="-13" width="8.4" height="28" rx="1.2" fill="url(#${u}bk)" ${E}/><path d="M-4.2 11h8.4" stroke="#000" stroke-width=".8"/><rect x="-3.6" y="160" width="7.2" height="11" rx="1" fill="url(#${u}bk)" ${E}/>
<path d="${head}" fill="url(#${u}pl)" stroke="#000" stroke-width=".7"/><path d="M-2.4 169.4L-6 180.4V197" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width=".7"/>${ring(-2.8, 188)}${ring(4, 188)}<path d="M-5 196h11.6" stroke="#000" stroke-width=".7"/>`);
};

/* ---------- CONSOLE ---------- */
const C: Box = [-7, -8, 370, 294];
const cap = (x: number, y: number) => `<circle cx="${x + .8}" cy="${y + 1.6}" r="6" fill="#000" fill-opacity=".35"/><circle cx="${x}" cy="${y}" r="5.6" fill="#141517" stroke="#000" stroke-width=".6"/><path d="M${x - 3.6} ${y - 2.6}a4.6 4.6 0 0 1 6 -1.4" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".7"/>`;
const mixBase = (u: string) => defs(u, C, 5) + body(u, C, 5) + cap(4, 3) + cap(352, 3) + cap(4, 275) +
  `<rect x="311" y="13" width="43" height="26" rx="1.6" fill="#050506" stroke="#000" stroke-width=".8"/><path d="M311.6 39h42" stroke="#fff" stroke-opacity=".4" stroke-width=".7"/><path d="M312 14h24L324 38h-12z" fill="#fff" opacity=".05"/>` +
  txt(313, 78, "33/45") + txt(343, 78, "PITCH") + txt(313, 116, "SKATE") + txt(343, 116, "LIGHT") + txt(343, 154, "CUE") + txt(343, 196, "CRACKLE") + txt(309, 246, "POWER") + txt(343, 246, "START·STOP") + txt(354, 274, "TUNEAWAY", "end", "tt-brand tt-big") +
  `<path d="M299.5 124v64" stroke="var(--tt-ink)" stroke-width=".5" stroke-dasharray="3 2"/>` +
  /* plateau : jante argentée, trois rangées de points fins */
  shadow(u, 134) + `<circle cx="130" cy="142" r="122" fill="#1b1c1e"/><circle cx="130" cy="140" r="122" fill="url(#${u}al)"/><circle cx="130" cy="140" r="122" fill="none" stroke="#000" stroke-opacity=".5" stroke-width=".6"/><circle cx="130" cy="140" r="119.6" fill="#0c0c0d"/><circle cx="130" cy="140" r="110.6" fill="#16171a" stroke="url(#${u}al)" stroke-width="1.6"/>` +
  /* tour du bras : pied évasé, bague noire */
  `<circle cx="282" cy="50" r="22" fill="#000" fill-opacity=".35"/>${star(278, 44, 20.5, "#a9acb1", 1.7)}<circle cx="278" cy="44" r="20.5" fill="none" stroke="#000" stroke-opacity=".5" stroke-width=".6"/><circle cx="278" cy="44" r="16.4" fill="#0f1012"/><circle cx="278" cy="44" r="16" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width=".6"/>
<g transform="translate(278 188)"><path d="M-6.4 -4h3v5.4h6.8V-4h3v7q0 2.6 -2.6 2.6h-7.6q-2.6 0 -2.6 -2.6z" transform="translate(1.4 2.4)" fill="#000" fill-opacity=".4"/><path d="M-6.4 -4h3v5.4h6.8V-4h3v7q0 2.6 -2.6 2.6h-7.6q-2.6 0 -2.6 -2.6z" fill="#17181b" stroke="#000" stroke-width=".5"/></g>`;
/** bouton noir haut, vu de dessus : jupe, dessus, trait blanc */
const pot = (u: string, x: number, y: number, cls: string, r = 8.6) => `<g transform="translate(${x} ${y})"><circle cx="2" cy="3.6" r="${r + .6}" fill="#000" fill-opacity=".4"/><g class="${cls}"><circle r="${r}" fill="#0a0a0b"/><circle r="${r - .5}" fill="none" stroke="#5a5d63" stroke-width="1" stroke-dasharray="1.1 1.1"/><path d="M0 ${-r + .6}V${-r * .3}" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/></g><circle r="${r * .66}" fill="url(#${u}kn)" stroke="#000" stroke-width=".5"/><path d="M${f(-r * .42)} ${f(-r * .3)}a${f(r * .5)} ${f(r * .5)} 0 0 1 ${f(r * .6)} ${f(-r * .2)}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".7" stroke-linecap="round"/></g>`;
const key = (y: number, d: string, cls = "") => `<rect x="307" y="${y - 6}" width="15" height="13" rx="2.4" fill="#000" fill-opacity=".35"/><rect x="306" y="${y - 7.4}" width="15" height="13" rx="2.4" fill="#151619" stroke="#000" stroke-width=".5"/><path d="M308 ${y - 6.2}h11" stroke="#fff" stroke-opacity=".28" stroke-width=".6"/><g class="${cls}" transform="translate(313.5 ${y - .9})">${d}</g>`;
const mixCtl = (u: string) => pot(u, 313, 61, "tt-turn sp") + pot(u, 343, 61, "tt-turn pt") + pot(u, 313, 99, "tt-turn sk") + pot(u, 343, 99, "tt-turn lp") + pot(u, 343, 137, "tt-turn cu") + pot(u, 343, 179, "tt-turn cr") +
  key(135, `<path d="M-3.4 -2.6v5.2M3.4 -2.8v5.6l-5.4 -2.8z" fill="#eceef0" stroke="#eceef0" stroke-width=".9"/>`) + key(160, `<path d="M3.4 -2.6v5.2M-3.4 -2.8v5.6l5.4 -2.8z" fill="#eceef0" stroke="#eceef0" stroke-width=".9"/>`) + key(185, `<text class="tt-lbl tt-wl" y="1.6" text-anchor="middle">A/B</text>`) +
  `<rect x="300.6" y="219" width="17" height="13" rx="1.4" fill="#050506" stroke="#000" stroke-width=".6"/><g class="tt-rock"><rect x="302.4" y="220.6" width="13.4" height="9.8" rx="1" fill="#222327"/><path d="M303 221.4h12" stroke="#fff" stroke-opacity=".35" stroke-width=".6"/></g><circle class="tt-pwled" cx="309.1" cy="225.6" r="1.5"/>
<rect x="331" y="213.4" width="24" height="24" rx="2" fill="#0a0a0b" stroke="#000" stroke-width=".6"/><path d="M331.6 237.4h23" stroke="#fff" stroke-opacity=".35" stroke-width=".6"/>${pot(u, 343, 225.4, "tt-turn st", 9)}
<g class="tt-lcd"><text x="314" y="32" class="tt-lcdb tt-rpm">33</text><text x="351.4" y="22.6" text-anchor="end" class="tt-lcds tt-lcdp">0.0</text><g class="tt-bars">${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${334 + i * 2.5}" y="${33 - [4, 6, 3, 5, 6, 4, 2][i]}" width="1.6" height="${[4, 6, 3, 5, 6, 4, 2][i]}" style="--i:${i}"/>`).join("")}</g></g>`;
const mixArm = (u: string) => armWrap("mix", "M-3.4 0H3.4V143L6 153V185H-6V153L-3.4 143ZM-9 -40H9V-16H-9Z",
  `<path d="M-1.7 -56h3.4v18h-3.4z" fill="url(#${u}al)" ${E}/><rect x="-1.2" y="-59" width="2.4" height="4" fill="#d9dce0" ${E}/><rect x="-9.6" y="-42" width="19.2" height="22" rx="2" fill="#0d0e0f" ${E}/>${Array.from({length: 9}, (_, i) => `<path d="M${f(-Math.cos(Math.PI * (i + .5) / 9) * 9)} -41v20" stroke="#6a6e75" stroke-opacity="${f(.25 + .5 * Math.sin(Math.PI * (i + .5) / 9))}" stroke-width=".7"/>`).join("")}
<rect x="-3.4" y="-22" width="6.8" height="12" fill="url(#${u}al)" ${E}/><rect x="-23" y="-7.6" width="9" height="15.2" rx="1.6" fill="#0d0e0f" ${E}/>${[-5, -2, 1, 4].map(y => `<path d="M-22.4 ${y}h7.8" stroke="#6a6e75" stroke-opacity=".6" stroke-width=".7"/>`).join("")}
${star(0, 0, 13.4, "#b9bcc1", 1.9)}<circle r="13.4" fill="none" stroke="#000" stroke-opacity=".55" stroke-width=".6"/><circle r="10.6" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width=".6"/><path d="M-3.8 13V5.6q0 -2.6 2.6 -2.6h2.4q2.6 0 2.6 2.6V13z" fill="#0a0a0b"/>
<path d="M-3.6 6H3.6L3 145H-3Z" fill="url(#${u}bk)" ${E}/><path d="M-4 139H4V151H-4Z" fill="url(#${u}bk)" ${E}/><path d="M5.6 173L12.4 177" stroke="#000" stroke-width="2.6" stroke-linecap="round"/><path d="M5.6 173L12.4 177" stroke="#c9ccd1" stroke-width="1.3" stroke-linecap="round"/>
<path d="M-4 149H4L6.2 157V183.4Q6.2 187.6 2.6 187.6H-2.6Q-6.2 187.6 -6.2 183.4V157Z" fill="url(#${u}kn)" stroke="#000" stroke-width=".7"/><path d="M-5.2 158V183Q-5 186.4 -2.4 186.6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".7"/><path d="M-3 161h6" stroke="#000" stroke-width=".8"/><rect class="tt-cart" x="-1.7" y="184" width="3.4" height="4.8" rx=".6"/>`,
  `<radialGradient id="${u}lamp"><stop offset="0" stop-color="#fff1d6" stop-opacity=".62"/><stop offset=".35" stop-color="#ffe3b3" stop-opacity=".26"/><stop offset="1" stop-color="#ffe3b3" stop-opacity="0"/></radialGradient><circle class="tt-lamp" cy="188" r="36" fill="url(#${u}lamp)"/>`);

/* ---------- RÉTRO ---------- */
const O: Box = [-12, -8, 372, 296];
const retroBase = (u: string) => defs(u, O, 2.4) +
  /* capot ouvert, vu par la tranche ; charnières */
  `<rect x="-11" y="-13.4" width="370" height="4" rx="1" fill="#9fb4d2" fill-opacity=".34" stroke="#c9d8ee" stroke-opacity=".55" stroke-width=".5"/>${body(u, O, 2.4)}${[24, 290].map(x => `<rect x="${x}" y="-13.6" width="34" height="9.4" rx="1.2" fill="#121315" stroke="#4d5056" stroke-width=".5"/><rect x="${x + 6}" y="-6.4" width="22" height="4.4" rx="1" fill="#1d1e21" ${E}/>`).join("")}
<rect x="1" y="4" width="346" height="272" rx="1.4" fill="#020202"/><path d="M1.4 276.2H347V4.4" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width=".7"/>
<rect x="5" y="8" width="338" height="264" rx="1.4" fill="url(#${u}pl)"/><path d="M5.4 271.6V8.4H342.6" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width=".7"/><path d="M5.4 271.4H342.6V8.8" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width=".7"/><circle cx="8" cy="268.8" r="1.1" fill="#e8eaed"/>` +
  /* bandeau avant : le nom, puis deux barrettes argentées */
  `<rect x="204" y="254" width="137" height="16" rx=".8" fill="#0b0b0c" stroke="#3a3c40" stroke-width=".5"/><text class="tt-brand" x="208" y="265.2" style="fill:#e8eaed">TUNEAWAY</text><rect x="264" y="257.4" width="15" height="9.4" fill="url(#${u}alh)"/><rect x="281" y="257.4" width="57" height="9.4" fill="url(#${u}alh)"/><path d="M267 262h9M285 262h12M318 262h15" stroke="#33353a" stroke-width=".9"/>` +
  /* sélecteur 33/45 sur sa petite marche, vis */
  `<rect x="7" y="237" width="43" height="33" rx="1" fill="#000" fill-opacity=".5"/><rect x="7" y="235" width="43" height="33" rx="1" fill="#1a1b1d" stroke="#000" stroke-width=".5"/><path d="M7.4 235.4h42.2" stroke="#fff" stroke-opacity=".28" stroke-width=".6"/>${white(12.6, 243, "33")}${white(44.6, 243, "45")}${screw(66, 262, 3)}` +
  /* plateau : jante biseautée, quatre rangées de points */
  shadow(u, 131) + `<circle cx="130" cy="142.4" r="120" fill="#050506"/><circle cx="130" cy="140" r="120" fill="url(#${u}al)"/><circle cx="130" cy="140" r="118.4" fill="#121314"/><circle cx="130" cy="140" r="106.4" fill="#161718" stroke="url(#${u}al)" stroke-width="1.7"/>` +
  /* embase en goutte, cadran d'anti-skate, repose-bras */
  `<g><path d="M296 20A28 28 0 0 0 274 65Q290 84 316 94Q332 102 339 88Q344 76 330 66Q323 58 323.6 47A28 28 0 0 0 296 20Z" transform="translate(3 6)" fill="#000" fill-opacity=".55"/><path d="M296 20A28 28 0 0 0 274 65Q290 84 316 94Q332 102 339 88Q344 76 330 66Q323 58 323.6 47A28 28 0 0 0 296 20Z" fill="#1c1d20" stroke="#000" stroke-width=".7"/><path d="M272.6 60A28 28 0 0 1 296 20.8A28 28 0 0 1 323 46" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width=".8"/><circle cx="296" cy="48" r="22.6" fill="#0d0e0f"/><circle cx="296" cy="48" r="22" fill="none" stroke="#44474c" stroke-width="1"/><circle cx="296" cy="48" r="17" fill="#141517"/></g>
<g transform="translate(296 184)"><path d="M-12 -4h9v9h-9z" transform="translate(2 4)" fill="#000" fill-opacity=".45"/><path d="M-5.6 -5v8.4h11.2V-5h3.6v9q0 3.6 -3.6 3.6h-11.2q-3.6 0 -3.6 -3.6v-9z" fill="#222428" stroke="#000" stroke-width=".6"/><circle cx="12.6" cy="2" r="3" fill="#0d0e0f" ${E}/><circle cx="12.6" cy="2" r="1.6" fill="#d9dce0"/></g>` +
  white(324, 137, "CUE") + white(324, 226, "START·STOP");
/** petit levier à bout argenté */
const lever = (cls: string, x: number, y: number, len: number) => `<g transform="translate(${x} ${y})"><circle cx="1.6" cy="3" r="6" fill="#000" fill-opacity=".45"/><circle r="5.6" fill="#0c0c0e" stroke="#55585e" stroke-width=".7"/><g class="${cls}"><rect x="-1.9" y="${-len}" width="3.8" height="${len}" rx="1.8" fill="#26282c" stroke="#000" stroke-width=".5"/><path d="M-.8 ${-len + 5}V-1" stroke="#fff" stroke-opacity=".35" stroke-width=".6"/><circle cy="${-len}" r="3.6" fill="#dfe1e4" stroke="#000" stroke-opacity=".6" stroke-width=".5"/><circle cx="-1" cy="${-len - 1}" r="1.1" fill="#fff"/></g></g>`;
const retroCtl = (u: string) =>
  /* centreur 45 tours, posé dans son logement */
  `<g transform="translate(27 31)"><circle cx="2" cy="4" r="15.4" fill="#000" fill-opacity=".5"/><circle r="15" fill="#0b0b0c" stroke="#3a3c40" stroke-width=".7"/><g class="tt-puck"><circle r="12.4" fill="url(#${u}kn)" stroke="#000" stroke-width=".6"/><path d="M-9.6 -5A10.8 10.8 0 0 1 3 -10.4" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width=".8"/>${[30, 150, 270].map(a => `<path d="M0 -4.6V-11" transform="rotate(${a})" stroke="#000" stroke-width="3.4"/>`).join("")}<circle r="4.4" fill="#050506" stroke="#6a6e75" stroke-width=".6"/><circle r="1.5" fill="#d9dce0"/></g></g>
<g transform="translate(28.5 254)"><circle cx="2" cy="3.4" r="11.6" fill="#000" fill-opacity=".5"/><circle r="11" fill="#111214" stroke="#000" stroke-width=".6"/><circle r="10.2" fill="none" stroke="#5a5d63" stroke-width="1" stroke-dasharray="1.2 1.2"/><g class="tt-turn sp wide"><path d="M-3 -10.6Q-3 -13 0 -13Q3 -13 3 -10.6L2.4 8Q0 10 -2.4 8Z" fill="url(#${u}al)" ${E}/><path d="M0 -11.4v7" stroke="#17181b" stroke-width="1"/></g></g>
<g transform="translate(327.5 82.5)"><circle r="9.6" fill="#0e0f10" stroke="#4d5056" stroke-width=".6"/>${[0, 1, 2, 3].map(i => `<path d="M0 -8.6v2.4" transform="rotate(${(i - 1.5) * 60})" stroke="#e8eaed" stroke-width=".9"/>`).join("")}<g class="tt-turn sk"><circle r="4.4" fill="url(#${u}al)" ${E}/><path d="M0 -4v3.4" stroke="#17181b" stroke-width="1.1"/></g></g>${lever("tt-cue2", 324, 162, 17)}${lever("tt-start", 324, 211, 19)}`;
const retroArm = (u: string) => armWrap("retro", "M-2.6 0H2.6V166L7 172V200H-7V172L-2.6 166ZM-12 -44H12V-20H-12Z",
  /* contrepoids noir à bague argentée */
  `<rect x="-12.4" y="-43" width="24.8" height="19" rx="2.6" fill="url(#${u}bk)" ${E}/><rect x="-12.4" y="-39.6" width="24.8" height="4.4" fill="url(#${u}al)" ${E}/><rect x="-3" y="-26" width="6" height="12" fill="url(#${u}al)" ${E}/>
<path d="M-17 -15Q-17 -19 -13 -19H13V-14.6H-11.6Q-12.4 -14.6 -12.4 -13.8V13.6Q-12.4 14.6 -11.6 14.6H-4V19H-13Q-17 19 -17 15Z" transform="translate(1.6 3)" fill="#000" fill-opacity=".45"/><path d="M-17 -15Q-17 -19 -13 -19H13V-14.6H-11.6Q-12.4 -14.6 -12.4 -13.8V13.6Q-12.4 14.6 -11.6 14.6H-4V19H-13Q-17 19 -17 15Z" fill="#e9e8e3" stroke="#000" stroke-opacity=".55" stroke-width=".6"/><path d="M-16.2 14V-14.6Q-16 -18 -13 -18.2H12" fill="none" stroke="#fff" stroke-width=".8"/>
<rect x="-8.6" y="-10.6" width="17.2" height="21" rx="1" fill="#101113" stroke="#c9ccd1" stroke-width="1.4"/><rect x="8" y="-4.4" width="9" height="8.6" rx="1" fill="#141517" ${E}/><rect x="16" y="-6.6" width="7" height="13" rx="2" fill="url(#${u}alh)" ${E}/><circle cx="-14.6" cy="0" r="2" fill="#d9dce0" ${E}/><circle cx="4.6" cy="-16.8" r="2.6" fill="#dfe1e4" ${E}/><circle cx="3.8" cy="-17.6" r=".9" fill="#fff"/>
<rect x="-2.7" y="-9" width="5.4" height="172" fill="url(#${u}al)" ${E}/><path d="M-6 4h12v5h-12z" fill="#0d0e0f" ${E}/>
<rect x="-4.4" y="158" width="8.8" height="13" rx="1.4" fill="url(#${u}bk)" ${E}/><path d="M-4 171H4L6.6 176V189H-6.6V176Z" fill="#191a1d" stroke="#000" stroke-width=".6"/><path d="M6.4 179L17 184.6" stroke="#000" stroke-width="2.8" stroke-linecap="round"/><path d="M6.4 179L17 184.6" stroke="#e3e5e8" stroke-width="1.6" stroke-linecap="round"/><rect x="-1.8" y="175" width="4" height="4.4" rx=".6" fill="#d9dce0"/>
<rect x="-8.4" y="185" width="16.8" height="3.6" rx="1.2" fill="url(#${u}alh)" ${E}/><path d="M-6 188.4H6L5.4 200H-5.4Z" fill="#141517" stroke="#000" stroke-width=".6"/><rect x="-2.6" y="190.6" width="5.2" height="3.6" fill="#cfd2d6"/><path d="M-5.4 197.4H5.4L4 203H-4Z" fill="url(#${u}alh)" ${E}/><rect class="tt-cart" x="-1.4" y="200.6" width="2.8" height="3"/>`);

const DRAW: Record<PanelModel, {base: (u: string) => string; ctl: (u: string) => string; arm: (u: string) => string; dots: string}> = {
  auto: {base: autoBase, ctl: autoCtl, arm: autoArm, dots: ""},
  mix: {base: mixBase, ctl: mixCtl, arm: mixArm, dots: rows([112.9, 115.2, 117.5], 1.5, 1.2, 1.35)},
  retro: {base: retroBase, ctl: retroCtl, arm: retroArm, dots: [108.9, 111.7, 114.4, 116.9].map((r, i) => rows([r], 1.9, .01, 3.35).replace("tt-dots", "tt-dots round").replace("rotate(0", `rotate(${i % 2 ? .85 : 0}`)).join("")}
};
export const panelBase = (u: string, m: PanelModel) => { const d = DRAW[m]; return frame(m, "rg-base", d.base(u)) + (d.dots ? frame(m, "rg-dots", d.dots) : "") + ctl(m, d.ctl(u)); };
export const panelArm = (u: string, m: PanelModel) => DRAW[m].arm(u);

/** zones à toucher : [commande, x, y, largeur, hauteur], dans le repère du dessin */
export type Hit = "sp" | "ad" | "pt" | "sk" | "lp" | "cu" | "cr" | "pv" | "nx" | "fa" | "pw" | "st";
export const HITS: Record<PanelModel, [Hit, number, number, number, number][]> = {
  auto: [["sp", 304, 104, 53, 40], ["cu", 304, 146, 34, 46], ["st", 304, 208, 53, 38]],
  mix: [["sp", 299, 45, 30, 36], ["pt", 329, 45, 33, 36], ["sk", 299, 83, 30, 36], ["lp", 329, 83, 33, 36], ["pv", 301, 122, 27, 25], ["nx", 301, 147, 27, 25], ["fa", 301, 172, 27, 27], ["cu", 329, 121, 33, 37], ["cr", 329, 160, 33, 40], ["pw", 296, 210, 28, 40], ["st", 328, 208, 34, 42]],
  retro: [["ad", 8, 12, 38, 38], ["sp", 6, 230, 46, 42], ["sk", 310, 66, 34, 34], ["cu", 308, 130, 36, 44], ["st", 308, 176, 36, 60]]
};
