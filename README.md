# Site Quantum Vibe Consulting

Site statique en quatre langues (français, anglais, espagnol, arabe), sans traceur.

- **Adresse e-mail affichée** : une seule ligne à modifier, dans `contact.js`.
- Les textes sont dans `source/content/`, un fichier par langue. Les réalisations (page et accueil) sont dans `source/content/realisations.js` : un bloc par projet, une image dans `assets/projets/`. Les offres et leurs prix sont dans `source/content/offres.js`. La page « Formation IA » est dans `source/content/formation-ia.js`, les textes des scènes 3D dans `source/content/scenes.js`. La mise en page est dans `source/site.css`, les interactions dans `source/site.js`.
- Reconstruire les pages : `cd source && OUT=.. node build.js` (Node.js, sans dépendance), puis publier. `contact.js` n'est jamais écrasé.
- Changer d'adresse web : `BASE=https://exemple.fr/ OUT=.. node build.js`.
- `_headers` contient des réglages de sécurité lus par Cloudflare Pages. GitHub Pages les ignore.
