import { useState } from 'react';
import './PopCreerGroupe.css';
import { appelerApi } from '../../api/client.js';

const PopCreerGroupe = ({ fermer, apresCreation }) => {
  const [nomGroupe, setNomGroupe] = useState('');
  const [erreur, setErreur] = useState('');
  const [envoiEnCours, setEnvoiEnCours] = useState(false);

  const creerGroupe = async (event) => {
    event.preventDefault();
    if (envoiEnCours) return;
    setErreur('');

    if (nomGroupe.trim() === '') {
      setErreur('Le nom du groupe est obligatoire.');
      return;
    }

    setEnvoiEnCours(true);

    try {
      await appelerApi('/api/groupe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          titre: nomGroupe.trim(),
          description: '',
        }),
      });

      if (apresCreation) {
        await apresCreation();
      }

      fermer();
    } catch (erreur) {
      setErreur(erreur.message);
    } finally {
      setEnvoiEnCours(false);
    }
  };

  return (
    <div className="pop-creer-groupe">
      <div className="pop-creer-groupe-contenu">
        <button
          type="button"
          className="fermer-popup"
          onClick={fermer}
          aria-label="Fermer la fenêtre"
        >
          ✕
        </button>

        <h2>Créer un groupe</h2>

        <form onSubmit={creerGroupe}>
          <label htmlFor="nom-groupe">Nom du groupe</label>

          <input
            type="text"
            id="nom-groupe"
            placeholder="Ex : Les cacahuètes"
            value={nomGroupe}
            onChange={(event) => setNomGroupe(event.target.value)}
          />

          {erreur && <p role="alert">{erreur}</p>}

          <button type="submit" disabled={envoiEnCours}>
            {envoiEnCours ? 'Création…' : 'Créer le groupe'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PopCreerGroupe;
