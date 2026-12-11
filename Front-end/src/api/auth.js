import { appelerApi } from './client.js';

const appeler = (chemin, option = {}) =>
  appelerApi(`/api/auth${chemin}`, {
    headers: { 'Content-Type': 'application/json' },
    ...option,
  });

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

export const deconnecter = () =>
  appeler('/deconnexion', { method: 'POST' });

export const recupererMoi = () => appeler('/moi');
