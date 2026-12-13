// Fonctions partagées par les pages Bibliothèque et Fiche d'édition.
const CA = {
  esc: s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
  label: e => `N°${e.numero} – ${e.libelle_date}`,
  annee: e => e.date_publication.slice(0, 4),
  driveId: u => ((u || '').match(/\/d\/([-\w]{20,})/) || [])[1] || '',
  // Lien de lecture : Heyzine pour l'édition en cours s'il existe, sinon le PDF.
  lecture(e) {
    if (e.statut === 'courante' && e.heyzine) return { url: e.heyzine, type: 'heyzine', libelle: 'Lire le magazine' };
    if (e.pdf) return { url: e.pdf, type: 'pdf', libelle: e.statut === 'courante' ? 'Lire le magazine' : 'Consulter le PDF' };
    return null;
  },
  telechargement(e) { const id = CA.driveId(e.pdf); return id ? `https://drive.google.com/uc?export=download&id=${id}` : ''; },
  async editions() {
    const r = await fetch('data/editions.json', { cache: 'no-cache' });
    return (await r.json()).sort((a, b) => b.numero - a.numero);
  }
};
