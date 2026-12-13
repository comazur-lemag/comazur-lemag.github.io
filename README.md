# COM AZUR Le Mag – Tous les numéros

Bibliothèque numérique du magazine des étudiants de Neven Campus Skale Mandelieu.

Site : https://comazur-lemag.github.io/

## Ajouter ou mettre à jour une édition

Le plus simple : la page d'administration **https://comazur-lemag.github.io/admin.html**.
Elle prépare la couverture (redimensionnée et renommée) et le nouveau fichier `data/editions.json`,
puis indique les liens GitHub où les déposer. Elle ne contient aucun mot de passe et n'écrit rien toute seule.

À chaque modification, GitHub vérifie automatiquement le fichier (`scripts/verifier-editions.mjs`).
S'il contient une erreur, la publication est bloquée et le site actuel reste en ligne : le détail
de l'erreur s'affiche dans l'onglet « Actions » du dépôt.

Modification à la main, si besoin : déposer la couverture dans `assets/couvertures/`, puis modifier
`data/editions.json` avec le crayon de GitHub.

Modèle d'une édition :

```json
{
  "id": "n05",
  "numero": 5,
  "date_publication": "2027-03",
  "libelle_date": "Mars 2027",
  "statut": "courante",
  "resume": "Résumé en une ou deux phrases.",
  "couverture": "assets/couvertures/n05.jpg",
  "heyzine": "https://heyzine.com/flip-book/...",
  "pdf": "",
  "pages": 30,
  "statistiques": true
}
```

Une seule édition doit avoir le statut `courante`. Heyzine ne porte qu'un seul flipbook : seule l'édition en cours a un lien `heyzine`, les archives s'ouvrent en PDF (la page d'administration retire et reprend le lien automatiquement lors de la bascule). Le champ `statistiques` vaut `true` à partir du N°4 ; les N°1 à 3, antérieurs à KAMELEO, sont à `false` et ne seront pas comptés dans les statistiques. Attention aux virgules entre les éditions.

## Contenu du dépôt

- `index.html` : page d'accueil (présentoir, étagères, bibliothèque)
- `bibliotheque.html` : toutes les éditions, filtres par année, recherche (`?statut=archive` pour les archives seules)
- `edition.html?n=4` : fiche d'une édition (lecture, téléchargement du PDF)
- `assets/commun.css` et `assets/commun.js` : styles et fonctions partagés
- `data/editions.json` : liste des éditions
- `admin.html` : page d'administration (préparer une édition)
- `scripts/verifier-editions.mjs` et `.github/workflows/publier.yml` : vérification puis publication automatiques
- `assets/` : décor, couvertures, logo, favicon

© 2026 Neven Education. Reproduction interdite sans autorisation écrite.
