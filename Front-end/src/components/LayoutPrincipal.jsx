import { NavigationEtPanneauLateral } from './NavSideBarre.jsx';

export function LayoutPrincipal({ children }) {
  return (
    <div className="app-layout">
      <NavigationEtPanneauLateral />
      <div className="app-contenu">{children}</div>
    </div>
  );
}

export default LayoutPrincipal;
