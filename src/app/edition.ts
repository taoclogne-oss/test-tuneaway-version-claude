/* TEST 2 : version d'essai à part (dépôt taoclogne-oss/test-tuneaway-version-claude). Vrai dans l'app construite, faux pendant les tests
   automatiques (qui vérifient l'app complète, compte compris).
   · compte et liaison Discogs coupés : ils écriraient dans la vraie base et dans la vraie collection ;
   · la Communauté se lit, sans publier ; aucune visite comptée ;
   · mémoire à part : src/app/isolate.js. */
declare const __TEST2__: boolean;
export const TEST2: boolean = typeof __TEST2__ !== "undefined" && __TEST2__;
