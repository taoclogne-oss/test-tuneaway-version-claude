Contrôles automatiques avec Edge sans fenêtre (Windows). `SORTIE` = un dossier vide hors du projet.
- `node tools/audit/ecrans.mjs dist SORTIE` : 10 écrans × 6 langues × 320 / 393 / 1440 px ; liste les textes coupés, hors écran, boutons sans nom ou trop petits, erreurs.
- `node tools/audit/fiches.mjs dist SORTIE` : pareil pour les fiches et fenêtres (« PETIT » y compte aussi les boutons cachés derrière une fiche : à ignorer).
- `node tools/audit/planche.mjs SORTIE fr393 planche.png` : toutes les captures d'un format sur une image.
- `node tools/audit/reseau-lent.mjs dist SORTIE` : temps d'ouverture (réseau bon, très lent, coupé). Mettre d'abord dans SORTIE l'ancien `src/sw.js` sous le nom `old-sw.js` pour comparer.
- `node tools/audit/premiere-visite.mjs dist SORTIE [Mbit/s]` : toute première visite, réseau lent et processeur ralenti ; ordre des fichiers.
- `node tools/audit/parcours.mjs dist SORTIE [nom]` : 15 parcours complets avec de vrais appuis et de vrais extraits (réseau nécessaire, environ 1 min).
