import {describe, it, expect, vi} from "vitest";
/* « Tous les genres » mélange TOUS les genres (demande de Tao, 26/12), pas une dizaine */
vi.mock("../src/services/data", () => ({
  resolveItem: async (it: {a: string; t: string; y: number}) => ({id: "x" + it.t, t: it.t, a: it.a, year: it.y, src: "apple", cover: null}), resolvedSync: () => false,
  loadArtist: async (a: {n: string}) => [1965, 1975, 1985, 1995, 2005, 2015].map(y => ({id: a.n + y, t: "Album " + y, a: a.n, year: y, src: "deezer", cover: null})),
  dzRelated: async () => [], itunesDown: () => false, srcOf: () => "apple", albumTracks: async () => [], jsonp: async () => ({}), searchAlbumsAny: async () => [], probe: async () => [], quickProbe: async () => true}));
describe("mélange de tous les genres", () => {
  it("chaque disque vient d'un genre différent, bien au-delà des 10 genres à fiche détaillée", async () => {
    const {makeMixStream} = await import("../src/features/discovery/discover"), {SCENES10} = await import("../src/features/discovery/curation") as unknown as {SCENES10: {id: string}[]};
    const ten = new Set(SCENES10.map(s => s.id)), st = makeMixStream({}), got = [...await st.next(30), ...await st.next(30)];
    expect(got.length).toBe(60); expect(new Set(got.map(a => a.sc)).size).toBe(60);
    expect(got.filter(a => !ten.has(String(a.sc))).length).toBeGreaterThan(45);
    expect(new Set(got.map(a => a.a + a.t)).size).toBe(60); expect(st.done).toBe(false);
  });
  it("époque choisie : seulement des disques de cette décennie", async () => {
    const {makeMixStream} = await import("../src/features/discovery/discover"), got = await makeMixStream({dec: 1980}).next(30);
    expect(got.length).toBeGreaterThan(20); got.forEach(a => expect(Math.floor(Number(a.year) / 10) * 10).toBe(1980));
  });
});
