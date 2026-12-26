/* « MES GOÛTS » : le bilan, page par page, fait seulement de TES réponses (aucun compteur d'écoute), puis une image à partager. */
import "../collection/recap.css";
import {el, btn, svgBtn, ICON} from "../../core/dom";
import {SET} from "../../core/store";
import {ukey} from "../../core/util";
import {sceneById} from "../discovery/discover";
import {COUNTRIES} from "../../data/countries";
import {drawMap, loadLand, poster, text, png, shareFile, INK, MUT, COP, MONO, type LL} from "../../shared/poster";
import {t as T, tn, nb, countryName} from "../../i18n/i18n";
import {portrait, ofYear, posterPick, questionById, type Answer} from "./tastes";
import {answerPic, answerText} from "./ui-tastes";
import {hear, hush} from "./sound";

const FR = new Map((COUNTRIES as unknown as {c: string; name: string}[]).map(c => [c.c, c.name]));
const label = (a: Answer) => T(questionById(a.q)!.s);
const why = (a: Answer) => el("p", "tq-quote", "« " + a.why + " »");
let layer: HTMLElement | null = null;

export function openPortrait(year: number) {
  if (layer) return;
  const R = portrait(ofYear(year)), w = el("section", "recap"); w.setAttribute("role", "dialog"); w.setAttribute("aria-modal", "true"); w.setAttribute("aria-label", T("Mes goûts"));
  (document.getElementById("app") || document.body).appendChild(w); layer = w;
  const under = [...document.querySelectorAll<HTMLElement>(".tq")]; under.forEach(n => { n.inert = true; });
  type Page = {kick: string; h: string; draw: (b: HTMLElement) => void; snd?: Answer};
  const row = (a: Answer, sub?: string) => { const r = el("div", "tq-row"), d = el("div"); d.append(el("span", "kick", label(a)), el("b", "", answerText(a))); const s = sub ?? a.a; if (s) d.appendChild(el("span", "", s)); if (a.why) d.appendChild(el("span", "tq-why", "« " + a.why + " »")); if (a.k !== "genre") r.appendChild(answerPic(a, "sm")); r.appendChild(d); return r; };
  const P: Page[] = [{kick: T("Ce que j'aime vraiment") + " · " + year, h: SET.name || T("Mes goûts"), snd: R.songs[0], draw: b => {
    const pics = [...R.songs, ...R.artists].filter(a => a.cover).slice(0, 9); if (pics.length >= 3) { const g = el("div", "rc-mosaic"); pics.slice(0, pics.length - pics.length % 3).forEach(a => g.appendChild(answerPic({...a, k: "song"}))); b.appendChild(g); }
    /* la richesse : comptée dans tes réponses, jamais dans tes écoutes */
    const names = new Set([...R.songs.map(a => ukey(a.a)), ...R.artists.map(a => ukey(a.t))].filter(Boolean)), g = new Set(R.genres.map(a => a.g)), lands = new Set(R.genres.map(a => sceneById(a.g)?.pays).filter(Boolean)), d = el("div", "pbig tq-rich");
    [[names.size, names.size > 1 ? T("artistes") : T("artiste")], [g.size, g.size > 1 ? T("genres") : T("genre")], [lands.size, T("pays")]].forEach(([n, l]) => { if (!n) return; const x = el("div"); x.append(el("b", "", String(n)), el("span", "", String(l))); d.appendChild(x); });
    b.append(d, el("p", "rc-p", nb(T("Ici, on ne compte pas tes écoutes : c'est toi qui as tout choisi."))));
  }}];
  /* les moments : une page chacun (quatre au plus), avec l'extrait ; les suivants dans une liste */
  R.songs.slice(0, 4).forEach(a => P.push({kick: label(a), h: a.t, snd: a, draw: b => { b.append(answerPic(a, "xl"), el("p", "rc-p", a.a || "")); if (a.why) b.appendChild(why(a)); }}));
  if (R.songs.length > 4) P.push({kick: T("Ma bande-son"), h: T("Et aussi"), draw: b => R.songs.slice(4).forEach(a => b.appendChild(row(a)))});
  if (R.artists.length) P.push({kick: T("Mes artistes"), h: R.artists[0].t, snd: R.artists[0], draw: b => R.artists.forEach(a => b.appendChild(row(a)))});
  if (R.genres.length) P.push({kick: T("Mes genres"), h: answerText(R.genres[0]), draw: b => {
    const sc = R.genres.map(a => sceneById(a.g)), at = sc.filter(s => !!s).map(s => s!.ll as LL), lands = new Set(sc.filter(s => !!s).map(s => s!.pays));
    if (at.length > 1) { const cv = el("canvas", "rc-map"); b.append(cv, el("p", "rc-p", tn(lands.size, "Tes genres viennent de {n} pays.", "Tes genres viennent de {n} pays.")));
      const paint = (l: GeoJSON.FeatureCollection | null) => { const W = cv.clientWidth || 353, k = Math.min(3, devicePixelRatio || 1); cv.width = W * k; cv.height = Math.round(W * .57) * k; drawMap(cv.getContext("2d")!, l, 0, 0, cv.width, at, k); }; requestAnimationFrame(() => loadLand().then(paint, () => paint(null))); }
    R.genres.forEach((a, i) => b.appendChild(row(a, sc[i] ? sc[i]!.lieu.split(" · ")[0] + " · " + countryName(sc[i]!.pays, FR.get(sc[i]!.pays) || sc[i]!.pays) : "")));
  }});
  if (R.texts.length) P.push({kick: T("Avec mes mots"), h: label(R.texts[0]), draw: b => R.texts.forEach((a, i) => { if (i) b.appendChild(el("div", "kick tq-gap", label(a))); b.appendChild(el("p", "tq-quote xl", "« " + a.t + " »")); })});
  P.push({kick: T("À partager"), h: T("Mes goûts en une image"), draw: b => {
    const im = new Image(); im.className = "rc-img"; im.alt = T("Mes goûts en une image"); let blob: Blob | null = null, url = "";
    const go = btn("big cop", null, async ev => { ev.stopPropagation(); if (blob) await shareFile(blob, "tuneaway-mes-gouts.png", "image/png", T("Mes goûts sur Tuneaway")); }); go.innerHTML = ICON.share + "<span></span>"; go.querySelector("span")!.textContent = T("Partager l'image"); go.disabled = true; b.append(im, go);
    void tastesPNG(posterPick(R), year).then(x => { blob = x; if (!x) return; url = URL.createObjectURL(x); im.src = url; im.onload = () => URL.revokeObjectURL(url); go.disabled = false; });
  }});

  let i = 0; const top = el("header", "rc-top"), segs = el("div", "qz-bar"), body = el("div", "rc-body"); P.forEach(() => segs.appendChild(el("i")));
  const end = () => { hush(); w.remove(); layer = null; under.forEach(n => { n.inert = false; }); document.removeEventListener("keydown", key, true); };
  top.append(segs, svgBtn("ib", ICON.x, T("Fermer"), end)); w.append(top, body);
  const show = () => {
    [...segs.children].forEach((x, k) => { x.className = k < i ? "ok" : k === i ? "on" : ""; }); const p = P[i]; body.textContent = ""; const pg = el("div", "rc-page tq-page"); pg.append(el("div", "kick", p.kick), el("h1", p.h.length > 26 ? "long" : "", p.h)); p.draw(pg); body.appendChild(pg); body.scrollTop = 0;
    if (p.snd) void hear(p.snd); else hush();        // toujours dans l'appui « Suite » : l'iPhone accepte le son
    const nav = el("div", "rc-nav"); if (i) nav.appendChild(btn("big ghost", T("Retour"), () => { i--; show(); })); nav.appendChild(btn("big " + (i === P.length - 1 ? "ghost" : "cop"), i === P.length - 1 ? T("Fermer") : T("Suite"), () => next())); w.querySelector(".rc-nav")?.remove(); w.appendChild(nav);
  };
  const next = () => { if (i === P.length - 1) end(); else { i++; show(); } };
  body.addEventListener("click", e => { if ((e.target as Element).closest("button,a")) return; const r = body.getBoundingClientRect(); if ((e.clientX - r.left) / r.width < .3) { if (i) { i--; show(); } } else if (i < P.length - 1) next(); });
  const key = (e: KeyboardEvent) => { if (e.key === "Escape") { e.stopImmediatePropagation(); end(); } else if (e.key === "ArrowRight" && i < P.length - 1) next(); else if (e.key === "ArrowLeft" && i) { i--; show(); } };
  document.addEventListener("keydown", key, true); show();
}

/** l'affiche : tes réponses, en toutes lettres */
async function tastesPNG(L: Answer[], year: number) {
  const W = 1080, H = 1920, {cv, c} = await poster(W, H, "Tuneaway" + (SET.name ? " · " + SET.name : ""), T("Mes goûts") + " " + year), step = Math.min(215, 1500 / Math.max(1, L.length));
  L.forEach((a, k) => { const y = 345 + k * step; if (k) { c.fillStyle = "#26262B"; c.fillRect(80, y - 58, W - 160, 2); } text(c, label(a).toUpperCase(), 80, y, 500, 27, COP, {font: MONO, max: W - 160}); text(c, answerText(a), 77, y + 68, 800, 62, INK, {max: W - 160}); if (a.a) text(c, a.a, 80, y + 112, 600, 34, MUT, {max: W - 160}); });
  text(c, "TUNEAWAY.GITHUB.IO", 80, H - 60, 500, 26, COP, {font: MONO}); return png(cv);
}
