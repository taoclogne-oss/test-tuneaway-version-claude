import {describe, it, expect, beforeEach, afterEach, vi} from "vitest";
import type {Album, Track} from "../src/core/types";
import type {EngineEvents} from "../src/features/platine/engine";

/* --- aucune requête réseau : catalogue et notes de pochette factices --- */
const TRACKS: Record<string, Track[]> = {};
vi.mock("../src/services/data", () => ({
  albumTracks: async (al: Album) => (TRACKS[String(al.id)] || []).map(t => ({...t})),
  refreshTrack: async () => null, forgetTracks: () => {},
  srcOf: (al: Album) => String(al.id || "").startsWith("dz") ? "deezer" : "apple",
  resolveItem: async () => null, resolvedSync: () => false, loadArtist: async () => [], dzRelated: async () => [],
  itunesDown: () => false, jsonp: async () => ({}), searchAlbumsAny: async () => [], probe: async () => [], quickProbe: async () => true
}));
vi.mock("../src/services/liner", () => ({
  historyText: async () => ({text: "Un disque majeur de la City Pop.", url: "https://fr.wikipedia.org/wiki/For_You", lang: "fr", title: "For You"}),
  credits: async () => ({mb: {rg: "rg1", date: "1982-01-21"}, label: "Air Records", catno: "RAL-8801", country: "JP", format: "12\" Vinyl", credits: [{role: "Production", names: ["Tatsuro Yamashita"]}], url: "https://musicbrainz.org/release/r1"}),
  mbAlbum: async () => null
}));

const SHELL = `<div id="app"><main id="views"><section class="view on" id="v-deck"></section></main>
<div id="scrim"></div><div id="sheet" aria-hidden="true"><div id="sheetin"></div></div><div id="toast"></div></div>`;
const mkTracks = (n: number): Track[] => Array.from({length: n}, (_, i) => ({i, n: i + 1, disc: 1, t: "Piste " + (i + 1), a: "Tatsuro Yamashita", ms: 240000, src: "https://audio.test/" + i + ".m4a", id: "t" + i}));
const FOR_YOU: Album = {id: "1", t: "For You", a: "Tatsuro Yamashita", year: 1982, y0: 1982, sc: "citypop", cc2: "JP", url: "https://music.apple.com/x", why: "Sélection City Pop"};

function fakeEngine() {
  let ev: EngineEvents | null = null;
  return {kind: "fake", full: false, loaded: null as Track | null, t: 0, d: 30,
    load(tr: Track) { this.loaded = tr; }, play() { queueMicrotask(() => ev?.playing()); return Promise.resolve(); }, retry() { return this.play(); }, pause() {}, seek(t: number) { this.t = t; },
    isLoaded(tr?: Track | null) { return !!tr && this.loaded === tr; }, unlock() {}, bind(x: EngineEvents) { ev = x; }, fire(n: keyof EngineEvents) { ev?.[n](); }};
}
async function freshDeck() {
  vi.resetModules();
  document.body.innerHTML = SHELL;
  const pl = await import("../src/features/platine/player");
  const deck = await import("../src/features/platine/ui-deck");
  const eng = fakeEngine(); pl.setEngine(eng);
  const V = document.getElementById("v-deck")!;
  deck.mountDeck(V);
  return {pl, deck, eng, V};
}
const text = (root: ParentNode, sel: string) => root.querySelector(sel)?.textContent || "";

/** l'ancienne platine, celle qui a des boutons */
const dj = () => localStorage.setItem("ph17:set", JSON.stringify({ttModel: "dj"}));
beforeEach(() => { localStorage.clear(); vi.useFakeTimers(); TRACKS["1"] = mkTracks(6); });
afterEach(() => vi.useRealTimers());

describe("écran Platine", () => {
  it("sans disque : la platine attend, avec un accès à l'Atlas", async () => {
    const {V} = await freshDeck();
    expect(text(V, ".kick")).toBe("Aucun disque");
    expect(V.textContent).toContain("La platine attend un disque.");
    expect(V.querySelector(".rega")).not.toBeNull();
  });

  it("affiche le disque, la face A, et dit honnêtement « Extrait 30 s »", async () => {
    const {pl, V} = await freshDeck();
    await pl.load(FOR_YOU);
    expect(text(V, ".dk-meta h2")).toBe("For You");
    expect(text(V, ".dk-meta p")).toBe("Tatsuro Yamashita · 1982");
    expect(text(V, ".badge")).toBe("Extrait 30 s");
    expect(text(V, ".kick")).toBe("Face A");
    expect([...V.querySelectorAll(".sides button")].map(b => b.textContent)).toEqual(["Face A", "Face B"]);
    expect(V.querySelectorAll(".trk").length).toBe(3);
    expect(text(V, ".dk-ctx")).toBe("Pourquoi ce disque : Sélection City Pop");
    expect(text(V, ".dk-msg")).toBe("Touche lecture : le disque tourne, le bras se pose, la musique part.");
    expect(V.querySelector(".rega")!.getAttribute("data-mat")).toBe("alu");                     // par défaut : la platine de référence, aluminium brossé graphite
    expect(V.querySelector(".rega")!.getAttribute("data-color")).toBe("graphite"); expect(V.querySelector(".rega")!.getAttribute("data-model")).toBe("ref");
  });

  it("avion : « Passer à l'escale suivante » saute le disque en cours ; plus de bouton à la dernière escale", async () => {
    const {pl, V} = await freshDeck(); TRACKS["2"] = mkTracks(2);
    const LAGOS: Album = {id: "2", t: "Zombie", a: "Fela Kuti", sc: "afrobeat"};
    await pl.load(FOR_YOU, {queue: [LAGOS], ctx: {kind: "vol", label: "Vol"}});
    const sk = V.querySelector<HTMLButtonElement>(".dk-skip")!;
    expect(sk.textContent).toContain("Passer à l'escale suivante · Lagos");
    const seen: string[] = []; pl.on("advance", (a: Album) => seen.push(a.t));
    sk.click(); await vi.advanceTimersByTimeAsync(20);
    expect(seen).toEqual(["Zombie"]);
    expect(text(V, ".dk-meta h2")).toBe("Zombie"); expect(pl.P.state).toBe("playing");
    expect(V.querySelector(".dk-skip")).toBeNull();
    pl.skipDisc(); expect(pl.P.al!.t).toBe("Zombie");                                  // rien après : on ne coupe pas le disque
  });

  it("commandes sous le pouce : ❤ · ⏮ · ⏯ · ⏭ · 🔖 ; « Mettre de côté » n'est plus à côté du titre", async () => {
    const {pl, V} = await freshDeck();
    await pl.load(FOR_YOU);
    expect([...V.querySelectorAll(".dk-ctl > button")].map(b => b.getAttribute("aria-label"))).toEqual(["Coup de cœur", "Piste précédente", "Lecture / pause", "Piste suivante", "Mettre de côté"]);
    expect(V.querySelector(".dk-now .keep")).toBeNull();                               // plus de doublon près du titre
  });

  it("coup de cœur : le morceau en cours est gardé (ph17:heart), le cœur s'allume, et s'éteint au morceau suivant", async () => {
    const {pl, V} = await freshDeck();
    await pl.load(FOR_YOU);
    const heart = V.querySelector<HTMLButtonElement>(".dk-ctl .heart")!;
    heart.click();
    expect(heart.classList.contains("on")).toBe(true);
    expect(JSON.parse(localStorage.getItem("ph17:heart")!)[0]).toMatchObject({t: "For You", a: "Tatsuro Yamashita", tr: {i: 0, t: "Piste 1"}});
    expect(text(document.body, "#toast")).toBe("Coup de cœur · Piste 1");
    pl.playTrack(1); await vi.advanceTimersByTimeAsync(3000);
    expect(heart.classList.contains("on")).toBe(false);                                // autre morceau : pas (encore) aimé
    pl.playTrack(0); await vi.advanceTimersByTimeAsync(3000);
    expect(heart.classList.contains("on")).toBe(true);
    heart.click();                                                                      // retiré
    expect(JSON.parse(localStorage.getItem("ph17:heart")!)).toEqual([]);
  });

  it("aucun bouton « poser le diamant » : la touche lecture fait tout", async () => {
    const {pl, V} = await freshDeck();
    await pl.load(FOR_YOU);
    expect(V.textContent).not.toMatch(/diamant/i);
    (V.querySelector(".pp") as HTMLButtonElement).click();
    expect(text(V, ".dk-msg")).toBe("Le bras se pose…");
    expect(V.querySelector(".rega")!.classList.contains("spin")).toBe(true);
    expect(V.querySelector(".rega")!.classList.contains("armdown")).toBe(true);
    vi.advanceTimersByTime(pl.ARM_DROP_MS + 10);
    expect(pl.P.state).toBe("playing");
    expect(V.querySelector(".trk.cur b")!.textContent).toBe("Piste 1");
  });

  it("le bras pivote levé (1 s), puis se pose (1 s), puis le son part ; le disque tourne dès le clic", async () => {
    const {pl, eng, V} = await freshDeck();
    await pl.load(FOR_YOU);
    const deck = V.querySelector(".rega")!;
    (V.querySelector(".pp") as HTMLButtonElement).click();
    expect(deck.classList.contains("spin")).toBe(true);           // le plateau tourne tout de suite
    expect(deck.classList.contains("cue-up")).toBe(true);         // bras levé pendant le pivot
    expect((deck.querySelector(".rg-arm") as SVGElement).style.getPropertyValue("--arm")).toBe("35deg");
    vi.advanceTimersByTime(pl.ARM_SWING_MS);
    expect(deck.classList.contains("cue-up")).toBe(false);        // le diamant descend…
    expect(eng.loaded).toBeNull();                                // …toujours pas de son
    vi.advanceTimersByTime(pl.CUE_DROP_MS);
    expect(pl.P.state).toBe("playing");
    expect(eng.loaded?.i).toBe(0);
    expect(deck.classList.contains("spin")).toBe(true);
  });

  it("pause : le disque s'arrête (sans être remis à zéro) ; lecture : il repart", async () => {
    const {pl, V} = await freshDeck();
    await pl.load(FOR_YOU, {autoplay: true});
    const deck = V.querySelector(".rega")!;
    expect(deck.classList.contains("spin")).toBe(true);
    pl.toggle(); expect(deck.classList.contains("spin")).toBe(false);
    expect(V.querySelector(".rega")).toBe(deck);                  // même élément : pas de redessin, donc pas de saut
    pl.toggle(); expect(deck.classList.contains("spin")).toBe(true);
  });

  it("fin de face : bras levé et écarté, disque retourné, bras reposé, face B, sans bouton à toucher", async () => {
    const {pl, eng, V} = await freshDeck();
    await pl.load(FOR_YOU, {autoplay: true});
    eng.fire("ended"); eng.fire("ended"); eng.fire("ended");
    const deck = V.querySelector<HTMLElement>(".rega")!, flip = V.querySelector(".rg-flip")!, disc = V.querySelector(".rg-disc")!;
    const has = (c: string) => deck.classList.contains(c);
    expect(V.querySelector(".flipcard")).toBeNull();
    expect([text(V, ".kick"), V.textContent!.includes("Je retourne le disque · face B")]).toEqual(["Face B", true]);
    expect([has("armdown"), has("spin"), has("cue-up"), flip.classList.contains("flipping")]).toEqual([false, false, true, false]);
    vi.advanceTimersByTime(pl.ARM_OUT_MS);
    expect(flip.classList.contains("flipping")).toBe(true);
    expect(disc.classList.contains("flipping")).toBe(false);             // la rotation est sur une autre couche
    flip.dispatchEvent(new Event("animationend"));
    expect([flip.classList.contains("flipping"), has("flipping")]).toEqual([false, false]);
    vi.advanceTimersByTime(pl.DISC_FLIP_MS);
    expect([pl.P.state, has("armdown"), has("spin"), has("cue-up")]).toEqual(["starting", true, true, true]);
    vi.advanceTimersByTime(pl.ARM_DROP_MS);
    expect([pl.P.state, pl.P.side]).toEqual(["playing", 1]);
  });

  it("toucher la pochette ouvre les notes : histoire Wikipédia + crédits MusicBrainz, sources citées", async () => {
    const {pl, V} = await freshDeck();
    await pl.load(FOR_YOU);
    const sl = V.querySelector(".dk-sleeve")!;
    sl.dispatchEvent(new PointerEvent("pointerdown", {clientY: 300})); sl.dispatchEvent(new PointerEvent("pointerup", {clientY: 300}));
    await vi.runAllTimersAsync();
    const sheet = document.getElementById("sheet")!;
    expect(sheet.classList.contains("on")).toBe(true);
    expect(sheet.textContent).toContain("Un disque majeur de la City Pop.");
    expect(sheet.textContent).toContain("Air Records");
    expect(sheet.textContent).toContain("RAL-8801");
    expect(sheet.textContent).toContain("Tatsuro Yamashita");
    const chips = [...sheet.querySelectorAll(".chip")].map(a => a.textContent);
    expect(chips).toContain("Texte : Wikipédia · CC BY-SA");
    expect(chips).toContain("Crédits : MusicBrainz · CC0");
  });

  it("notes de pochette : un bouton « Fermer » (chevron bas) en haut à droite referme la fiche d'un appui", async () => {
    const {pl, V} = await freshDeck();
    await pl.load(FOR_YOU);
    [...V.querySelectorAll<HTMLButtonElement>(".dk-foot .tog")].find(b => b.textContent === "Notes de pochette")!.click();
    const sheet = document.getElementById("sheet")!;
    expect(sheet.classList.contains("on")).toBe(true);
    const x = sheet.querySelector<HTMLButtonElement>(".grab .sheet-x")!;
    expect(x).not.toBeNull();
    expect(x.getAttribute("aria-label")).toBe("Fermer");
    expect(x.innerHTML).toContain("m5 9 7 7 7-7");                       // chevron vers le bas
    x.dispatchEvent(new PointerEvent("pointerdown", {bubbles: true}));  // l'appui ne lance pas le glissement…
    expect(sheet.style.transform).toBe("");
    x.click();                                                          // …et le referme
    expect(sheet.classList.contains("on")).toBe(false);
    expect(document.getElementById("scrim")!.classList.contains("on")).toBe(false);
  });

  it("tout en bas : « Je l'ai en vinyle » et « Wishlist vinyle », sans passer par le Shop", async () => {
    const {pl, V} = await freshDeck();
    await pl.load(FOR_YOU);
    const [own, want] = [...V.querySelectorAll<HTMLButtonElement>(".dk-mine .tog")];
    const saved = (k: string) => JSON.parse(localStorage.getItem("ph17:" + k) || "[]").map((x: Album) => x.t);
    expect([own.textContent, want.textContent]).toEqual(["Je l'ai en vinyle", "Wishlist vinyle"]);
    want.click();
    expect(want.textContent).toBe("★ Dans ta wishlist"); expect(want.classList.contains("on")).toBe(true); expect(saved("want")).toEqual(["For You"]);
    own.click();                                                        // acheté : il quitte la wishlist, comme dans le Shop
    expect(own.textContent).toBe("✓ Je l'ai en vinyle"); expect(own.getAttribute("aria-pressed")).toBe("true");
    expect(want.classList.contains("on")).toBe(false); expect(saved("own")).toEqual(["For You"]); expect(saved("want")).toEqual([]);
    own.click();
    expect(own.textContent).toBe("Je l'ai en vinyle"); expect(saved("own")).toEqual([]);
  });

  it("le craquement se coupe et le réglage est mémorisé (ph17:set)", async () => {
    const {pl, V} = await freshDeck();
    await pl.load(FOR_YOU);
    const cr = [...V.querySelectorAll<HTMLButtonElement>(".dk-foot .tog")].find(b => b.textContent === "Craquement")!;
    expect(cr.classList.contains("on")).toBe(true);
    cr.click();
    expect(cr.classList.contains("on")).toBe(false);
    expect(JSON.parse(localStorage.getItem("ph17:set")!).crackle).toBe(false);
  });
});

describe("textes de la Platine", () => {
  it("message de reprise : face, piste et minute", async () => {
    const {deck} = await freshDeck();
    const p = {al: FOR_YOU, tracks: mkTracks(6), sides: [{l: "A", idx: [0, 1, 2]}, {l: "B", idx: [3, 4, 5]}], side: 1, i: 4, state: "paused" as const, queue: [], ctx: null, msg: "", started: true, pendingSeek: 72};
    expect(deck.deckMessage(p)).toBe("Reprise · face B, piste 2 à 1:12");
    expect(deck.deckMessage({...p, pendingSeek: 1})).toBe("Reprise · face B, piste 2");
  });

  it("badge « Extrait 30 s » sans la source (dite par le lien dessous), écoute intégrale prête pour MusicKit", async () => {
    const {deck} = await freshDeck();
    expect(deck.sourceBadge({...FOR_YOU, id: "dz42"}, false)).toBe("Extrait 30 s");
    expect(deck.sourceBadge(FOR_YOU, false)).toBe("Extrait 30 s");
    expect(deck.sourceBadge(FOR_YOU, true)).toBe("Écoute intégrale");
  });

  it("platine DJ : START/STOP lance et arrête vraiment ; 33/45 ne changent que la rotation à l'écran", async () => {
    dj();
    const {pl, V} = await freshDeck();
    await pl.load(FOR_YOU);
    const deck = V.querySelector<HTMLElement>(".rega")!;
    (deck.querySelector(".tt-hit.ss") as HTMLButtonElement).click();
    expect(deck.classList.contains("spin")).toBe(true);                     // même effet que le bouton lecture
    vi.advanceTimersByTime(pl.ARM_SWING_MS + pl.CUE_DROP_MS);
    expect(pl.P.state).toBe("playing");
    (deck.querySelector(".tt-hit.ss") as HTMLButtonElement).click();
    expect(pl.P.state).toBe("paused");
    expect(deck.dataset.speed).toBe("33");
    const k45 = deck.querySelector<HTMLButtonElement>(".tt-hit.k45")!; k45.click();
    expect(deck.dataset.speed).toBe("45"); expect(k45.getAttribute("aria-pressed")).toBe("true");
    expect(document.getElementById("toast")!.textContent).toMatch(/le son ne change pas/);   // dit honnêtement
    (deck.querySelector(".tt-hit.k33") as HTMLButtonElement).click(); expect(deck.dataset.speed).toBe("33");
    /* aucune marque réelle sur l'appareil, ; le pitch est une commande, mais il ne touche pas au son */
    expect(deck.textContent).toContain("Tuneaway");
    expect(deck.querySelector(".tt-hit.pt")!.getAttribute("role")).toBe("slider");
  });

  it("commandes de la platine : POWER, CUE, anti-skate, lampe et pitch font vraiment quelque chose", async () => {
    dj();
    const {pl, V} = await freshDeck(), c = await import("../src/features/platine/controls");
    await pl.load(FOR_YOU);
    const deck = V.querySelector<HTMLElement>(".rega")!, tap = (k: string) => (deck.querySelector(".tt-hit." + k) as HTMLElement).click(), msg = () => document.getElementById("toast")!.textContent;
    tap("cu"); expect(msg()).toMatch(/au repos/);                                                  // bras au repos : on explique
    tap("ss"); vi.advanceTimersByTime(pl.ARM_DROP_MS); expect(pl.P.state).toBe("playing");
    /* CUE : silence, mais le disque tourne ; puis la musique reprend une fois le bras reposé */
    tap("cu"); expect(pl.P.state).toBe("paused"); expect(deck.classList.contains("spin")).toBe(true); expect(deck.classList.contains("cue-up")).toBe(true);
    tap("cu"); expect(pl.P.state).toBe("paused"); expect(deck.classList.contains("cue-up")).toBe(false);
    vi.advanceTimersByTime(pl.CUE_DROP_MS); expect(pl.P.state).toBe("playing");
    /* bras levé puis STOP : le plateau s'arrête, et lecture repart normalement */
    tap("cu"); tap("ss"); expect(deck.classList.contains("spin")).toBe(false); expect(pl.P.state).toBe("paused"); tap("ss"); expect(pl.P.state).toBe("playing"); expect(deck.classList.contains("cue-up")).toBe(false);
    /* levier baissé puis STOP aussitôt : la musique ne repart pas toute seule */
    tap("cu"); tap("cu"); tap("ss"); vi.advanceTimersByTime(pl.CUE_DROP_MS * 2); expect(pl.P.state).toBe("paused"); tap("ss");
    /* POWER : tout s'éteint ; START · STOP ne répond plus ; la lecture rallume */
    tap("pw"); expect(pl.P.state).toBe("paused"); expect(deck.classList.contains("off")).toBe(true); expect(deck.classList.contains("spin")).toBe(false);
    tap("ss"); expect(pl.P.state).toBe("paused"); expect(msg()).toMatch(/touche POWER/); tap("lp"); expect(deck.classList.contains("lamp")).toBe(false);
    pl.toggle(); expect(pl.P.state).toBe("playing"); expect(deck.classList.contains("off")).toBe(false);
    tap("lp"); expect(deck.classList.contains("lamp")).toBe(true);
    /* anti-skate : 2 → 3 → 0 → 1 → 2 */
    [/3 : trop fort/, /0 : le bras/, /1 : un peu/, /2 : bien réglé/].forEach(r => { tap("sk"); expect(msg()).toMatch(r); }); expect(c.DECK.skate).toBe(2);
    /* pitch : −8 à +8 %, accroché à 0 */
    c.setPitch(20); expect(c.DECK.pitch).toBe(8); expect(c.deckRate()).toBeCloseTo(1.08); expect(deck.classList.contains("quartz")).toBe(false); expect(deck.querySelector(".tt-pct")!.textContent).toBe("+8.0");
    c.setTurntableSpeed(45); expect(c.deckRate()).toBeCloseTo(1.458); c.setTurntableSpeed(33);
    c.setPitch(.4); expect(c.DECK.pitch).toBe(0); expect(deck.classList.contains("quartz")).toBe(true); expect(deck.querySelector(".tt-pct")!.textContent).toBe("PITCH");
    const f = deck.querySelector<HTMLElement>(".tt-hit.pt")!; f.dispatchEvent(new KeyboardEvent("keydown", {key: "ArrowDown", bubbles: true})); expect(c.DECK.pitch).toBe(-1); expect(f.getAttribute("aria-valuenow")).toBe("-1");
    f.dispatchEvent(new KeyboardEvent("keydown", {key: "Home"})); expect(c.DECK.pitch).toBe(0);
    /* un nouveau disque retrouve les mêmes réglages */
    await pl.load({...FOR_YOU, id: "2"}); expect(V.querySelector(".rega")!.classList.contains("lamp")).toBe(true);
  });

  it("platine sans disque : START/STOP explique quoi faire au lieu de ne rien faire", async () => {
    const {V} = await freshDeck();
    (V.querySelector(".rega .tt-hit.ss") as HTMLButtonElement).click();
    expect(document.getElementById("toast")!.textContent).toMatch(/Pose d'abord un disque/);
    expect(V.querySelector(".rg-label.blank")!.textContent).toBe("");   // platine vide : pas de nom écrit au milieu
  });

  it("le bras avance dans la face : repos 5°, début 37°, fin 50°", async () => {
    const tt = await import("../src/features/platine/turntable");
    expect(tt.armAngle(false, .5)).toBe(5);
    expect(tt.armAngle(true, 0)).toBe(37);
    expect(tt.armAngle(true, 1)).toBe(50);
    expect(tt.armAngle(true, 3)).toBe(50);
    /* la pointe (pivot 300,62 ; 182 plus loin) reste sur les sillons : entre l'étiquette (35) et le bord du disque (94) */
    const r = (deg: number) => { const a = deg * Math.PI / 180; return Math.hypot(300 - 182 * Math.sin(a) - 130, 62 + 182 * Math.cos(a) - 140); };
    expect(r(37)).toBeLessThan(93); expect(r(37)).toBeGreaterThan(86); expect(r(50)).toBeGreaterThan(38); expect(r(5)).toBeGreaterThan(120);
  });

  it("chaque platine : la pointe reste sur les sillons, et au repos le bras est à côté du disque", async () => {
    const {GAUGE, TT_MODELS} = await import("../src/features/platine/models"), {armAngle} = await import("../src/features/platine/turntable");
    for (const [m] of TT_MODELS) {
      const g = GAUGE[m], r = (deg: number) => { const a = deg * Math.PI / 180; return Math.hypot(g.pivot[0] - g.tip * Math.sin(a) - 130, g.pivot[1] + g.tip * Math.cos(a) - 140) / g.disc; };
      expect(r(armAngle(true, 0, m))).toBeLessThan(.99); expect(r(armAngle(true, 0, m))).toBeGreaterThan(.92);
      expect(r(armAngle(true, 1, m))).toBeGreaterThan(.4); expect(r(armAngle(false, 0, m))).toBeGreaterThan(1.3);
    }
  });

  it("platine sans boutons : on touche le disque (lecture, pause) et le levier du bras ; un glissement n'est pas un appui ; 45 tours sous la platine", async () => {
    const {pl, V} = await freshDeck(); await pl.load(FOR_YOU);
    const deck = V.querySelector<HTMLElement>(".rega")!, disc = deck.querySelector<HTMLElement>(".tt-hit.ss")!, lever = deck.querySelector<HTMLElement>(".tt-hit.cu")!, msg = () => document.getElementById("toast")!.textContent;
    expect(deck.querySelectorAll(".tt-hit")).toHaveLength(2);                                      // rien d'autre à toucher : comme la vraie
    lever.click(); expect(msg()).toMatch(/touche le disque/);
    disc.click(); vi.advanceTimersByTime(pl.ARM_DROP_MS); expect(pl.P.state).toBe("playing");
    const ev = (t: string, x: number) => disc.dispatchEvent(new MouseEvent(t, {bubbles: true, buttons: 1, clientX: x, clientY: 0}));
    ev("pointerdown", 0); ev("pointermove", 60); disc.click(); expect(pl.P.state).toBe("playing");
    ev("pointerdown", 0); ev("pointermove", 3); disc.click(); expect(pl.P.state).toBe("paused"); expect(deck.classList.contains("spin")).toBe(false);
    disc.click(); expect(pl.P.state).toBe("playing");
    lever.click(); expect(pl.P.state).toBe("paused"); expect(deck.classList.contains("spin")).toBe(true); expect(text(V, ".dk-msg")).toMatch(/petit levier/);
    lever.click(); vi.advanceTimersByTime(pl.CUE_DROP_MS); expect(pl.P.state).toBe("playing");
    const t45 = [...V.querySelectorAll<HTMLButtonElement>(".dk-foot .tog")].find(b => b.textContent === "45 tours")!;
    t45.click(); expect(deck.dataset.speed).toBe("45"); expect(t45.classList.contains("on")).toBe(true); expect(msg()).toMatch(/le son ne change pas/);
    t45.click(); expect(deck.dataset.speed).toBe("33");
  });

  it("choisir une autre platine : redessinée tout de suite, la musique continue, chacune garde sa finition, et la DJ retrouve l'ancien réglage", async () => {
    localStorage.setItem("ph17:set", JSON.stringify({ttColor: "rouge", ttMat: "laque"}));
    const {pl, V} = await freshDeck(), c = await import("../src/features/platine/controls"); await pl.load(FOR_YOU); pl.toggle(); vi.advanceTimersByTime(pl.ARM_DROP_MS);
    V.querySelector<HTMLButtonElement>(".dk-finish")!.click();
    const sh = document.getElementById("sheet")!, deck = () => V.querySelector<HTMLElement>(".rega")!, tap = (sel: string, name: string) => [...sh.querySelectorAll<HTMLButtonElement>(sel)].find(b => b.textContent!.endsWith(name))!.click();
    expect([...sh.querySelectorAll(".ttm > span")].map(s => s.textContent)).toEqual(["Audiophile", "Classique", "Automatique", "Console", "Rétro"]);
    expect(sh.querySelectorAll(".ttm .tt-hit")).toHaveLength(0);                                     // vignettes : des images
    tap(".ttrows .ttth", "Vert forêt"); expect(deck().dataset.color).toBe("vert");
    tap(".ttm", "Classique"); expect(deck().dataset.model).toBe("dj"); expect(deck().dataset.color).toBe("rouge"); expect(deck().dataset.mat).toBe("laque");
    expect(pl.P.state).toBe("playing"); expect(deck().classList.contains("spin")).toBe(true); expect(deck().querySelectorAll(".tt-hit").length).toBeGreaterThan(6);
    const md = await import("../src/features/platine/models"); expect(md.ttModel({ttModel: "skel"})).toBe("ref");   // platine retirée : retour à la référence
    c.setPitch(5); (deck().querySelector(".tt-hit.sk") as HTMLElement).click();
    tap(".ttm", "Audiophile"); expect(deck().dataset.model).toBe("ref"); expect(c.DECK).toMatchObject({pitch: 0, skate: 2, power: true});   // plus de bouton pour les remettre : tout redevient neutre
    expect(deck().dataset.color).toBe("vert"); expect(sh.querySelector(".ttm.on")!.textContent).toContain("Audiophile");
    const st = await import("../src/core/store"); expect(st.SET.ttColor).toBe("rouge"); expect(st.SET.ttModel).toBe("ref");
  });

  it("Automatique, Console et Rétro : chaque bouton dessiné fait quelque chose", async () => {
    const {HITS} = await import("../src/features/platine/trio"), {GAUGE} = await import("../src/features/platine/models");
    for (const m of ["auto", "mix", "retro"] as const) {
      localStorage.setItem("ph17:set", JSON.stringify({ttModel: m, crackle: false}));
      const {pl, V} = await freshDeck(), c = await import("../src/features/platine/controls"), st = await import("../src/core/store"); await pl.load(FOR_YOU);
      const deck = V.querySelector<HTMLElement>(".rega")!, q = (k: string) => deck.querySelector<HTMLElement>(".tt-hit." + k)!, tap = (k: string) => q(k).click(), msg = () => document.getElementById("toast")!.textContent;
      expect(deck.dataset.model).toBe(m); expect(deck.querySelectorAll(".tt-hit")).toHaveLength(HITS[m].length + 1); expect(deck.querySelector(".tt-brand")!.textContent).toBe("TUNEAWAY");
      /* zones dans le cadre, assez grandes pour un doigt, sans se recouvrir */
      const [x0, y0, W, H] = GAUGE[m].view;
      HITS[m].forEach(([k, x, y, w, h], i) => { expect(w, k).toBeGreaterThan(26); expect(h, k).toBeGreaterThan(24); expect(x).toBeGreaterThanOrEqual(x0); expect(x + w).toBeLessThanOrEqual(x0 + W); expect(y + h).toBeLessThanOrEqual(y0 + H);
        HITS[m].slice(i + 1).forEach(([k2, a, b, w2, h2]) => expect(x < a + w2 && a < x + w && y < b + h2 && b < y + h, k + "/" + k2).toBe(false)); });
      tap("cu"); expect(msg()).toMatch(/au repos/);
      tap("st"); vi.advanceTimersByTime(pl.ARM_DROP_MS); expect(pl.P.state).toBe("playing");
      tap("cu"); expect(pl.P.state).toBe("paused"); expect(deck.classList.contains("spin")).toBe(true); expect(text(V, ".dk-msg")).toMatch(m === "auto" ? /petit levier/ : /CUE/);
      tap("cu"); vi.advanceTimersByTime(pl.CUE_DROP_MS); expect(pl.P.state).toBe("playing");
      tap("sp"); expect(deck.dataset.speed).toBe("45"); tap(m === "retro" ? "ad" : "sp"); expect(deck.dataset.speed).toBe("33");
      expect([...V.querySelectorAll(".dk-foot .tog")].some(b => b.textContent === "45 tours")).toBe(false);          // déjà sur la platine
      if (m !== "auto") { tap("sk"); expect(msg()).toMatch(/3 : trop fort/); tap("sk"); tap("sk"); tap("sk"); expect(c.DECK.skate).toBe(2); }
      if (m === "mix") {
        tap("lp"); expect(deck.classList.contains("lamp")).toBe(true); tap("lp");
        tap("cr"); expect(st.SET.crackle).toBe(true); expect(deck.classList.contains("crk")).toBe(true); expect([...V.querySelectorAll(".dk-foot .tog")].find(b => b.textContent === "Craquement")!.classList.contains("on")).toBe(true); tap("cr"); expect(st.SET.crackle).toBe(false);
        const i = pl.P.i; tap("nx"); expect(pl.P.i).toBe(i + 1); tap("pv"); expect(pl.P.i).toBe(i);
        const pt = q("pt"), ev = (t: string, y: number) => pt.dispatchEvent(new MouseEvent(t, {bubbles: true, buttons: 1, clientX: 0, clientY: y}));
        ev("pointerdown", 100); ev("pointermove", 80); ev("pointerup", 80); expect(c.DECK.pitch).toBeGreaterThan(1); expect(deck.querySelector(".tt-lcdp")!.textContent).toBe("+" + c.DECK.pitch.toFixed(1));
        ev("pointerdown", 100); ev("pointerup", 100); expect(c.DECK.pitch).toBe(0);                                  // un simple appui : retour à 0
        ev("pointerdown", 100); ev("pointerup", 100); expect(msg()).toMatch(/glisser/);
        tap("pw"); expect(deck.classList.contains("off")).toBe(true); expect(pl.P.state).toBe("paused"); tap("st"); expect(msg()).toMatch(/touche POWER/); tap("pw"); tap("st"); expect(pl.P.state).toBe("playing");
      }
      q("disc").click(); expect(pl.P.state).toBe("paused");
    }
  });

  it("« Écouter en entier » : 4 plateformes, lien direct si connu, et l'extrait se met en pause avant d'ouvrir", async () => {
    TRACKS["1"] = mkTracks(3).map((t, i) => ({...t, url: i === 0 ? "https://music.apple.com/fr/album/for-you/1?i=11" : null}));
    const {pl, V} = await freshDeck();
    await pl.load(FOR_YOU);
    const b = V.querySelector<HTMLButtonElement>(".lbtn")!;
    expect(b.textContent).toBe("Écouter en entier");
    (V.querySelector(".tt-hit.ss") as HTMLButtonElement).click(); vi.advanceTimersByTime(pl.ARM_SWING_MS + pl.CUE_DROP_MS);
    expect(pl.P.state).toBe("playing");
    b.click();
    const rows = [...document.querySelectorAll<HTMLAnchorElement>("#lpop .lrow")];
    expect(rows.map(r => r.textContent!.replace("↗", ""))).toEqual(["Deezer", "Spotify", "Apple Music", "YouTube Music"]);
    expect(b.getAttribute("aria-expanded")).toBe("true");
    expect(rows[2].href).toBe("https://music.apple.com/fr/album/for-you/1?i=11");             // lien direct de la piste
    expect(rows[1].href).toBe("https://open.spotify.com/search/Tatsuro%20Yamashita%20Piste%201");
    const open = vi.spyOn(window, "open").mockImplementation(() => null);
    rows[1].click();
    expect(open).toHaveBeenCalledWith("https://open.spotify.com/search/Tatsuro%20Yamashita%20Piste%201", "_blank", "noopener,noreferrer");
    expect(pl.P.state).toBe("paused");                                                        // jamais deux sons en même temps
    expect(b.getAttribute("aria-expanded")).toBe("false");
    /* Échap referme */
    b.click(); expect(document.querySelector("#lpop.on, #lpop:not(.out)")).not.toBeNull();
    document.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape"}));
    expect(b.getAttribute("aria-expanded")).toBe("false");
    open.mockRestore();
  });

  it("« Finition » : à côté du pressage, un tiroir change la platine en direct (matériau puis couleur) et la garde", async () => {
    const {pl, V} = await freshDeck();
    await pl.load(FOR_YOU);
    const btn = V.querySelector<HTMLButtonElement>(".dk-finish")!;
    expect(btn.getAttribute("aria-label")).toBe("Finition de la platine");
    expect(btn.previousElementSibling!.classList.contains("dk-press")).toBe(true);             // juste à côté du pressage
    btn.click();
    const sh = document.getElementById("sheet")!;
    expect(sh.classList.contains("on")).toBe(true);
    expect(document.getElementById("scrim")!.classList.contains("clear")).toBe(true);         // pas de voile : on voit la platine
    expect(sh.querySelector(".ttprev")).toBeNull();                                            // pas d'aperçu : la vraie platine est au-dessus
    const rows = () => [...sh.querySelectorAll(".ttthemes")];
    [...rows()[0].querySelectorAll<HTMLButtonElement>(".ttth")].find(b => b.textContent === "Bois")!.click();
    const deck = V.querySelector<HTMLElement>(".rega")!;
    expect(deck.dataset.mat).toBe("bois"); expect(deck.dataset.color).toBe("noyer");
    [...rows()[1].querySelectorAll<HTMLButtonElement>(".ttth")].find(b => b.textContent === "Rouge")!.click();
    expect(deck.dataset.color).toBe("rouge");
    expect(rows()[1].querySelector(".ttth.on span")!.textContent).toBe("Rouge");
    const st = await import("../src/core/store");
    expect(st.SET.ttFins).toEqual({ref: {color: "rouge", mat: "bois"}});
  });

  it("« Pressage » : le tiroir change la matière du disque en direct et la garde (ph17:vinyl-style)", async () => {
    const {pl, V} = await freshDeck();
    await pl.load(FOR_YOU);
    (V.querySelector(".dk-press") as HTMLButtonElement).click();
    const sh = document.getElementById("sheet")!;
    expect(sh.classList.contains("on")).toBe(true);
    expect(document.getElementById("scrim")!.classList.contains("clear")).toBe(true);         // pas de voile : on voit le disque
    const tabs = [...sh.querySelectorAll<HTMLButtonElement>(".vyp-fin button")];
    expect(tabs.map(t => t.textContent)).toEqual(["Noir", "Opaque", "Cristal", "Marbré", "Splatter", "Bicolore", "Éclaté", "Fumé", "Liquide"]);
    tabs[2].click();
    expect(document.documentElement.dataset.vy).toBe("crystal");
    expect(document.documentElement.style.getPropertyValue("--vy-base")).toMatch(/^rgba\(.+,0\.3\)$/);
    expect(JSON.parse(localStorage.getItem("ph17:vinyl-style")!)).toMatchObject({finish: "crystal", opacity: .3});
    expect(sh.querySelectorAll(".vyp-chip").length).toBe(4);
    tabs[1].click();
    const chips = [...sh.querySelectorAll<HTMLButtonElement>(".vyp-chip")];
    expect(chips.length).toBe(6);
    chips[2].click();                                                                          // bleu cobalt
    expect(JSON.parse(localStorage.getItem("ph17:vinyl-style")!)).toMatchObject({finish: "opaque", primaryColor: "#1D46A8", opacity: 1});
    expect(chips[2].getAttribute("aria-pressed")).toBe("true");
    expect((sh.querySelector(".vyp-op") as HTMLElement).hidden).toBe(true);                  // pas d'opacité sur un disque opaque
    (sh.querySelector(".vyp-reset") as HTMLButtonElement).click();
    expect(document.documentElement.dataset.vy).toBeUndefined();                             // noir classique : rendu d'origine
    expect(JSON.parse(localStorage.getItem("ph17:vinyl-style")!).finish).toBe("classic");
    expect(V.querySelector(".rg-disc .rg-press")).not.toBeNull();
  });
});
