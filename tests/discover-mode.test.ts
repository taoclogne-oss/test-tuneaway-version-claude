/* Mode découverte : un même artiste sous deux écritures, et Deezer d'abord (Apple = 3,5 s par demande) */
import {describe, it, expect} from "vitest";
import {knownArtist, sceneArtists} from "../src/features/discovery/discover";
import {SC as SCENES} from "../src/features/discovery/curation";
import type {Scene} from "../src/features/discovery/types";
import {deezerFirst, appleBusy} from "../src/services/data";

describe("mode découverte", () => {
  it("un artiste japonais est reconnu sous ses deux noms ; un inconnu ne l'est pas", () => {
    const list = ([...SCENES.values()] as unknown as Scene[]).flatMap(sceneArtists).filter(a => a.ja); expect(list.length).toBeGreaterThan(5);
    const a = list[0]; expect(knownArtist(a.ja!)?.n).toBe(knownArtist(a.n)?.n);
    expect(knownArtist("Personne de ce nom")).toBeUndefined();
  });
  it("Deezer passe d'abord pendant la recherche, puis tout redevient normal, même après une erreur", async () => {
    expect(appleBusy()).toBe(false);
    await deezerFirst(async () => { expect(appleBusy()).toBe(true); });
    await expect(deezerFirst(async () => { throw new Error("réseau"); })).rejects.toThrow("réseau");
    expect(appleBusy()).toBe(false);
  });
});
