
import { useState } from "react";
import "./PopCreerGroupe.css";

const PopCreerGroupe = ({ fermer, apresCreation }) => {
  const [nomGroupe, setNomGroupe] = useState("");
  const [erreur, setErreur] = useState("");

  const creerGroupe = async (event) => {
    event.preventDefault();
    setErreur("");

    if (nomGroupe.trim() === "") {
      setErreur("Le nom du groupe est obligatoire.");
      return;
    }

    try {
      const reponse = await fetch("/api/groupe", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          titre: nomGroupe.trim(),
          description: "",
        }),
      });

      const donnees = await reponse.json();

      if (!reponse.ok) {
        throw new Error(donnees.message || "Impossible de créer le groupe.");
      }

      if (apresCreation) {
        await apresCreation();
      }

      fermer();
    } catch (erreur) {
      setErreur(erreur.message);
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

          <button type="submit">
            Créer le groupe
          </button>
        </form>
      </div>
    </div>
  );
};

export default PopCreerGroupe;
