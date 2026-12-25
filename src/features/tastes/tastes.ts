/* =====================================================================
   « MES GOÛTS » : une question par jour sur toi, tu réponds avec TES musiques ; tes réponses font ton bilan.
   Le contraire d'un bilan d'écoute : rien n'est compté, tout est choisi (idée de Tao, 25/12/2026).
   Ce fichier : les questions, la question du jour et la mémoire (pur, testé). L'écran : ui-tastes.ts · le bilan : ui-portrait.ts.
   · La question du jour est la même pour tout le monde ; déjà répondue une fois, on passe à la suivante.
   · Mémoire sur ce téléphone : ph17:tastes.
   ===================================================================== */
import {ld, sv} from "../../core/store";
import {tk} from "../../i18n/i18n";
import {dayKey} from "../quiz/quiz";

/** ce qu'on répond : un morceau, un artiste, un genre de l'Atlas, ou quelques mots */
export type Kind = "song" | "artist" | "genre" | "text";
export interface Question { id: string; k: Kind; /** la question */ q: string; /** le titre court, dans le bilan */ s: string }
const Q = (id: string, k: Kind, q: string, s: string): Question => ({id, k, q, s});
/* l'ordre compte : les quatre sortes de réponses alternent. On AJOUTE à la fin, on ne change jamais un identifiant. */
export const QUESTIONS: Question[] = [
  Q("rain", "song", tk("Qu'est-ce que tu mets quand il pleut ?"), tk("Quand il pleut")),
  Q("always", "artist", tk("Ton artiste de toujours, c'est qui ?"), tk("Mon artiste de toujours")),
  Q("sad", "song", tk("Quelle musique tu mets quand tu es triste ?"), tk("Quand je suis triste")),
  Q("best", "genre", tk("Quel genre de musique tu aimes le plus ?"), tk("Mon genre préféré")),
  Q("three", "text", tk("La musique, pour toi, c'est quoi en trois mots ?"), tk("La musique en trois mots")),
  Q("party", "song", tk("Quelle musique tu mets pour faire la fête ?"), tk("Pour faire la fête")),
  Q("hidden", "artist", tk("Quel artiste mériterait d'être plus connu ?"), tk("À connaître absolument")),
  Q("child", "song", tk("Quelle chanson te rappelle ton enfance ?"), tk("Mon enfance")),
  Q("secret", "genre", tk("Quel genre tu aimes et personne ne s'en doute ?"), tk("Mon goût caché")),
  Q("night", "song", tk("Quelle musique pour rentrer chez toi la nuit ?"), tk("Pour rentrer la nuit")),
  Q("live", "artist", tk("Quel artiste rêves-tu de voir en concert ?"), tk("Le concert de mes rêves")),
  Q("memory", "text", tk("Raconte un souvenir lié à une chanson."), tk("Un souvenir")),
  Q("crush", "song", tk("Que ferais-tu écouter à quelqu'un qui te plaît ?"), tk("Pour quelqu'un qui me plaît")),
  Q("dance", "genre", tk("Quel genre te fait danser ?"), tk("Pour danser")),
  Q("film", "song", tk("Si ta vie était un film, quelle musique au générique ?"), tk("Le générique de ma vie")),
  Q("voice", "artist", tk("Quelle est la plus belle voix que tu connaisses ?"), tk("La plus belle voix")),
  Q("shame", "song", tk("Quelle chanson adores-tu sans oser le dire ?"), tk("Mon plaisir secret")),
  Q("need", "text", tk("Qu'est-ce qu'une musique doit avoir pour te plaire ?"), tk("Ce qui me plaît")),
  Q("energy", "song", tk("Quelle musique te donne de l'énergie ?"), tk("Pour me donner de l'énergie")),
  Q("learn", "genre", tk("Quel genre aimerais-tu mieux connaître ?"), tk("À découvrir")),
  Q("family", "song", tk("Quel morceau te vient de ta famille ?"), tk("Un morceau de famille")),
  Q("foreign", "artist", tk("Quel artiste écoutes-tu sans comprendre les paroles ?"), tk("Sans comprendre les paroles")),
  Q("sunday", "song", tk("Quelle musique pour un dimanche matin ?"), tk("Mon dimanche matin")),
  Q("where", "text", tk("Où écoutes-tu le mieux la musique ?"), tk("Mon endroit pour écouter")),
  Q("trip", "song", tk("Quelle musique pour partir en voyage ?"), tk("Pour partir en voyage")),
  Q("changed", "artist", tk("Quel artiste a changé ta façon d'écouter ?"), tk("L'artiste qui a tout changé")),
  Q("forever", "song", tk("Quelle chanson pourrais-tu écouter toute ta vie ?"), tk("Pour toute la vie")),
  Q("once", "song", tk("Quel morceau tout le monde devrait écouter une fois ?"), tk("À écouter une fois dans sa vie"))
];
const byId = new Map(QUESTIONS.map(q => [q.id, q]));
export const questionById = (id: string) => byId.get(id);

/** une réponse : t = titre, artiste ou texte ; a = l'artiste (morceau) ; dz = numéro Deezer (extrait) ; g = genre de l'Atlas ; why = « pourquoi » */
export interface Answer { q: string; at: number; k: Kind; t: string; a?: string; cover?: string | null; dz?: number; g?: string; why?: string }
interface Mem { list: Answer[]; /** « pas aujourd'hui » */ skip: string }
/** relit la mémoire sans jamais planter sur une donnée abîmée */
export function clean(x: unknown): Mem {
  const m = (x && typeof x === "object" ? x : {}) as Partial<Mem>;
  return {list: (Array.isArray(m.list) ? m.list : []).filter(a => a && byId.has(a.q) && typeof a.t === "string" && a.t && Number.isFinite(a.at)), skip: typeof m.skip === "string" ? m.skip : ""};
}
const M: Mem = clean(ld<unknown>("tastes", null));
const subs = new Set<() => void>();
export const onTastes = (f: () => void) => { subs.add(f); return () => subs.delete(f); };
const save = () => { sv("tastes", M); subs.forEach(f => f()); };
/** les réponses, de la plus récente à la plus ancienne */
export const answers = () => M.list;
export const WHY_MAX = 120, TEXT_MAX = 160;
export function addAnswer(a: Answer) {
  const why = (a.why || "").trim().slice(0, WHY_MAX), x: Answer = {...a, t: a.t.trim().slice(0, TEXT_MAX)}; if (why) x.why = why; else delete x.why;
  if (!x.t || !byId.has(x.q)) return; M.list.unshift(x); save();
}
export function removeAnswer(a: Answer) { const i = M.list.indexOf(a); if (i >= 0) { M.list.splice(i, 1); save(); } }
export function skipToday(now = new Date()) { M.skip = dayKey(now); save(); }

/** numéro du jour local : change à minuit, le même partout pour une même date */
export const dayNumber = (d = new Date()) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
/** la question à poser : celle du jour, ou la première sans réponse après elle (« pass » : déjà refusées à l'instant) */
export function nextQuestion(now = new Date(), list: Pick<Answer, "q">[] = M.list, pass: string[] = []): Question {
  const n = QUESTIONS.length, start = dayNumber(now) % n, had = new Set([...list.map(a => a.q), ...pass]);
  for (let i = 0; i < n; i++) { const q = QUESTIONS[(start + i) % n]; if (!had.has(q.id)) return q; }
  return QUESTIONS[(start + pass.length) % n];        // tout est répondu : on repart, une réponse peut changer avec le temps
}
export const answeredToday = (now = new Date(), list: Pick<Answer, "at">[] = M.list) => list.some(a => dayKey(new Date(a.at)) === dayKey(now));
/** la barre de l'Atlas : seulement si la question du jour attend encore */
export const waiting = (now = new Date()) => !answeredToday(now) && M.skip !== dayKey(now);

/** « So What (feat. John Coltrane…) » → « So What » : les invités n'ont pas leur place dans un titre affiché en grand */
export const shortTitle = (t: string) => t.replace(/\s*[([](?:feat|ft|featuring|with|avec)\b[^)\]]*[)\]]/gi, "").trim() || t;

/** le bilan s'ouvre à 5 réponses */
export const PORTRAIT_MIN = 5;
/** une seule réponse par question (la plus récente), rangée par sorte */
export function portrait(list: Answer[] = M.list) {
  const seen = new Set<string>(), one = list.filter(a => !seen.has(a.q) && !!seen.add(a.q)), of = (k: Kind) => one.filter(a => a.k === k);
  return {n: one.length, songs: of("song"), artists: of("artist"), genres: of("genre"), texts: of("text")};
}
/** l'image à partager : un mélange, sept lignes au plus */
export function posterPick(p: ReturnType<typeof portrait>, max = 7): Answer[] {
  const out = [...p.songs.slice(0, 3), ...p.artists.slice(0, 2), ...p.genres.slice(0, 1), ...p.texts.filter(a => a.t.length <= 40).slice(0, 1)];
  for (const a of [...p.songs.slice(3), ...p.artists.slice(2), ...p.genres.slice(1)]) if (out.length < max) out.push(a);
  return out.slice(0, max);
}
