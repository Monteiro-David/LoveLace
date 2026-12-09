import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/useAuth.js';
import './NavSideBarre.css';

export function NavigationEtPanneauLateral() {
  const { utilisateur, seDeconnecter } = useAuth();
  const navigate = useNavigate();

  const gererDeconnexion = async () => {
    await seDeconnecter();
    navigate('/connexion');
  };

  return (
    <>
      <aside>
        <h1>Joya</h1>
        <nav>
          <ul>
            <li>
              <Link to="/tableau-de-bord">Accueil</Link>
            </li>
            <li>
              <Link to="/groupes">Mes Groupes</Link>
            </li>
            <li>
              <Link to="/evenements">Mes Événements</Link>
            </li>
            <li>
              <Link to="/evenements/nouveau">Créer un événement</Link>
            </li>
          </ul>
        </nav>
      </aside>

      <header>
        <div>
          <span>
            Bienvenue,{' '}
            <strong>
              {utilisateur?.pseudo || utilisateur?.prenom || 'Utilisateur'}
            </strong>{' '}
            !
          </span>
          <button onClick={gererDeconnexion} type="button">
            Déconnexion
          </button>
        </div>
      </header>
    </>
  );
}
