import { Routes, Route } from 'react-router-dom';
import Connexion from './pages/connexion/connexion.jsx';
import Inscription from './pages/inscription/inscription.jsx';
import { RouteProteger } from './components/RouteProteger.jsx';
import { LayoutPrincipal } from './components/LayoutPrincipal.jsx';
import { TableauDeBord } from './pages/tableau_de_bord/TableauDeBord.jsx';
import { CreationEvenement } from './pages/evenements/CreationEvenement.jsx';
import { DetailEvenement } from './pages/evenements/DetailEvenement.jsx';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Connexion />} />
      <Route path="/inscription" element={<Inscription />} />

      <Route
        path="/tableau-de-bord"
        element={
          <RouteProteger>
            <LayoutPrincipal>
              <TableauDeBord />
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
