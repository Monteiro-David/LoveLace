import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Connexion from './pages/connexion/connexion.jsx';
import Inscription from './pages/inscription/inscription.jsx';
import { RouteProteger } from './components/RouteProteger.jsx';
import { LayoutPrincipal } from './components/LayoutPrincipal.jsx';
import { TableauDeBord } from './pages/tableau_de_bord/TableauDeBord.jsx';
import GroupeDetail from './pages/groupe_detail/groupe_detail.jsx';
import PopCreerGroupe from './components/groupe/PopCreerGroupe.jsx';
import { CreationEvenement } from './pages/evenements/CreationEvenement.jsx';
import { DetailEvenement } from './pages/evenements/DetailEvenement.jsx';

function App() {
  const [afficherPopup, setAfficherPopup] = useState(false);
  const [actualiserGroupes, setActualiserGroupes] = useState(null);

  const ouvrirCreationGroupe = (rafraichirDonnees) => {
    setActualiserGroupes(() => rafraichirDonnees);
    setAfficherPopup(true);
  };

  const fermerPopup = () => {
    setAfficherPopup(false);
    setActualiserGroupes(null);
  };

  return (
    <Routes>
      <Route path="/" element={<Connexion />} />
      <Route path="/inscription" element={<Inscription />} />

      <Route
        path="/tableau-de-bord"
        element={
          <RouteProteger>
            <LayoutPrincipal>
              <TableauDeBord onOuvrirCreationGroupe={ouvrirCreationGroupe} />

              {afficherPopup && (
                <PopCreerGroupe
                  fermer={fermerPopup}
                  apresCreation={actualiserGroupes}
                />
              )}
            </LayoutPrincipal>
          </RouteProteger>
        }
      />

      <Route
        path="/groupe/:id"
        element={
          <RouteProteger>
            <LayoutPrincipal>
              <GroupeDetail />
            </LayoutPrincipal>
          </RouteProteger>
        }
      />

      <Route
        path="/evenements/nouveau"
        element={
          <RouteProteger>
            <LayoutPrincipal>
              <CreationEvenement />
            </LayoutPrincipal>
          </RouteProteger>
        }
      />

      <Route
        path="/evenements/:id"
        element={
          <RouteProteger>
            <LayoutPrincipal>
              <DetailEvenement />
            </LayoutPrincipal>
          </RouteProteger>
        }
      />
    </Routes>
  );
}

export default App;
