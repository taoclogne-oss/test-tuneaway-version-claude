import {describe, it, expect, vi, beforeEach} from "vitest";
/* page d'un artiste (26/12) : la bonne personne, jamais un homonyme ; une panne n'est pas « rien trouvé » */
const net = vi.hoisted(() => ({calls: [] as string[], down: false}));
vi.mock("../src/services/data", () => ({
  sanitizeAlbum: (a: object) => a, searchAlbumsAny: async () => [], albumTracks: async () => [], probe: async () => [], resolvedSync: () => false, itunesDown: () => false, srcOf: () => "deezer", resolveItem: async () => null, dzRelated: async () => [], dzFind: async () => ({artists: [], albums: [], tracks: []}),
  loadArtist: async () => [2001, 1997, 2013].map(y => ({id: "a" + y, t: "Album " + y, a: "Daft Punk", year: y, cover: null, src: "deezer"})).concat([{id: "b", t: "Greatest Hits", a: "Daft Punk", year: 2020, cover: null, src: "deezer"}]),
  jsonp: async (u: string) => u.includes("search/artist") ? {data: [{id: 1, name: "Air Supply", nb_fan: 9e6}, {id: 2, name: "Air", nb_fan: 10}, {id: 3, name: "Air", nb_fan: 800000, picture_xl: "https://x.dzcdn.net/images/artist/abc/1000.jpg"}]}
    : u.includes("/top?") ? {data: [{title: "One More Time", album: {id: 5, title: "Discovery"}, artist: {name: "Daft Punk"}}]} : {id: 27, name: "Daft Punk", nb_fan: 5e6, picture_xl: "https://x.dzcdn.net/images/artist//1000.jpg"}}));
const json = (b: unknown) => new Response(JSON.stringify(b), {status: 200});
beforeEach(() => { localStorage.clear(); net.calls = []; net.down = false; vi.resetModules();
  vi.stubGlobal("fetch", vi.fn(async (u: unknown) => { const s = decodeURIComponent(String(u)); net.calls.push(s); if (net.down) throw new TypeError("réseau");
    if (s.includes("haswbstatement:P2722=27")) return json({query: {search: [{title: "Q185828"}]}});
    if (s.includes("wbgetentities")) return json({entities: {Q185828: {sitelinks: {frwiki: {title: "Daft Punk"}}}}});
    if (s.includes("prop=extracts")) return json({query: {pages: {1: {title: "Daft Punk", extract: "Daft Punk ( ) est un duo français de musique électronique, formé en 1993 à Paris. " + "Une longue phrase de présentation du groupe. ".repeat(20)}}}});
    return json({query: {search: []}}); })); });
describe("page d'un artiste", () => {
  it("homonymes : le nom exact, et le plus suivi ; silhouette vide = pas de photo", async () => {
    const {artistCard} = await import("../src/services/artist-info");
    expect(await artistCard("Air")).toMatchObject({dz: 3, fans: 800000});
    expect((await artistCard("Daft Punk", 27)).pic).toBeNull();
  });
  it("présentation : par l'identifiant Deezer, gardée 30 jours ; en panne, rien n'est retenu", async () => {
    net.down = true; let S = await import("../src/services/artist-info");
    await expect(S.artistBio("Daft Punk", 27)).rejects.toBeTruthy(); expect(Object.keys(localStorage).some(k => k.startsWith("ph17wa:"))).toBe(false);
    net.down = false; const h = (await S.artistBio("Daft Punk", 27))!; expect(h.text).toMatch(/^Daft Punk est un duo/); expect(h.url).toBe("https://fr.wikipedia.org/wiki/Daft_Punk"); expect(h.text.length).toBeLessThanOrEqual(901);
    net.calls = []; vi.resetModules(); S = await import("../src/services/artist-info"); await S.artistBio("Daft Punk", 27); expect(net.calls).toHaveLength(0);
  });
  it("la page : présentation d'abord, puis ses albums du plus récent au plus ancien (sans les compilations)", async () => {
    document.body.innerHTML = '<div id="app"><div id="scrim"></div><div id="sheet" aria-hidden="true"><div id="sheetin"></div></div><div id="toast"></div></div>';
    const {artistPage} = await import("../src/features/artist/ui-artist"), {NAV} = await import("../src/app/nav"); let got = ""; NAV.shop = (al: unknown) => { got = (al as {t: string}).t; };
    artistPage("Daft Punk", {dz: 27, shop: true}); const s = document.getElementById("sheet")!;
    await vi.waitFor(() => { expect(s.querySelectorAll(".wg-albums .acard").length).toBe(3); expect(s.querySelector(".art-bio .src")).not.toBeNull(); });
    expect([...s.querySelectorAll(".wg-albums .acard .am b")].map(b => b.textContent)).toEqual(["Album 2013", "Album 2001", "Album 1997"]);
    expect(s.querySelector(".art-bio .src")!.textContent).toMatch(/Wikipédia.*CC BY-SA/); const before = s.querySelector(".art-bio p")!.textContent!.length;
    [...s.querySelectorAll<HTMLButtonElement>(".art-bio .lnk")][0].click(); expect(s.querySelector(".art-bio p")!.textContent!.length).toBeGreaterThan(before);
    s.querySelector<HTMLButtonElement>(".wg-albums .acard")!.click(); expect(got).toBe("Album 2013");
  });
});
