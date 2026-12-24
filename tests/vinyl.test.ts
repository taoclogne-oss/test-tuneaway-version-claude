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

describe("disque liquide : la physique, disque posé à plat", () => {
  it("le temps ralentit en douceur jusqu'à l'arrêt complet (jamais de coupure)", async () => {
    const {ease} = await import("../src/features/platine/liquid-core"); let p = ease(0); expect(p).toBe(1);
    for (let t = .05; t < 8; t += .05) { const e = ease(t); expect(e).toBeLessThanOrEqual(p); expect(p - e).toBeLessThan(.02); p = e; }
    expect(p).toBe(0);
  });
  const rnd = () => { let s = 7; return () => (s = s * 16807 % 2147483647) / 2147483647; };
  it.each(["FINE", "LITE"] as const)("%s — liquide dispersé, volume gardé, entraîné par le disque, calme à l'arrêt", async q => {
    const m = await import("../src/features/platine/water"), w = new m.Water(m[q], rnd()); let a = 0;
    const run = (s: number, om: number) => { for (let k = 0; k < s * 60; k++) { w.step(1 / 60, om, a); a += om / 60; } };
    /** quarts du disque où il y a de l'air : rien ne « tombe » d'un côté */
    const quarters = () => { const s = new Set<number>(); for (let k = 0; k < 720; k++) { const t = k * Math.PI / 360; for (let r = .4; r < .88; r += .04) if (w.at(Math.cos(t) * r, Math.sin(t) * r) < .3) s.add(Math.floor(k / 180)); } return s.size; };
    const air = w.stats().air; expect(air).toBeGreaterThan(.2); expect(air).toBeLessThan(.36);
    run(.5, 0); expect(w.energy()).toBeLessThan(.25);
    run(.1, 3.49); expect(w.energy()).toBeGreaterThan(.8);                    // départ : le liquide reste en arrière
    run(2.5, 3.49); expect(w.energy()).toBeLessThan(.4);                        // puis il est entraîné
    run(3, 4.71); expect(quarters()).toBeGreaterThanOrEqual(3);
    run(.1, 0); expect(w.energy()).toBeGreaterThan(.8);                       // arrêt : il continue sur sa lancée
    const slow = [w.energy()]; for (let k = 0; k < 4; k++) { run(.8, 0); slow.push(w.energy()); }
    slow.forEach((e, k) => { if (k) expect(e).toBeLessThan(slow[k - 1]); });       // de plus en plus lent…
    expect(slow[1]).toBeGreaterThan(.3); expect(slow[4]).toBeLessThan(.25);   // … sans s'arrêter net
    w.push(0, .6, 5, 0, .5); run(.4, 0);
    expect(Math.abs(w.stats().air - air)).toBeLessThan(.02);
    for (const b of w.bubbles) { const d = Math.hypot(b.x, b.y); expect(d > m.IN && d < m.OUT).toBe(true); }
  }, 20000);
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
