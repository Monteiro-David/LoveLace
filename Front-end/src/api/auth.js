const ROOT_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '');

async function appeler(chemin, option = {}) {
  const res = await fetch(`${ROOT_URL}/api/auth${chemin}`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(option.headers ?? {}),
    },
    ...option,
  });

  return res;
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
