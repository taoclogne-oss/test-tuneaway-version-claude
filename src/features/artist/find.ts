/* Retrouver un artiste d'après ce qui est tapé : la même règle dans l'Atlas et dans le Shop (pur : testé). */
import {ukey} from "../../core/util";
/** à quel point un nom correspond : 4 identique, 3 commence par, 2 un de ses mots commence par (« sting » ≠ « Casting ») */
export function nameRank(name: string, k: string): number {
  const n = ukey(name); if (!k || !n) return 0;
  if (n === k) return 4; if (n.startsWith(k)) return 3;
  const words = String(name).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  for (let i = 1; i < words.length; i++) if (words.slice(i).join("").startsWith(k)) return 2;
  return 0;
}
export interface FoundArtist { n: string; dz: number; pic: string | null; fans: number }
export interface DzFound { artists: FoundArtist[]; albums: import("../../core/types").Album[]; tracks: {t: string; a: string; al: import("../../core/types").Album}[] }
/** Deezer ajoute des artistes « voisins » : on garde ceux dont le nom correspond (sinon le premier, le plus pertinent) ; un homonyme presque inconnu est écarté */
export function namedArtists(list: FoundArtist[], q: string): FoundArtist[] {
  const k = ukey(q), named = list.filter(a => nameRank(a.n, k) && !list.some(b => b !== a && ukey(b.n) === ukey(a.n) && a.fans < b.fans / 100)); return named.length ? named : list.slice(0, 1);
}
