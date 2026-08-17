# Portfolio — Lovasoa Mariette

Portfolio personnel React + Vite pour une développeuse Full-Stack.

## Lancer le projet

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:5173

## Build de production

```bash
npm run build
```

Le résultat est généré dans `dist/`, prêt à être déployé (Vercel, Netlify, GitHub Pages...).

## À personnaliser avant publication

- **Photo** : dans `src/components/Hero.jsx`, remplacer le bloc `hero__portrait-placeholder`
  (les initiales "LM") par une vraie balise `<img src="/photo.jpg" alt="Lovasoa Mariette" />`
  et déposer la photo dans `public/photo.jpg`.
- **CV** : déposer le fichier PDF dans `public/cv-lovasoa-mariette.pdf` (le bouton "Télécharger
  mon CV" dans la navbar pointe déjà vers ce chemin).
- **Liens** : dans `src/components/Projects.jsx`, `Contact.jsx` et `Footer.jsx`, remplacer
  `https://github.com/lovasoa` et le lien LinkedIn par tes vraies URLs, et les `demoUrl: '#'`
  par les liens réels vers tes projets déployés (ou leur dépôt GitHub).
- **Formation** : dans `src/components/Education.jsx`, remplacer "Établissement à préciser" et
  les années par tes informations réelles.
- **Captures d'écran des projets** : la vignette de chaque carte projet est une icône générée ;
  tu peux la remplacer par une vraie capture d'écran dans `src/components/Projects.jsx`
  (remplacer `<Icon size={34} />` par une balise `<img>`).

## Structure

```
src/
  components/
    Navbar, Hero, About, Skills, Projects,
    Education, Goals, Contact, Footer
  index.css   → variables de design (couleurs, polices)
```

## Palette & typographie

- Fond sombre : `#0a0a14` — fond clair : `#faf8fc`
- Accent bleu-violet : `#6c4cf5` / `#8b6cff` — accent rose doux : `#f2b8c6`
- Titres : Space Grotesk — texte : Inter — code/mono : JetBrains Mono
