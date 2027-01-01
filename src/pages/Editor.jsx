import Breadcrumbs from '../components/layout/Breadcrumbs.jsx';
import Playground from '../components/tools/Playground.jsx';
import PyRunner from '../components/tools/PyRunner.jsx';

export default function Editor() {
  return (
    <div className="page">
      <header className="page-hero page-hero-compact">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Accueil', href: '#accueil' }, { label: 'Matières', href: '#matieres' }, { label: 'HTML / CSS / Bootstrap', href: '#matiere-html-css' }, { label: 'Éditeur HTML/CSS/JS' }]} />
          <h1>Éditeur HTML/CSS/JS</h1>
          <p className="page-hero-lead">Écrivez du HTML, du CSS et du JavaScript et voyez le résultat en direct, ou exécutez du Python plus bas. Votre code HTML/CSS/JS est conservé dans ce navigateur.</p>
        </div>
      </header>
      <section className="container" style={{ padding: '28px clamp(18px, 4vw, 40px) 80px' }}>
        <Playground />
        <h2 id="python" style={{ marginTop: 48, fontSize: 26 }}>Python</h2>
        <p className="muted" style={{ margin: '6px 0 16px' }}>Exécutez du Python directement dans le navigateur, sans rien installer. Si votre programme utilise <code>input()</code>, écrivez les saisies à l’avance, une par ligne.</p>
        <PyRunner standalone code={'nom = input("Votre nom : ")\nnotes = [12, 15, 9, 17]\nmoyenne = sum(notes) / len(notes)\nprint(f"Bonjour {nom}, votre moyenne est {moyenne:.2f}")\n\nfor n in notes:\n    print(n, "✓" if n >= 10 else "✗")'} />
      </section>
    </div>
  );
}
