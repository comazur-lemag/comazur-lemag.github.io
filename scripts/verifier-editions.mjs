// Vérifie data/editions.json avant chaque publication.
// Lancé automatiquement par GitHub (voir .github/workflows/publier.yml).
// En cas d'erreur, la publication est bloquée et l'ancienne version du site reste en ligne.
import { readFileSync, existsSync } from 'node:fs';

const FICHIER = 'data/editions.json';
const erreurs = [];
const avertissements = [];

let editions;
try {
  editions = JSON.parse(readFileSync(FICHIER, 'utf8'));
} catch (e) {
  console.error(`❌ ${FICHIER} n'est pas lisible (virgule, guillemet ou accolade manquante ?)`);
  console.error(`   Détail : ${e.message}`);
  process.exit(1);
}

if (!Array.isArray(editions) || editions.length === 0) {
  console.error('❌ Le fichier doit contenir une liste d\'éditions entre [ et ].');
  process.exit(1);
}

const numeros = new Set();
let courantes = 0;

editions.forEach((e, i) => {
  const nom = e && e.numero ? `N°${e.numero}` : `édition n°${i + 1} de la liste`;
  const err = (m) => erreurs.push(`${nom} : ${m}`);
  const warn = (m) => avertissements.push(`${nom} : ${m}`);

  if (!Number.isInteger(e.numero) || e.numero < 1) err('"numero" doit être un nombre entier (ex. 5).');
  else {
    if (numeros.has(e.numero)) err('ce numéro existe deux fois.');
    numeros.add(e.numero);
    const id = 'n' + String(e.numero).padStart(2, '0');
    if (e.id !== id) err(`"id" doit valoir "${id}".`);
  }
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(e.date_publication || '')) err('"date_publication" doit avoir la forme AAAA-MM (ex. 2027-02).');
  if (!e.libelle_date || typeof e.libelle_date !== 'string') err('"libelle_date" est vide (ex. "Février 2027").');
  if (!['courante', 'archive'].includes(e.statut)) err('"statut" doit être "courante" ou "archive".');
  if (e.statut === 'courante') courantes++;
  if (!e.resume || e.resume.length < 10) err('"resume" est vide ou trop court.');
  if (e.resume && e.resume.length > 400) warn('le résumé dépasse 400 caractères.');
  if (!/^assets\/couvertures\/n\d{2,}\.(jpg|jpeg|png|webp)$/.test(e.couverture || '')) err('"couverture" doit ressembler à "assets/couvertures/n05.jpg".');
  else if (!existsSync(e.couverture)) err(`l'image de couverture "${e.couverture}" n'a pas été déposée dans le dépôt.`);
  if (e.heyzine && !/^https:\/\/([a-z0-9-]+\.)?heyzine\.com\//.test(e.heyzine)) err('"heyzine" doit être un lien https://heyzine.com/…');
  if (e.heyzine && e.statut !== 'courante') err('seule l\'édition en cours peut avoir un lien Heyzine (Heyzine ne porte qu\'un seul flipbook) : vide ce champ.');
  if (e.pdf && !/^https:\/\/drive\.google\.com\//.test(e.pdf)) err('"pdf" doit être un lien https://drive.google.com/…');
  if (typeof e.statistiques !== 'boolean') err('"statistiques" doit valoir true ou false (sans guillemets).');
  if (e.pages !== undefined && !(Number.isInteger(e.pages) && e.pages > 0)) err('"pages" doit être un nombre entier.');
  if (e.statut === 'archive' && !e.pdf) warn('archive sans lien PDF : elle ne pourra pas être ouverte.');
  if (e.statut === 'courante' && !e.heyzine && !e.pdf) warn('édition en cours sans lien Heyzine ni PDF.');
});

if (courantes !== 1) erreurs.push(`Il faut exactement une édition "courante" (il y en a ${courantes}).`);

avertissements.forEach((a) => console.log(`⚠️  ${a}`));
if (erreurs.length) {
  erreurs.forEach((e) => console.error(`❌ ${e}`));
  console.error(`\n${erreurs.length} erreur(s) : la publication est bloquée, le site actuel reste en ligne.`);
  process.exit(1);
}
console.log(`✅ ${editions.length} éditions vérifiées, tout est correct.`);
