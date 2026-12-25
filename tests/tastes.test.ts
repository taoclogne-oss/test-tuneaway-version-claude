import {describe, it, expect, beforeEach} from "vitest";
import * as M from "../src/features/tastes/tastes";
const day = (n: number) => new Date(2026, 11, 25 + n, 10);
const ans = (q: string, o: Partial<M.Answer> = {}): M.Answer => ({q, at: Date.now(), k: M.questionById(q)!.k, t: "x", ...o});
beforeEach(() => { M.answers().splice(0); localStorage.removeItem("ph17:tastes"); });

describe("Mes goûts : la question du jour", () => {
  it("identifiants uniques, les quatre sortes de réponses", () => {
    expect(new Set(M.QUESTIONS.map(q => q.id)).size).toBe(M.QUESTIONS.length); expect(new Set(M.QUESTIONS.map(q => q.k)).size).toBe(4);
  });
  it("plus d'un an de questions, sans doublon, bien mélangées", () => {
    const L = M.QUESTIONS; expect(L.length).toBeGreaterThan(365); expect(new Set(L.map(q => q.q)).size).toBe(L.length); expect(new Set(L.map(q => q.s)).size).toBe(L.length);
    L.forEach((q, i) => { if (i && q.k !== "song") expect(L[i - 1].k + q.id).not.toBe(q.k + q.id); });
  });
  it("la même toute la journée, une autre le lendemain", () => {
    expect(M.nextQuestion(new Date(2026, 11, 25, 0, 1), []).id).toBe(M.nextQuestion(new Date(2026, 11, 25, 23, 59), []).id);
    expect(M.nextQuestion(day(0), []).id).not.toBe(M.nextQuestion(day(1), []).id);
  });
  it("jamais deux fois la même tant qu'il en reste, puis on repart", () => {
    const list: {q: string}[] = []; for (let i = 0; i < M.QUESTIONS.length; i++) list.push({q: M.nextQuestion(day(i), list).id});
    expect(new Set(list.map(a => a.q)).size).toBe(M.QUESTIONS.length); expect(M.nextQuestion(day(M.QUESTIONS.length + 12), list)).toBeTruthy();
  });
  it("« une autre question » n'en repropose pas une refusée", () => {
    const pass: string[] = []; for (let i = 0; i < 10; i++) { const q = M.nextQuestion(day(0), [], pass); expect(pass).not.toContain(q.id); pass.push(q.id); }
  });
  it("répondue aujourd'hui, elle revient demain", () => {
    const now = new Date(), next = new Date(now.getTime() + 864e5); expect(M.answeredToday(now)).toBe(false);
    M.addAnswer(ans("rain")); expect(M.answeredToday(now)).toBe(true); expect(M.answeredToday(next)).toBe(false);
  });
});
describe("Mes goûts : mémoire et bilan", () => {
  it("garde les réponses, coupe les textes trop longs, refuse le vide", () => {
    M.addAnswer(ans("three", {t: "  a".repeat(200), why: "  "})); M.addAnswer(ans("rain", {t: "   "})); expect(M.answers()).toHaveLength(1);
    expect(M.answers()[0].t.length).toBeLessThanOrEqual(M.TEXT_MAX); expect(M.answers()[0].why).toBeUndefined();
    expect(JSON.parse(localStorage.getItem("ph17:tastes")!).list).toHaveLength(1); M.removeAnswer(M.answers()[0]); expect(M.answers()).toHaveLength(0);
  });
  it("une mémoire abîmée ne fait rien planter", () => {
    for (const x of [null, 3, "a", {list: 4}, {list: [null, {q: "zzz", t: "a", at: 1}, {q: "rain", at: 1}]}]) expect(M.clean(x).list).toEqual([]);
  });
  it("le bilan : une réponse par question, la plus récente ; l'image tient en sept lignes", () => {
    const L = [ans("rain", {t: "nouveau"}), ans("rain", {t: "ancien"}), ...M.QUESTIONS.filter(q => q.id !== "rain").map(q => ans(q.id))], p = M.portrait(L);
    expect(p.n).toBe(M.QUESTIONS.length); expect(p.songs[0].t).toBe("nouveau"); const pick = M.posterPick(p); expect(pick).toHaveLength(7); expect(new Set(pick.map(a => a.k)).size).toBe(4);
    expect(M.posterPick(M.portrait([ans("rain")]))).toHaveLength(1);
  });
});
describe("Mes goûts : affichage", () => {
  it("un genre se trouve aussi par son nom d’origine", async () => { const {searchGenres} = await import("../src/features/atlas/ui-atlas"); expect(searchGenres("bossa")[0].id).toBe("bossa"); expect(searchGenres("soul")[0].nom.toLowerCase()).toContain("soul"); });
  it("les invités sont retirés du titre, le reste est gardé", () => {
    expect(M.shortTitle("So What (feat. John Coltrane & Bill Evans)")).toBe("So What"); expect(M.shortTitle("Zombie (Live)")).toBe("Zombie (Live)"); expect(M.shortTitle("(feat. X)")).toBe("(feat. X)");
  });
});
