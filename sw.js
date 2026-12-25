/* Service worker Tuneaway (v19+) — mêmes règles que la v18 :
   · l'app (coquille, textures NASA, contours) est en cache : l'Atlas s'ouvre même hors ligne ;
   · DÉMARRAGE RAPIDE : les fichiers de /assets/ ont une empreinte dans leur nom (leur contenu ne change jamais) → pris en cache
     sans rien demander au réseau. La page, elle, est demandée au réseau (pour voir tout de suite une nouvelle version), mais
     pas plus de 1,5 s : au-delà (métro, réseau faible), la version déjà sur le téléphone s'ouvre ;
   · les pochettes déjà vues sont gardées (cache « ph-img-1 », le même qu'en v18) : ta sélection reste consultable hors ligne ;
   · les API (Apple, Deezer, MusicBrainz, Wikipédia, Discogs) passent toujours par le réseau.
   Sécurité : les caches sont partagés par tout le site (/ et /next/). Ce service worker
   ne supprime donc QUE ses propres anciennes versions (même adresse), jamais celles d'une autre version de l'app.
   La liste des fichiers et le numéro de version ci-dessous sont remplis à la construction (vite.config.ts). */
const SHELL = ["./","index.html","assets/index-CMlG-cN_.js","assets/artistes-CaMhbU3F.js","assets/catalogue-BEk-0K-C.js","assets/content-B2oGw9g_.js","assets/de-C73lql5G.js","assets/dist-DDBUtAr3.js","assets/dom-DIDWcmC9.js","assets/en-DQj416Ky.js","assets/es-DoMUGoP9.js","assets/it-D5oPtCJD.js","assets/ja-CtMwLVod.js","assets/liquid-DkUMBfBv.js","assets/preload-helper-DUTjbZNf.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/ui-CwWWNlsP.js","assets/zxing-lite-CHb2rY0X.js","assets/index-CIjOgcN4.css","assets/inter-tight-latin-ext-wght-normal-B4u9PlvR.woff2","assets/inter-tight-latin-wght-normal-DX-nOvPD.woff2","assets/jetbrains-mono-latin-ext-wght-normal-DBQx-q_a.woff2","assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2","assets/liquid-worker-BvrcwSBz.js","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png","favicon.svg","tex/earth-day.jpg","tex/earth-night.jpg","tex/earth-ocean.png","geo/countries-110m.json"], BUILD = "20261225111312";
const SCOPE = self.registration.scope;
const PREFIX = "phono-b|" + SCOPE + "|", V = PREFIX + BUILD, IMG = "t2-img-1";
/* anciennes versions (phono-v17, phono-v18…) : seulement quand cette app a pris la place de la v18, à la racine du site */
const OWNS_LEGACY = false;   // test 2 : ne touche à aucun cache d'une autre version
const mine = k => k.startsWith(PREFIX) || (OWNS_LEGACY && /^phono-v\d+$/.test(k));

const WAIT = 1500, isAsset = url => /\/assets\//.test(new URL(url, SCOPE).pathname);
/* mes propres versions, la plus récente d'abord ; on garde aussi la précédente : une page restée ouverte pendant une mise à jour retrouve ses fichiers */
const versions = () => caches.keys().then(ks => ks.filter(k => k.startsWith(PREFIX)).sort().reverse());
const fromAny = async r => { for (const k of await versions()) { const m = await caches.open(k).then(c => c.match(r, {ignoreSearch: true})); if (m) return m; } };
/* installation : un fichier à empreinte déjà sur le téléphone est repris tel quel ; le reste est revérifié auprès du site (jamais une vieille page) */
async function add(c, f) {
  const url = new URL(f, SCOPE).href, have = isAsset(url) && await fromAny(url), res = have || await fetch(url, {cache: "no-cache"});
  if (!res.ok) throw new Error(f + " : " + res.status);
  await c.put(url, res);
}
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => Promise.all(SHELL.map(f => add(c, f)))).then(() => self.skipWaiting())); });
/* LE SON NE PASSE JAMAIS PAR LE CACHE. Safari lit l'audio par morceaux (requêtes « Range ») : une copie
   en cache le rend muet. Or les extraits Deezer sont sur dzcdn.net, comme les pochettes Deezer :
   la v18 les rangeait par erreur avec les pochettes, d'où « pas de son après réouverture ». */
const IMG_HOSTS = /(^|\.)mzstatic\.com$|(^|\.)dzcdn\.net$|^images\.unsplash\.com$/;
const AUDIO = /preview|\.(mp3|m4a|aac|mp4|wav)$/i;
const isAudioUrl = url => { try { const u = new URL(url); return AUDIO.test(u.hostname) || AUDIO.test(u.pathname); } catch (e) { return false; } };
const purgeAudio = () => caches.open(IMG).then(c => c.keys().then(ks => Promise.all(ks.filter(k => isAudioUrl(k.url)).map(k => c.delete(k)))));
self.addEventListener("activate", e => { e.waitUntil(Promise.all([caches.keys(), versions()]).then(([ks, vs]) => { const prev = vs.find(k => k < V); return Promise.all(ks.filter(k => k !== V && k !== prev && mine(k)).map(k => caches.delete(k))); }).then(purgeAudio).then(() => self.clients.claim())); });
async function trim(c) { const ks = await c.keys(); if (ks.length > 450) await Promise.all(ks.slice(0, ks.length - 400).map(k => c.delete(k))); }
const fromMine = r => caches.open(V).then(c => c.match(r, {ignoreSearch: true}));
self.addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    if (!r.url.startsWith(SCOPE)) return;   // une autre version de l'app (ex. / vue depuis /next/) : on ne s'en mêle pas
    if (/\/(tex|geo)\//.test(u.pathname)) { e.respondWith(fromMine(r).then(m => m || fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(V).then(ch => ch.put(r, c)); } return res; }))); return; }
    if (isAsset(r.url)) { e.respondWith(fromAny(r).then(m => m || fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(V).then(ch => ch.put(r, c)); } return res; }))); return; }
    const page = r.mode === "navigate", saved = () => fromMine(r).then(m => m || (page ? fromMine(new URL("./", SCOPE).href) : undefined));
    /* la page n'est jamais rangée ici : celle du cache reste celle dont tous les fichiers sont là */
    const net = fetch(r, {cache: "no-cache"}).then(res => { if (res.ok && !page) { const c = res.clone(); caches.open(V).then(ch => ch.put(r, c)); } return res; });
    e.respondWith(new Promise((ok, ko) => {
      const t = setTimeout(() => saved().then(m => { if (m) ok(m); }), WAIT);
      net.then(res => { clearTimeout(t); if (page && !res.ok) saved().then(m => ok(m || res)); else ok(res); }, err => { clearTimeout(t); saved().then(m => m ? ok(m) : ko(err)); });
    }));
    return;
  }
  if (r.destination === "audio" || r.destination === "video" || r.headers.has("range") || isAudioUrl(r.url)) return;   // son : réseau direct
  if (IMG_HOSTS.test(u.hostname)) {
    e.respondWith(caches.open(IMG).then(c => c.match(r).then(m => m || fetch(r).then(res => { if (res.ok || res.type === "opaque") { c.put(r, res.clone()); trim(c); } return res; }))).catch(() => fetch(r)));
  }
});
