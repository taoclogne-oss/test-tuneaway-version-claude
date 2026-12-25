/* L'extrait des réponses (Deezer, 30 s) : un lecteur à part de la platine, réveillé par un appui (règle de l'iPhone). */
import {jsonp, refreshTrack} from "../../services/data";
import {safeHref} from "../../core/dom";
import {P, toggle as deckToggle} from "../platine/player";
import type {Track} from "../../core/types";
import type {Answer} from "./tastes";

const SILENT = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
let aud: HTMLAudioElement | null = null, tok = 0, ended: () => void = () => {};
/** prévenu quand l'extrait arrive au bout (le bouton redevient « Écouter ») */
export const onEnded = (f: () => void) => { ended = f; };
const player = () => { if (!aud) { aud = new Audio(); aud.preload = "auto"; aud.setAttribute("playsinline", ""); aud.addEventListener("ended", () => { if (aud!.src !== SILENT && aud!.currentTime > 1) ended(); }); } return aud; };
const fresh = (id: string) => refreshTrack({id} as Track) as Promise<string | null>;
/** l'adresse de l'extrait expire vite : on la redemande à chaque écoute */
async function urlOf(a: Pick<Answer, "k" | "dz">): Promise<string | null> {
  if (!a.dz) return null;
  if (a.k === "song") return fresh("dzt" + a.dz);
  if (a.k !== "artist") return null;
  const d = await (jsonp as unknown as (u: string) => Promise<{data?: {preview?: string}[]}>)("https://api.deezer.com/artist/" + a.dz + "/top?limit=3&output=jsonp").catch(() => null);
  return safeHref((d?.data || []).find(x => x.preview)?.preview);
}
/** à appeler dans un appui : la platine se tait, l'extrait suit dès qu'il est trouvé ; rend faux s'il n'y en a pas */
export async function hear(a: Pick<Answer, "k" | "dz">): Promise<boolean> {
  const my = ++tok, p = player(); if (P.state === "playing" || P.state === "starting") deckToggle();
  p.pause(); if (!a.dz) return false;
  p.src = SILENT; p.play().catch(() => {});
  for (let i = 0; i < 2; i++) {        // réseau lent ou adresse expirée : un second essai, avec une adresse neuve
    const u = await urlOf(a).catch(() => null); if (my !== tok) return true; if (!u) continue;
    p.src = u; try { await p.play(); return true; } catch (e) { if (my !== tok) return true; }
  }
  return false;
}
export const hush = () => { tok++; aud?.pause(); };
export const hearing = () => !!aud && !aud.paused && aud.src !== SILENT;
