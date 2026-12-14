export async function appelerApi(chemin, options = {}) {
  const estFomData = option.body instanceof FormData;

  const header =  {
      ...(estFormaData ? {} : { 'Content-Type': 'application/json'}),
      ...options.headers,
    };

  const reponse = await fetch(chemin, {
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


  return donnees;
}
