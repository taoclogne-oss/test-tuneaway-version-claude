# Déménagement de l'ancienne adresse

À copier, **le jour du déménagement seulement** et avec l'accord de Tao, dans la branche `main`
de l'ANCIEN dépôt (taoclogne-oss/vinyle) :

- `index.html` et `sw.js` → à la racine, ET dans `next/` ;
- `index.html` → aussi en `404.html` à la racine (toute autre ancienne page renvoie vers la nouvelle).

Le reste de l'ancienne branche `main` peut rester tel quel (rien ne pointe plus dessus).
Retour arrière : remettre l'ancien `index.html`/`sw.js` depuis l'historique de `main`.
