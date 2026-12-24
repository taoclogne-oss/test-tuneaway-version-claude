import {describe, it, expect, beforeEach} from "vitest";
import {cleanVinyl, vinylVars, withFinish, withPreset, PRESETS, FINISHES, VINYL_DEFAULT, applyVinyl, loadVinyl, saveVinyl, rgba} from "../src/features/platine/vinyl-style";
import {listenUrl, appUrl, installedOnIos} from "../src/features/platine/listen-out";

beforeEach(() => { localStorage.clear(); delete document.documentElement.dataset.vy; });

describe("pressage du vinyle", () => {
  it("un réglage douteux reprend les valeurs sûres (couleurs #RRGGBB, opacité 20–100 %)", () => {
    expect(cleanVinyl(null)).toEqual(VINYL_DEFAULT);
    expect(cleanVinyl({finish: "or", primaryColor: "red", opacity: 9})).toEqual({...VINYL_DEFAULT, opacity: 1});
    expect(cleanVinyl({finish: "crystal", primaryColor: "#aabbcc", opacity: .05}).opacity).toBe(.2);
    expect(cleanVinyl({finish: "crystal", primaryColor: "#aabbcc"}).primaryColor).toBe("#AABBCC");
  });
  it("9 matières, et 4 à 6 pastilles pour chaque matière colorée (aucune dorée ni argentée)", () => {
    expect(FINISHES.map(f => f[0])).toEqual(["classic", "opaque", "crystal", "marble", "splatter", "split", "burst", "smoke", "liquid"]);
    expect(PRESETS.opaque.map(p => p.name)).toEqual(["Blanc cassé", "Bordeaux", "Bleu cobalt", "Vert forêt", "Terracotta", "Jaune moutarde"]);
    expect(PRESETS.crystal.map(p => p.name)).toEqual(["Cristal clair", "Ambre fumé", "Bleu glacier", "Vert émeraude"]);
    for (const f of ["opaque", "crystal", "marble", "splatter", "split", "burst", "smoke", "liquid"] as const) expect(PRESETS[f].length).toBeGreaterThanOrEqual(4);
    expect(JSON.stringify(PRESETS)).not.toMatch(/doré|argent|gold|silver/i);
    expect(Object.values(PRESETS).flat().some(p => /^or$/i.test(p.name))).toBe(false);
  });
  it("variables CSS : le noir classique n'en pose aucune ; le cristal laisse passer la lumière, l'opaque non", () => {
    expect(vinylVars(VINYL_DEFAULT)).toBeNull();
    const cr = withFinish(VINYL_DEFAULT, "crystal");
    expect(vinylVars(cr)!["--vy-base"]).toBe(rgba(cr.primaryColor, cr.opacity)); expect(cr.opacity).toBeLessThan(1);
    const op = withPreset(withFinish(VINYL_DEFAULT, "opaque"), PRESETS.opaque[1]);
    expect(vinylVars({...op, opacity: .3})!["--vy-base"]).toBe("rgba(107,22,38,1)");
  });
  it("appliqué à toute l'app puis retiré proprement ; gardé sous ph17:vinyl-style", () => {
    const sp = withFinish(VINYL_DEFAULT, "splatter");
    saveVinyl(sp); applyVinyl(loadVinyl());
    expect(document.documentElement.dataset.vy).toBe("splatter");
    expect(localStorage.getItem("ph17:vinyl-style")).toContain("splatter");
    applyVinyl({...VINYL_DEFAULT});
    expect(document.documentElement.dataset.vy).toBeUndefined();
    expect(document.documentElement.style.getPropertyValue("--vy-base")).toBe("");
    for (const [f] of FINISHES) { applyVinyl(withFinish(VINYL_DEFAULT, f)); expect(cleanVinyl(withFinish(VINYL_DEFAULT, f)).finish).toBe(f); }
    applyVinyl({...VINYL_DEFAULT});
    expect(document.documentElement.getAttribute("style") || "").not.toContain("--vy");       // rien ne traîne en revenant au noir
    expect(document.documentElement.classList.contains("vy-nomask")).toBe(false);
  });
});

describe("disque liquide : la physique de l'eau", () => {
  const mean = (w: {n: number; x: Float32Array; y: Float32Array}) => { let a = 0, b = 0; for (let i = 0; i < w.n; i++) { a += w.x[i]; b += w.y[i]; } return [a / w.n, b / w.n]; };
  it.each(["FINE", "LITE"] as const)("%s — au repos : à plat en bas et calme ; en marche : grimpe d'un côté ; à l'arrêt : retombe ; jamais hors du disque", async q => {
    const m = await import("../src/features/platine/water"), {Water, IN, OUT} = m; m.grid(m[q]);
    const w = new Water(), run = (s: number, om: number) => { for (let k = 0; k < s * 60; k++) w.step(1 / 60, om); };
    const inside = () => { for (let i = 0; i < w.n; i++) { const d = Math.hypot(w.x[i], w.y[i]); if (!(d > IN && d < OUT)) return false; } return true; };
    run(1.5, 0); const [x0, y0] = mean(w);
    expect(Math.abs(x0)).toBeLessThan(.06); expect(y0).toBeGreaterThan(.38); expect(w.energy()).toBeLessThan(.15);
    run(2, 3.49); const [x1] = mean(w);
    expect(x1).toBeLessThan(-.12); expect(w.energy()).toBeGreaterThan(.5); expect(inside()).toBe(true);     // le côté qui monte (gauche)
    run(4, 0); const [x2, y2] = mean(w);
    expect(Math.abs(x2)).toBeLessThan(.08); expect(Math.abs(y2 - y0)).toBeLessThan(.06); expect(w.energy()).toBeLessThan(.2);   // même volume, même niveau
    w.push(0, .5, 5, -5, 1); run(1, 9); expect(inside()).toBe(true);
  });
});

describe("écouter en entier ailleurs", () => {
  const x = {a: "Tatsuro Yamashita", t: "Sparkle"};
  it("recherche « artiste titre » sur les 4 plateformes", () => {
    expect(listenUrl("deezer", x)).toBe("https://www.deezer.com/search/Tatsuro%20Yamashita%20Sparkle");
    expect(listenUrl("spotify", x)).toBe("https://open.spotify.com/search/Tatsuro%20Yamashita%20Sparkle");
    expect(listenUrl("apple", x)).toBe("https://music.apple.com/fr/search?term=Tatsuro%20Yamashita%20Sparkle");
    expect(listenUrl("ytmusic", x)).toBe("https://music.youtube.com/search?q=Tatsuro%20Yamashita%20Sparkle");
  });
  it("lien direct seulement s'il vient de la bonne plateforme (jamais un lien douteux)", () => {
    expect(listenUrl("deezer", {...x, url: "https://www.deezer.com/track/3135556"})).toBe("https://www.deezer.com/track/3135556");
    expect(listenUrl("apple", {...x, url: "https://www.deezer.com/track/3135556"})).toBe("https://music.apple.com/fr/search?term=Tatsuro%20Yamashita%20Sparkle");
    expect(listenUrl("deezer", {...x, url: "javascript:alert(1)"})).toBe("https://www.deezer.com/search/Tatsuro%20Yamashita%20Sparkle");
  });
});

describe("ouvrir directement l'appli (Tuneaway installé sur iPhone : plus d'écran blanc au retour)", () => {
  const x = {a: "Tatsuro Yamashita", t: "Sparkle"};
  it("adresse d'appli pour Deezer, Spotify et Apple Music ; YouTube Music reste un lien web", () => {
    expect(appUrl("deezer", listenUrl("deezer", x))).toBe("deezer://www.deezer.com/search/Tatsuro%20Yamashita%20Sparkle");
    expect(appUrl("deezer", "https://www.deezer.com/track/3135556")).toBe("deezer://www.deezer.com/track/3135556");
    expect(appUrl("spotify", listenUrl("spotify", x))).toBe("spotify:search:Tatsuro%20Yamashita%20Sparkle");
    expect(appUrl("apple", listenUrl("apple", x))).toBe("music://music.apple.com/fr/search?term=Tatsuro%20Yamashita%20Sparkle");
    expect(appUrl("ytmusic", listenUrl("ytmusic", x))).toBeNull();
  });
  it("jamais d'adresse d'appli fabriquée à partir d'un lien étranger", () => {
    expect(appUrl("deezer", "https://evil.example/x")).toBeNull();
    expect(appUrl("apple", "javascript:alert(1)")).toBeNull();
    expect(appUrl("spotify", "https://open.spotify.com/track/1")).toBeNull();
  });
  it("dans le navigateur (pas installé) : on garde le lien web", () => {
    expect(installedOnIos()).toBe(false);
  });
});
