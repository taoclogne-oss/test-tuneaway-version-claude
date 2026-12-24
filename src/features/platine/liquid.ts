/* =====================================================================
   DISQUE LIQUIDE : une fine chambre transparente presque pleine de liquide coloré, avec des poches d'air, posée à plat sur
   le plateau (vue de dessus), comme les vrais vinyles remplis.
   Ce fichier fait le lien avec la page : il glisse une image (canvas) dans chaque disque visible — elle tourne avec lui —
   et envoie au moteur (liquid-core.ts, à part de la page) la couleur, la vitesse, l'arrêt et les gestes du doigt.
   Rien ne tourne si aucun disque liquide n'est à l'écran, ni quand le liquide est calme.
   Sans WebGL : rien n'est posé, le motif fixe (vinyl-style.ts) reste affiché.
   ===================================================================== */
import type {VinylStyle} from "./vinyl-style";
import {deckRate} from "./controls";
import {liquidEngine, type Cmd} from "./liquid-core";

const TAU = Math.PI * 2;
interface Disc { id: number; el: HTMLElement; cv: HTMLCanvasElement; w: number; show: boolean; off: () => void }
let discs: Disc[] = [], spare: {id: number; cv: HTMLCanvasElement}[] = [], ids = 0, on = false, dead = false, timer: ReturnType<typeof setInterval> | undefined, color = [.5, .8, .07];
let worker: Worker | null = null, noWorker = false, send: ((m: Cmd, move?: Transferable[]) => void) | null = null;

/** le moteur, démarré une seule fois : à part si le navigateur le permet, sinon dans la page */
function engine() {
  if (send) return send;
  const lost = (id: number) => { discs.filter(d => d.id === id).forEach(d => { d.off(); d.cv.remove(); d.el.classList.remove("liq"); }); discs = discs.filter(d => d.id !== id); };
  if (!noWorker && typeof Worker === "function" && typeof OffscreenCanvas === "function" && "transferControlToOffscreen" in HTMLCanvasElement.prototype) {
    try {
      const k = worker = new Worker(new URL("./liquid-worker.ts", import.meta.url), {type: "module"});
      /* moteur à part impossible ici : on recommence dans la page */
      const back = () => { if (noWorker) return; noWorker = true; k.terminate(); worker = null; send = null; spare = []; [...discs].forEach(d => lost(d.id)); if (on) { engine()({t: "color", c: color}); scan(); } };
      k.onmessage = back; k.onerror = back;
      return send = (m, move) => k.postMessage(m, move || []);
    } catch (e) { worker = null; noWorker = true; }
  }
  const run = liquidEngine(id => { dead = true; setTimeout(() => lost(id)); });
  return send = m => run(m);
}

/** angle du disque à l'écran (animation CSS) */
function angle(d: HTMLElement): number {
  try { const a = d.getAnimations()[0], n = a && a.effect && a.effect.getComputedTiming(); return n && n.progress != null ? n.progress * TAU : 0; } catch (e) { return 0; }
}
/** vitesse du disque : 1,8 s par tour (--spin-33) × 33/45 et pitch */
function speed(e: HTMLElement) { const r = e.closest<HTMLElement>(".rega.spin"); return r ? TAU / 1.8 * deckRate() : 0; }

function mount(e: HTMLElement): Disc {
  const go = engine(), old = spare.pop(), cv = old ? old.cv : document.createElement("canvas"), id = old ? old.id : ++ids; cv.className = "rg-liq";
  e.insertBefore(cv, e.firstChild); e.classList.add("liq");
  if (!old) { const o = worker ? cv.transferControlToOffscreen() : cv; go({t: "new", id, cv: o}, worker ? [o as OffscreenCanvas] : []); }
  const d: Disc = {id, el: e, cv, w: 0, show: true, off: () => { /* */ }}, host = (e.closest(".rega,.vyprev") || e) as HTMLElement; let px = 0, py = 0, held = false;
  const at = (ev: PointerEvent) => {                                               // point touché, dans le repère du disque
    const r = e.parentElement!.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * 2 - 1, y = (ev.clientY - r.top) / r.height * 2 - 1, a = -angle(e);
    return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
  };
  const down = (ev: PointerEvent) => { [px, py] = at(ev); const r = Math.hypot(px, py); held = r < 1; if (held && r > .1) go({t: "push", id, x: px, y: py, vx: -py / r * 2.4, vy: px / r * 2.4, r: .34}); };
  const move = (ev: PointerEvent) => { if (!held) return; const [x, y] = at(ev); go({t: "push", id, x, y, vx: (x - px) * 16, vy: (y - py) * 16, r: .3}); px = x; py = y; };
  const up = () => { held = false; }, ends = ["pointerup", "pointercancel", "pointerleave"] as const;
  /* départ, arrêt, 33/45 : le liquide le sait tout de suite */
  const tell = () => { const w = speed(e); if (w !== d.w) { d.w = w; go({t: "spin", id, w, a: angle(e)}); } };
  const mo = new MutationObserver(tell); mo.observe(host, {attributes: true, attributeFilter: ["class", "data-speed", "data-pitch"]});
  const io = typeof IntersectionObserver === "function" ? new IntersectionObserver(l => { const s = l[l.length - 1].isIntersecting; if (s !== d.show) { d.show = s; go({t: "show", id, on: s}); } }) : null; io?.observe(e.parentElement!);
  host.addEventListener("pointerdown", down); host.addEventListener("pointermove", move); ends.forEach(k => host.addEventListener(k, up));
  d.off = () => { mo.disconnect(); io?.disconnect(); host.removeEventListener("pointerdown", down); host.removeEventListener("pointermove", move); ends.forEach(k => host.removeEventListener(k, up)); };
  go({t: "show", id, on: true}); tell(); if (old && !d.w) go({t: "spin", id, w: 0, a: angle(e)});
  return d;
}
/** retire l'image d'un disque ; elle resservira au suivant (même liquide, rien à recréer) */
function release(d: Disc) { d.off(); d.cv.remove(); d.el.classList.remove("liq"); send?.({t: "show", id: d.id, on: false}); spare.push({id: d.id, cv: d.cv}); }

/** la platine est redessinée à chaque disque : on suit */
function scan() {
  if (document.hidden || dead) return;
  const gone = discs.filter(d => !d.el.isConnected); if (gone.length) { discs = discs.filter(d => d.el.isConnected); gone.forEach(release); }
  document.querySelectorAll<HTMLElement>(".rg-disc:not(.liq)").forEach(e => { if (!e.closest(".ttm") && (e.offsetParent !== null || e.parentElement!.offsetWidth)) discs.push(mount(e)); });
}

export function runLiquid(s: VinylStyle) {
  const n = parseInt(s.secondaryColor.slice(1), 16); color = [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; on = true;
  engine()({t: "color", c: color});
  if (!timer) timer = setInterval(scan, 250);
  scan();
}
export function stopLiquid() {
  on = false; if (timer) clearInterval(timer); timer = undefined;
  discs.forEach(release); discs = [];
}
