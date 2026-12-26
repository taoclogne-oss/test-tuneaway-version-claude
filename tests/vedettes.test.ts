import {describe, it, expect} from "vitest";
import {VEDETTES, VEDETTE_ERA} from "../src/data/vedettes";
import {WORLD} from "../src/data/mondial";
import {SCENES10} from "../src/features/discovery/curation";

describe("genres visibles de loin sur le globe", () => {
  it("top 25, sans doublon, tous présents dans l'Atlas, avec leur époque", () => {
    expect(VEDETTES).toHaveLength(25); expect(new Set(VEDETTES).size).toBe(25);
    const all = new Map([...WORLD, ...SCENES10 as unknown as typeof WORLD].map(g => [g.id, g.annees])); VEDETTES.forEach(id => expect(VEDETTE_ERA[id] || all.get(id), id).toMatch(/\d{4}/));
  });
});
