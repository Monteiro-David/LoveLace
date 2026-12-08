import "./PopupMembre.css";

const PopupMembres = ({ fermer, membres = [] }) => {
  return (
    <div className="popup-membres-overlay">
      <div className="popup-membres-contenu">

        <button
          type="button"
          className="popup-membres-fermer"
          onClick={fermer}
          aria-label="Fermer"
        >
          ✕
        </button>

        <h2>Les membres du groupe</h2>

        {membres.length === 0 ? (
          <p>Aucun membre à afficher.</p>
        ) : (
          <ul>
            {membres.map((membre) => (
              <li key={membre.id}>
                {membre.prenom} {membre.nom}
              </li>
            ))}
          </ul>
        )}

      </div>
    </div>
  );
};

export default PopupMembres;
