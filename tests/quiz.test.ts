import {describe, it, expect, beforeEach} from "vitest";
import * as Q from "../src/features/quiz/quiz";
import {clampView} from "../src/features/quiz/map";
import {worldById} from "../src/data/mondial";
import {WORLD_ARTISTS} from "../src/data/artistes";

describe("Défi : tirage", () => {
  it("le défi du jour est le même pour tout le monde, et change d'un jour à l'autre", () => {
    const a = Q.planDay("2026-12-24"), b = Q.planDay("2026-12-24"), c = Q.planDay("2026-12-25");
    expect(a).toEqual(b); expect(a).not.toEqual(c); expect(a).toHaveLength(Q.ROUNDS);
  });
  it("60 jours : 5 lieux différents, uniquement des disques datés de la Sélection", () => {
    for (let i = 0; i < 60; i++) {
      const p = Q.planDay("j" + i);
      expect(new Set(p.map(x => x.place.ll.map(Math.round).join())).size).toBe(Q.ROUNDS);
      p.forEach(x => { expect(x.items.length).toBeGreaterThan(1); x.items.forEach(it => { expect(it.sc).toBe(x.place.id); expect(it.y).toBeGreaterThan(1940); }); });
    }
  });
  it("monde entier : des pays différents, avec des remplaçants", () => {
    const p = Q.planWorld(7); expect(p.length).toBeGreaterThanOrEqual(Q.ROUNDS);
    expect(new Set(p.map(x => x.place.pays)).size).toBe(p.length);
    p.forEach(x => expect(worldById.has(x.place.id)).toBe(true));
  });
});

describe("Défi : points", () => {
  it("le bon pays donne tout ; ensuite les points baissent avec la distance", () => {
    expect(Q.placeScore(150, 3000, true)).toBe(150); expect(Q.placeScore(150, 200, false)).toBe(150);
    const s = [400, 1000, 3000, 9000, 18000].map(d => Q.placeScore(150, d, false));
    expect(s[0]).toBeLessThan(150); s.slice(1).forEach((x, i) => expect(x).toBeLessThan(s[i])); expect(s[4]).toBeLessThan(2);
  });
  it("la décennie : juste, voisine, ou loin", () => {
    expect(Q.yearScore(1979, 1970)).toBe(40); expect(Q.yearScore(1979, 1980)).toBe(15); expect(Q.yearScore(1979, 1990)).toBe(0); expect(Q.yearScore(null, 1970)).toBe(0);
  });
  it("une partie parfaite vaut 1000 dans tous les modes", () => {
    expect((Q.placeMax("day") + Q.YEAR_MAX + 2 * Q.pickMax("day")) * Q.ROUNDS).toBe(Q.TOTAL); expect((Q.placeMax("world") + 2 * Q.pickMax("world")) * Q.ROUNDS).toBe(Q.TOTAL);
  });
  it("distance Paris → Tokyo", () => { const d = Q.km([2.35, 48.86], [139.69, 35.69]); expect(d).toBeGreaterThan(9600); expect(d).toBeLessThan(9800); });
});

describe("Défi : genre et artiste", () => {
  const ok = (l: Q.Choice[], right: string, world = true) => {
    expect(l).toHaveLength(4); expect(l.filter(c => c.id === right)).toHaveLength(1); l.forEach(c => expect(c.label).toBeTruthy());
    if (world) l.forEach((a, i) => l.slice(i + 1).forEach(b => expect(Q.tooClose(a.label, b.label), a.label + " / " + b.label).toBe(false)));
  };
  it("Sélection : 4 réponses distinctes pour chaque disque, les mêmes pour tout le monde", () => {
    for (let i = 0; i < 40; i++) for (const p of Q.planDay("j" + i)) {
      ok(Q.genreChoices(p.place, p.pick), p.place.id, false); expect(Q.genreChoices(p.place, p.pick)).toEqual(Q.genreChoices(p.place, p.pick));
      for (const it of p.items) { ok(Q.artistChoices(p.place, it.a, p.pick), it.a); expect(Q.artistChoices(p.place, it.a, p.pick)).toEqual(Q.artistChoices(p.place, it.a, p.pick)); }
    }
  });
  it("monde entier : toujours 4 réponses, même pour un genre à 2 artistes ; les autres genres viennent d'ailleurs", () => {
    for (let i = 0; i < 40; i++) for (const p of Q.planWorld(i)) {
      const g = Q.genreChoices(p.place, p.pick); ok(g, p.place.id); g.filter(c => c.id !== p.place.id).forEach(c => { const w = worldById.get(c.id)!; expect(w.pays).not.toBe(p.place.pays); expect(w.fam).not.toBe(worldById.get(p.place.id)!.fam); });
      for (const a of WORLD_ARTISTS.get(p.place.id)!.slice(0, 8)) ok(Q.artistChoices(p.place, a.n, p.pick), a.n);
    }
  });
  it("en japonais aussi : 4 réponses, et les mêmes scènes qu'en français", async () => {
    const {setLang} = await import("../src/i18n/i18n"), ids = () => Array.from({length: 20}, (_, i) => Q.planDay("j" + i).map(p => Q.genreChoices(p.place, p.pick).map(c => c.id)));
    const fr = ids(); await setLang("ja"); expect(ids()).toEqual(fr);
    for (let i = 0; i < 10; i++) for (const p of Q.planWorld(i)) ok(Q.genreChoices(p.place, p.pick), p.place.id);
    await setLang("fr");
  });
  it("la bonne réponse n'est pas toujours à la même place", () => {
    const at = new Set<number>(); for (let i = 0; i < 20; i++) Q.planDay("p" + i).forEach(p => at.add(Q.genreChoices(p.place, p.pick).findIndex(c => c.id === p.place.id))); expect(at.size).toBe(4);
  });
  it("noms trop proches", () => { expect(Q.tooClose("Samba", "Samba rock")).toBe(true); expect(Q.tooClose("João Gilberto", "Stan Getz & João Gilberto")).toBe(true); expect(Q.tooClose("Fado", "Enka")).toBe(false); });
});

describe("Défi : mémoire", () => {
  beforeEach(() => { Q.quizMem().days = {}; Q.quizMem().best = {sel: 0, world: 0}; });
  it("le défi du jour ne compte qu'une fois", () => {
    Q.saveGame("day", [100, 100, 0, 0, 0], "2026-12-24"); Q.saveGame("day", [200, 200, 200, 200, 200], "2026-12-24");
    expect(Q.quizMem().days["2026-12-24"].s).toBe(200); expect(Q.daysPlayed()).toBe(1);
  });
  it("le record annonce seulement une vraie amélioration", () => {
    expect(Q.saveGame("sel", [100, 0, 0, 0, 0]).record).toBe(false); expect(Q.saveGame("sel", [50, 0, 0, 0, 0]).record).toBe(false); expect(Q.saveGame("sel", [150, 0, 0, 0, 0]).record).toBe(true);
  });
  it("la série tient jusqu'au soir, et casse après un jour manqué", () => {
    const d = {"2026-12-22": 1, "2026-12-23": 1};
    expect(Q.streak(new Date(2026, 11, 23, 9), d)).toBe(2); expect(Q.streak(new Date(2026, 11, 24, 9), d)).toBe(2); expect(Q.streak(new Date(2026, 11, 25, 9), d)).toBe(0);
    expect(Q.streak(new Date(2027, 0, 1, 9), {"2026-12-31": 1, "2027-01-01": 1})).toBe(2);
  });
});

describe("Défi : carte", () => {
  it("le monde entier tient à l'ouverture, et la carte ne quitte jamais la fenêtre", () => {
    const v = clampView({z: 1, x: 0, y: 0}, 393, 300); expect(v.s).toBeCloseTo(.393); expect(v.x).toBe(500);
    const z = clampView({z: 4, x: -900, y: -900}, 393, 300); expect(z.x).toBeCloseTo(125); expect(clampView({z: 99, x: 500, y: 0}, 393, 300).z).toBe(9);
    /* ordinateur : large et peu haut → tout le monde reste visible, centré (avant : le haut et le bas étaient coupés) */
    const pc = clampView({z: 1, x: 0, y: 0}, 1440, 420), top = clampView({z: 1, x: 0, y: -9999}, 1440, 420); expect(pc.x).toBe(500); expect(pc.y).toBe(top.y); expect(pc.s * 1000).toBeLessThan(1440);
  });
});
