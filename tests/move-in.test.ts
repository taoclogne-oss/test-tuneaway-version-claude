import {describe, it, expect} from "vitest";
import {applyMove, decodeMove, hasLocal, withoutMove} from "../src/app/move-in";

const mem = (init: Record<string, string> = {}) => { const m = new Map(Object.entries(init)); return {getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), m}; };
const b64u = (u: Uint8Array) => { let s = ""; u.forEach(c => s += String.fromCharCode(c)); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };

describe("déménagement vers tuneaway.github.io", () => {
  it("lit les données emportées (compressées ou brutes), accents et japonais compris", async () => {
    const json = JSON.stringify({"ph17:own": JSON.stringify([{a: "小沢健二", t: "Été"}])});
    const raw = new TextEncoder().encode(json);
    expect(await decodeMove("j", b64u(raw))).toBe(json);
    const z = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer());
    expect(await decodeMove("z", b64u(z))).toBe(json);
  });

  it("n'écrit que des clés ph17: (jamais la session, jamais autre chose)", () => {
    const st = mem();
    const n = applyMove(JSON.stringify({"ph17:own": "[1]", "ph17auth:session": "x", "sb-token": "y", "ph17:lang": "\"en\"", "ph17:bad": 3}), st);
    expect(n).toBe(2);
    expect([...st.m.keys()].sort()).toEqual(["ph17:lang", "ph17:own"]);
    expect(applyMove("[1,2]", st)).toBe(0);
  });

  it("une simple visite ne bloque pas le transfert, une vraie collection oui", () => {
    expect(hasLocal(mem({"ph17:lang": "\"fr\"", "ph17:onboarding": "{}", "ph17:own": "[]"}))).toBe(false);
    expect(hasLocal(mem({"ph17:want": "[{\"a\":\"X\"}]"}))).toBe(true);
  });

  it("garde le lien partagé (#bac=…) et retire seulement le morceau de transfert", () => {
    expect(withoutMove("#ph17move=zABC")).toBe("");
    expect(withoutMove("#bac=XYZ&ph17move=jABC")).toBe("#bac=XYZ");
    expect(withoutMove("#avis=Q1")).toBe("#avis=Q1");
  });
});
