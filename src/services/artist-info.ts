/* =====================================================================
   PAGE D'UN ARTISTE : photo et titres les plus écoutés (Deezer), présentation (Wikipédia, CC BY-SA).
   La bonne personne, jamais un homonyme : l'identifiant Deezer mène à la fiche Wikidata qui le porte (propriété P2722),
   donc au bon article. Sans ce lien : un article qui porte exactement ce nom ET parle de musique, sinon rien.
   Caches : « ph17wa: » (présentation, 30 jours), mémoire pour Deezer. Une panne n'est jamais retenue comme « rien trouvé ».
   ===================================================================== */
import {fetchT} from "./net";
import {jsonp as jsonp0, sanitizeAlbum} from "./data";
import {trimText, wikiLangs, type History} from "./liner";
import {ukey} from "../core/util";
import type {Album} from "../core/types";
type Json = any;
const jsonp = (u: string) => (jsonp0 as unknown as (u: string) => Promise<Json>)(u), alb = (a: object) => (sanitizeAlbum as unknown as (a: object) => Album | null)(a);
const DZ = "https://api.deezer.com/";

/* ---------- Deezer : l'identifiant, la photo, les titres ---------- */
export interface ArtistTop { t: string; al: Album }
export interface ArtistCard { dz: number | null; pic: string | null; fans: number; top: ArtistTop[] }
const cards = new Map<string, Promise<ArtistCard>>();
/** photo utilisable ? (Deezer renvoie une silhouette vide quand il n'en a pas : « /artist// ») */
export const realPic = (u: unknown) => typeof u === "string" && /^https:\/\//.test(u) && !/\/artist\/\//.test(u) ? u : null;
export function artistCard(n: string, dz?: number | null, ja?: string | null): Promise<ArtistCard> {
  const k = dz ? "#" + dz : ukey(n), had = cards.get(k); if (had) return had;
  const p = (async (): Promise<ArtistCard> => {
    let id = dz || null, x: Json = null;
    if (!id) {
      const s = await jsonp(DZ + "search/artist?q=" + encodeURIComponent(n) + "&limit=10&output=jsonp"), names = [n, ja].filter(Boolean).map(v => ukey(v));
      /* plusieurs artistes du même nom : le plus suivi */
      x = ((s && s.data) || []).filter((a: Json) => a.id && names.includes(ukey(a.name))).sort((a: Json, b: Json) => (b.nb_fan || 0) - (a.nb_fan || 0))[0] || null; id = x ? +x.id : null;
    }
    if (!id) return {dz: null, pic: null, fans: 0, top: []};
    const [a, t] = await Promise.all([x || jsonp(DZ + "artist/" + id + "?output=jsonp"), jsonp(DZ + "artist/" + id + "/top?limit=5&output=jsonp").catch(() => null)]);
    const top = ((t && t.data) || []).map((r: Json) => ({t: String(r.title || "").slice(0, 100), al: r.album && r.album.id ? alb({id: "dz" + r.album.id, t: r.album.title, a: (r.artist && r.artist.name) || n, cover: r.album.cover_big || r.album.cover_medium, year: null}) : null})).filter((r: {t: string; al: Album | null}) => r.t && r.al) as ArtistTop[];
    return {dz: id, pic: realPic(a && (a.picture_xl || a.picture_big)), fans: +(a && a.nb_fan) || 0, top};
  })();
  cards.set(k, p); p.catch(() => cards.delete(k)); return p;
}

/* ---------- Wikipédia ---------- */
/** l'article parle bien de musique (début du texte seulement) */
export const aboutMusic = (s: string) => /musi[ckq]|músic|music|song|singer|chant|cantant|cantaut|sänger|rapp|\bband\b|\bgroupe\b|\bgrupo\b|\bgruppo\b|\bduo\b|\bdj\b|compos|kompon|guitar|pianist|jazz|rock|\bpop\b|歌手|音楽|ミュージシャン|バンド|作曲/i.test(s.slice(0, 420));
/** texte de Wikipédia nettoyé : prononciations vides, espaces en trop */
export const cleanIntro = (s: string) => s.replace(/\(\s*[,;:\s]*\)/g, "").replace(/\s+([,.])/g, "$1").replace(/[ \t]+/g, " ").trim();
const api = async (host: string, q: string): Promise<Json> => { const r = await fetchT(`https://${host}/w/api.php?${q}&format=json&origin=*`); if (!r.ok) throw new Error(host + " " + r.status); return r.json(); };
/** l'introduction complète d'un article (null = page absente, vide ou d'homonymie) */
async function intro(lang: string, title: string): Promise<History | null> {
  const d = await api(lang + ".wikipedia.org", "action=query&prop=extracts%7Cpageprops&ppprop=disambiguation&exintro=1&explaintext=1&redirects=1&titles=" + encodeURIComponent(title));
  const p: Json = Object.values((d && d.query && d.query.pages) || {})[0]; if (!p || !p.extract || (p.pageprops && "disambiguation" in p.pageprops)) return null;
  return {text: cleanIntro(String(p.extract)), url: `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(String(p.title).replace(/ /g, "_"))}`, lang, title: String(p.title)};
}
async function byDeezerId(dz: number): Promise<History | null> {
  const s = await api("www.wikidata.org", "action=query&list=search&srlimit=3&srsearch=" + encodeURIComponent("haswbstatement:P2722=" + dz));
  const ids: string[] = ((s && s.query && s.query.search) || []).map((x: Json) => String(x.title)).filter((x: string) => /^Q\d+$/.test(x)); if (!ids.length) return null;
  const langs = wikiLangs(), d = await api("www.wikidata.org", `action=wbgetentities&props=sitelinks&ids=${ids.join("%7C")}&sitefilter=${langs.map(l => l + "wiki").join("%7C")}`);
  for (const l of langs) for (const id of ids) { const t = d.entities?.[id]?.sitelinks?.[l + "wiki"]?.title; if (t) { const h = await intro(l, t); if (h && h.text.length > 40) return h; } }
  return null;
}
async function byName(names: string[]): Promise<History | null> {
  const want = names.map(n => ukey(n));
  for (const l of wikiLangs()) {
    const s = await api(l + ".wikipedia.org", "action=query&list=search&srlimit=6&srsearch=" + encodeURIComponent(names[0] + " music"));
    for (const r of (s && s.query && s.query.search) || []) {
      if (!want.includes(ukey(String(r.title).replace(/\s*\(.*\)$/, "")))) continue;
      const h = await intro(l, r.title); if (h && h.text.length > 40 && aboutMusic(h.text)) return h;
    }
  }
  return null;
}
const bios = new Map<string, Promise<History | null>>(), DAY = 864e5;
/** la présentation d'un artiste, dans la langue choisie d'abord ; null = pas d'article sûr */
export function artistBio(n: string, dz?: number | null, ja?: string | null): Promise<History | null> {
  const k = "ph17wa:" + (dz ? "#" + dz : ukey(n)) + ":" + wikiLangs()[0], had = bios.get(k); if (had) return had;
  try { const c = JSON.parse(localStorage.getItem(k) || "null"); if (c && Date.now() - c.at < (c.v ? 30 : 3) * DAY) { const p = Promise.resolve(c.v as History | null); bios.set(k, p); return p; } } catch (e) { /* copie illisible */ }
  const p = (async () => (dz ? await byDeezerId(dz) : null) || byName([n, ja].filter(Boolean) as string[]))().then(h => h && {...h, text: trimText(h.text, 900)});
  bios.set(k, p);
  p.then(v => { try { localStorage.setItem(k, JSON.stringify({at: Date.now(), v})); } catch (e) { /* mémoire pleine */ } }, () => bios.delete(k));
  return p;
}
