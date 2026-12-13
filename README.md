# COM AZUR Le Mag – Tous les numéros

Bibliothèque numérique du magazine des étudiants de Neven Campus Skale Mandelieu.

Site : https://comazur-lemag.github.io/

## Ajouter ou mettre à jour une édition

Tout le contenu du site vient d'un seul fichier : `data/editions.json`.

1. Déposer la couverture dans `assets/couvertures/` (JPG, environ 1 200 px de haut), nommée `n05.jpg`, `n06.jpg`, etc.
2. Ouvrir `data/editions.json`, cliquer sur le crayon, et :
   - passer l'ancienne édition courante en `"statut": "archive"` et renseigner son lien `"pdf"` ;
   - ajouter la nouvelle édition avec `"statut": "courante"` et son lien `"heyzine"`.
3. Valider (« Commit changes »). Le site se met à jour en une à deux minutes.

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

Une seule édition doit avoir le statut `courante`. Le champ `statistiques` vaut `true` à partir du N°4 ; les N°1 à 3, antérieurs à KAMELEO, sont à `false` et ne seront pas comptés dans les statistiques. Attention aux virgules entre les éditions.

## Contenu du dépôt

- `index.html` : page d'accueil (présentoir, étagères, bibliothèque)
- `data/editions.json` : liste des éditions
- `assets/` : décor, couvertures, logo, favicon

© 2026 Neven Education. Reproduction interdite sans autorisation écrite.
