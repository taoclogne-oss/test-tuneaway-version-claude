import {describe, it, expect, beforeEach} from "vitest";
import * as Q from "../src/features/quiz/quiz";
import {clampView} from "../src/features/quiz/map";
import {worldById} from "../src/data/mondial";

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
    expect(Q.yearScore(1979, 1970)).toBe(50); expect(Q.yearScore(1979, 1980)).toBe(20); expect(Q.yearScore(1979, 1990)).toBe(0); expect(Q.yearScore(null, 1970)).toBe(0);
  });
  it("une partie parfaite vaut 1000 dans tous les modes", () => {
    expect((Q.placeMax("day") + Q.YEAR_MAX) * Q.ROUNDS).toBe(Q.TOTAL); expect(Q.placeMax("world") * Q.ROUNDS).toBe(Q.TOTAL);
  });
  it("distance Paris → Tokyo", () => { const d = Q.km([2.35, 48.86], [139.69, 35.69]); expect(d).toBeGreaterThan(9600); expect(d).toBeLessThan(9800); });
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
