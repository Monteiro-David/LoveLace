
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "./groupe_detail.css";
import PopupMembres from "../../components/groupe/PopupMembres.jsx";

const GroupeDetail = ({ nomGroupe }) => {
  const { id } = useParams();

  const [afficherPopup, setAfficherPopup] = useState(false);
  const [groupe, setGroupe] = useState(null);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    const recupererGroupe = async () => {
      try {
        const reponse = await fetch(`/api/groupe/${id}`, {
          credentials: "include",
        });

        const donnees = await reponse.json();

        if (!reponse.ok) {
          throw new Error(donnees.message || "Erreur de récupération");
        }

        setGroupe(donnees.data);
      } catch (error) {
        setErreur(error.message);
      }
    };

    recupererGroupe();
  }, [id]);

  return (
    <main className="page-groupe-detail">

      {erreur && <p className="groupe-erreur">{erreur}</p>}

      <section className="groupe-resume">
        <div className="groupe-icone">👥</div>

        <div className="groupe-informations">
          <h1>{groupe?.titre || nomGroupe || "Mon groupe"}</h1>
          <p>Un espace pour partager des moments ensemble !</p>

          <span className="groupe-nombre-membres">
            👥 {groupe?.nombre_membres ?? "..."} membres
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
            <p className="evenements-vides">
              Aucun événement pour le moment.
            </p>
          </div>
        </section>

        <section className="groupe-carte groupe-membres">
          <div className="groupe-carte-entete">
            <h2>Les membres</h2>
          </div>

          <div className="membres-apercu">
            <span className="membres-icone">👥</span>
            <p>
              Retrouvez les personnes qui font partie de ce groupe.
            </p>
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

      {afficherPopup && (
        <PopupMembres
          fermer={() => setAfficherPopup(false)}
        />
      )}

    </main>
  );
};

export default GroupeDetail;
