import { CATEGORIES, subjectsOf } from '../../data/subjects.js';
import { href, to } from '../../lib/router.js';
import Logo from './Logo.jsx';

export default function Footer() {
  const [c1, c2, c3] = CATEGORIES;
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Logo />
            <p>Le centre de ressources des stagiaires en Développement Digital : cours, exercices corrigés et examens, organisés par matière.</p>
          </div>
          <div>
            <h4>{c1.title}</h4>
            <ul>{subjectsOf(c1.id).map((s) => <li key={s.slug}><a href={href.subject(s.slug)}>{s.name}</a></li>)}</ul>
          </div>
          <div>
            <h4>{c2.title}</h4>
            <ul>{subjectsOf(c2.id).map((s) => <li key={s.slug}><a href={href.subject(s.slug)}>{s.name}</a></li>)}</ul>
            <h4 style={{ marginTop: 24 }}>{c3.title}</h4>
            <ul>{subjectsOf(c3.id).map((s) => <li key={s.slug}><a href={href.subject(s.slug)}>{s.name}</a></li>)}</ul>
          </div>
          <div>
            <h4>Plateforme</h4>
            <ul>
              <li><a href={to('#accueil')}>Accueil</a></li>
              <li><a href={to('#matieres')}>Toutes les matières</a></li>
              <li><a href={to('#editeur')}>Éditeur HTML/CSS/JS</a></li>
              <li><a href={to('#a-propos')}>À propos</a></li>
              <li><a href={to('#contact')}>Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} DEVHUB — projet étudiant indépendant.</span>
          <span>DEVHUB n’est pas un site officiel de l’OFPPT.</span>
        </div>
      </div>
    </footer>
  );
}
