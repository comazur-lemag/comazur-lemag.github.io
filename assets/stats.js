// Statistiques GoatCounter (sans cookie, sans bandeau). Schéma validé le 13/12/2026 :
// - pages vues : accueil, bibliothèque, archives, fiches d'édition dès le N°4 (/edition/n04) ; admin.html non comptée ;
// - clics de lecture, uniquement pour les éditions « statistiques: true » (N°4 et suivantes) :
//   lire-heyzine-n04-encours, lire-pdf-n04-archive, telechargement-n04-archive…
const CA_GC = 'comazur-lemag'; // code du compte GoatCounter (comazur-lemag.goatcounter.com)
const CA_FICHE = /edition\.html$/.test(location.pathname);
window.goatcounter = {
  no_onload: CA_FICHE, // fiche d'édition : comptée par caFiche() seulement si l'édition est dans les statistiques
  path(p) {
    const n = new URLSearchParams(location.search).get('n');
    if (/edition\.html$/.test(location.pathname) && n) return '/edition/n' + String(n).padStart(2, '0');
    if (/bibliotheque\.html$/.test(location.pathname) && new URLSearchParams(location.search).get('statut') === 'archive') return '/archives';
    return location.pathname;
  }
};
(function () {
  const s = document.createElement('script');
  s.async = true; s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = `https://${CA_GC}.goatcounter.com/count`;
  document.head.appendChild(s);
})();
function caAttendre(f) {
  if (window.goatcounter && window.goatcounter.count) return f();
  const t = setInterval(() => { if (window.goatcounter.count) { clearInterval(t); f(); } }, 200); setTimeout(() => clearInterval(t), 5000);
}
// Page vue d'une fiche d'édition (N°4 et suivantes seulement).
function caFiche(e) { if (e && e.statistiques) caAttendre(() => window.goatcounter.count()); }
// Compte un clic de lecture. type : 'heyzine' | 'pdf' | 'telechargement'.
function caStat(e, type) {
  if (!e || !e.statistiques) return; // N°1 à 3 : jamais comptés
  const nom = `${type === 'telechargement' ? 'telechargement' : 'lire-' + type}-${e.id}-${e.statut === 'courante' ? 'encours' : 'archive'}`;
  caAttendre(() => window.goatcounter.count({ path: nom, title: `N°${e.numero} – ${type}`, event: true }));
}
