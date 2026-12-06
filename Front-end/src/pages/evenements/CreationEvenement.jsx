import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function CreationEvenement() {
  const navigate = useNavigate();

  const [groupes, setGroupes] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');
  const [envoi, setEnvoi] = useState(false);

  const [formulaire, setFormulaire] = useState({
    titre: '',
    description: '',
    date: '',
    lieu: '',
    categorie: '',
    groupe_id: '',
  });

  useEffect(() => {
    async function chargerGroupes() {
      try {
        const reponse = await fetch('/api/groupe', {
          credentials: 'include',
        });

        const donnees = await reponse.json();

        if (!reponse.ok) {
          throw new Error(
            donnees.message || 'Impossible de charger les groupes.'
          );
        }

        setGroupes(donnees.data ?? []);
      } catch (error) {
        setErreur(error.message);
      } finally {
        setChargement(false);
      }
    }

    chargerGroupes();
  }, []);

  function gererChangement(event) {
    const { name, value } = event.target;

    setFormulaire((ancienFormulaire) => ({
      ...ancienFormulaire,
      [name]: value,
    }));
  }

  async function gererSoumission(event) {
    event.preventDefault();
    setErreur('');
    setEnvoi(true);

    try {
      const reponse = await fetch('/api/evenements', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formulaire,
          date: new Date(formulaire.date).toISOString(),
          groupe_id: Number(formulaire.groupe_id),
        }),
      });

      const evenement = await reponse.json();

      if (!reponse.ok) {
        throw new Error(
          evenement.message || 'Impossible de créer l’événement.'
        );
      }

      navigate(`/evenements/${evenement.id}`);
    } catch (error) {
      setErreur(error.message);
    } finally {
      setEnvoi(false);
    }
  }

  return (
    <main>
      <h1>Créer un événement</h1>

      {erreur && <p role="alert">{erreur}</p>}

      {chargement ? (
        <p>Chargement des groupes...</p>
      ) : (
        <form onSubmit={gererSoumission}>
          <div>
            <label htmlFor="titre">Titre</label>
            <input
              id="titre"
              name="titre"
              type="text"
              value={formulaire.titre}
              onChange={gererChangement}
              required
            />
          </div>

          <div>
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formulaire.description}
              onChange={gererChangement}
              required
            />
          </div>

          <div>
            <label htmlFor="date">Date et heure</label>
            <input
              id="date"
              name="date"
              type="datetime-local"
              value={formulaire.date}
              onChange={gererChangement}
              required
            />
          </div>

          <div>
            <label htmlFor="lieu">Lieu</label>
            <input
              id="lieu"
              name="lieu"
              type="text"
              value={formulaire.lieu}
              onChange={gererChangement}
              required
            />
          </div>

          <div>
            <label htmlFor="categorie">Catégorie</label>
            <input
              id="categorie"
              name="categorie"
              type="text"
              value={formulaire.categorie}
              onChange={gererChangement}
              required
            />
          </div>

          <div>
            <label htmlFor="groupe_id">Groupe</label>
            <select
              id="groupe_id"
              name="groupe_id"
              value={formulaire.groupe_id}
              onChange={gererChangement}
              required
            >
              <option value="">Choisir un groupe</option>
              {groupes.map((groupe) => (
                <option key={groupe.id} value={groupe.id}>
                  {groupe.titre}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" disabled={envoi || groupes.length === 0}>
            {envoi ? 'Création en cours...' : 'Créer l’événement'}
          </button>
        </form>
      )}
    </main>
  );
}

export default CreationEvenement;
