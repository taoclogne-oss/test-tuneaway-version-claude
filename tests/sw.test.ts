import {describe, it, expect, vi} from "vitest";
import {readFileSync} from "node:fs";
import {join} from "node:path";

/* On exécute le vrai sw.js dans un faux navigateur (caches + événements simulés). Vérifie :
   · une version de l'app ne supprime JAMAIS les caches d'une autre ;
   · le son ne passe JAMAIS par le cache (sinon Safari reste muet après réouverture). */
const TPL = readFileSync(join(process.cwd(), "src", "sw.js"), "utf8");   // les tests tournent depuis la racine du projet

type Ev = {waitUntil: (p: Promise<unknown>) => void};
type Req = {method: string; url: string; destination: string; mode: string; headers: Headers};
type FetchEv = {request: Req; respondWith: (r: Promise<Response>) => void};
type Net = (url: string) => Promise<Response>;
const text = (s: string) => new Response(s, {status: 200});
/** seed : cache → adresses déjà rangées (leur contenu = « vieux:adresse ») ; net : réseau simulé (contenu = « net:adresse ») */
async function runSW(scope: string, existing: string[], seed: Record<string, string[]> = {}, opt: {build?: string; shell?: string[]; net?: Net} = {}) {
  const store = new Map<string, Map<string, Response>>(existing.map(k => [k, new Map((seed[k] || []).map(u => [u, text("vieux:" + u)]))])), asked: string[] = [];
  const urlOf = (r: string | {url: string}) => new URL(typeof r === "string" ? r : r.url, scope).href;
  const caches = {
    keys: async () => [...store.keys()],
    open: async (k: string) => {
      if (!store.has(k)) store.set(k, new Map()); const m = store.get(k)!;
      return {put: async (u: string | {url: string}, r: Response) => { m.set(urlOf(u), r); }, match: async (u: string | {url: string}) => { const q = urlOf(u).split("?")[0], f = [...m].find(([x]) => x.split("?")[0] === q); return f && f[1].clone(); },
        keys: async () => [...m.keys()].map(url => ({url})), delete: async (req: {url: string} | string) => m.delete(urlOf(req))};
    },
    delete: async (k: string) => store.delete(k)
  };
  const handlers: Record<string, (e: never) => void> = {};
  const self = {registration: {scope}, addEventListener: (t: string, f: (e: never) => void) => { handlers[t] = f; }, skipWaiting: async () => {}, clients: {claim: async () => {}}};
  const code = TPL.replace("= __SHELL__, BUILD = __BUILD__;", `= ${JSON.stringify(opt.shell || ["./", "index.html"])}, BUILD = "${opt.build || "20261129120000"}";`);
  let net: Net = opt.net || (async u => text("net:" + u));
  const fakeFetch = (r: string | {url: string}) => { asked.push(urlOf(r)); return net(urlOf(r)); };
  new Function("self", "caches", "location", "fetch", code)(self, caches, new URL(scope), fakeFetch);
  for (const t of ["install", "activate"]) { let p: Promise<unknown> = Promise.resolve(); (handlers[t] as (e: Ev) => void)({waitUntil: x => { p = x; }}); await p; }
  const send = (url: string, destination = "", range = false, mode = "no-cors") => {
    let res: Promise<Response> | null = null;
    (handlers.fetch as (e: FetchEv) => void)({request: {method: "GET", url, destination, mode, headers: new Headers(range ? {Range: "bytes=0-"} : {})}, respondWith: p => { res = Promise.resolve(p); res.catch(() => {}); }});
    return res as Promise<Response> | null;
  };
  /** le service worker prend-il cette requête en charge ? */
  const handles = (url: string, destination = "", range = false) => !!send(url, destination, range);
  return {left: [...store.keys()].sort(), entries: (k: string) => [...(store.get(k)?.keys() || [])], handles, asked, setNet: (n: Net) => { net = n; asked.length = 0; },
    get: async (url: string, mode?: string) => (await send(url, "", false, mode)!).text()};
}

const NEXT = "https://taoclogne-oss.github.io/vinyle/next/", ROOT = "https://taoclogne-oss.github.io/vinyle/";
const DZ_AUDIO = "https://cdnt-preview.dzcdn.net/api/1/1/a/b/c/0/abc.mp3?hdnea=exp=1~acl=*~hmac=x";
const DZ_COVER = "https://e-cdns-images.dzcdn.net/images/cover/abc/500x500-000000-80-0-0.jpg";
const APPLE_AUDIO = "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview/x.p.m4a";

describe("service worker : caches partagés sans casse", () => {
  it("la version de test (/next/) ne touche ni au cache de la v18 ni aux pochettes", async () => {
    const {left} = await runSW(NEXT, ["phono-v18", "ph-img-1", "phono-b|" + NEXT + "|20261101000000", "phono-b|" + NEXT + "|20261115000000"]);
    expect(left).toContain("phono-v18");
    expect(left).toContain("ph-img-1");
    expect(left).toContain("phono-b|" + NEXT + "|20261129120000");
    expect(left).toContain("phono-b|" + NEXT + "|20261115000000");       // la version juste avant, gardée pour une page restée ouverte
    expect(left).not.toContain("phono-b|" + NEXT + "|20261101000000");   // ses propres versions plus anciennes, non
  });

  it("test 2 : ne supprime aucun cache d'une autre version, ni leurs pochettes ; range les siennes à part", async () => {
    const T2 = "https://tuneaway.github.io/test-2/", others = ["phono-v17", "phono-v18", "ph-img-1", "phono-b|" + NEXT + "|1", "phono-b|" + ROOT + "|1"];
    const {left} = await runSW(T2, others);
    expect(left).toEqual([...others, "t2-img-1", "phono-b|" + T2 + "|20261129120000"].sort());
  });

  it("le fichier contient bien les marqueurs remplis à la construction", () => {
    expect(TPL).toContain("= __SHELL__, BUILD = __BUILD__;");
  });
});

describe("service worker : ouverture rapide, même avec un mauvais réseau", () => {
  const shell = ["./", "index.html", "assets/app-AAA.js", "assets/catalogue-BBB.js"], old = "phono-b|" + ROOT + "|1", A = ROOT + "assets/app-AAA.js";
  const never: Net = () => new Promise(() => {}), down: Net = () => Promise.reject(new Error("hors ligne"));

  it("fichiers à empreinte : jamais redemandés au réseau ; une mise à jour reprend ceux qui n'ont pas changé", async () => {
    const sw = await runSW(ROOT, [old], {[old]: [ROOT + "assets/catalogue-BBB.js", ROOT + "assets/app-000.js"]}, {shell});
    expect(sw.asked).toContain(A); expect(sw.asked).not.toContain(ROOT + "assets/catalogue-BBB.js");
    sw.setNet(never);
    expect(await sw.get(A)).toBe("net:" + A); expect(await sw.get(ROOT + "assets/catalogue-BBB.js")).toContain("vieux:");
    expect(await sw.get(ROOT + "assets/app-000.js")).toContain("vieux:");                              // page restée ouverte sur la version d'avant
    expect(sw.asked).toEqual([]);
  });

  it("la page : version du réseau si elle répond, sinon celle du téléphone après 1,5 s, ou aussitôt hors ligne et en cas de panne", async () => {
    const sw = await runSW(ROOT, [], {}, {shell, net: async u => text("installée:" + u)});
    sw.setNet(async () => text("nouvelle")); expect(await sw.get(ROOT, "navigate")).toBe("nouvelle");
    sw.setNet(down); expect(await sw.get(ROOT + "?x=1", "navigate")).toBe("installée:" + ROOT);         // la page du réseau n'a pas remplacé celle du cache
    sw.setNet(async () => new Response("panne", {status: 503})); expect(await sw.get(ROOT, "navigate")).toBe("installée:" + ROOT);
    vi.useFakeTimers();
    try { sw.setNet(never); let got = ""; const p = sw.get(ROOT, "navigate").then(x => { got = x; }); await vi.advanceTimersByTimeAsync(1400); expect(got).toBe(""); await vi.advanceTimersByTimeAsync(200); await p; expect(got).toBe("installée:" + ROOT); } finally { vi.useRealTimers(); }
  });

  it("installation incomplète (fichier absent du site) : la nouvelle version ne prend pas la place", async () => {
    await expect(runSW(ROOT, [], {}, {shell, net: async u => u === A ? new Response("", {status: 404}) : text("ok")})).rejects.toThrow("404");
  });
});

describe("service worker : le son ne passe jamais par le cache", () => {
  it("extraits Deezer et Apple : réseau direct, même sur dzcdn.net comme les pochettes", async () => {
    const {handles} = await runSW(NEXT, []);
    expect(handles(DZ_AUDIO, "audio")).toBe(false);
    expect(handles(DZ_AUDIO, "", false)).toBe(false);        // reconnu à son adresse, même sans indication
    expect(handles(DZ_COVER, "audio", true)).toBe(false);    // toute lecture par morceaux (Range)
    expect(handles(APPLE_AUDIO, "audio")).toBe(false);
  });

  it("les pochettes restent en cache (consultables hors ligne)", async () => {
    const {handles} = await runSW(NEXT, []);
    expect(handles(DZ_COVER, "image")).toBe(true);
    expect(handles("https://is1-ssl.mzstatic.com/image/thumb/Music/v4/x/600x600bb.jpg", "image")).toBe(true);
  });

  it("purge les extraits rangés par erreur avec les pochettes (héritage v18), garde les pochettes", async () => {
    const {entries} = await runSW(NEXT, ["t2-img-1"], {"t2-img-1": [DZ_AUDIO, DZ_COVER]});
    expect(entries("t2-img-1")).toEqual([DZ_COVER]);
  });
});
