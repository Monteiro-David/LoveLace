import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { appelerApi } from '../../api/client.js';

export function DetailEvenement() {
  const { id } = useParams();

  const [evenement, setEvenement] = useState(null);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    let ignorer = false;

    async function chargerEvenement() {
      setChargement(true);
      setErreur('');
      setEvenement(null);

      try {
        // utiliser le client API commun
        const donnees = await appelerApi(`/api/evenements/${id}`);

        if (!ignorer) {
          setEvenement(donnees);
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
    }

    chargerEvenement();

    // éviter les mises à jour avec une ancienne requête
    return () => {
      ignorer = true;
    };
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
      {/* afficher le nom du groupe */}
      <p>
        <strong>Groupe :</strong> {evenement.groupe_titre}
      </p>
      <p>
        <strong>Statut :</strong>{' '}
        {evenement.status_final ?? 'En attente de validation'}
      </p>
    </main>
  );
}
