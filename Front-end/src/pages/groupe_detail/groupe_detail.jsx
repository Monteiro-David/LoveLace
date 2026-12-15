import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './groupe_detail.css';
import PopupMembres from '../../components/groupe/PopupMembres.jsx';
import { appelerApi } from '../../api/client.js';

const GroupeDetail = () => {
  const { id } = useParams();

  const [afficherPopup, setAfficherPopup] = useState(false);
  const [groupe, setGroupe] = useState(null);
  const [erreur, setErreur] = useState('');
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    let ignorer = false;

    const recupererGroupe = async () => {
      setChargement(true);
      setErreur('');

      try {
        const donnees = await appelerApi(`/api/groupe/${id}`);

        if (!ignorer) {
          setGroupe(donnees.data);
        }
      } catch (error) {
        if (!ignorer) {
          setErreur(error.message);
        }
      } finally {
        if (!ignorer) {
          setChargement(false);
        }
      }
    };

    recupererGroupe();

    return () => {
      ignorer = true;
    };
  }, [id]);

  if (chargement) {
    return (
      <main className="page-groupe-detail">
        <p>Chargement du groupe...</p>
      </main>
    );
  }

  if (erreur) {
    return (
      <main className="page-groupe-detail">
        <p className="groupe-erreur" role="alert">
          {erreur}
        </p>
        <Link to="/tableau-de-bord">Retour au tableau de bord</Link>
      </main>
    );
  }

  return (
    <main className="page-groupe-detail">
      <section className="groupe-resume">
        <div className="groupe-icone">👥</div>

        <div className="groupe-informations">
          <h1>{groupe?.titre || 'Mon groupe'}</h1>
          <p>Un espace pour partager des moments ensemble !</p>

          <span className="groupe-nombre-membres">
            👥 {groupe?.nombre_membres ?? '...'} membres
          </span>
        </div>

        <div className="groupe-actions">
          <button type="button" className="bouton-evenement">
            + Créer un événement
          </button>

          <button type="button" className="bouton-invitation">
            + Inviter des personnes
          </button>
        </div>
      </section>

      <div className="groupe-contenu">
        <section className="groupe-carte groupe-evenements">
          <div className="groupe-carte-entete">
            <h2>Les événements</h2>
          </div>

          <div className="evenements-liste">
            <p className="evenements-vides">Aucun événement pour le moment.</p>
          </div>
        </section>

        <section className="groupe-carte groupe-membres">
          <div className="groupe-carte-entete">
            <h2>Les membres</h2>
          </div>

          <div className="membres-apercu">
            <span className="membres-icone">👥</span>
            <p>Retrouvez les personnes qui font partie de ce groupe.</p>
          </div>

          <button
            type="button"
            className="bouton-membres"
            onClick={() => setAfficherPopup(true)}
          >
            Voir les membres
          </button>
        </section>
      </div>

      {afficherPopup && <PopupMembres fermer={() => setAfficherPopup(false)} />}
    </main>
  );
};

export default GroupeDetail;
