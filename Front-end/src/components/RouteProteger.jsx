import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/useAuth.js';

export function RouteProteger({ children: enfants }) {
  const { utilisateur, chargement } = useAuth();
  const location = useLocation();

  if (chargement) return <p role="status">Chargement…</p>;
  if (!utilisateur) {
    return <Navigate to="/" replace state={{ depuis: location.pathname }} />;
  }
  return enfants;
}
