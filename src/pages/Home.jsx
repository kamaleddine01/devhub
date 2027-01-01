import { Search, ArrowRight, BookOpen, PencilRuler, GraduationCap, CircleCheck, Mail, Clock, FileUp, Bug, Sparkles, Code2, Smartphone } from 'lucide-react';
import { to } from '../lib/router.js';
import NEWS from '../data/news.js';
import { RESOURCES } from '../data/resources.js';
import { href as hrefOf } from '../lib/router.js';
import Icon from '../components/ui/Icon.jsx';
import { formatLong } from '../lib/dates.js';

// Bandeau « Nouveautés » : les 4 derniers ajouts
function NewsStrip() {
  const items = NEWS.slice(0, 4).map((n) => {
    const doc = n.doc && RESOURCES.find((r) => r.subject === n.doc.subject && r.title === n.doc.title);
    return { ...n, url: doc ? hrefOf.doc(doc.id) : to(n.link || '#accueil') };
  });
  return (
    <section className="news" aria-labelledby="titre-nouveautes">
      <div className="container">
        <div className="news-head"><h2 id="titre-nouveautes"><Sparkles />Nouveautés</h2><span className="tiny faint">Mis à jour le {formatLong(NEWS[0].date)}</span></div>
        <div className="news-grid">
          {items.map((n) => (
            <a key={n.title} href={n.url} className="news-item">
              <span className="news-icon"><Icon name={n.icon} /></span>
              <span><small>{formatLong(n.date)}</small><b>{n.title}</b><span>{n.text}</span></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
import { CATEGORIES, SUBJECTS } from '../data/subjects.js';
import { TOTALS } from '../data/resources.js';
import { QUIZ_BANK } from '../data/quizzes.js';
import HeroArt from '../components/home/HeroArt.jsx';
import CategoryBlock from '../components/home/CategoryBlock.jsx';
import ContactForm from '../components/contact/ContactForm.jsx';

export function ContactAside() {
  return (
    <div className="contact-aside">
      <p className="muted" style={{ fontSize: 17 }}>Une question, une suggestion ou un document à partager ? Écrivez-moi, je lis chaque message.</p>
      <ul className="contact-list">
        <li><span className="tile" style={{ '--c': '#2f4bdb', '--s': '42px' }}><FileUp /></span><div><b>Proposer un document</b><small>Cours, exercices, sujets d’EFM ou corrigés à ajouter.</small></div></li>
        <li><span className="tile" style={{ '--c': '#d1453b', '--s': '42px' }}><Bug /></span><div><b>Signaler une erreur</b><small>Une coquille dans un cours ou une correction ? Indiquez la page.</small></div></li>
        <li><span className="tile" style={{ '--c': '#0e9384', '--s': '42px' }}><Mail /></span><div><b>Poser une question</b><small>Sur le site, son contenu ou une future fonctionnalité.</small></div></li>
      </ul>
      <p className="tiny faint row" style={{ gap: 6 }}><Clock width={14} height={14} />Réponse par e-mail, généralement sous quelques jours.</p>
    </div>
  );
}

export default function Home({ onSearch }) {
  return (
    <div className="page">
      {/* 1. Héros */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="hero-pill"><span className="dot-live" />Centre de ressources · Développement Digital</span>
            <h1>Tous vos cours, exercices et examens, <span className="hl">au même endroit.</span></h1>
            <p className="hero-lead">DEVHUB rassemble les ressources des {SUBJECTS.length} matières du Développement Digital : cours et documentations, applications corrigées, EFM et examens blancs.</p>
            <button className="hero-search" onClick={onSearch}>
              <Search /><span>Rechercher une matière, un chapitre, un exercice…</span><span className="kbd hide-sm">Ctrl K</span>
            </button>
            <div className="row wrap" style={{ gap: 12 }}>
              <button className="btn btn-primary btn-lg" onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}>Explorer les matières <ArrowRight /></button>
              <a href={to('#a-propos')} className="btn btn-lg">Découvrir le projet</a>
            </div>
            <dl className="hero-stats">
              <div><dt>Matières</dt><dd>{SUBJECTS.length}</dd></div>
              <div><dt>Leçons à lire en ligne</dt><dd>{TOTALS.readable}</dd></div>
              <div><dt>Exercices</dt><dd>{TOTALS.exercices}</dd></div>
              <div><dt>Examens blancs interactifs</dt><dd>{Object.keys(QUIZ_BANK).length}</dd></div>
            </dl>
          </div>
          <div className="hero-visual"><HeroArt /></div>
        </div>
      </section>

      {/* 2–3. Présentation */}
      <NewsStrip />

      <section className="section intro">
        <div className="container intro-grid">
          <div>
            <span className="kicker">Présentation</span>
            <h2>Une bibliothèque rangée comme un bon classeur de cours</h2>
          </div>
          <div className="intro-text">
            <p>Fini les PDF éparpillés dans les groupes et les clés USB. Chaque matière de la filière dispose de sa page, organisée de la même façon : on sait toujours où chercher.</p>
            <ul className="checks">
              <li><CircleCheck />Les cours rangés par chapitre, avec définitions et exemples commentés</li>
              <li><CircleCheck />Des exercices du plus simple au plus avancé, avec corrections détaillées</li>
              <li><CircleCheck />Les EFM, examens régionaux et examens blancs, classés par année</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4–5. Les trois catégories */}
      <section className="section section-soft" id="categories" aria-labelledby="titre-categories">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="kicker">Les matières</span>
              <h2 id="titre-categories">Trois catégories, {SUBJECTS.length} matières</h2>
              <p>Choisissez une catégorie, puis une matière : vous accédez à ses cours, à ses exercices et à ses examens.</p>
            </div>
            <nav className="cat-jump" aria-label="Aller à une catégorie">
              {CATEGORIES.map((c) => <a key={c.id} href={'#categorie-' + c.id} onClick={(e) => { e.preventDefault(); document.getElementById('categorie-' + c.id)?.scrollIntoView({ behavior: 'smooth' }); }} style={{ '--c': c.color }}><span className="dot" />{c.title}</a>)}
            </nav>
          </div>
          <div className="cat-list">{CATEGORIES.map((c) => <CategoryBlock key={c.id} category={c} />)}</div>
        </div>
      </section>

      {/* 6. Ce que vous trouverez */}
      <section className="section" aria-labelledby="titre-contenu">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="kicker">Sur la plateforme</span>
              <h2 id="titre-contenu">Ce que vous trouverez dans chaque matière</h2>
              <p>Trois sections, toujours dans le même ordre : apprendre, pratiquer, se préparer.</p>
            </div>
          </div>
          <div className="pillars">
            <article className="pillar" style={{ '--c': '#2f4bdb' }}>
              <span className="pillar-step">Apprendre</span>
              <span className="tile tile-solid" style={{ '--s': '52px' }}><BookOpen /></span>
              <h3>Cours & Documentations</h3>
              <p className="muted">Leçons lisibles directement sur le site, supports PDF, documents des formateurs, fiches résumés et définitions clés.</p>
              <div className="pillar-lines" aria-hidden="true"><i /><i /><i style={{ width: '55%' }} /></div>
            </article>
            <article className="pillar" style={{ '--c': '#0e9384' }}>
              <span className="pillar-step">Pratiquer</span>
              <span className="tile tile-solid" style={{ '--s': '52px' }}><PencilRuler /></span>
              <h3>Applications & Exercices</h3>
              <p className="muted">Exercices d’application, travaux pratiques et problèmes classés par chapitre et par niveau, avec indices et corrections.</p>
              <div className="pillar-levels" aria-hidden="true"><span>Débutant</span><span>Intermédiaire</span><span>Avancé</span></div>
            </article>
            <article className="pillar" style={{ '--c': '#c2418f' }}>
              <span className="pillar-step">Se préparer</span>
              <span className="tile tile-solid" style={{ '--s': '52px' }}><GraduationCap /></span>
              <h3>Examens & EFM</h3>
              <p className="muted">EFM, examens régionaux, anciens sujets et examens blancs interactifs chronométrés, corrigés question par question.</p>
              <div className="pillar-score" aria-hidden="true"><b>16,5</b><span>/20</span></div>
            </article>
          </div>
          <div className="mini-features">
            <div><Sparkles /><span><b>Examens blancs interactifs</b> Des QCM chronométrés pour {Object.keys(QUIZ_BANK).length} matières, avec explications.</span></div>
            <div><Code2 /><span><b>Éditeur HTML/CSS/JS</b> Testez votre HTML, CSS et JavaScript sans rien installer. <a className="link" href={to('#editeur')}>Ouvrir</a></span></div>
            <div><Smartphone /><span><b>Sur tous les écrans</b> Révisez depuis votre téléphone, votre tablette ou un ordinateur.</span></div>
          </div>
        </div>
      </section>

      {/* 7. Contact */}
      <section className="section section-soft" id="contact-accueil" aria-labelledby="titre-contact">
        <div className="container contact-grid">
          <div>
            <span className="kicker">Contact</span>
            <h2 id="titre-contact">Une question ou un document à partager ?</h2>
            <ContactAside />
          </div>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
