/* Les genres visibles DE LOIN sur l'Atlas (demande de Tao, 26/12) : le top 25 des genres les plus écoutés AU MONDE.
   Places 1 à 10 : classement officiel IFPI « Engaging with Music 2023 » (43 000 personnes, 26 pays) : pop, rock, hip-hop, électro, latin, R&B,
   classique / opéra, country, musiques de films, reggae (films : représentés par Bollywood, l'Atlas n'a pas de genre « bande originale »).
   Places 11 à 25 : aucun classement officiel n'existe ; choisis d'après les auditeurs mensuels Spotify des artistes de chaque genre (kworb, 26/12/2026),
   plus la Chine, où Spotify n'existe pas. L'ordre compte : quand deux noms se touchent, le premier de la liste s'affiche.
   Tous les autres apparaissent en zoomant, à égalité. */
export const VEDETTES = [
  "popmusic", "usrock", "hiphop", "housemusic", "reggaeton", "soul", "italianopera", "country", "bollywood", "reggae",
  "trapmusic", "kpop", "tumbados", "hardrock", "nola", "alternativerock", "afrobeats", "bachata", "funkcarioca", "nwobhm",
  "punjabipop", "sertanejo", "techno", "jpop", "mandopop"
];
/** époque affichée quand la fiche du genre n'en donne pas (naissance de l'opéra à Florence, vers 1600) */
export const VEDETTE_ERA: Record<string, string> = {italianopera: "1600–"};
/** famille des genres qui ont une fiche détaillée (les autres la portent dans mondial.ts) */
export const SCENE_FAM: Record<string, string> = {citypop: "pop", shibuya: "pop", afrobeat: "afro", bossa: "latin", ethiopiques: "afro", reggae: "latin", krautrock: "rock", frenchtouch: "electro", usjazz: "jazz", anatolia: "rock"};
