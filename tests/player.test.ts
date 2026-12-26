import {describe, it, expect, beforeEach, afterEach, vi} from "vitest";
import type {Engine, EngineEvents} from "../src/features/platine/engine";
import type {Album, Track} from "../src/core/types";

/* --- données factices : aucune requête réseau pendant les tests --- */
const TRACKS: Record<string, Track[]> = {};
const FRESH: {url: string | null; wait: Promise<void> | null; down: boolean} = vi.hoisted(() => ({url: null, wait: null, down: false}));
vi.mock("../src/services/data", () => ({
  albumTracks: async (al: Album) => { if (FRESH.down) throw new Error("réseau"); return (TRACKS[String(al.id)] || []).map(t => ({...t})); },
  refreshTrack: async () => { await FRESH.wait; return FRESH.url; },
  forgetTracks: () => {},
  srcOf: (al: Album) => String(al.id || "").startsWith("dz") ? "deezer" : "apple"
}));

const mkTracks = (n: number, opts: {noSrc?: number[]; mins?: number} = {}): Track[] =>
  Array.from({length: n}, (_, i) => ({i, n: i + 1, disc: 1, t: "Piste " + (i + 1), a: "Artiste", ms: (opts.mins || 4) * 60000, src: opts.noSrc?.includes(i) ? null : "https://audio.test/" + i + ".m4a", id: "t" + i}));
const album = (id: string, t = "Disque " + id): Album => ({id, t, a: "Artiste " + id, year: 1982, y0: 1982, sc: "citypop", cc2: "JP"});

function fakeEngine() {
  let ev: EngineEvents | null = null;
  const e = {
    kind: "fake", full: false, loaded: null as Track | null, t: 0, d: 240, playing: false, loads: [] as number[],
    loadAt: [] as number[], silent: false, retries: 0,
    load(tr: Track, at = 0) { this.loaded = tr; this.loads.push(tr.i); this.loadAt.push(at); this.t = at; },
    /* comme un vrai lecteur : le son démarre juste après (sauf si on simule un son bloqué) */
    play() { this.playing = true; if (!this.silent) queueMicrotask(() => ev?.playing()); return Promise.resolve(); },
    retry() { this.retries++; return this.play(); },
    pause() { this.playing = false; },
    seek(t: number) { this.t = t; },
    isLoaded(tr: Track | null | undefined) { return !!tr && this.loaded === tr; },
    unlock() {},
    bind(x: EngineEvents) { ev = x; },
    fire(name: keyof EngineEvents) { ev?.[name](); }
  };
  return e satisfies Engine & Record<string, unknown>;
}

/* chaque test repart d'un lecteur et d'une mémoire neufs (comme une app qu'on rouvre) */
async function freshPlayer() {
  vi.resetModules();
  const pl = await import("../src/features/platine/player");
  const st = await import("../src/core/store");
  const eng = fakeEngine(); pl.setEngine(eng);
  return {pl, st, eng};
}

beforeEach(() => { localStorage.clear(); vi.useFakeTimers(); for (const k in TRACKS) delete TRACKS[k]; });
afterEach(() => { vi.useRealTimers(); });

describe("extrait expiré (Deezer)", () => {
  const broken = async () => { TRACKS["1"] = mkTracks(8); TRACKS["2"] = mkTracks(8); const x = await freshPlayer(); await x.pl.load(album("1"), {autoplay: true}); await vi.advanceTimersByTimeAsync(0); x.eng.t = 12; return x; };
  afterEach(() => { FRESH.url = null; FRESH.wait = null; });
  it("un lien neuf reprend au même endroit", async () => {
    const {pl, eng} = await broken(); FRESH.url = "https://audio.test/neuf.mp3";
    eng.fire("error"); await vi.advanceTimersByTimeAsync(0);
    expect([pl.P.state, eng.loads, eng.loadAt]).toEqual(["playing", [0, 0], [0, 12]]);
  });
  it("en pause : le son ne repart pas tout seul ; « lecture » reprend au même endroit", async () => {
    const {pl, eng} = await broken(); FRESH.url = "https://audio.test/neuf.mp3"; pl.toggle();
    eng.fire("error"); await vi.advanceTimersByTimeAsync(0); expect([pl.P.state, eng.loads]).toEqual(["paused", [0]]);
    pl.toggle(); expect([pl.P.state, eng.loadAt]).toEqual(["playing", [0, 12]]);
  });
  it("autre disque choisi pendant l'attente : il n'est pas touché", async () => {
    const {pl, eng} = await broken(); let ok = () => {}; FRESH.wait = new Promise<void>(r => { ok = r; }); FRESH.url = "https://audio.test/neuf.mp3";
    eng.fire("error"); await pl.load(album("2")); ok(); await vi.advanceTimersByTimeAsync(0);
    expect([pl.P.al!.id, pl.P.state, eng.loads]).toEqual(["2", "ready", [0]]);
  });
});

describe("réseau coupé puis revenu (retour de Tao, 25/12)", () => {
  let line = true;
  beforeEach(() => { line = true; vi.spyOn(navigator, "onLine", "get").mockImplementation(() => line); }); afterEach(() => { FRESH.down = false; FRESH.url = null; vi.restoreAllMocks(); });
  const cut = () => { line = false; FRESH.down = true; }, back = async (pl: {BACK_MS: number}) => { line = true; FRESH.down = false; window.dispatchEvent(new Event("online")); await vi.advanceTimersByTimeAsync(pl.BACK_MS); };
  const start = async () => { TRACKS["1"] = mkTracks(8); TRACKS["2"] = mkTracks(8); const x = await freshPlayer(); await x.pl.load(album("1"), {autoplay: true}); await vi.advanceTimersByTimeAsync(0); x.eng.t = 12; return x; };
  it("disque choisi sans réseau : c'est dit, et « lecture » le recharge une fois le réseau revenu", async () => {
    const {pl, eng} = await start(); cut(); await pl.load(album("2")); expect([pl.P.state, pl.P.tracks.length]).toEqual(["ready", 0]); expect(pl.P.msg).toMatch(/Plus de réseau/);
    line = true; FRESH.down = false; pl.toggle(); await vi.advanceTimersByTimeAsync(pl.ARM_DROP_MS); expect([pl.P.al!.id, pl.P.state, eng.playing]).toEqual(["2", "playing", true]);
  });
  it("sans appuyer sur lecture : les pistes arrivent au retour du réseau, la musique attend l'appui ; demandée, elle part seule", async () => {
    const {pl} = await start(); cut(); await pl.load(album("2")); await back(pl); expect([pl.P.state, pl.P.tracks.length]).toEqual(["ready", 8]);
    cut(); await pl.load(album("1"), {autoplay: true}); await back(pl); await vi.advanceTimersByTimeAsync(pl.ARM_DROP_MS); expect([pl.P.al!.id, pl.P.state]).toEqual(["1", "playing"]);
  });
  it("en pleine lecture : pause au même endroit, le disque ne défile pas, la musique reprend seule", async () => {
    const {pl, eng} = await start(); cut(); eng.fire("error"); await vi.advanceTimersByTimeAsync(20000); expect([pl.P.state, pl.P.i, pl.P.pendingSeek, eng.loads]).toEqual(["paused", 0, 12, [0]]);
    await back(pl); expect([pl.P.state, eng.loads, eng.loadAt]).toEqual(["playing", [0, 0], [0, 12]]);
  });
  it("mise en pause par la personne : rien ne repart tout seul, « lecture » recharge au même endroit", async () => {
    const {pl, eng} = await start(); pl.toggle(); cut(); await back(pl); expect(pl.P.state).toBe("paused"); pl.toggle(); expect([pl.P.state, eng.loadAt]).toEqual(["playing", [0, 12]]);
  });
  it("longtemps après, la musique ne repart pas toute seule", async () => {
    const {pl, eng} = await start(); cut(); eng.fire("error"); await vi.advanceTimersByTimeAsync(pl.RESUME_MS + 1); await back(pl); expect(pl.P.state).toBe("paused");
  });
  it("le son attend la suite trop longtemps : relance, puis pause ; deux pistes muettes d'affilée n'avalent pas le disque", async () => {
    const {pl, eng} = await start(); eng.silent = true; eng.fire("waiting"); await vi.advanceTimersByTimeAsync(pl.STALL_MS); expect(eng.retries).toBe(1); await vi.advanceTimersByTimeAsync(pl.STALL_MS); expect([pl.P.state, pl.P.pendingSeek]).toEqual(["paused", 12]);
    pl.toggle(); eng.fire("error"); await vi.advanceTimersByTimeAsync(0); expect(pl.P.i).toBe(1); eng.fire("error"); await vi.advanceTimersByTimeAsync(0); expect([pl.P.state, pl.P.i]).toEqual(["paused", 1]);
  });
  it("piste absente d'un disque vraiment introuvable : le message d'avant reste", async () => { const {pl} = await freshPlayer(); await pl.load(album("9")); expect(pl.P.msg).toMatch(/introuvable/); });
});

describe("lecteur : lancer un disque", () => {
  it("lancement en 3 temps : bras 1 s, diamant 1 s, PUIS la musique", async () => {
    TRACKS["1"] = mkTracks(8);
    const {pl, eng} = await freshPlayer();
    expect([pl.ARM_SWING_MS, pl.CUE_DROP_MS, pl.ARM_DROP_MS]).toEqual([1000, 1000, 2000]);
    await pl.load(album("1"));
    expect(pl.P.state).toBe("ready");
    pl.toggle();
    expect(pl.P.state).toBe("starting");
    vi.advanceTimersByTime(pl.ARM_SWING_MS);          // le bras est au-dessus du sillon…
    expect(eng.loads).toEqual([]);                    // …mais le diamant n'est pas encore posé
    vi.advanceTimersByTime(pl.CUE_DROP_MS - 50);
    expect(eng.loads).toEqual([]);
    vi.advanceTimersByTime(60);                       // fin de la seconde de pose : le son part
    expect(pl.P.state).toBe("playing");
    expect(eng.loads).toEqual([0]);
  });

  it("« lecture » touchée pendant que le disque charge n'est pas perdue ; une deuxième touche l'annule ; un autre disque l'oublie", async () => {
    TRACKS["1"] = mkTracks(8); TRACKS["2"] = mkTracks(8);
    const {pl, eng} = await freshPlayer();
    let p = pl.load(album("1")); pl.toggle();
    expect([pl.P.state, pl.playWanted()]).toEqual(["loading", true]);
    await p; expect(pl.P.state).toBe("starting");
    vi.advanceTimersByTime(pl.ARM_DROP_MS + 10); expect([pl.P.state, eng.loads]).toEqual(["playing", [0]]);
    p = pl.load(album("2")); pl.toggle(); pl.toggle(); await p; expect(pl.P.state).toBe("ready");
    const p1 = pl.load(album("1")); pl.toggle(); p = pl.load(album("2")); await Promise.all([p1, p]); expect(pl.P.state).toBe("ready");
  });

  it("toucher pendant que le bras descend annule le lancement", async () => {
    TRACKS["1"] = mkTracks(8);
    const {pl, eng} = await freshPlayer();
    await pl.load(album("1"));
    pl.toggle(); pl.toggle();
    vi.advanceTimersByTime(2000);
    expect(pl.P.state).toBe("ready");
    expect(eng.loads).toEqual([]);
  });

  it("pause puis reprise sans recharger la piste", async () => {
    TRACKS["1"] = mkTracks(8);
    const {pl, eng} = await freshPlayer();
    await pl.load(album("1"), {autoplay: true});
    expect(pl.P.state).toBe("playing");
    pl.toggle(); expect(pl.P.state).toBe("paused"); expect(eng.playing).toBe(false);
    pl.toggle(); expect(pl.P.state).toBe("playing"); expect(eng.loads).toEqual([0]);
  });

  it("signale un disque sans aucun extrait au lieu de planter", async () => {
    TRACKS["1"] = mkTracks(4, {noSrc: [0, 1, 2, 3]});
    const {pl} = await freshPlayer();
    expect(await pl.load(album("1"))).toBe(false);
    expect(pl.P.msg).toMatch(/Aucun extrait/);
  });
});

describe("lecteur : faces A/B, dans l'ordre, sans aléatoire", () => {
  it("fin de face : le bras s'écarte, le disque se retourne, le bras se pose, PUIS la musique part, sans rien toucher", async () => {
    vi.useFakeTimers();
    try {
      TRACKS["1"] = mkTracks(6);
      const {pl, eng} = await freshPlayer(), steps: string[] = [];
      pl.on("flip", () => steps.push("disque")); pl.on("state", (x: string) => steps.push(x));
      await pl.load(album("1"), {autoplay: true});
      eng.fire("ended"); eng.fire("ended"); steps.length = 0;
      eng.fire("ended");
      expect([pl.P.state, pl.P.side, pl.P.msg]).toEqual(["flip", 1, "Je retourne le disque · face B"]);
      vi.advanceTimersByTime(pl.ARM_OUT_MS + pl.DISC_FLIP_MS - 10);
      expect(pl.P.state).toBe("flip"); expect(eng.loads).toEqual([0, 1, 2]);          // aucun son pendant que le disque tourne
      vi.advanceTimersByTime(20);
      expect(pl.P.state).toBe("starting");
      vi.advanceTimersByTime(pl.ARM_DROP_MS - 30);
      expect(eng.loads).toEqual([0, 1, 2]);                                           // même délai qu'au lancement
      vi.advanceTimersByTime(40);
      expect(pl.P.state).toBe("playing"); expect(eng.loads.at(-1)).toBe(3);
      expect(steps).toEqual(["flip", "disque", "starting", "playing"]);
    } finally { vi.useRealTimers(); }
  });

  it("platine pas à l'écran, ou téléphone verrouillé pendant le retournement : la face B part tout de suite", async () => {
    vi.useFakeTimers();
    try {
      TRACKS["1"] = mkTracks(6);
      const {pl, eng} = await freshPlayer();
      await pl.load(album("1"), {autoplay: true});
      pl.stage.seen = () => false; pl.goSide(1);
      expect(pl.P.state).toBe("playing"); expect(eng.loads.at(-1)).toBe(3);
      pl.stage.seen = () => true; pl.goSide(0);
      expect(pl.P.state).toBe("flip");
      Object.defineProperty(document, "hidden", {configurable: true, get: () => true});
      document.dispatchEvent(new Event("visibilitychange"));
      expect(pl.P.state).toBe("playing"); expect(eng.loads.at(-1)).toBe(0);
      const n = eng.loads.length; vi.advanceTimersByTime(9000); expect(eng.loads.length).toBe(n);   // pas de second départ
    } finally { Object.defineProperty(document, "hidden", {configurable: true, get: () => false}); vi.useRealTimers(); }
  });

  it("pendant le retournement : choisir une piste ne coupe pas le rituel, pause l'arrête", async () => {
    vi.useFakeTimers();
    try {
      TRACKS["1"] = mkTracks(6);
      const {pl, eng} = await freshPlayer();
      await pl.load(album("1"), {autoplay: true});
      pl.goSide(1); pl.playTrack(4);
      expect(pl.P.state).toBe("flip"); expect(eng.loads).toEqual([0]);
      vi.advanceTimersByTime(pl.ARM_OUT_MS + pl.DISC_FLIP_MS + pl.ARM_DROP_MS + 10);
      expect(eng.loads.at(-1)).toBe(4);
      pl.goSide(0); pl.toggle();
      expect(pl.P.state).toBe("ready"); expect(pl.time().t).toBe(0);
      vi.advanceTimersByTime(9000); expect(eng.loads.at(-1)).toBe(4);
      pl.toggle(); vi.advanceTimersByTime(pl.ARM_DROP_MS + 10);
      expect(eng.loads.at(-1)).toBe(0); expect(pl.P.state).toBe("playing");
    } finally { vi.useRealTimers(); }
  });

  it("saute les pistes sans extrait", async () => {
    TRACKS["1"] = mkTracks(6, {noSrc: [1]});
    const {pl, eng} = await freshPlayer();
    await pl.load(album("1"), {autoplay: true});
    eng.fire("ended");
    expect(eng.loads).toEqual([0, 2]);
  });

  it("fin du disque : s'arrête et oublie le point de reprise", async () => {
    TRACKS["1"] = mkTracks(2);
    const {pl, eng} = await freshPlayer();
    await pl.load(album("1"), {autoplay: true});
    expect(localStorage.getItem("ph17:resume")).not.toBeNull();
    eng.fire("ended"); eng.fire("ended");
    expect(pl.P.state).toBe("end");
    expect(localStorage.getItem("ph17:resume")).toBeNull();
  });

  it("fin du disque avec une file d'attente : enchaîne le disque suivant", async () => {
    TRACKS["1"] = mkTracks(2); TRACKS["2"] = mkTracks(3);
    const {pl, eng} = await freshPlayer();
    const advanced: Album[] = []; pl.on("advance", al => advanced.push(al));
    await pl.load(album("1"), {autoplay: true, queue: [album("2")]});
    eng.fire("ended"); eng.fire("ended");
    await vi.runAllTimersAsync();
    expect(advanced.map(a => a.id)).toEqual(["2"]);
    expect(pl.P.al?.id).toBe("2");
    expect(pl.P.state).toBe("playing");
  });

  it("choisir une face lance sa première piste", async () => {
    TRACKS["1"] = mkTracks(6);
    const {pl, eng} = await freshPlayer();
    await pl.load(album("1"));
    vi.useFakeTimers();
    try { pl.goSide(1); vi.advanceTimersByTime(pl.DISC_FLIP_MS + pl.ARM_DROP_MS + 10); } finally { vi.useRealTimers(); }   // bras déjà sur son repos : pas à écarter
    expect(eng.loads).toEqual([3]);
    expect(pl.P.side).toBe(1);
  });
});

describe("reprise exacte après fermeture", () => {
  it("rouvre l'app sur la même piste, au timecode exact, en pause", async () => {
    TRACKS["1"] = mkTracks(8);
    let s = await freshPlayer();
    await s.pl.load(album("1"), {autoplay: true});
    s.eng.fire("ended"); s.eng.fire("ended");   // piste 3 (i = 2)
    s.eng.t = 73.64;
    vi.setSystemTime(Date.now() + 5000); s.eng.fire("time");   // sauvegarde périodique
    const saved = JSON.parse(localStorage.getItem("ph17:resume")!);
    expect(saved).toMatchObject({i: 2, t: 73.6, side: 0});

    s = await freshPlayer();   // l'app est fermée puis rouverte
    expect(await s.pl.restore()).toBe(true);
    expect(s.pl.P.state).toBe("paused");
    expect(s.pl.P.i).toBe(2);
    expect(s.pl.P.pendingSeek).toBe(73.6);
    expect(s.pl.time().t).toBe(73.6);           // l'écran affiche 1:13, pas 0:00
    s.pl.toggle();
    expect(s.eng.loads).toEqual([2]);
    s.eng.fire("meta");
    expect(s.eng.t).toBe(73.6);
  });

  it("sauvegarde toutes les 2 s pendant la lecture, et à la pause", async () => {
    TRACKS["1"] = mkTracks(8);
    const {pl, eng} = await freshPlayer();
    await pl.load(album("1"), {autoplay: true});
    eng.t = 15.2; vi.setSystemTime(Date.now() + pl.SAVE_EVERY_MS); eng.fire("time");
    expect(JSON.parse(localStorage.getItem("ph17:resume")!).t).toBe(15.2);
    eng.t = 16.1; pl.toggle();                  // pause
    expect(JSON.parse(localStorage.getItem("ph17:resume")!).t).toBe(16.1);
  });

  it("réouverture : la piste est rechargée avec sa position de départ (pas de déplacement après coup)", async () => {
    TRACKS["1"] = mkTracks(8);
    localStorage.setItem("ph17:resume", JSON.stringify({al: album("1"), i: 1, t: 15, side: 0, ctx: null, queue: [], at: Date.now()}));
    const {pl, eng} = await freshPlayer();
    await pl.restore(); pl.toggle();
    expect(eng.loads).toEqual([1]);
    expect(eng.loadAt).toEqual([15]);
    expect(pl.P.state).toBe("playing");
  });

  it("iOS ignore la position de départ : on la rejoint, puis on vérifie au vrai départ du son", async () => {
    TRACKS["1"] = mkTracks(8);
    localStorage.setItem("ph17:resume", JSON.stringify({al: album("1"), i: 1, t: 15, side: 0, ctx: null, queue: [], at: Date.now()}));
    const {pl, eng} = await freshPlayer();
    eng.load = function (tr: Track) { this.loaded = tr; this.loads.push(tr.i); this.t = 0; };   // position ignorée
    await pl.restore(); pl.toggle();
    eng.seek = function () { /* iOS : demande ignorée aussi */ };
    eng.fire("meta"); expect(eng.t).toBe(0);
    eng.seek = function (t: number) { this.t = t; };
    eng.fire("playing");
    expect(eng.t).toBe(15);
  });

  it("son bloqué : une relance automatique, puis pause honnête — la touche lecture recharge la piste", async () => {
    TRACKS["1"] = mkTracks(8);
    localStorage.setItem("ph17:resume", JSON.stringify({al: album("1"), i: 1, t: 15, side: 0, ctx: null, queue: [], at: Date.now()}));
    const {pl, eng} = await freshPlayer();
    eng.silent = true;
    const errors: string[] = []; pl.on("error", m => errors.push(m));
    await pl.restore(); pl.toggle();
    expect(pl.P.state).toBe("playing");
    vi.advanceTimersByTime(pl.STALL_MS);
    expect(eng.retries).toBe(1);                 // 1re relance automatique
    expect(pl.P.state).toBe("playing");
    vi.advanceTimersByTime(pl.STALL_MS);
    expect(pl.P.state).toBe("paused");           // plus de disque qui tourne sans son
    expect(pl.P.msg).toMatch(/ne démarre pas/);
    expect(errors.length).toBe(1);
    expect(pl.P.pendingSeek).toBe(15);           // position gardée
    expect(JSON.parse(localStorage.getItem("ph17:resume")!).t).toBe(15);
    eng.silent = false;
    pl.toggle();                                 // réessayer = recharger la piste au même endroit
    expect(eng.loads).toEqual([1, 1]);
    expect(eng.loadAt).toEqual([15, 15]);
    await Promise.resolve();
    vi.advanceTimersByTime(pl.STALL_MS * 3);
    expect(pl.P.state).toBe("playing");
  });

  it("rouvrir puis quitter sans relancer ne perd pas la position", async () => {
    TRACKS["1"] = mkTracks(8);
    localStorage.setItem("ph17:resume", JSON.stringify({al: album("1"), i: 3, t: 95, side: 1, ctx: null, queue: [], at: Date.now()}));
    for (let k = 0; k < 3; k++) {   // trois ouvertures / fermetures d'affilée : aucune dérive
      const {pl} = await freshPlayer();
      await pl.restore();
      expect(pl.P.pendingSeek).toBe(95);
      Object.defineProperty(document, "hidden", {configurable: true, get: () => true});
      document.dispatchEvent(new Event("visibilitychange"));
      Object.defineProperty(document, "hidden", {configurable: true, get: () => false});
      expect(JSON.parse(localStorage.getItem("ph17:resume")!)).toMatchObject({i: 3, t: 95});
    }
  });

  it("arrêté à la toute fin d'une piste : reprend la piste au début (pas de fin immédiate)", async () => {
    TRACKS["1"] = mkTracks(8);
    localStorage.setItem("ph17:resume", JSON.stringify({al: album("1"), i: 2, t: 30, d: 30, side: 0, ctx: null, queue: [], at: Date.now()}));
    let s = await freshPlayer();
    await s.pl.restore();
    expect(s.pl.P.i).toBe(2);
    expect(s.pl.P.pendingSeek).toBe(0);
    localStorage.setItem("ph17:resume", JSON.stringify({al: album("1"), i: 2, t: 21, d: 30, side: 0, ctx: null, queue: [], at: Date.now()}));
    s = await freshPlayer();
    await s.pl.restore();
    expect(s.pl.P.pendingSeek).toBe(21);          // en milieu de piste : position exacte
  });

  it("ignore un point de reprise de plus de 45 jours", async () => {
    TRACKS["1"] = mkTracks(8);
    localStorage.setItem("ph17:resume", JSON.stringify({al: album("1"), i: 1, t: 10, side: 0, ctx: null, queue: [], at: Date.now() - 46 * 864e5}));
    const {pl} = await freshPlayer();
    expect(await pl.restore()).toBe(false);
  });
});

describe("le disque joué compte dans la collection", () => {
  it("est marqué « déjà proposé » et entre dans le journal d'écoute", async () => {
    TRACKS["1"] = mkTracks(4);
    const {pl, st} = await freshPlayer();
    await pl.load(album("1"), {autoplay: true});
    expect(st.isSeen(album("1"))).toBe(true);
    expect(st.log()[0]).toMatchObject({a: "Artiste 1", al: "Disque 1", y: 1982, c: "JP", sc: "citypop"});
  });
});

describe("moteur interchangeable (MusicKit plus tard)", () => {
  it("setEngine remplace le moteur sans toucher au reste", async () => {
    TRACKS["1"] = mkTracks(4);
    const {pl} = await freshPlayer();
    expect(pl.engineInfo()).toEqual({kind: "fake", full: false});
    const full = {...fakeEngine(), kind: "musickit", full: true};
    pl.setEngine(full);
    await pl.load(album("1"), {autoplay: true});
    expect(pl.engineInfo()).toEqual({kind: "musickit", full: true});
    expect(full.loads).toEqual([0]);
  });
});

describe("radio et minuteur", () => {
  const RADIO = {kind: "radio", st: {sc: "citypop", dec: null}};
  const tick = async () => { for (let i = 0; i < 8; i++) await Promise.resolve(); };
  it("radio : un morceau, puis le disque suivant, sans face à retourner", async () => {
    TRACKS["1"] = mkTracks(12); TRACKS["2"] = mkTracks(12);
    const {pl, eng} = await freshPlayer();
    await pl.load(album("1"), {autoplay: true, ctx: RADIO, queue: [album("2")]});
    expect(pl.P.state).toBe("playing"); expect(pl.P.i).toBeLessThan(8);
    eng.fire("ended"); await tick();
    expect(pl.P.al!.id).toBe("2"); expect(pl.P.state).toBe("playing");
    const was = pl.P.i; eng.fire("ended"); await tick();
    expect(pl.P.state).toBe("playing"); expect(pl.P.al!.id).toBe("2"); expect(pl.P.i).not.toBe(was);   // suite pas encore trouvée : jamais de silence
    pl.enqueue([album("1")]); pl.skipDisc(); await tick(); expect(pl.P.al!.id).toBe("1");
  });
  it("radio : plus rien à passer du tout → on le dit", async () => {
    TRACKS["1"] = mkTracks(1); const {pl, eng} = await freshPlayer();
    await pl.load(album("1"), {autoplay: true, ctx: RADIO}); eng.fire("ended");
    expect(pl.P.state).toBe("end"); expect(pl.P.msg).toContain("cherche l'artiste suivant");
  });
  it("découverte : un des trois morceaux les plus écoutés, quand Deezer le dit", async () => {
    TRACKS["1"] = mkTracks(12).map((t, i) => ({...t, pop: i >= 9 ? 900 + i : i}));
    for (let k = 0; k < 6; k++) { const {pl} = await freshPlayer(); await pl.load(album("1"), {autoplay: true, ctx: RADIO}); expect(pl.P.i).toBeGreaterThanOrEqual(9); }
  });
  it("radio : un disque sans extrait est passé tout seul", async () => {
    TRACKS["1"] = mkTracks(3, {noSrc: [0, 1, 2]}); TRACKS["2"] = mkTracks(3);
    const {pl} = await freshPlayer();
    await pl.load(album("1"), {autoplay: true, ctx: RADIO, queue: [album("2")]}); await tick();
    expect(pl.P.al!.id).toBe("2"); expect(pl.P.state).toBe("playing");
  });
  it("hors radio, rien ne change : la piste suivante du même disque", async () => {
    TRACKS["1"] = mkTracks(4); const {pl, eng} = await freshPlayer();
    await pl.load(album("1"), {autoplay: true, queue: [album("2")]}); eng.fire("ended"); expect(pl.P.i).toBe(1); expect(pl.P.al!.id).toBe("1");
  });
  it("minuteur : le morceau va au bout, puis silence ; lecture relance", async () => {
    TRACKS["1"] = mkTracks(4); const {pl, eng} = await freshPlayer();
    await pl.load(album("1"), {autoplay: true}); pl.setSleep(Date.now() + 60000);
    eng.fire("ended"); expect(pl.P.i).toBe(1);                       // pas encore l'heure
    await tick(); vi.advanceTimersByTime(61000); expect(pl.P.state).toBe("playing");
    eng.fire("ended"); expect(pl.P.state).toBe("paused"); expect(pl.P.msg).toContain("Bonne nuit"); expect(pl.sleepAt()).toBe(0);
    pl.toggle(); expect(pl.P.state).toBe("playing"); expect(pl.P.i).toBe(1);
  });
});
