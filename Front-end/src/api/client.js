const ROOT_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '');

export async function appelerApi(chemin, options = {}) {
  const estFormData = options.body instanceof FormData;

  const headers = {
    ...(estFormData ? {} : { 'Content-Type': 'application/json' }),
    ...options.headers,
  };

  const url = chemin.startsWith('http') ? chemin : `${ROOT_URL}${chemin}`;

  const reponse = await fetch(url, {
    credentials: 'include',
    ...options,
    headers,
  });

  if (reponse.status === 204) return null;

  const donnees = await reponse.json().catch(() => ({}));

  if (!reponse.ok) {
    const erreur = new Error(
      donnees.message ?? "Erreur lors de l'appel au serveur"
    );
    erreur.status = reponse.status;
    erreur.erreurs = donnees.erreurs ?? {};
    throw erreur;
  }

  return donnees;
}
