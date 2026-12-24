import {describe, it, expect, vi, afterEach} from "vitest";
import {readFileSync, readdirSync} from "node:fs";
import {join} from "node:path";

afterEach(() => { vi.doUnmock("../src/data/mondial-artistes"); vi.useRealTimers(); vi.resetModules(); });

describe("artistes chargés à part", () => {
  it("vides au départ, complets après ; les trois listes arrivent ensemble", async () => {
    const m = await import("../src/data/artistes.js"), full = await import("../src/data/mondial-artistes");
    expect(m.WORLD_ARTISTS.size).toBe(0); expect(m.popularite("reggae")).toBe(0);
    await m.loadArtists();
    expect(m.WORLD_ARTISTS.size).toBe(full.WORLD_ARTISTS.size); expect(m.WORLD_LINKS.size).toBeGreaterThan(300);
    expect([...full.WORLD_ARTISTS.keys()].some(id => m.popularite(id) > 0)).toBe(true);
    expect(m.loadArtists()).toBe(m.loadArtists());
  });

  it("réseau coupé en route : on réessaie tout seul", async () => {
    vi.resetModules(); let fails = 1;
    vi.doMock("../src/data/mondial-artistes", () => { if (fails-- > 0) throw new Error("coupé"); return {WORLD_ARTISTS: new Map([["x", []]])}; });
    const m = await import("../src/data/artistes.js");
    await m.loadArtists(5); expect(m.WORLD_ARTISTS.size).toBe(1);
  });

  it("aucun écran n'importe les gros fichiers directement (sinon ils reviennent au démarrage)", () => {
    const walk = (d: string): string[] => readdirSync(d, {withFileTypes: true}).flatMap(e => e.isDirectory() ? walk(join(d, e.name)) : /\.(ts|js)$/.test(e.name) ? [join(d, e.name)] : []);
    const bad = walk(join(process.cwd(), "src")).filter(f => !/data[\\/]/.test(f) && /from "[^"]*mondial-(artistes|liens|popularite)"/.test(readFileSync(f, "utf8")));
    expect(bad).toEqual([]);
  });
});
