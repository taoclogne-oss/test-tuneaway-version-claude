/* =====================================================================
   IMPORTER UNE LISTE (demande de Tao, 26/12) : une liste écrite à la main, copiée d'une appli de musique ou d'un tableau
   → les vrais albums, cherchés un par un. Rien n'est deviné : « sûr » = le titre ET l'artiste sont dans le texte ; sinon on demande.
   ===================================================================== */
import {ukey} from "../../core/util";
import {akey} from "../../core/store";
import {bareTitle} from "../../services/data";
import type {Album} from "../../core/types";
export const IMPORT_MAX = 150;
/** une ligne propre : sans puce, numéro, case à cocher, prix ni « vinyle » */
export function cleanLine(s: string): string {
  return s.replace(/[\u200b-\u200f\ufeff]/g, "").replace(/^[\s\-–—•·*▪◦●○☐☑✓✔️✅❏\[\]xX]*(?=[\s\-–—•·*▪◦●○☐☑✓✔️✅❏\]])/u, "").replace(/^\s*(?:\d{1,3}\s*[.)\-:]\s+|#\d+\s+)/, "")
    .replace(/\b\d+(?:[.,]\d{1,2})?\s?(?:€|eur\b|euros?\b)/gi, "").replace(/[([]\s*(?:vinyle?s?|2?x?lp|ep|33 ?t(?:ours)?|(?:19|20)\d\d)\s*[)\]]/gi, "").replace(/\s[-–—]\s*(?:vinyle?s?|lp|album)\s*$/i, "").replace(/\s+/g, " ").trim();
}
/** lignes d'un tableau (export Discogs, tableur) : colonnes « artiste » et « titre » reconnues par leur nom */
function table(lines: string[]): string[] | null {
  const sep = [";", "\t", ","].find(x => lines[0].split(x).length > 1); if (!sep) return null;
  const cut = (l: string) => { const out: string[] = []; let cur = "", q = false; for (const c of l) { if (c === '"') q = !q; else if (c === sep && !q) { out.push(cur); cur = ""; } else cur += c; } out.push(cur); return out.map(x => x.trim()); };
  const h = cut(lines[0]).map(x => ukey(x)), a = h.findIndex(x => /^(artist|artiste|artista|kunstler|interprete)s?$/.test(x)), t = h.findIndex(x => /^(title|titre|album|titulo|titel|titolo|release)s?$/.test(x)); if (a < 0 || t < 0) return null;
  return lines.slice(1).map(cut).filter(c => c[a] && c[t]).map(c => c[a].replace(/\s*\(\d+\)$/, "") + " - " + c[t]);
}
export function parseList(text: string): string[] {
  const raw = String(text || "").split(/\r?\n/).filter(l => l.trim()); if (!raw.length) return [];
  const seen = new Set<string>();
  return (table(raw) || raw.map(cleanLine)).filter(l => { const k = ukey(l); if (k.length < 2 || !/\p{L}|\d/u.test(l) || seen.has(k)) return false; seen.add(k); return true; }).slice(0, IMPORT_MAX);
}
const words = (s: string) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/['’]/g, " ").split(/[^\p{L}\p{N}]+/u).filter(Boolean);
/** part des mots de `s` présents dans le texte */
const part = (s: string, W: Set<string>) => { const w = words(s); return w.length ? w.filter(x => W.has(x)).length / w.length : 0; };
const SEP = /\s+[-–—|/:]\s+|\s*[|;:\t]\s*|,\s+|\s+(?:par|by|von|de|di|du)\s+/i;
/** sûr = titre et artiste reconnus ; peut-être = le titre seul (à confirmer par la personne) */
export function pickAlbum(line: string, list: Album[]): {al: Album; sure: boolean} | null {
  const W = new Set(words(line)), whole = ukey(line), parts = line.split(SEP).map(x => ukey(x)).filter(Boolean); let best: {al: Album; sure: boolean} | null = null, top = 0;
  list.forEach((al, i) => {
    const t = bareTitle(al.t) as string, a = part(al.a, W), ti = part(t, W), exact = parts.includes(ukey(t)) || whole === ukey(t + al.a) || whole === ukey(al.a + t);
    if (ti < 1 || /karaoke|tribute|made famous/i.test(al.t + al.a)) return;
    /* même mot pour l'artiste et le titre (« Air », « Metallica ») : il faut qu'il y soit deux fois */
    const same = ukey(t) === ukey(al.a) && words(line).filter(x => x === words(t)[0]).length < 2, art = new Set(words(al.a)), tw = new Set(words(t));
    /* nom d'artiste raccourci (« Bob Marley » pour « Bob Marley & The Wailers ») : tout ce qui n'est pas le titre est dans son nom */
    const rest = words(line).filter(x => !tw.has(x)), short = rest.length > 0 && rest.every(x => art.has(x)), sure = (a >= .6 || (short && rest.length > 1)) && !same;
    if (!sure && !short && ukey(t) !== whole) return;
    const s = (sure ? 4 : 0) + a + (exact ? 2 : 0) + (al.fmt === "album" ? .5 : 0) - i * .01; if (s > top) { top = s; best = {al, sure}; }
  });
  return best;
}
export interface Found { line: string; al: Album | null; sure: boolean }
/** cherche chaque ligne ; titre et artiste sur deux lignes qui se suivent (copie d'une appli de musique) : réunis */
export async function matchLines(lines: string[], find: (q: string) => Promise<Album[]>, tick: (done: number, total: number) => void = () => {}, alive: () => boolean = () => true, second?: (q: string) => Promise<Album[]>): Promise<Found[]> {
  const out: Found[] = [], seen = new Set<string>(); let fails = 0;
  const ask = async (q: string) => { try { const r = pickAlbum(q, await find(q.replace(/\s+[-–—|/:]\s+|[|;:]/g, " "))); fails = 0; return r; } catch (e) { if (++fails > 2) throw e; return null; } };
  const put = (line: string, m: {al: Album; sure: boolean} | null) => { if (m) { const k = akey(m.al); if (seen.has(k)) return; seen.add(k); } out.push({line, al: m ? m.al : null, sure: !!m && m.sure}); };
  for (let i = 0; i < lines.length && alive(); i++) {
    tick(i, lines.length);
    let m = await ask(lines[i]);
    if (!(m && m.sure) && !SEP.test(lines[i]) && lines[i + 1] && !SEP.test(lines[i + 1])) { const two = await ask(lines[i] + " - " + lines[i + 1]); if (two && two.sure) { put(lines[i] + " · " + lines[i + 1], two); i++; continue; } }
    put(lines[i], m);
  }
  /* pas trouvés : une deuxième source, plus lente, pour une dizaine de lignes au plus */
  if (second) for (const x of out.filter(y => !y.al).slice(0, 10)) { if (!alive()) break; try { const m = pickAlbum(x.line, await second(x.line.replace(/\s+[-–—|/:]\s+|[|;:]/g, " "))); if (m && !seen.has(akey(m.al))) { seen.add(akey(m.al)); x.al = m.al; x.sure = m.sure; } } catch (e) { break; } }
  tick(lines.length, lines.length); return out;
}
