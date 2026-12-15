const ROOT_URL = import.meta.env.VITE_API_URL ?? '';

async function appeler(chemin, option = {}) {
  const res = await fetch(`${ROOT_URL}/api/auth${chemin}`, {
    headers: { 'Content-Type': 'application/json' },
    ...option,
  });
}
export const inscrire = (infos) =>
  appeler('/inscription', {
    method: 'POST',
    body: JSON.stringify(infos),
  });

export const connecter = (identifiants) =>
  appeler('/connexion', {
    method: 'POST',
    body: JSON.stringify(identifiants),
  });

export const deconnecter = () => appeler('/deconnexion', { method: 'POST' });

export const recupererMoi = () => appeler('/moi');
