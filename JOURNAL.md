# Journal de « test 2 »

Copie de travail séparée. Rien ici ne touche au site principal, à /next/, ni aux données des vraies versions.
Une ligne par changement (le commit porte le même nom), pour pouvoir les reprendre un par un.

## Ajouté ou changé
- **Défi : le genre et l'artiste** (demande de Tao, 25/12) : après le lieu et l'époque, deux questions à 4 réponses (Atlas › Défi). Lieu 80 + époque, genre, artiste 40 chacun ; monde entier : lieu 100, genre et artiste 50 chacun. Toujours 1 000 points.
- **Défi « à l'aveugle »** (Atlas › Défi) : écouter 30 s sans rien voir, poser l'épingle, deviner la décennie. Défi du jour identique pour tout le monde, série de jours, +15 XP, parties libres (10 scènes ou monde entier), score à partager.
- **Journal d'écoute** (Collection › Bibliothèque › Écoutés récemment › Journal) : tout ce qui est passé sur la platine, jour par jour, avec recherche ; un appui relance le disque.
- **« Ton année »** (Collection › Passeport) : bilan en 7 pages (disques, kilomètres « parcourus » sur la carte, pays, genres, époque, artiste) puis une image à partager. S'ouvre à partir de 5 disques. Calculé sur le téléphone, rien n'est envoyé.
- Image du passeport de la semaine redessinée aux couleurs actuelles (elle était restée en marron, ancienne version).
- **Correction** : le style du menu « Écouter en entier » débordait sur toutes les listes de disques (décalage de 16 px, filet en double). Existe aussi dans la vraie app.
- **Découverte** (d'abord appelée « Radio », renommée après l'avis de Tao du 24/12) : un morceau par artiste, puis un autre artiste, sans fin. « Découvrir des artistes » sur la Platine vide (monde entier) ou dans une fiche de l'Atlas (uniquement ce genre), ou bouton « Découverte » sous le disque. Le morceau s'affiche en grand ; il plaît → « Plus de … » (albums de l'artiste) ou « Tout l'album ». Un des trois morceaux les plus écoutés de l'album quand Deezer le dit, sinon au hasard. L'artiste suivant est prêt d'avance (0,1 s au lieu de 9 s) : la recherche passe d'abord par Deezer.
- **Boutons de la platine en couleurs pleines** (avis de Tao) : fond noir et texte blanc = on peut appuyer, orange = en marche. Plus de gris (semblait désactivé) ni de contour.
- **Défi** : plus d'écran de chargement (le disque s'y affichait étiré) ; le jeu et la carte s'ouvrent aussitôt, le son suit.
- **« Je l'ai en vinyle » et « Wishlist vinyle » tout en bas de la Platine** (demande de Tao) : même liste que le Shop, sans y passer.
- **Fin de face automatique** (demande de Tao) : bras levé et écarté, disque qui se soulève et tourne sur sa tranche, bras replacé puis descendu, musique. Mêmes durées qu'au lancement. Plus de bouton « Retourner le disque ». Platine pas à l'écran ou téléphone verrouillé : enchaînement direct.
- **« Ailleurs », recherche** (avis de Tao) : le globe s'arrête pile sur la ville, puis seulement le genre s'affiche.
- **30 grades** au lieu de 7, jusqu'à 100 000 XP (demande de Tao), noms compris par tous, paliers de plus en plus grands. Les écoutes au-delà de 1 500 comptent enfin toujours (`ph17:past`) : avant, l'XP baissait.
- **Ouverture rapide avec un mauvais réseau** : l'app installée ne redemande plus ses fichiers à chaque ouverture, et n'attend jamais le réseau plus de 1,5 s. Mesuré avec Edge, réseau simulé à 4 s par réponse : 8,1 s → 1,6 s ; hors ligne : instantané. Une mise à jour télécharge moitié moins (le catalogue est à part).
- **Plus de chargement sans fin** : Communauté, Shop (Discogs) et Wikipédia abandonnent au bout de 12 s au plus par demande et l'écran le dit ; une demande Discogs bloquée ne bloque plus les suivantes.
- **Fiches alignées** : « Pourquoi ce disque » était en trop gros, les avis, la recherche et des textes étaient décalés de 20 px, et des boutons sortaient de l'écran sur petit téléphone ou en allemand.
- **Tout bouton a un fond plein, texte blanc ; orange = en marche** (règle de Tao), dans toute l'app : Platine vide, Shop, Réglages…
- **Plus facile à toucher** : petits liens et interrupteurs ont une zone plus grande. Interrupteurs nommés pour les lecteurs d'écran.
- **Platine** : « Ranger » → « Playlist », « Vinyle » → « Shop » (avis de Tao). Les bacs personnels s'appellent « Playlists » partout ; l'onglet Bac garde son nom.
- **Défi sur ordinateur** (avis de Tao) : le monde entier visible sans bouger la carte, plus de zoom automatique au premier clic, époques sur une ligne, boutons de fin centrés.
- **Minuteur** (Platine, à côté de « Découverte ») : 10 à 90 min ; la musique s'arrête à la fin du morceau, jamais au milieu.
- **Shop jamais vide** : disques vus récemment, écoutés récemment, et « Le rayon du jour » (six disques de la Sélection, renouvelés chaque jour). Les rangées ne collent plus au bord gauche.
- **Bibliothèque** : une section dépliée (« Tout voir ») se trie (récents, artiste, année) et se filtre ; vide, elle propose deux boutons pour commencer.
- **Bouton « retour » du téléphone** : il ferme la fiche ouverte, puis revient à l'écran d'avant, puis à l'Atlas, au lieu de quitter l'app.
- **Taille du texte** (Collection › Réglages) : normal, grand, très grand. Le globe et la platine ne changent pas.
- **Ordinateur** : la Platine passe en deux colonnes (le bouton lecture était caché sous les onglets) ; au clavier, espace = lecture / pause, flèches = piste d'avant / d'après.
- Communauté : plus de bouton « Se connecter pour publier » ici, puisque le compte est coupé dans test 2.
- **Première visite plus rapide** : la liste des artistes et l'image de nuit du globe arrivent pendant qu'on lit l'accueil. Mesuré avec Edge à 1,6 Mbit/s et processeur ralenti : app prête en 2,5 s au lieu de 4,1 s.
- **« Lecture » touchée trop tôt n'est plus perdue** (Platine) : si le disque charge encore, l'app le dit et la musique part dès qu'il est prêt. Avant, l'appui ne faisait rien.
- **Avion et défi prêts plus vite** : ils demandent d'abord à Deezer (Apple n'accepte qu'une demande toutes les 3,5 s). Préparation d'un vol : plus de 15 s sans réponse avant, 0,4 à 1,1 s après.
- **Recherche gardée** (Shop et Atlas) : ouvrir un disque puis revenir ne fait plus perdre le texte tapé ni, dans le Shop, les résultats. Une croix vide le champ du Shop.
- **Mémoire du téléphone pleine : plus rien ne se perd** (repris sur le site principal le 24/12). Chaque disque écouté laisse une copie de ses pistes (environ 6 000 caractères), jamais effacée ; après quelques centaines de disques, cœurs, avis et collection ne s'enregistraient plus, sans message. Maintenant les plus vieilles copies partent d'abord (`putRaw` / `freeCopies` dans store.ts, `tests/storage-full.test.ts`).

- **Disques colorés refaits + 3 nouveaux** (24/12, demande de Tao : revoir les designs) : Platine › bouton disque en haut. Opaque, Cristal, Marbré, Splatter plus réalistes ; Bicolore, Éclaté, Fumé. Le noir classique ne change pas. Publié sur le site principal le 24/12.
- **Bouton « Pressage » bloqué pendant la lecture** : le coin invisible du bras le recouvrait aux deux tiers. Corrigé (site principal aussi).
- **Disque liquide** (24/12, essai demandé par Tao) : Collection › Réglages › Style du disque › Liquide, ou Platine › bouton rond. 1re version refusée (« lampe à lave »). 2e version (à moitié rempli, gravité vers le bas de l'écran) refusée : le disque est posé À PLAT. 3e version d'après sa photo verte : chambre presque pleine, poches d'air arrondies et petites bulles dispersées ; reste en arrière au départ, est entraîné, continue sur sa lancée à l'arrêt, suit le doigt ; grille plus légère toute seule sur un téléphone lent. Validée par Tao et publiée sur le site principal le 24/12.
- **Le disque en grand dans les Réglages**, sous la platine, avec Style et Couleur (demande de Tao, publié aussi sur le site principal).
- **Disque liquide : micro-saccades et arrêt** (24/12, demande de Tao) : le liquide est calculé à part de la page ; à la pause il continue sur son élan et ralentit peu à peu (~11 s). Essayé avec et sans calcul à part. Mesure sur le PC de Tao : trop irrégulière pour chiffrer le gain (des images sautées aussi SANS liquide, 9 à 11 en 18 s) → son avis tranche.
- **Bras de la platine redessiné** (24/12, demande de Tao) : contrepoids moleté et gradué, articulation vissée, tube en S, porte-cellule ajouré, repose-doigt, socle gradué, support de repos. Regardé en noir, argent, blanc et noyer.

## Essayé puis abandonné
- Préparer les pistes du disque affiché dans le Bac : le délai réel n'est que de 0,8 s en plus du bras ; pas la peine d'ajouter des demandes à Apple.
- Carte du défi en « plein cadre » : sur un iPhone, l'Amérique et le Japon étaient coupés. Remplacée par le monde entier + glisser / pincer.

## Pas vérifié sur un vrai iPhone
- Défi : le son qui part tout seul à la manche suivante ; pincer la carte ; le menu de partage.
- « Ton année » : le partage de l'image.
- Découverte : l'enchaînement des disques écran verrouillé ; minuteur écran verrouillé.
- Ouverture rapide (nouveau service worker) : essayée avec Edge, pas sur Safari.
- Bouton retour : un vrai Android ; sur iPhone, le glissement depuis le bord gauche.
- Disque liquide : fluidité et chauffe ; arrêt progressif.
- Texte « très grand » : regardé sur Atlas, Bac, Platine, Réglages ; aussi Shop, Communauté, Passeport et une fiche de scène.

## À décider par Tao
- **Bras** (24/12) : sur 9 modèles, Tao a choisi le n° 1 (S studio) avec la tête carrée du n° 9, puis la variante C (bloc tout carré). C'est le bras en place sur test 2 (`arm.ts`), tête tournée du bon côté, aiguille posée sur le disque (37° → 50°), anti-skate déplacé. Puis 8 bras de luxe à tête carrée (D à K, d'après Technics SL-1000R, Fidelity Research, Ikeda, SAEC, Dynavector, Micro Seiki, SAT, et noir et or) : images `../prototype-bras/luxe-*.png`, dessins `LUXE` dans `tools/bras/modeles.js` ; Tao choisit E (inox massif) avec la tête de C (deux fentes, deux vis) et des touches de gris, puis **E1, gris léger** (bande du contrepoids et bagues grises) : en place dans `arm.ts`.
- **Boutons de la platine** (24/12, demande de Tao) : POWER, anti-skate, CUE, lampe et pitch marchent vraiment (avant : décor). Le pitch ne change pas le son (règle des extraits). Ancienne petite touche penchée près du curseur → levier CUE, près du bras. Vérifié au toucher par robot ; pas sur un vrai iPhone.
- **Autres platines** (24/12, demande de Tao) : 6 dessins proposés, `../prototype-platines/platines-6-modeles.png` (source `tools/platines/modeles.js`) : plateau d'or, argent et laque rouge, piano noir, cuivre massif, ligne pure, ardoise et émail. Même gabarit que l'appli (disque, bras E1, boutons). Rien dans l'appli : choix de Tao attendu.
- **Platines style Audio-Technica** (24/12, « Fais style audiotecnika ») : 6 dessins, `../prototype-platines/platines-style-audio-technica.png` (`AUDIO` dans `tools/platines/modeles.js`) : noir total, cristal, DJ noire, DJ argent, palissandre, halo. Rien dans l'appli : choix de Tao attendu.
- **Platines façon Rega Planar** (24/12) : 6 dessins, `../prototype-platines/platines-facon-rega.png` (`REGA` dans `tools/platines/modeles.js`) : Planar 3 noire, blanche, RS, Planar 6, Planar 8, Planar 10/Naia. Rien dans l'appli : choix de Tao attendu.
- **Rega fidèles, sans boutons** (24/12, « enlève les boutons, fais exactement les mêmes platines ») : `tools/platines/rega.js` (`?s=vrai`, `&nu=1` = sans disque), proportions relevées sur des photos de dessus : disque plus grand (rayon 121,5 au lieu de 104), pivot 304,71, bras droit de 200. Images `../prototype-platines/rega-fideles.png` et `rega-fideles-sans-disque.png`. Rien dans l'appli : choix de Tao attendu.
- **Nouvelle platine de référence + choix entre 4 platines** (24/12, choix de Tao : « on part sur la 3RS ») : dans l'appli (`models.ts`, `belt.ts`), voir CLAUDE.md. Vérifié : 431 tests, 15 parcours + 4 nouveaux (`platines-…`), données de l'ancienne version intactes. Le site principal attend l'accord de Tao.
- **8 genres de platines** (24/12, demande de Tao) : Squelette et Céramique retirées, « DJ » renommée « Classique » (mise de côté mais toujours au choix), Audiophile vue en premier. 7 nouveaux genres dessinés d'après de vraies platines, EN IMAGES SEULEMENT : `../prototype-platines/platines-8-genres.png` et `…-sans-disque.png` (source `tools/platines/styles.js`, page `styles.html`) : Studio, Design, Tangentielle (le bras glisse au lieu de pivoter), Valise, Gramophone, Lumière, Nomade. Choix de Tao attendu avant de les mettre dans l'appli.
- **Flèche du haut de la Platine retirée** (24/12, demande de Tao) : il reste le vinyle et la platine ; on sort par la barre du bas.

## Prochain tour
1. En ligne : https://taoclogne-oss.github.io/test-tuneaway-version-claude/ (publier : `bash tools/publier.sh`).
2. Parcours complets (`tools/audit/parcours.mjs`) faits le 24/12 : 15 parcours avec de vrais appuis et de vrais extraits, tous bons (Edge, 393 px).
3. Contrôle automatique (`tools/audit/`) fait le 24/12 (Edge sans fenêtre, 22 écrans × 6 langues × 320 / 393 px, + PC) : aucune erreur, aucun texte hors de l'écran. À refaire après chaque gros changement.
4. À regarder : les mêmes parcours sur 320 px, sur ordinateur et dans les autres langues.
- 24/12 soir : Tao garde DEUX platines, l'Audiophile (par défaut) et la Classique ; les 7 autres genres dessinés attendent (« on fera ça plus tard »). Les deux platines sont portées sur le site principal.
- 24/12 soir : 3 platines d'après les photos de Tao : Automatique (noire et fine), Console (argentée, 6 boutons, 3 touches, écran), Rétro (cadre épais, points, bras argenté). Chaque bouton marche. Sur test 2 seulement, OK de Tao attendu pour le site principal.

## 25/12/2026 — « Mes goûts » : la question du jour et le bilan de tes vrais goûts (démo demandée par Tao)
- Idée de Tao : les bilans d'écoute montrent ce qu'on écoute le plus, pas ce qu'on préfère. Ici on répond soi-même, avec ses musiques.
- 28 questions (morceau, artiste, genre de l'Atlas, quelques mots), la même pour tous chaque jour, jamais deux fois tant qu'il en reste. Code : `src/features/tastes/`. Mémoire sur le téléphone : `ph17:tastes`.
- Où : barre orange de l'Atlas (part une fois répondu, revient le lendemain) et carte « Mes goûts » dans Collection › Passeport.
- Bilan dès 5 réponses, à tout moment de l'année : richesse (artistes, genres, pays choisis), moments avec extrait, artistes, genres sur la carte, mots, image à partager. Aucun compteur d'écoute.
- Pour la démo, « Une autre question » permet d'en faire plusieurs le même jour.
- La recherche de genres marche aussi avec le nom d'origine dans les autres langues (« bossa » en japonais).
- Non vérifié sur un vrai iPhone : le son des extraits, le clavier, le partage de l'image.
- 25/12 (avis de Tao : « j'aime beaucoup ») : « Mes goûts » quitte l'Atlas et le Passeport ; une seule entrée, dans Collection sous le pseudo et l'XP, encadré sombre et discret. « Pas aujourd'hui » enlevé (inutile là). Recherche et extrait : un second essai automatique si le réseau rate, une seule demande à Deezer au lieu de trois. Bibliothèque vide : les deux boutons recentrés.
- 25/12 (« Je garde tout ») : 359 questions de plus, 387 en tout, soit plus d'un an sans répétition. Code : `src/features/tastes/questions.ts`, traductions `src/i18n/dict/questions.ts`, sources et script `../questions-mes-gouts/` (`generer.mjs`). Mélangées : jamais le même thème à moins de 3 jours, 3 morceaux d'affilée au plus. Mesuré à 360 px dans les 6 langues : 4 lignes au plus, aucun mot coupé.

## 25/12/2026 (soir) — logo planète-vinyle et couleur au choix (demande de Tao)
- Repris du site principal (dépôt phono, dossier public/logos/ compris) : officiel = orange nuancé, 60 versions dans Réglages › Logo et dans le tuto d'installation. Le détail est dans phono/CLAUDE.md (« Logo au choix »).
- Icônes : fabriquées dans phono (tools/logos/generer.mjs), puis copiées ici ; seuls le nom « Tuneaway 2 » et l'« id » des fiches changent.
- 25/12 (soir) : « Couleur de l'appli » dans Réglages, reprise de phono (voir phono/CLAUDE.md) : l'orange devient une des couleurs du logo, sauf le noir.

## 26/12/2026 — demandes de Tao (12 points + genres à égalité)
- Repris du site d’essai (/next/) : page artiste, recherche et import dans le Shop, « seulement en CD », affiche avec tous les disques, tous les genres à égalité, genres les plus connus visibles de loin. Détail dans phono/CLAUDE.md (« 26/12 »).
- Test 2 remise au même niveau que le site principal (affiche de la wishlist, une seule question par jour, pannes réseau) ; restent propres à test 2 : sans compte, données et mémoire séparées.
- 26/12 (soir) : globe vu de loin = top 25 mondial (IFPI + auditeurs Spotify), comme sur le site principal ; voir phono/CLAUDE.md.
