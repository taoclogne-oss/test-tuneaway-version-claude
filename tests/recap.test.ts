import {describe, it, expect} from "vitest";
import {recap, recapYears, placeOf} from "../src/features/collection/recap";
import {recent} from "../src/features/collection/history";
import type {LogEntry} from "../src/core/store";
const E = (day: string, al: string, o: Partial<LogEntry> = {}): LogEntry => ({k: al + "|x", t: +new Date(day + "T12:00:00"), a: "Artiste " + al, al, cover: null, y: 1978, c: "JP", sc: "citypop", g: null, ...o});
const L = [E("2026-03-05", "C", {c: "FR", sc: "frenchtouch", y: 1997}), E("2026-03-03", "A"), E("2026-03-02", "B", {c: "NG", sc: "afrobeat"}), E("2026-03-01", "A"), E("2025-12-31", "Z")];

describe("Ton année", () => {
  it("ne compte que l'année demandée, sans doubler les disques réécoutés", () => {
    const r = recap(L, 2026); expect([r.n, r.discs, r.days]).toEqual([4, 3, 4]); expect(r.first!.al).toBe("A"); expect(r.last!.al).toBe("C"); expect(r.top!.al).toBe("A");
    expect(recapYears(L)).toEqual([{y: 2026, n: 4}, {y: 2025, n: 1}]);
  });
  it("jours de suite, pays et genres du plus au moins écouté, décennies dans l'ordre", () => {
    const r = recap(L, 2026); expect(r.run).toBe(3); expect(r.countries[0]).toEqual({v: "JP", n: 2}); expect(r.genres[0].v).toBe("citypop"); expect(r.decades).toEqual([{v: 1970, n: 3}, {v: 1990, n: 1}]);
  });
  it("le voyage : Tokyo → Lagos → Tokyo → Paris", () => { const r = recap(L, 2026); expect(r.route).toHaveLength(4); expect(r.km).toBeGreaterThan(34000); expect(r.km).toBeLessThan(39000); });
  it("un disque sans lieu connu n'invente pas de trajet ; une année vide ne casse rien", () => {
    expect(placeOf({sc: null, g: null, c: null})).toBeNull(); const r = recap([E("2026-01-01", "Q", {c: null, sc: null})], 2026); expect(r.km).toBe(0); expect(r.top).toBeNull(); expect(recap([], 2026).n).toBe(0);
  });
  it("récemment écoutés : chaque disque une seule fois, le plus récent d'abord", () => { expect(recent(9, L).map(e => e.al)).toEqual(["C", "A", "B", "Z"]); });
});
