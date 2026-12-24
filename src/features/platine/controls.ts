/* =====================================================================
   COMMANDES DE LA PLATINE (demande de Tao, 24/12 : « que quand on appuie, ça fonctionne réellement »).
   · POWER : éteint tout (voyants, lampe, plateau, musique) ; lancer un disque rallume.
   · ANTI-SKATE 0 à 3 : règle le craquement superposé (à droite si trop faible, à gauche si trop fort, léger et centré sur 2).
   · CUE (petit levier) : lève le bras → silence, le disque continue de tourner ; le baisse → la musique reprend au même endroit.
   · Lampe : éclaire le diamant, et suit le bras.
   · PITCH −8 à +8 % : vitesse du plateau ; à 0 le voyant s'allume, sinon les points du bord défilent, comme sous un vrai stroboscope.
   · Console : aussi piste précédente / suivante, changer de face, craquement. Rétro : le centreur 45 tours, à l'arrière, règle aussi la vitesse.
   Ni le pitch ni 33/45 ne touchent au son : les extraits d'Apple et de Deezer sont joués tels quels.
   Réglages gardés le temps de la séance, communs à toutes les platines affichées. Dessin à part (.rg-ctl) : le châssis n'est jamais redessiné.
   ===================================================================== */
import {el, toast} from "../../core/dom";
import {SET} from "../../core/store";
import {t as T, tk} from "../../i18n/i18n";
import {GAUGE, type DeckModel, type PanelModel} from "./models";
import {HITS, type Hit} from "./trio";

export const DECK = {speed: 33 as 33 | 45, power: true, skate: 2, pitch: 0, lamp: false};
export interface ControlOpts { onStartStop?: () => void; onPower?: (on: boolean) => void; onCue?: () => void; onSkate?: (n: number) => void; onPrev?: () => void; onNext?: () => void; onFace?: () => void; onCrackle?: () => void }

/** vitesse de rotation, 1 = 33 tours (1,8 s par tour à l'écran, --spin-33) */
export const deckRate = () => (DECK.speed === 45 ? 1.35 : 1) * (1 + DECK.pitch / 100);
const told = new Set<string>();
/** explication donnée une seule fois par séance */
const once = (k: string, msg: string) => { if (told.has(k)) return; told.add(k); toast(msg); };
export const SKATE = [
  tk("Anti-skate 0 : le bras est tiré vers le centre, ça craque à droite"), tk("Anti-skate 1 : un peu faible, léger craquement à droite"),
  tk("Anti-skate 2 : bien réglé, le diamant est au milieu du sillon"), tk("Anti-skate 3 : trop fort, ça craque à gauche")];

/** remet le dessin et les vitesses d'accord avec les réglages */
export function syncDeck(w: HTMLElement) {
  const c = w.classList, p = DECK.pitch; w.dataset.speed = String(DECK.speed); w.dataset.pitch = String(p);
  c.toggle("off", !DECK.power); c.toggle("lamp", DECK.power && DECK.lamp); c.toggle("quartz", DECK.power && !p); c.toggle("crk", !!SET.crackle);
  const g = w.querySelector<SVGElement>(".rg-ctl"); if (!g) { turn(w); return; }   // platine sans boutons
  g.style.setProperty("--skate", (DECK.skate - 1.5) * 60 + "deg"); g.style.setProperty("--pitch", String(p));
  const say = (k: string, s: string) => { const x = g.querySelector(k); if (x) x.textContent = s; }, sign = p ? (p > 0 ? "+" : "−") + Math.abs(p).toFixed(1) : "";
  say(".tt-pct", sign || "PITCH"); say(".tt-rpm", String(DECK.speed)); say(".tt-lcdp", sign || "0.0");
  const press = (k: string, on: boolean) => w.querySelector(".tt-hit." + k)?.setAttribute("aria-pressed", String(on));
  press("k33", DECK.speed === 33); press("k45", DECK.speed === 45); press("pw", DECK.power); press("lp", DECK.lamp); press("sp", DECK.speed === 45); press("ad", DECK.speed === 45); press("cr", !!SET.crackle);
  w.querySelector(".tt-hit.sk")?.setAttribute("aria-label", T("Anti-skate : {0}", {0: DECK.skate}));
  const f = w.querySelector(".tt-hit.pt"); f?.setAttribute("aria-valuenow", String(p)); f?.setAttribute("aria-valuetext", (p > 0 ? "+" : "") + p + " %");
  turn(w);
}
/** vitesse du disque et défilement des points : on règle l'allure de l'animation en cours, jamais de saut */
function turn(w: HTMLElement) {
  const disc = w.querySelector(".rg-disc"), dots = w.querySelector<SVGElement>(".rg-dots");
  if (!disc || typeof disc.getAnimations !== "function") return;
  disc.getAnimations().forEach(a => { a.playbackRate = deckRate(); });
  if (!dots || typeof dots.animate !== "function") return;
  const calm = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion:reduce)").matches, drift = w.classList.contains("spin") && !calm ? DECK.pitch / 8 : 0;
  let a = dots.getAnimations()[0]; if (!a && !drift) return;
  if (!a) a = dots.animate([{transform: "rotate(0deg)"}, {transform: "rotate(360deg)"}], {duration: 22500, iterations: Infinity});
  /* vers la gauche aussi : l'animation doit avoir du passé devant elle */
  if (drift < 0 && Number(a.currentTime || 0) < 22500) a.currentTime = Number(a.currentTime || 0) + 22500 * 400;
  if (drift) { a.playbackRate = drift; a.play(); } else a.pause();
}
export const syncAll = () => document.querySelectorAll<HTMLElement>(".rega").forEach(syncDeck);

export const turntableSpeed = () => DECK.speed;
export function setTurntableSpeed(n: 33 | 45) { DECK.speed = n; syncAll(); }
export function setPower(on: boolean) { if (DECK.power !== on) { DECK.power = on; syncAll(); } }
export function setPitch(v: number) {
  const n = Math.abs(v) < .55 ? 0 : Math.round(Math.max(-8, Math.min(8, v)) * 10) / 10; if (n === DECK.pitch) return;
  DECK.pitch = n; syncAll();
}

/** 33/45 choisi ailleurs que sur la platine (celles qui n'ont pas de boutons) */
export function pickSpeed(n: 33 | 45) { setTurntableSpeed(n); if (n === 45) once("45", T("45 tours : le disque tourne plus vite à l'écran, le son ne change pas")); }

/** points du plateau, sur leur propre calque : ils peuvent défiler sans redessiner le châssis */
export const DOTS = `<svg class="rg-dots" viewBox="0 0 360 280" aria-hidden="true"><circle class="tt-dots" cx="130" cy="140" r="111.2" stroke-width="1.7" stroke-dasharray=".9 2.98"/><circle class="tt-dots" cx="130" cy="140" r="108.3" stroke-width="1.5" stroke-dasharray=".85 2.9"/><circle class="tt-dots" cx="130" cy="140" r="105.8" stroke-width="1.2" stroke-dasharray=".8 2.8" opacity=".6"/></svg>`;
const knob = (x: number, y: number, ring: number, r: number, cls: string, m: string) => `<g transform="translate(${x} ${y})"><circle class="tt-knobring" r="${ring}"/><g class="${cls}"><circle class="tt-knob" r="${r}"/><path class="tt-knobmark" d="${m}"/></g></g>`;
/** boutons, levier, lampe, curseur et voyants */
export const CONTROLS = `<svg class="rg-ctl" viewBox="0 0 360 280" aria-hidden="true">
<path class="tt-strobe" d="M83.9 238.8 A109 109 0 0 1 31.2 186.1"/><circle class="tt-rim" cx="130" cy="140" r="112.5"/><path class="tt-glint" d="M36 92 A106 106 0 0 1 112 35"/>
${knob(20, 46, 12, 9.5, "tt-pw", "M0 -8.5V-4")}<text class="tt-lbl" x="20" y="67" text-anchor="middle">POWER</text>
<g transform="translate(33 229)"><circle class="tt-base" r="8"/><circle class="tt-ring" r="8"/><circle class="rg-led" r="3.4"/></g>
<path class="tt-grad" d="M331.1 104.9l-1.5 1.5M328.6 95.5l-2 -.5M335.5 88.6l-.5 -2M344.9 91.1l1.5 -1.5"/>${knob(338, 98, 7, 5.5, "tt-sk", "M0 -5V-2")}<text class="tt-lbl" x="338" y="112" text-anchor="middle">ANTI-SKATE</text>
<g transform="translate(317 127)"><rect class="tt-base" x="-5" y="-5" width="10" height="10" rx="2"/><rect class="tt-ring" x="-5" y="-5" width="10" height="10" rx="2"/><g class="tt-cue"><rect class="tt-knob" x="-1.5" y="-2.5" width="3" height="13" rx="1.5"/><rect class="tt-cuetip" x="-2.2" y="6.4" width="4.4" height="5.6" rx="1.4"/></g></g><text class="tt-lbl" x="317" y="146" text-anchor="middle">CUE</text>
<g transform="translate(282 258)"><circle class="tt-halo" r="11"/><circle class="tt-base" r="6"/><circle class="tt-ring" r="6"/><circle class="tt-target" r="2.6"/></g>
<g transform="translate(340.5 204.8)"><g class="tt-fd"><rect class="tt-fader" x="-10" y="-6" width="20" height="12" rx="1.5"/><path class="tt-fadermark" d="M-8 0h16"/></g></g>
<circle class="tt-qled" cx="354" cy="205" r="1.6"/><text class="tt-lbl tt-pct" x="340" y="271" text-anchor="middle">PITCH</text></svg>`;

const hitOn = (w: HTMLElement) => (cls: string, label: string, fn: () => void) => { const h = el("button", "tt-hit " + cls); h.type = "button"; h.setAttribute("aria-label", label); h.addEventListener("click", fn); w.appendChild(h); return h; };
/** l'animation du disque renaît quand l'écran réapparaît : elle reprend l'allure réglée */
const keepPace = (w: HTMLElement) => w.addEventListener("animationstart", e => { if ((e as AnimationEvent).animationName === "rgspin") syncDeck(w); });
const noDisc = () => toast(T("Pose d'abord un disque : ouvre le Bac ou l'Atlas"));

type Put = ReturnType<typeof hitOn>;
/** toucher le disque ; un doigt qui glisse (disque liquide, défilement) n'est pas un appui */
function discHit(hit: Put, run: () => void) {
  let at: [number, number] | null = [0, 0];
  const d = hit("ss disc", T("Démarrer / arrêter la lecture"), () => { const slid = !at; at = [0, 0]; if (!slid) run(); });
  d.addEventListener("pointerdown", e => { at = [e.clientX, e.clientY]; });
  d.addEventListener("pointermove", e => { if (at && e.buttons && Math.hypot(e.clientX - at[0], e.clientY - at[1]) > 9) at = null; });
}
const powerHit = (hit: Put, opts: ControlOpts) => hit("pw", T("Allumer / éteindre la platine"), () => {
  const v = !DECK.power; opts.onPower?.(v); setPower(v);
  if (!v) once("power", T("Platine éteinte : touche POWER pour la rallumer"));
});
const skateHit = (hit: Put, opts: ControlOpts) => hit("sk", "", () => { DECK.skate = (DECK.skate + 1) % 4; syncAll(); opts.onSkate?.(DECK.skate); toast(T(SKATE[DECK.skate])); });
const lampHit = (hit: Put) => hit("lp", T("Lampe du diamant"), () => {
  if (!DECK.power) { toast(T("La platine est éteinte : touche POWER")); return; }
  DECK.lamp = !DECK.lamp; syncAll(); if (DECK.lamp) once("lamp", T("Lampe du diamant : elle éclaire le sillon là où il se pose"));
});

/** platines sans boutons : on touche le disque (marche / arrêt) et le levier du bras */
export function addTouch(w: HTMLElement, opts: ControlOpts) {
  const hit = hitOn(w); discHit(hit, () => (opts.onStartStop || noDisc)());
  hit("cu arm", T("Lever / baisser le bras"), () => (opts.onCue || noDisc)());
  keepPace(w); syncDeck(w);
}

/** vraies zones tactiles, posées sur le dessin */
export function addControls(w: HTMLElement, opts: ControlOpts) {
  const hit = hitOn(w);
  hit("ss", T("Démarrer / arrêter la lecture"), () => {
    if (!DECK.power) toast(T("La platine est éteinte : touche POWER"));
    else (opts.onStartStop || noDisc)();
  });
  ([33, 45] as const).forEach(n => hit("k" + n, T("{0} tours", {0: n}), () => pickSpeed(n)));
  powerHit(hit, opts); skateHit(hit, opts);
  hit("cu", T("Lever / baisser le bras"), () => (opts.onCue || noDisc)());
  lampHit(hit);
  pitchHit(w, true);
  keepPace(w); syncDeck(w);
}

/** pitch : curseur qu'on glisse (Classique), ou bouton qu'on tourne en glissant et qu'un simple appui remet à 0 (Console) ; au milieu il s'accroche à 0 */
function pitchHit(w: HTMLElement, fader: boolean) {
  const f = el("div", "tt-hit pt"); f.tabIndex = 0; f.setAttribute("role", "slider"); f.setAttribute("aria-label", T("Pitch : vitesse du plateau")); f.setAttribute("aria-orientation", "vertical"); f.setAttribute("aria-valuemin", "-8"); f.setAttribute("aria-valuemax", "8");
  const say = () => once("pitch", T("Pitch : le plateau tourne plus vite ou moins vite, le son ne change pas"));
  let from: {x: number; y: number; p: number; far: boolean} | null = null;
  const unit = () => (w.getBoundingClientRect().height || 280) / 280 * 6.6;                    // un pour cent, en pixels
  f.addEventListener("pointerdown", e => {
    const r = w.getBoundingClientRect(), at = (204.8 - (e.clientY - r.top) / (r.height || 280) * 280) / 6.6;
    if (fader && Math.abs(at - DECK.pitch) > 1.6) setPitch(at);                                  // touché ailleurs que sur le curseur : il y va
    from = {x: e.clientX, y: e.clientY, p: DECK.pitch, far: false}; w.classList.add("sliding"); try { f.setPointerCapture(e.pointerId); } catch (x) { /* geste simulé */ }
  });
  f.addEventListener("pointermove", e => {
    if (!from) return; const d = from.y - e.clientY + (fader ? 0 : e.clientX - from.x);
    if (Math.abs(d) > 4) from.far = true; if (fader || from.far) setPitch(from.p + d / unit());
  });
  const end = (e: Event) => {
    if (!from) return; const tap = !from.far && !fader && e.type === "pointerup"; from = null; w.classList.remove("sliding");
    if (tap) { if (DECK.pitch) setPitch(0); else toast(T("Pitch : fais glisser ton doigt sur le bouton pour le tourner")); return; }
    if (DECK.pitch) say();
  };
  f.addEventListener("pointerup", end); f.addEventListener("pointercancel", end);
  f.addEventListener("keydown", e => {
    const d = ({ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1} as Record<string, number>)[e.key]; if (!d && e.key !== "Home") return;
    e.preventDefault(); e.stopPropagation(); setPitch(d ? DECK.pitch + d : 0); say();
  });
  w.appendChild(f); return f;
}

/** Automatique, Console, Rétro : les commandes de trio.ts, posées sur leur dessin ; toucher le disque marche aussi */
export function addPanel(w: HTMLElement, opts: ControlOpts, m: PanelModel) {
  const hit = hitOn(w), [x0, y0, W, H] = GAUGE[m].view, run = () => { if (!DECK.power) toast(T("La platine est éteinte : touche POWER")); else (opts.onStartStop || noDisc)(); };
  const speed = () => pickSpeed(DECK.speed === 45 ? 33 : 45);
  const make: Record<Hit, () => HTMLElement> = {
    sp: () => hit("sp", T("{0} tours", {0: 45}), speed), ad: () => hit("ad", T("Centreur 45 tours"), speed),
    pt: () => pitchHit(w, false), sk: () => skateHit(hit, opts), lp: () => lampHit(hit), pw: () => powerHit(hit, opts),
    cu: () => hit("cu", T("Lever / baisser le bras"), () => (opts.onCue || noDisc)()),
    st: () => hit("st", T("Démarrer / arrêter la lecture"), run),
    cr: () => hit("cr", T("Craquement"), () => { opts.onCrackle?.(); syncAll(); }),
    pv: () => hit("pv", T("Piste précédente"), () => (opts.onPrev || noDisc)()), nx: () => hit("nx", T("Piste suivante"), () => (opts.onNext || noDisc)()),
    fa: () => hit("fa", T("Changer de face"), () => (opts.onFace || noDisc)())
  };
  discHit(hit, run);
  for (const [k, x, y, l, h] of HITS[m]) { const b = make[k]().style, p = (v: number, of: number) => +(v / of * 100).toFixed(3) + "%"; b.left = p(x - x0, W); b.top = p(y - y0, H); b.width = p(l, W); b.height = p(h, H); }
  keepPace(w); syncDeck(w);
}
/** ce qu'une platine n'a pas revient à la normale quand on la choisit (sinon plus de bouton pour le remettre) */
export function settle(m: DeckModel) {
  if (m === "dj") return; const has = (k: Hit) => m !== "ref" && HITS[m].some(h => h[0] === k);
  if (!has("pw")) DECK.power = true; if (!has("sk")) DECK.skate = 2; if (!has("pt")) DECK.pitch = 0; if (!has("lp")) DECK.lamp = false; syncAll();
}
