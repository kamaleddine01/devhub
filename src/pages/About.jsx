import { BookOpen, PencilRuler, GraduationCap, Target, Users, ShieldCheck, ArrowRight, Upload } from 'lucide-react';
import { to } from '../lib/router.js';
import { CATEGORIES, SUBJECTS, subjectsOf } from '../data/subjects.js';
import { TOTALS } from '../data/resources.js';
import Breadcrumbs from '../components/layout/Breadcrumbs.jsx';

export default function About() {
  return (
    <div className="page">
      <header className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Accueil', href: '#accueil' }, { label: 'À propos' }]} />
          <h1>À propos de DEVHUB</h1>
          <p className="page-hero-lead">Un projet étudiant né d’un constat simple : les supports de cours existent, mais ils sont dispersés. DEVHUB les rassemble et les organise.</p>
        </div>
      </header>

      <section className="section">
        <div className="container about-grid">
          <div className="about-block">
            <span className="tile" style={{ '--c': '#2f4bdb', '--s': '48px' }}><Target /></span>
            <h2>La mission</h2>
            <p>Donner aux stagiaires en Développement Digital un seul endroit où trouver tout ce qu’il faut pour apprendre, pratiquer, réviser et préparer les examens.</p>
          </div>
          <div className="about-block">
            <span className="tile" style={{ '--c': '#0e9384', '--s': '48px' }}><Users /></span>
            <h2>Pour qui ?</h2>
            <p>Pour les stagiaires de la filière, de la première à la deuxième année, et pour toute personne qui apprend la programmation en français.</p>
          </div>
          <div className="about-block">
            <span className="tile" style={{ '--c': '#d9731a', '--s': '48px' }}><ShieldCheck /></span>
            <h2>Transparence</h2>
            <p>Une ressource qui n’a pas encore été déposée est toujours signalée « à venir ». DEVHUB n’affiche jamais un lien de téléchargement qui n’existe pas.</p>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-head"><div><span className="kicker">Organisation</span><h2>Comment le contenu est rangé</h2><p>{SUBJECTS.length} matières réparties en trois catégories. Chaque matière contient les trois mêmes sections.</p></div></div>
          <div className="org">
            <div className="org-cats">
              {CATEGORIES.map((c) => (
                <div key={c.id} className="org-cat" style={{ '--c': c.color }}>
                  <b>{c.title}</b>
                  <span>{subjectsOf(c.id).map((s) => s.name).join(' · ')}</span>
                </div>
              ))}
            </div>
            <div className="org-arrow" aria-hidden="true"><ArrowRight /></div>
            <div className="org-sections">
              <div><BookOpen /><b>Cours & Documentations</b><span>{TOTALS.cours} ressources</span></div>
              <div><PencilRuler /><b>Applications & Exercices</b><span>{TOTALS.exercices} exercices, dont {TOTALS.corrected} corrigés</span></div>
              <div><GraduationCap /><b>Examens & EFM</b><span>{TOTALS.examens} examens et sujets</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container contrib">
          <div>
            <span className="kicker">Contribuer</span>
            <h2>Vous avez un cours, un exercice ou un sujet d’EFM ?</h2>
            <p className="muted" style={{ marginTop: 12, fontSize: 17 }}>La bibliothèque grandit grâce aux documents partagés par les stagiaires et les formateurs. Envoyez-les via le formulaire de contact en précisant la matière et le chapitre.</p>
          </div>
          <a className="btn btn-primary btn-lg" href={to('#contact')}><Upload />Proposer un document</a>
        </div>
        <div className="container">
          <p className="disclaimer">DEVHUB est un projet indépendant réalisé par un stagiaire. Il n’est ni édité ni validé par l’OFPPT. Les programmes et intitulés de chapitres sont donnés à titre indicatif et peuvent varier d’un établissement à l’autre.</p>
        </div>
      </section>
    </div>
  );
}
