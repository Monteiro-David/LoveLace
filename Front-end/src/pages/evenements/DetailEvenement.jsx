import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

export function DetailEvenement() {
  const { id } = useParams();

  const [evenement, setEvenement] = useState(null);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    async function chargerEvenement() {
      try {
        const reponse = await fetch(`/api/evenements/${id}`, {
          credentials: 'include',
        });

        const donnees = await reponse.json();

        if (!reponse.ok) {
          throw new Error(
            donnees.message || "Impossible de charger l'événement."
          );
        }

        setEvenement(donnees);
      } catch (error) {
        setErreur(error.message);
      } finally {
        setChargement(false);
      }
    }

    chargerEvenement();
  }, [id]);

  if (chargement) {
    return <p>Chargement de l'événement...</p>;
  }

  if (erreur) {
    return (
      <main>
        <p role="alert">{erreur}</p>
        <Link to="/tableau-de-bord">Retour au tableau de bord</Link>
      </main>
    );
  }

  if (!evenement) {
    return <p>Événement introuvable.</p>;
  }

  const dateEvenement = new Date(evenement.date);

  return (
    <main>
      <Link to="/tableau-de-bord">Retour au tableau de bord</Link>

      <h1>{evenement.titre}</h1>

      <p>
        <strong>Description :</strong> {evenement.description}
      </p>

      <p>
        <strong>Date :</strong> {dateEvenement.toLocaleString('fr-FR')}
      </p>

      <p>
        <strong>Lieu :</strong> {evenement.lieu}
      </p>

      <p>
        <strong>Catégorie :</strong> {evenement.categorie}
      </p>

      <p>
        <strong>Groupe :</strong> {evenement.groupe_id}
      </p>

      <p>
        <strong>Statut :</strong> {evenement.status_final}
      </p>
    </main>
  );
}

export default DetailEvenement;
