/* =====================================================================
   Déménagement (09/12/2026) : taoclogne-oss.github.io/vinyle/ → tuneaway.github.io/
   L'ancienne adresse renvoie ici en emportant tes données de ce téléphone dans le lien :
   « #…&ph17move=<z|j><données> » (z = compressé gzip, j = texte brut ; base64 « URL »).
   · Seulement les clés « ph17: » (jamais la session « ph17auth: »), noms inchangés.
   · Seulement si ce téléphone n'a encore aucun de TES disques ici (on n'écrase jamais une collection).
   · Seulement si l'on arrive vraiment de l'ancienne adresse (document.referrer) : un lien
     fabriqué ailleurs ne peut rien glisser dans ton téléphone.
   Ce module est importé EN PREMIER par main.ts : MOVING = vrai → l'app ne démarre pas,
   on range les données puis on recharge la page (sans le morceau « ph17move »).
   ===================================================================== */
import {TEST2} from "./edition";
export const OLD_ORIGIN = "https://taoclogne-oss.github.io";
const RE = /[#&]ph17move=([zj])([A-Za-z0-9_-]*)/;

const unb64u = (s: string) => {
  const b = atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4));
  const u = new Uint8Array(new ArrayBuffer(b.length));
  for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
  return u;
};
/** texte JSON contenu dans le morceau « ph17move » */
export async function decodeMove(kind: string, data: string): Promise<string> {
  const bytes = unb64u(data);
  if (kind === "j") return new TextDecoder().decode(bytes);
  return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
}
/** ce téléphone a-t-il déjà TES disques à cette adresse ? (une simple visite — langue, accueil — ne compte pas) */
const MINE = ["heart", "side", "own", "want", "crates", "reviews", "log"];
export function hasLocal(store: Pick<Storage, "getItem"> = localStorage): boolean {
  return MINE.some(k => { const v = store.getItem("ph17:" + k); return !!v && !/^(\[\]|\{\}|null)$/.test(v); });
}
/** écrit les clés « ph17: » valides ; renvoie leur nombre */
export function applyMove(json: string, store: Pick<Storage, "setItem"> = localStorage): number {
  const d = JSON.parse(json) as Record<string, unknown>;
  if (!d || typeof d !== "object" || Array.isArray(d)) return 0;
  let n = 0;
  for (const k of Object.keys(d)) {
    if (!/^ph17:[\w:.-]{1,60}$/.test(k) || typeof d[k] !== "string") continue;   // valeurs = textes bruts de localStorage
    store.setItem(k, d[k] as string); n++;
  }
  return n;
}
/** l'adresse sans le morceau « ph17move » (garde un éventuel #bac=… ou #avis=…) */
export function withoutMove(hash: string): string {
  const h = hash.replace(RE, "").replace(/^#&/, "#");
  return h === "#" ? "" : h;
}

const m = typeof location !== "undefined" ? RE.exec(location.hash) : null;
export const MOVING = !!m;
if (m) {
  const ok = !TEST2 && document.referrer.startsWith(OLD_ORIGIN + "/") && !hasLocal();
  const done = () => { history.replaceState(null, "", location.pathname + location.search + withoutMove(location.hash)); location.reload(); };
  (ok ? decodeMove(m[1], m[2]).then(j => { applyMove(j); }) : Promise.resolve()).catch(() => { /* données illisibles : on démarre à vide */ }).then(done);
}
