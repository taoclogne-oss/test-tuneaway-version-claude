import {describe, it, expect, vi, afterEach} from "vitest";
import {fetchT, READ_MS} from "../src/services/net";

/** réseau qui ne répond jamais, mais obéit à l'abandon (comme un vrai navigateur) */
const mute = (_u: unknown, o?: RequestInit) => new Promise<Response>((_ok, ko) => o?.signal?.addEventListener("abort", () => ko(new DOMException("trop long", "TimeoutError"))));
afterEach(() => { vi.unstubAllGlobals(); });

describe("réseau muet : on n'attend jamais sans fin", () => {
  it("lecture abandonnée après la limite ; un envoi a plus de temps", async () => {
    const asked: number[] = [], real = AbortSignal.timeout;
    vi.spyOn(AbortSignal, "timeout").mockImplementation(ms => { asked.push(ms); return real.call(AbortSignal, 20); });
    vi.stubGlobal("fetch", mute);
    await expect(fetchT("https://x.test/")).rejects.toThrow("trop long");
    await expect(fetchT("https://x.test/", {method: "POST"})).rejects.toThrow("trop long");
    expect(asked[0]).toBe(READ_MS); expect(asked[1]).toBeGreaterThan(READ_MS);
  });

  it("Discogs : une demande restée sans réponse ne bloque pas les suivantes", async () => {
    const real = AbortSignal.timeout; vi.spyOn(AbortSignal, "timeout").mockImplementation(() => real.call(AbortSignal, 20));
    const {dGet} = await import("../src/services/discogs");
    let up = false;
    vi.stubGlobal("fetch", (u: string, o?: RequestInit) => up ? Promise.resolve(new Response('{"ok":1}', {status: 200, headers: {"x-phono-relay": "1"}})) : /discogs\.com/.test(u) ? Promise.resolve(new Response("", {status: 401})) : mute(u, o));
    await expect(dGet("masters/1")).rejects.toThrow("401");
    up = true; await expect(dGet("masters/2")).resolves.toEqual({ok: 1});
  }, 9000);
});
