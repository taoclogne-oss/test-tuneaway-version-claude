/* =====================================================================
   PRESSAGE DU VINYLE : choisir la matière du disque et voir le résultat EN DIRECT. Deux endroits :
   · onglet Platine, bouton rond : tiroir compact sans voile, la vraie platine reste visible au-dessus ;
   · Collection › Réglages, sous la platine : le disque en grand, puis Style et Couleur (même mise en forme que la platine).
   ===================================================================== */
import {el, btn, openSheet, toast} from "../../core/dom";
import {FINISHES, PRESETS, VINYL_DEFAULT, OPACITY_MIN, loadVinyl, saveVinyl, applyVinyl, onVinyl, withFinish, withPreset, hasOpacity, hasSecond, miniMask, rgba, type VinylStyle, type Preset} from "./vinyl-style";
import {t as T, tk} from "../../i18n/i18n";

/** fond d'une pastille : la première couleur (la seconde passe par le même motif que le disque) ; sans motif, un aperçu en CSS */
export function chipBg(s: VinylStyle): string {
  const a = hasOpacity(s.finish) ? s.opacity : 1, c1 = rgba(s.primaryColor, a), c2 = s.secondaryColor;
  if (!hasSecond(s.finish) || miniMask(s.finish)) return c1;
  if (s.finish === "splatter") return `radial-gradient(circle at 30% 34%,${c2} 0 11%,transparent 12%),radial-gradient(circle at 70% 64%,${c2} 0 8%,transparent 9%),radial-gradient(circle at 64% 26%,${c2} 0 5%,transparent 6%),${c1}`;
  if (s.finish === "split") return `linear-gradient(${c1} 50%,${c2} 50%)`;
  if (s.finish === "burst") return `radial-gradient(closest-side,${c2} 58%,${c1} 62%)`;
  return `linear-gradient(128deg,${c1} 0 34%,${c2} 46%,${c1} 58%,${c2} 74%,${c1} 86%)`;
}
/** petit disque d'une matière */
function miniDisc(s: VinylStyle): HTMLElement {
  const d = el("i", "vydot"), m = miniMask(s.finish); d.style.background = chipBg(s);
  if (m) { const c = el("b"); c.style.background = s.secondaryColor; c.style.setProperty("--m", `url("${m}")`); d.appendChild(c); }
  return d;
}
const same = (s: VinylStyle, p: Preset) => Object.entries(p.s).every(([k, v]) => k === "opacity" ? Math.abs(s.opacity - (v as number)) < .01 : String(s[k as keyof VinylStyle]).toUpperCase() === String(v).toUpperCase());

/** couleurs libres + opacité : mis à jour sans être reconstruits (on ne casse jamais un glissement en cours) */
function controls(get: () => VinylStyle, set: (n: VinylStyle, live?: boolean) => void) {
  const ctl = el("div", "vyp-ctl");
  const colorRow = (label: string, key: "primaryColor" | "secondaryColor") => {
    const lab = el("label", "vyp-color"), inp = el("input"); inp.type = "color"; inp.dataset.k = key;
    inp.addEventListener("input", () => set({...get(), [key]: inp.value.toUpperCase()}, true));
    lab.append(inp, el("span", "", label)); return {lab, inp};
  };
  const c1 = colorRow(T("Couleur"), "primaryColor"), c2 = colorRow(T("Seconde couleur"), "secondaryColor");
  const opBox = el("label", "vyp-op"), opTxt = el("span", "", ""), op = el("input");
  op.type = "range"; op.min = String(OPACITY_MIN * 100); op.max = "100"; op.step = "1";
  op.addEventListener("input", () => set({...get(), opacity: +op.value / 100}, true));
  const opHead = el("span", "vyp-oph"); opHead.append(el("span", "", T("Opacité")), opTxt);
  opBox.append(opHead, op);
  const colors = el("div", "vyp-colors"); colors.append(c1.lab, c2.lab);
  ctl.append(colors, opBox);
  const draw = () => {
    const s = get();
    ctl.hidden = s.finish === "classic";
    c2.lab.hidden = !hasSecond(s.finish); opBox.hidden = !hasOpacity(s.finish);
    if (document.activeElement !== c1.inp) c1.inp.value = s.primaryColor.toLowerCase();
    if (document.activeElement !== c2.inp) c2.inp.value = s.secondaryColor.toLowerCase();
    if (document.activeElement !== op) op.value = String(Math.round(s.opacity * 100));
    opTxt.textContent = Math.round(s.opacity * 100) + " %";
  };
  return {ctl, draw};
}

/** Réglages : le disque en grand, puis Style et Couleur, comme la platine juste au-dessus */
export function vinylPicker(): HTMLElement {
  let s = loadVinyl(), saveT: ReturnType<typeof setTimeout> | undefined, mine = false;
  const box = el("div", "ttfinish vyset"), prev = el("div", "vyprev"), rows = el("div", "ttrows"); prev.setAttribute("aria-hidden", "true");
  const disc = el("div", "rg-disc"), lab = el("div", "rg-label blank"); lab.appendChild(el("span", "", "Tuneaway"));
  disc.append(el("div", "rg-press"), el("div", "rg-fine"), el("div", "rg-grooves"), lab, el("i", "rg-spindle"));
  prev.append(disc, el("div", "rg-sheen"));
  const chip = (key: string, look: VinylStyle, name: string, on: boolean, fn: () => void) => {
    const t = btn("ttth" + (on ? " on" : ""), null, fn); t.setAttribute("aria-pressed", String(on)); t.dataset.k = key;
    t.append(miniDisc(look), el("span", "", T(name))); return t;
  };
  const row = (label: string, kids: HTMLElement[]) => {
    rows.appendChild(el("p", "ttlab", T(label)));
    const r = el("div", "ttthemes"); r.setAttribute("role", "group"); r.setAttribute("aria-label", T(label)); r.append(...kids); rows.appendChild(r);
  };
  const ctl = controls(() => s, (n, live) => set(n, live));
  function draw() {
    const focused = (document.activeElement as HTMLElement | null)?.dataset?.k;
    rows.textContent = "";
    row(tk("Style"), FINISHES.map(([f, name]) => chip("f:" + f, f === s.finish ? s : withFinish(s, f), name, f === s.finish, () => { if (f !== s.finish) set(withFinish(s, f)); })));
    const list = PRESETS[s.finish];
    if (list.length) row(tk("Couleur"), list.map((p, n) => chip("p:" + n, withPreset(s, p), p.name, same(s, p), () => set(withPreset(s, p)))));
    ctl.draw();
    if (focused && /^[fp]:/.test(focused)) rows.querySelector<HTMLElement>(`[data-k="${focused}"]`)?.focus();   // clavier : on garde sa place
  }
  function save() { clearTimeout(saveT); mine = true; saveVinyl(s); mine = false; }
  function set(n: VinylStyle, live = false) {
    s = n; applyVinyl(s); draw(); clearTimeout(saveT);
    if (live) saveT = setTimeout(save, 400); else save();
  }
  /* changé ailleurs (tiroir de la Platine, compte) : les pastilles suivent */
  const off = onVinyl(n => { if (mine) return; if (!box.isConnected) { off(); return; } s = n; draw(); });
  box.append(prev, rows, ctl.ctl); draw();
  return box;
}

/** ouvre le réglage du pressage, platine visible (l'écran Platine remonte en haut) */
export function openPressage() {
  const V = document.getElementById("v-deck");
  if (V && V.scrollTop > 0) { try { V.scrollTo({top: 0, behavior: "smooth"}); } catch (e) { V.scrollTop = 0; } }
  vinylPanel();
}
export function vinylPanel() {
  let s = loadVinyl(), saveT: ReturnType<typeof setTimeout> | undefined;
  const root = el("div", "sh-pad vyp");
  const head = el("div", "vyp-head"), ttl = el("div");
  ttl.append(el("div", "kick", T("Pressage du vinyle")), el("h2", "sh-h", T("Style du disque")));
  const reset = btn("lnk vyp-reset", T("Réinitialiser"), () => { set({...VINYL_DEFAULT}); toast(T("Retour au noir classique")); });
  head.append(ttl, reset); root.appendChild(head);

  /* les 8 matières (la rangée défile : celle qu'on choisit vient au milieu) */
  const center = (smooth: boolean) => {
    const cur = fins.querySelector<HTMLElement>(".on"); if (!cur) return;
    const left = cur.offsetLeft - fins.offsetLeft - (fins.clientWidth - cur.offsetWidth) / 2;
    try { fins.scrollTo({left, behavior: smooth ? "smooth" : "auto"}); } catch (e) { fins.scrollLeft = left; }
  };
  const fins = el("div", "seg vyp-fin"); fins.setAttribute("role", "group"); fins.setAttribute("aria-label", T("Matière"));
  FINISHES.forEach(([id, tab]) => { const b = btn("", T(tab), () => { if (s.finish !== id) set(withFinish(s, id)); center(true); }); b.dataset.f = id; fins.appendChild(b); });
  const desc = el("p", "vyp-desc");
  const chips = el("div", "vyp-chips");

  const c = controls(() => s, (n, live) => set(n, live));
  root.append(fins, desc, chips, c.ctl);

  let chipsFor: string | null = null;
  function drawChips() {
    const list = PRESETS[s.finish];
    if (chipsFor !== s.finish) {
      chipsFor = s.finish; chips.textContent = "";
      list.forEach(p => {
        const b = btn("vyp-chip", null, () => set(withPreset(s, p))); b.setAttribute("aria-label", T(p.name));
        const disc = miniDisc({...s, ...p.s, finish: s.finish} as VinylStyle);
        b.append(disc, el("span", "", T(p.name))); chips.appendChild(b);
      });
      chips.hidden = !list.length;
    }
    [...chips.children].forEach((b, k) => { const on = same(s, list[k]); b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); });
  }
  /** met le panneau à jour sans le reconstruire (on ne casse jamais un glissement en cours) */
  function draw() {
    fins.querySelectorAll<HTMLButtonElement>("button").forEach(b => { const on = b.dataset.f === s.finish; b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); });
    const f = FINISHES.find(x => x[0] === s.finish)!;
    desc.textContent = T(f[2]) + " · " + T(f[3]);
    drawChips();
    c.draw();
    reset.hidden = s.finish === "classic";
  }
  /** applique tout de suite (la platine change en direct), enregistre un peu après (pas à chaque pixel du curseur) */
  function set(n: VinylStyle, live = false) {
    s = n; applyVinyl(s); draw();
    clearTimeout(saveT);
    if (live) saveT = setTimeout(() => saveVinyl(s), 400); else saveVinyl(s);
  }
  draw();
  requestAnimationFrame(() => center(false));
  openSheet(root, {clear: true, closeButton: true, onClose: () => { clearTimeout(saveT); saveVinyl(s); }});
}
