// Modèles proposés dans l'éditeur en ligne (HTML / CSS / JavaScript).

export const PLAYGROUND_TEMPLATES = [
  {
    id: 'carte',
    name: 'Carte de profil',
    html: '<div class="carte">\n  <div class="avatar">SA</div>\n  <h2>Sara El Amrani</h2>\n  <p>Stagiaire · Développement Digital</p>\n  <button id="suivre">Suivre</button>\n</div>',
    css: 'body {\n  margin: 0;\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n  background: #0f0f14;\n  font-family: system-ui, sans-serif;\n}\n.carte {\n  width: 260px;\n  padding: 28px;\n  text-align: center;\n  background: #18181f;\n  border: 1px solid #2a2a35;\n  border-radius: 16px;\n  color: #eee;\n}\n.avatar {\n  width: 64px; height: 64px;\n  margin: 0 auto 12px;\n  display: grid; place-items: center;\n  border-radius: 50%;\n  background: linear-gradient(135deg, #7c5cff, #3b82f6);\n  font-weight: 700;\n}\np { color: #9a9aa8; font-size: 14px; }\nbutton {\n  padding: 10px 20px;\n  border: 0; border-radius: 8px;\n  background: #7c5cff; color: white;\n  cursor: pointer;\n}\nbutton.ok { background: #22c55e; }',
    js: 'const btn = document.querySelector("#suivre");\nbtn.addEventListener("click", () => {\n  btn.classList.toggle("ok");\n  btn.textContent = btn.classList.contains("ok") ? "Suivi ✓" : "Suivre";\n  console.log("Bouton cliqué :", btn.textContent);\n});',
  },
  {
    id: 'flex',
    name: 'Navigation Flexbox',
    html: '<nav>\n  <strong>DEVHUB</strong>\n  <ul>\n    <li><a href="#">Cours</a></li>\n    <li><a href="#">Exercices</a></li>\n    <li><a href="#">QCM</a></li>\n  </ul>\n  <button>Connexion</button>\n</nav>',
    css: 'body { margin: 0; font-family: system-ui, sans-serif; }\nnav {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 12px;\n  padding: 16px 24px;\n  background: #111;\n  color: white;\n}\nul { display: flex; gap: 20px; list-style: none; margin: 0; padding: 0; }\na { color: #c4b5fd; text-decoration: none; }\nbutton { padding: 8px 14px; border-radius: 8px; border: 1px solid #444; background: none; color: white; }',
    js: '',
  },
  {
    id: 'grid',
    name: 'Grille responsive',
    html: '<main class="grille">\n  <article>HTML</article>\n  <article>CSS</article>\n  <article>JavaScript</article>\n  <article>Python</article>\n  <article>SQL</article>\n  <article>POO</article>\n</main>',
    css: 'body { margin: 0; padding: 24px; font-family: system-ui; background: #fafafa; }\n.grille {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));\n  gap: 12px;\n}\narticle {\n  padding: 32px 16px;\n  text-align: center;\n  border-radius: 12px;\n  background: white;\n  box-shadow: 0 1px 3px rgba(0,0,0,.1);\n  font-weight: 600;\n}',
    js: '',
  },
  {
    id: 'vide',
    name: 'Page vierge',
    html: '<h1>Bonjour !</h1>\n<p>Écrivez votre HTML ici.</p>',
    css: 'body { font-family: system-ui, sans-serif; padding: 24px; }',
    js: '',
  },
];
