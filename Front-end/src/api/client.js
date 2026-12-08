export async function appelerApi(url, options = {}) {
  const reponse = await fetch(url, {
    credentials: 'include',
    ...options,
    headers: {
      'content-type': 'application/json',
      ...options.headers,
    },
  });

  const donnees = await reponse.json().catch(() => ({}));

  if (!reponse.ok) {
    throw new Error(donnees.message || "Erreur lors de l'appel au serveur");
  }

  return donnees;
}
