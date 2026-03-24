# Ya Biso RDC - Super-App Congolaise

Application web moderne pour Ya Biso RDC, la première super-app congolaise dédiée à l'exploration, aux services et aux transactions locales.

## 🚀 Fonctionnalités

- **Page d'accueil** : Présentation de la plateforme avec hero section, catégories, témoignages
- **Explorer** : Découvrez tous les services disponibles par catégorie
- **Services** : Détails sur les fonctionnalités et avantages de Ya Biso
- **Partenaires** : Informations pour les établissements souhaitant rejoindre la plateforme
- **À propos** : Histoire, mission, vision et équipe de Ya Biso

## 🔍 SEO & Métadonnées

Le site est optimisé pour le référencement avec :

- **Métadonnées complètes** : Title, description, keywords pour chaque page
- **Open Graph** : Optimisé pour le partage sur Facebook, LinkedIn
- **Twitter Cards** : Cartes enrichies pour Twitter
- **Schema.org** : Données structurées JSON-LD pour les moteurs de recherche
- **Sitemap XML** : `/sitemap.xml` pour l'indexation
- **Robots.txt** : `/robots.txt` pour le contrôle des crawlers
- **PWA Ready** : Manifest pour installation en tant qu'app
- **Métadonnées géographiques** : Ciblage RDC/Kinshasa

### Fichiers SEO

- `index.html` : Métadonnées globales et Schema.org
- `public/sitemap.xml` : Plan du site
- `public/robots.txt` : Instructions pour les robots
- `public/site.webmanifest` : Configuration PWA
- `src/components/SEO.tsx` : Composant pour métadonnées dynamiques

## 🛠️ Technologies

- React 19
- TypeScript
- Vite
- React Router DOM
- React Helmet Async (SEO)
- Tailwind CSS v4
- Motion (Framer Motion)
- Lucide React (icônes)

## 📦 Installation

1. Installer les dépendances :
   ```bash
   npm install
   ```

2. Lancer le serveur de développement :
   ```bash
   npm run dev
   ```

3. Ouvrir http://localhost:3000 dans votre navigateur

## 🏗️ Structure du projet

```
src/
├── components/
│   ├── Header.tsx      # Navigation principale
│   ├── Footer.tsx      # Pied de page
│   └── SEO.tsx         # Composant SEO
├── pages/
│   ├── Home.tsx        # Page d'accueil
│   ├── Explorer.tsx    # Page explorer
│   ├── Services.tsx    # Page services
│   ├── Partenaires.tsx # Page partenaires
│   └── About.tsx       # Page à propos
├── constants.ts        # Constantes (catégories, villes, liens)
├── App.tsx            # Configuration du routing
└── main.tsx           # Point d'entrée

public/
├── sitemap.xml        # Plan du site
├── robots.txt         # Instructions robots
└── site.webmanifest   # Configuration PWA
```

## 🎨 Design

L'application utilise une palette de couleurs inspirée de la RDC :
- Orange Ya Biso : #FF8800
- Bleu Ya Biso : #003366
- Or Ya Biso : #FFCC00
- Vert Ya Biso : #339966

## 📝 Scripts disponibles

- `npm run dev` : Lance le serveur de développement
- `npm run build` : Compile l'application pour la production
- `npm run preview` : Prévisualise la version de production
- `npm run lint` : Vérifie les erreurs TypeScript

## 🌍 Déploiement

L'application peut être déployée sur n'importe quelle plateforme supportant les applications React (Vercel, Netlify, etc.)

### Avant le déploiement

1. Remplacer `https://yabiso-rdc.com` par votre domaine réel dans :
   - `index.html`
   - `public/sitemap.xml`
   - `public/robots.txt`
   - `src/components/SEO.tsx`

2. Ajouter les images réelles :
   - `/og-image.jpg` (1200x630px) pour Open Graph
   - `/twitter-image.jpg` (1200x600px) pour Twitter
   - `/icon-192x192.png` et `/icon-512x512.png` pour PWA
   - `/favicon-32x32.png` et `/favicon-16x16.png`
   - `/apple-touch-icon.png` (180x180px)

## 📊 Performance & SEO

- ✅ Métadonnées complètes sur toutes les pages
- ✅ Images optimisées avec lazy loading
- ✅ Code splitting avec React Router
- ✅ PWA ready avec manifest
- ✅ Sitemap XML pour indexation
- ✅ Schema.org pour rich snippets
- ✅ Open Graph pour réseaux sociaux
