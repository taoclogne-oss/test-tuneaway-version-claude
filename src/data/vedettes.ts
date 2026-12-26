/* Les genres visibles DE LOIN sur l'Atlas (demande de Tao, 26/12) : les plus connus, pas une sélection personnelle.
   Choix : la popularité mesurée (mondial-popularite.ts : langues Wikipédia + fans Deezer), en gardant les grandes familles
   les plus écoutées au monde (pop, rock, hip-hop, électro, latin… IFPI « Engaging with Music ») et au moins un genre par continent.
   Tous les autres apparaissent en zoomant, à égalité. */
export const VEDETTES = ["popmusic", "hardrock", "hiphop", "country", "nola", "reggaeton", "reggae", "samba", "tango", "technode", "rapfr", "rai", "afrobeats", "amapiano", "bollywood", "kpop", "jpop", "outback"];
/** famille des genres qui ont une fiche détaillée (les autres la portent dans mondial.ts) */
export const SCENE_FAM: Record<string, string> = {citypop: "pop", shibuya: "pop", afrobeat: "afro", bossa: "latin", ethiopiques: "afro", reggae: "latin", krautrock: "rock", frenchtouch: "electro", usjazz: "jazz", anatolia: "rock"};
