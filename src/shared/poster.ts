/* Images à partager (passeport, bilan) : mêmes couleurs et polices que l'app. */
import {geoMercator, geoPath, geoInterpolate} from "d3-geo";
import {feature} from "topojson-client";
export const INK = "#F4F4F5", MUT = "#8A8A93", COP = "#FF6B1F", BG = "#09090B";
export const DISP = '"Inter Tight Variable",-apple-system,"Helvetica Neue",Arial,sans-serif', MONO = '"JetBrains Mono Variable",ui-monospace,Menlo,monospace';
export type LL = [number, number];
let land: Promise<GeoJSON.FeatureCollection> | null = null;
export const loadLand = () => (land = land || fetch("geo/countries-110m.json").then(r => r.json()).then(t => { const f = feature(t, t.objects.countries) as unknown as GeoJSON.FeatureCollection; f.features = f.features.filter(x => Number(x.id) !== 10); return f; }).catch(e => { land = null; throw e; }));

/** carte du monde plate avec le trajet d'un disque à l'autre ; hauteur utile ≈ 0,57 × largeur */
export function drawMap(c: CanvasRenderingContext2D, world: GeoJSON.FeatureCollection | null, x: number, y: number, w: number, route: LL[], k = 1) {
  const p = geoMercator().scale(w / (2 * Math.PI)).rotate([-11, 0]).translate([x + w / 2, 0]), off = y - p([11, 80])![1]; p.translate([x + w / 2, off]); const path = geoPath(p, c);
  if (world) { c.beginPath(); world.features.forEach(f => path(f)); c.fillStyle = "#26262B"; c.fill(); c.strokeStyle = "#3F3F46"; c.lineWidth = .7 * k; c.stroke(); }
  c.strokeStyle = COP; c.globalAlpha = .6; c.lineWidth = 1.2 * k; c.beginPath();
  for (let i = 1; i < route.length; i++) { const it = geoInterpolate(route[i - 1], route[i]); let last = NaN; for (let j = 0; j <= 24; j++) { const q = p(it(j / 24))!; if (j && Math.abs(q[0] - last) < w / 2) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); last = q[0]; } }
  c.stroke(); c.globalAlpha = 1; c.fillStyle = COP;
  new Set(route.map(r => r.join())).forEach(s => { const q = p(s.split(",").map(Number) as LL)!; c.beginPath(); c.arc(q[0], q[1], 3.2 * k, 0, 7); c.fill(); });
}
/** une affiche verticale : fond noir, bandeau orange, police de l'app (attendue avant de dessiner) */
export async function poster(w: number, h: number, kick: string, title: string) {
  try { await Promise.all([document.fonts.load(`800 80px ${DISP}`), document.fonts.load(`500 28px ${MONO}`)]); } catch (e) { /* police du téléphone */ }
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const c = cv.getContext("2d")!;
  c.fillStyle = BG; c.fillRect(0, 0, w, h); c.fillStyle = COP; c.fillRect(0, 0, w, 250); c.textBaseline = "alphabetic";
  text(c, kick.toUpperCase(), 80, 100, 500, 28, BG, {font: MONO}); text(c, title, 76, 195, 800, 92, BG, {max: w - 150});
  return {cv, c};
}
/** texte ajusté : la taille baisse jusqu'à tenir dans max */
export function text(c: CanvasRenderingContext2D, s: string, x: number, y: number, weight: number, size: number, color: string, o: {font?: string; max?: number} = {}) {
  let z = size; do { c.font = `${weight} ${z}px ${o.font || DISP}`; z -= 2; } while (o.max && z > 20 && c.measureText(s).width > o.max); c.fillStyle = color; c.fillText(s, x, y); return c.measureText(s).width;
}
/** texte coupé avec « … » pour tenir dans max, à taille fixe */
export function clip(c: CanvasRenderingContext2D, s: string, x: number, y: number, weight: number, size: number, color: string, max: number, font = DISP) {
  c.font = `${weight} ${size}px ${font}`; c.fillStyle = color; let z = s; while (z && c.measureText(z === s ? z : z + "…").width > max) z = z.slice(0, -1).trimEnd(); c.fillText(z === s ? z : z + "…", x, y);
}
/** la même pochette, dans une taille que l'app ne demande nulle part ailleurs : la copie gardée par le téléphone pour l'affichage
 *  ne peut pas être dessinée dans une image (Apple et Deezer l'autorisent, mais seulement si on le demande au chargement) */
export const drawable = (u?: string | null, z = 480) => !u ? null : /mzstatic\.com\//.test(u) ? u.replace(/\/\d+x\d+bb\./, `/${z}x${z}bb.`) : /dzcdn\.net\//.test(u) ? u.replace(/\/\d+x\d+-/, `/${z}x${z}-`) : /^https:\/\/coverartarchive\.org\//.test(u) ? u : null;
/** une pochette prête à dessiner ; null si elle n'arrive pas (réseau, refus).
 *  Téléchargée d'abord, puis affichée depuis le téléphone : Safari refuse parfois d'enregistrer un dessin fait avec une image venue d'un autre site,
 *  même autorisée, quand elle est passée par le service worker. */
export async function loadPic(u: string | null, ms = 7000): Promise<HTMLImageElement | null> {
  if (!u) return null; const ac = new AbortController(), t = setTimeout(() => ac.abort(), ms); let url = "";
  try {
    const r = await fetch(u, {mode: "cors", credentials: "omit", referrerPolicy: "no-referrer", signal: ac.signal}); if (!r.ok) return null;
    url = URL.createObjectURL(await r.blob()); const im = new Image();
    await new Promise<void>((ok, ko) => { im.onload = () => ok(); im.onerror = () => ko(new Error("image")); im.src = url; }); return im;
  } catch (e) { return null; } finally { clearTimeout(t); if (url) setTimeout(() => URL.revokeObjectURL(url), 60000); }
}
/** avec des photos : JPEG, dix fois plus léger qu'un PNG (envoi, messageries) */
export const jpg = (cv: HTMLCanvasElement) => new Promise<Blob | null>(res => cv.toBlob(res, "image/jpeg", .92));
export const png = (cv: HTMLCanvasElement) => new Promise<Blob | null>(res => cv.toBlob(res, "image/png"));
/** partage un fichier. Une image part SEULE : avec un texte à côté, l'iPhone ne montre plus l'image et plusieurs applis n'envoient que le texte (feuille de partage du téléphone) ; sinon le télécharge */
export async function shareFile(blob: Blob, name: string, type: string, txt: string) {
  const file = new File([blob], name, {type});
  try { if (navigator.canShare && navigator.canShare({files: [file]})) { await navigator.share(/^image\//.test(type) ? {files: [file]} : {files: [file], text: txt}); return; } } catch (e) { if ((e as DOMException)?.name === "AbortError") return; }
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}
