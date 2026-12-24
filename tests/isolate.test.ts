import {describe, it, expect, beforeEach} from "vitest";
import {readFileSync} from "node:fs";
import {join} from "node:path";

/* isolate.js exécuté sur une fausse mémoire de navigateur : la vraie app ne doit JAMAIS être lue, changée ou effacée. */
const CODE = readFileSync(join(process.cwd(), "src", "app", "isolate.js"), "utf8");
function fakeStorage(limit = Infinity) {
  const m = new Map<string, string>();
  class Storage {
    getItem(k: string) { return m.has(k) ? m.get(k)! : null; }
    setItem(k: string, v: string) { let n = 0; m.forEach((x, y) => { if (y !== k) n += x.length + y.length; }); if (n + k.length + v.length > limit) throw new Error("plein"); m.set(k, String(v)); }
    removeItem(k: string) { m.delete(k); }
    clear() { m.clear(); }
    key(i: number) { return [...m.keys()][i] ?? null; }
    get length() { return m.size; }
  }
  const st = new Storage(), win = {Storage} as Record<string, unknown>;
  m.set("ph17:own", "ma vraie collection"); m.set("ph17auth:session", "jeton"); m.set("ph17ad2:x", "copie");
  new Function("window", "Storage", "DOMException", CODE)(win, Storage, class extends Error {});
  return {st, m, real: () => [m.get("ph17:own"), m.get("ph17auth:session"), m.get("ph17ad2:x")]};
}
const REAL = ["ma vraie collection", "jeton", "copie"];
let F: ReturnType<typeof fakeStorage>;
beforeEach(() => { F = fakeStorage(); });

describe("test 2 : données à part", () => {
  it("ne voit aucune donnée de la vraie app", () => {
    expect(F.st.getItem("ph17:own")).toBeNull(); expect(F.st.length).toBe(0); expect(F.st.key(0)).toBeNull();
  });
  it("écrire, supprimer ou tout vider ne change rien à la vraie app", () => {
    F.st.setItem("ph17:own", "essai"); expect(F.st.getItem("ph17:own")).toBe("essai"); expect(F.st.key(0)).toBe("ph17:own"); expect(F.st.length).toBe(1);
    F.st.removeItem("ph17:own"); expect(F.st.getItem("ph17:own")).toBeNull();
    F.st.setItem("ph17auth:session", "x"); F.st.clear(); expect(F.st.length).toBe(0);
    expect(F.real()).toEqual(REAL);
  });
  it("plein : jette ses copies de recherche, jamais ses données ni celles de la vraie app", () => {
    F.st.setItem("ph17:own", "mes disques d'essai");
    for (let i = 0; i < 14; i++) F.st.setItem("ph17dp:" + i, "x".repeat(100000));   // plus que la place permise
    expect(F.st.getItem("ph17:own")).toBe("mes disques d'essai"); expect(F.st.getItem("ph17dp:13")).toHaveLength(100000);
    let n = 0; F.m.forEach((v, k) => { if (k.startsWith("t2:")) n += v.length + k.length; }); expect(n).toBeLessThanOrEqual(1200000);
    expect(F.real()).toEqual(REAL);
  });
  it("téléphone plein à cause de la vraie app : même règle, puis une erreur claire", () => {
    F = fakeStorage(300); F.st.setItem("cache", "y".repeat(150)); F.st.setItem("ph17:own", "z".repeat(150));
    expect(F.st.getItem("cache")).toBeNull(); expect(F.st.getItem("ph17:own")).toHaveLength(150);
    expect(() => F.st.setItem("ph17:side", "w".repeat(400))).toThrow(); expect(F.real()).toEqual(REAL);
  });
});
