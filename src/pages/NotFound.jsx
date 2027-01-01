import { Compass } from 'lucide-react';
import { to } from '../lib/router.js';
import { EmptyState } from '../components/ui/index.jsx';

export default function NotFound() {
  return (
    <div className="page">
      <div className="container" style={{ padding: '80px clamp(18px, 4vw, 40px)' }}>
        <EmptyState icon={Compass} title="Page introuvable"
          actions={<><a className="btn btn-primary" href={to('#accueil')}>Retour à l’accueil</a><a className="btn" href={to('#matieres')}>Voir les matières</a></>}>
          Cette adresse ne correspond à aucune page de DEVHUB. Utilisez la recherche (Ctrl K) pour retrouver un contenu.
        </EmptyState>
      </div>
    </div>
  );
}
