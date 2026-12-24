import {describe, it, expect, beforeEach, afterEach, vi} from "vitest";

/* une mémoire de téléphone trop petite : au-delà de MAX caractères, le navigateur refuse d'écrire */
const MAX = 4000;
let data: Map<string, string>;
const size = () => [...data].reduce((n, [k, v]) => n + k.length + v.length, 0);
const small = {
  get length() { return data.size; }, key: (i: number) => [...data.keys()][i] ?? null, getItem: (k: string) => data.get(k) ?? null,
  removeItem: (k: string) => { data.delete(k); }, clear: () => data.clear(),
  setItem: (k: string, v: string) => { const old = data.has(k) ? k.length + data.get(k)!.length : 0; if (size() - old + k.length + v.length > MAX) throw new DOMException("plein", "QuotaExceededError"); data.set(k, v); }
};
beforeEach(() => { data = new Map(); vi.stubGlobal("localStorage", small); });
afterEach(() => { vi.unstubAllGlobals(); });
const copies = (n: number, len = 400) => { for (let i = 0; i < n; i++) small.setItem("ph17t:" + i, JSON.stringify({at: 1000 + i, v: "x".repeat(len)})); };

describe("mémoire du téléphone pleine", () => {
  it("un cœur s'enregistre quand même : les copies les plus anciennes partent, jamais les données ni le compte", async () => {
    const {sv, ld} = await import("../src/core/store");
    small.setItem("ph17:crate", '["mes disques"]'); small.setItem("ph17auth:session", '{"at":1,"jeton":"x"}'); small.setItem("tuneaway-visit", "2026-12-24");
    copies(8);
    expect(() => small.setItem("ph17:hearts", "y".repeat(900))).toThrow();
    expect(sv("hearts", "y".repeat(900))).toBe(true);
    expect(ld<string>("hearts", "").length).toBe(900);
    expect([data.has("ph17t:0"), data.has("ph17t:7")]).toEqual([false, true]);
    expect([data.get("ph17:crate"), data.has("ph17auth:session"), data.has("tuneaway-visit")]).toEqual(['["mes disques"]', true, true]);
  });

  it("vraiment trop gros : refus propre (pas de boucle sans fin), rien d'autre n'est perdu", async () => {
    const {sv} = await import("../src/core/store");
    small.setItem("ph17:crate", '["mes disques"]'); copies(4);
    expect(sv("hearts", "y".repeat(9000))).toBe(false);
    expect(data.get("ph17:crate")).toBe('["mes disques"]');
  });

  it("importer une sauvegarde fait aussi de la place", async () => {
    const {importData} = await import("../src/core/store");
    copies(8);
    expect(importData({kind: "phono-sauvegarde", v: 1, data: {"ph17:crate": "z".repeat(1500)}})).toBe(1);
    expect(data.has("ph17:crate")).toBe(true);
  });
});
