/* « TON ANNÉE » : le bilan, page par page (toucher à droite pour avancer, à gauche pour revenir), puis une image à partager. */
import "./recap.css";
import {el, btn, svgBtn, ICON, cover, toast} from "../../core/dom";
import {log, recent, SET} from "../../core/store";
import {SC, decLabel} from "../discovery/curation";
import {worldById} from "../../data/mondial";
import {NAV} from "../../app/nav";
import {t as T, tk, tn, lbl, nb, fmtNum, fmtDate} from "../../i18n/i18n";
import {drawMap, loadLand, poster, text, png, shareFile, INK, MUT, COP, MONO} from "../../shared/poster";
import {recap, recapYears, RECAP_MIN, type Recap, type Count} from "./recap";
import {entryAlbum} from "./history";
import {cname} from "./ui-coll";
import type {LogEntry} from "../../core/store";

const gname = (id: string) => (SC as unknown as Map<string, {nom: string}>).get(id)?.nom || worldById.get(id)?.nom || id;
const dname = decLabel as (d: number) => string;
const EARTH = 40075;

/** carte d'entrée, dans le Passeport */
export function recapCard() {
  const years = recapYears(log()), now = new Date().getFullYear(), y = years.find(v => v.n >= RECAP_MIN), n = years.find(v => v.y === now)?.n || 0;
  const b = btn("rc-card", null, () => y && openRecap(y.y)), d = el("div"); d.append(el("span", "kick", T("Ton année")), el("b", "", String(y ? y.y : now)));
  d.appendChild(el("span", "", y ? tn(y.n, "{n} disque, un tour du monde", "{n} disques, un tour du monde") : tn(RECAP_MIN - n, "Encore {n} disque à écouter pour l'ouvrir", "Encore {n} disques à écouter pour l'ouvrir")));
  b.append(d, el("i", "", y ? "→" : n + "/" + RECAP_MIN)); b.disabled = !y; return b;
}

function bars<V extends string | number>(L: Count<V>[], name: (v: V) => string, max = 5) {
  const box = el("div", "rc-bars"), top = Math.max(1, ...L.map(x => x.n));
  L.slice(0, max).forEach((x, i) => { const r = el("div", "rc-bar" + (x.n === top ? " top" : "")), t = el("i"); t.style.setProperty("--w", Math.round(x.n / top * 100) + "%"); t.style.setProperty("--d", i * 60 + "ms"); r.append(el("span", "", name(x.v)), el("b", "", String(x.n)), t); box.appendChild(r); }); return box;
}
const big = (n: string, label: string) => { const d = el("div", "rc-big"); d.append(el("b", "", n), el("span", "", label)); return d; };

let layer: HTMLElement | null = null;
export function openRecap(year: number) {
  if (layer) return;
  const R = recap(log(), year), w = el("section", "recap"); w.setAttribute("role", "dialog"); w.setAttribute("aria-modal", "true"); w.setAttribute("aria-label", T("Ton année") + " " + year);
  (document.getElementById("app") || document.body).appendChild(w); layer = w;
  const under = ["views", "mini", "tabs"].map(id => document.getElementById(id)).filter((n): n is HTMLElement => !!n); under.forEach(n => { n.inert = true; });
  const inYear = log().filter(e => new Date(e.t).getFullYear() === year);
  const disc = (e: LogEntry, label: string) => { const b = btn("rc-disc", null, async ev => { ev.stopPropagation(); const al = await entryAlbum(e); if (!al) { toast(T("Disque introuvable en écoute pour l'instant")); return; } end(); NAV.play(al, {autoplay: true, ctx: {kind: "log", ...lbl(tk("Ton année"))}}); }); const d = el("div"); d.append(el("span", "kick", label), el("b", "", e.al), el("span", "", e.a)); b.append(cover({cover: e.cover, a: e.a, t: e.al}), d); b.setAttribute("aria-label", T("Écouter {0} sur la platine", {0: e.al})); return b; };
  type Page = {kick: string; h: string; draw: (b: HTMLElement) => void};
  const P: Page[] = [{kick: T("Ton année"), h: String(year), draw: b => {
    const g = el("div", "rc-mosaic"); recent(9, inYear).forEach(e => g.appendChild(cover({cover: e.cover, a: e.a, t: e.al}))); b.append(g, big(fmtNum(R.discs), R.discs > 1 ? T("disques différents") : T("disque")));
    b.appendChild(el("p", "rc-p", nb(tn(R.days, "sur {n} jour d'écoute", "sur {n} jours d'écoute") + (R.run > 1 ? " · " + T("jusqu'à {0} jours d'affilée", {0: R.run}) : ""))));
  }}];
  if (R.route.length > 1) P.push({kick: T("Ton voyage"), h: T("{0} km sans bouger", {0: fmtNum(R.km)}), draw: b => {
    const cv = el("canvas", "rc-map"); b.append(cv, el("p", "rc-p", nb(R.km >= EARTH ? T("D'un disque à l'autre, tu as fait {0} fois le tour de la Terre.", {0: fmtNum(Math.round(R.km / EARTH * 10) / 10)}) : T("La distance entre les lieux de naissance de tes disques, dans l'ordre où tu les as écoutés."))));
    const paint = (land: GeoJSON.FeatureCollection | null) => { const W = cv.clientWidth || 353, k = Math.min(3, devicePixelRatio || 1); cv.width = W * k; cv.height = Math.round(W * .57) * k; drawMap(cv.getContext("2d")!, land, 0, 0, cv.width, R.route, k); };
    requestAnimationFrame(() => loadLand().then(paint, () => paint(null)));
  }});
  if (R.countries.length) P.push({kick: T("Tes pays"), h: cname(R.countries[0].v), draw: b => { b.append(big(String(R.countries.length), R.countries.length > 1 ? T("pays écoutés") : T("pays écouté")), bars(R.countries, cname)); }});
  if (R.genres.length) P.push({kick: T("Tes genres"), h: gname(R.genres[0].v), draw: b => { b.append(big(String(R.genres.length), R.genres.length > 1 ? T("genres différents") : T("genre")), bars(R.genres, gname)); }});
  if (R.decades.length) { const top = R.decades.reduce((a, b) => (b.n > a.n ? b : a)); P.push({kick: T("Ton époque"), h: T("Les {0}", {0: dname(top.v)}), draw: b => { const c = el("div", "rc-cols"), max = top.n; R.decades.forEach((x, i) => { const r = el("div", x === top ? "top" : ""), t = el("i"); t.style.setProperty("--h", Math.max(4, Math.round(x.n / max * 100)) + "%"); t.style.setProperty("--d", i * 60 + "ms"); const f = el("div"); f.appendChild(t); r.append(el("b", "", String(x.n)), f, el("span", "", (x.v >= 2000 ? x.v : String(x.v).slice(2)) + "s")); c.appendChild(r); }); b.appendChild(c); }}); }
  P.push({kick: T("Ton artiste"), h: R.artists[0]?.v || "", draw: b => {
    const a = R.artists[0], e = inYear.find(x => x.a === a.v)!; b.appendChild(el("p", "rc-p", tn(a.n, "{n} écoute cette année", "{n} écoutes cette année")));
    b.appendChild(disc(R.top || e, R.top ? T("Le disque le plus écouté") : T("Son dernier disque passé"))); if (R.first && R.first !== (R.top || e)) b.appendChild(disc(R.first, T("Le tout premier, le {0}", {0: fmtDate(R.first.t, {day: "numeric", month: "long"})})));
    if (R.artists.length > 2) { const m = bars(R.artists, x => x); m.classList.add("more"); b.appendChild(m); }
  }});
  P.push({kick: T("À partager"), h: T("Ton année en une image"), draw: b => {
    const im = new Image(); im.className = "rc-img"; im.alt = T("Ton année en une image"); let blob: Blob | null = null, url = "";
    const go = btn("big cop", null, async ev => { ev.stopPropagation(); if (blob) await shareFile(blob, `tuneaway-${year}.png`, "image/png", T("Mon année {0} sur Tuneaway", {0: year})); }); go.innerHTML = ICON.share + "<span></span>"; go.querySelector("span")!.textContent = T("Partager l'image"); go.disabled = true; b.append(im, go);
    void yearPNG(R).then(x => { blob = x; if (!x) return; url = URL.createObjectURL(x); im.src = url; im.onload = () => URL.revokeObjectURL(url); go.disabled = false; });
  }});

  let i = 0; const top = el("header", "rc-top"), segs = el("div", "qz-bar"), body = el("div", "rc-body"); P.forEach(() => segs.appendChild(el("i")));
  const end = () => { w.remove(); layer = null; under.forEach(n => { n.inert = false; }); document.removeEventListener("keydown", key); };
  top.append(segs, svgBtn("ib", ICON.x, T("Fermer"), end)); w.append(top, body);
  const show = () => { [...segs.children].forEach((x, k) => { x.className = k < i ? "ok" : k === i ? "on" : ""; }); const p = P[i]; body.textContent = ""; const pg = el("div", "rc-page"); pg.append(el("div", "kick", p.kick), el("h1", "", p.h)); p.draw(pg); body.appendChild(pg); body.scrollTop = 0;
    const nav = el("div", "rc-nav"); if (i) nav.appendChild(btn("big ghost", T("Retour"), () => { i--; show(); })); nav.appendChild(btn("big " + (i === P.length - 1 ? "ghost" : "cop"), i === P.length - 1 ? T("Fermer") : T("Suite"), () => next())); w.querySelector(".rc-nav")?.remove(); w.appendChild(nav); };
  const next = () => { if (i === P.length - 1) end(); else { i++; show(); } };
  /* toucher la page : à droite on avance, à gauche on revient (les boutons du bas font la même chose) */
  body.addEventListener("click", e => { if ((e.target as Element).closest("button,a")) return; const r = body.getBoundingClientRect(); if ((e.clientX - r.left) / r.width < .3) { if (i) { i--; show(); } } else if (i < P.length - 1) next(); });
  const key = (e: KeyboardEvent) => { if (e.key === "Escape") end(); else if (e.key === "ArrowRight" && i < P.length - 1) next(); else if (e.key === "ArrowLeft" && i) { i--; show(); } };
  document.addEventListener("keydown", key); show();
}

async function yearPNG(R: Recap) {
  const W = 1080, H = 1920, {cv, c} = await poster(W, H, "Tuneaway" + (SET.name ? " · " + SET.name : ""), T("Mon année {0}", {0: R.year}));
  drawMap(c, await loadLand().catch(() => null), 40, 338, W - 80, R.route, 2.4);
  const Y = 1040; text(c, fmtNum(R.km) + " km", 76, Y, 800, 132, INK, {max: W - 150}); text(c, T("d'un disque à l'autre").toUpperCase(), 80, Y + 50, 500, 28, MUT, {font: MONO, max: W - 160});
  ([[R.discs, R.discs > 1 ? T("disques") : T("disque")], [R.countries.length, T("pays")], [R.genres.length, T("genres")]] as [number, string][]).forEach(([n, l], k) => { const x = 80 + k * 320; text(c, fmtNum(n), x - 4, Y + 210, 800, 110, COP, {max: 300}); text(c, l.toUpperCase(), x, Y + 254, 500, 26, MUT, {font: MONO, max: 300}); });
  const top = R.decades.length ? R.decades.reduce((a, b) => (b.n > a.n ? b : a)) : null;
  ([[T("Pays"), R.countries[0] && cname(R.countries[0].v)], [T("Genre"), R.genres[0] && gname(R.genres[0].v)], [T("Époque"), top && dname(top.v)], [T("Artiste"), R.artists[0]?.v]] as [string, string | null | undefined][]).filter(x => x[1]).forEach(([l, v], k) => { const y = Y + 370 + k * 104; c.fillStyle = "#26262B"; c.fillRect(80, y - 62, W - 160, 2); text(c, l.toUpperCase(), 80, y, 500, 26, MUT, {font: MONO}); text(c, String(v), 330, y + 6, 800, 48, INK, {max: W - 410}); });
  text(c, "TUNEAWAY.GITHUB.IO", 80, H - 70, 500, 26, COP, {font: MONO}); return png(cv);
}
