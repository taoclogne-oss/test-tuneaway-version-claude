import {describe, it, expect} from "vitest";
import {parseList, pickAlbum, matchLines} from "../src/features/shop/list-import";
import type {Album} from "../src/core/types";
const al = (a: string, t: string) => ({id: a + t, a, t, cover: null}) as unknown as Album;
const CAT = [al("Daft Punk", "Discovery"), al("Daft Punk", "Homework"), al("Sade", "Love Deluxe"), al("Miles Davis", "Kind of Blue"), al("Björk", "Homogenic")];
const find = async (q: string) => { const w = q.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/[^a-z0-9]+/).filter(x => x.length > 2); return CAT.filter(x => { const s = (x.a + " " + x.t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); return w.some(y => s.includes(y)); }); };
describe("importer une liste d'albums", () => {
  it("lignes propres : puces, numéros et lignes vides retirés", () => {
    expect(parseList("1. Daft Punk - Discovery\n\n• Sade – Love Deluxe\n- Kind of Blue").length).toBe(3);
    expect(parseList("   \n")).toEqual([]);
  });
  it("reconnaît « artiste - titre », « titre - artiste » et les accents oubliés ; ce qui n'existe pas n'est jamais inventé", async () => {
    const got = await matchLines(parseList("Daft Punk - Discovery\nLove Deluxe - Sade\nbjork homogenic\nInconnu Total - Rien Du Tout"), find, () => {}, () => true);
    expect(got.filter(x => x.al && x.sure).map(x => x.al!.t)).toEqual(["Discovery", "Love Deluxe", "Homogenic"]);
    expect(got.find(x => /Inconnu/.test(x.line))!.al).toBeFalsy();
  });
  it("capture d'écran d'une appli de streaming : titre et artiste sur deux lignes", async () => {
    const got = await matchLines(parseList("Discovery\nDaft Punk\nKind of Blue\nMiles Davis"), find, () => {}, () => true);
    expect([...new Set(got.filter(x => x.al).map(x => x.al!.t))]).toEqual(["Discovery", "Kind of Blue"]);
  });
  it("nom d'artiste raccourci reconnu ; un seul mot du nom = à vérifier", () => {
    const L = [al("Bob Marley & The Wailers", "Exodus")]; expect(pickAlbum("Bob Marley - Exodus", L)).toMatchObject({sure: true}); expect(pickAlbum("Marley - Exodus", L)).toMatchObject({sure: false}); expect(pickAlbum("Metallica - Exodus", L)).toBeNull();
  });
  it("un simple nom d'artiste n'est pas pris pour un album sûr", () => { const p = pickAlbum("Sade", CAT); expect(!p || !p.sure).toBe(true); });
});
