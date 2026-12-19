import { appelerApi } from './client.js';

export const inscrire = (infos) =>
  appelerApi('/api/auth/inscription', {
    method: 'POST',
    body: JSON.stringify(infos),
  });

export const connecter = (identifiants) =>
  appelerApi('/api/auth/connexion', {
    method: 'POST',
    body: JSON.stringify(identifiants),
  });

export const deconnecter = () =>
  appelerApi('/api/auth/deconnexion', { method: 'POST' });

export const recupererMoi = () => appelerApi('/api/auth/moi');
