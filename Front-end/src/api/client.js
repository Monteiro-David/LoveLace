export async function appelerApi(chemin, options = {}) {
  const reponse = await fetch(chemin, {
    credentials: 'include',
    ...options,
  });

  if (reponse.status === 204) return;

  const donnees = await reponse.json().catch(() => ({}));

  if (!reponse.ok) {
    const erreur = new Error(donnees.message ?? 'Erreur inattendue');
    erreur.status = reponse.status;
    erreur.erreurs = donnees.erreurs ?? {};
    throw erreur;
  }

  return donnees;
}
