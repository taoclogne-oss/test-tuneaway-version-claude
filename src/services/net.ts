/* =====================================================================
   RÉSEAU : une requête sans réponse est abandonnée (réponse à lire comprise), pour que l'écran dise « ne répond pas »
   au lieu de charger sans fin. Les envois (avis, photo…) ont plus de temps : abandonner trop tôt ferait douter à tort.
   ===================================================================== */
export const READ_MS = 12000, SEND_MS = 30000;
export function fetchT(url: string, init: RequestInit = {}, ms = !init.method || init.method === "GET" ? READ_MS : SEND_MS): Promise<Response> {
  return fetch(url, typeof AbortSignal !== "undefined" && AbortSignal.timeout ? {...init, signal: AbortSignal.timeout(ms)} : init);   // vieux navigateur : comme avant
}
