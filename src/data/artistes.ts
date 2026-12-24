/* =====================================================================
   ARTISTES VÉRIFIÉS, LIENS WIKIPÉDIA ET POPULARITÉ, chargés À PART (155 ko compressés, plus d'un tiers de l'app).
   · Première visite : l'accueil s'affiche sans les attendre ; ils arrivent pendant qu'on le lit.
   · Ensuite : déjà sur le téléphone (service worker), l'app les attend avant son premier écran (main.ts).
   Partout ailleurs, importer d'ICI et jamais des fichiers mondial-artistes / -liens / -popularite, sinon ils reviennent dans le gros fichier.
   Tests : vite.config.ts remplace ce module par tests/fixtures/artistes-sync.ts (données tout de suite là).
   ===================================================================== */
import type {WorldArtist} from "./mondial-artistes";
import type {WorldLink} from "./mondial-liens";

export const WORLD_ARTISTS = new Map<string, WorldArtist[]>();
export const WORLD_LINKS = new Map<string, WorldLink>();
let pop: (id: string) => number = () => 0;
export const popularite = (id: string) => pop(id);

const fill = async () => {
  const [a, l, p] = await Promise.all([import("./mondial-artistes"), import("./mondial-liens"), import("./mondial-popularite")]);
  a.WORLD_ARTISTS.forEach((v, k) => WORLD_ARTISTS.set(k, v)); l.WORLD_LINKS.forEach((v, k) => WORLD_LINKS.set(k, v)); pop = p.popularite;
};
let run: Promise<void> | null = null;
/** charge tout une seule fois ; réseau coupé en route → on réessaie, de moins en moins souvent */
export function loadArtists(wait = 2000): Promise<void> {
  const go = (ms: number): Promise<void> => fill().catch(() => new Promise<void>(r => setTimeout(r, ms)).then(() => go(Math.min(ms * 2, 60000))));
  return run || (run = go(wait));
}
