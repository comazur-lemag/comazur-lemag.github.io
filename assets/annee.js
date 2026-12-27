// Année du copyright en pied de page : passe toute seule à la nouvelle année (heure de Paris).
// Sans JavaScript, l'année écrite dans la page reste affichée.
document.querySelectorAll('[data-annee]').forEach(el => {
  el.textContent = new Intl.DateTimeFormat('fr-FR', { year: 'numeric', timeZone: 'Europe/Paris' }).format(new Date());
});
