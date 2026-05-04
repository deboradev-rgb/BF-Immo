# Bluefin-Immo - Système Complet de Marketplace Immobilière Béninoise

Bluefin-Immo est une plateforme digitale complète de réservation d'hébergements et d'expériences touristiques au Bénin, inspirée d'Airbnb mais adaptée au marché local africain.

## 🏗️ Architecture Système

### Frontend (React + Vite)
- **Framework**: React 18 avec TypeScript
- **Routing**: React Router v6 avec structure de routes imbriquées
- **Styling**: Tailwind CSS avec thème personnalisé Bluefin-Immo
- **UI Components**: Shadcn/ui pour composants réutilisables
- **Icons**: Lucide React
- **Build Tool**: Vite pour développement rapide et production optimisée

### Structure de l'Application
```
src/
├── app/
│   ├── components/          # Composants réutilisables
│   │   ├── Layout.tsx       # Layout principal avec navigation
│   │   ├── HostLayout.tsx   # Layout espace hôte
│   │   └── ui/              # Composants UI (shadcn/ui)
│   ├── pages/               # Pages de l'application
│   │   ├── Home.tsx         # Page d'accueil
│   │   ├── Search.tsx       # Recherche de logements
│   │   ├── PropertyDetail.tsx # Détail d'annonce
│   │   ├── Booking.tsx      # Tunnel de réservation
│   │   ├── Login.tsx        # Connexion avec redirection
│   │   ├── Profile.tsx      # Profil utilisateur
│   │   ├── HostDashboard.tsx # Tableau de bord hôte
│   │   ├── Experience.tsx   # Expériences locales
│   │   ├── Service.tsx      # Services aux voyageurs
│   │   └── ...              # Autres pages
│   └── routes.tsx           # Configuration des routes
├── public/                  # Assets statiques (images JPG)
└── styles/                  # Styles globaux et thèmes
```

## 🎯 Fonctionnalités Implémentées

### ✅ Pages et Routes Principales
- **Page d'accueil** (`/`): Hero section, recherche, catégories, destinations populaires
- **Recherche** (`/s/logements`): Filtres avancés, résultats avec cartes
- **Détail annonce** (`/annonce/:id`): Galerie photos, description, équipements, réservation
- **Tunnel de réservation** (`/reserver/:id`): Formulaire multi-étapes avec paiement
- **Confirmation** (`/reserver/confirmation/:id`): Récapitulatif avec QR code
- **Espace utilisateur** (`/mon-compte`): Profil, réservations, favoris, messages
- **Espace hôte** (`/hote/*`): Tableau de bord, annonces, calendrier, réservations

### ✅ Authentification et Comptes
- **Connexion intelligente**: Redirection automatique vers tableau de bord approprié
  - Voyageurs → `/mon-compte`
  - Hôtes → `/hote/tableau-de-bord`
- **Inscription**: Formulaire d'inscription avec choix du type de compte
- **Gestion de profil**: Informations personnelles, préférences, sécurité

### ✅ Contenu Local Béninois
- **Expériences authentiques**: Ateliers artisanaux, visites culturelles, gastronomie
- **Services aux voyageurs**: Transferts, guides, conciergerie, maintenance
- **Images locales**: Intégration de photos authentiques du Bénin
- **Destinations**: Cotonou, Porto-Novo, Ouidah, Abomey, Parakou

### ✅ Interface Utilisateur
- **Design responsive**: Optimisé mobile et desktop
- **Navigation intuitive**: Header avec recherche, menu profil, footer
- **Composants accessibles**: Labels, focus, contrastes adaptés
- **Thème cohérent**: Couleurs Bluefin (#0F2940, #00c9a7), typographie claire

## 🔧 Configuration Technique

### Routes et Navigation
```typescript
// Routes principales alignées sur cahier des charges
{
  path: "/",
  element: <Layout />,
  children: [
    { index: true, element: <Home /> },
    { path: "s/logements", element: <Search /> },
    { path: "annonce/:id", element: <PropertyDetail /> },
    { path: "reserver/:id", element: <Booking /> },
    { path: "mon-compte", element: <Profile /> },
    // ... autres routes
  ]
},
{
  path: "/hote",
  element: <HostLayout />,
  children: [
    { path: "tableau-de-bord", element: <HostDashboard /> },
    { path: "annonces", element: <HostDashboard /> },
    // ... sous-routes hôte
  ]
}
```

### Gestion des Images
- **Stockage**: Dossier `src/public/` avec images JPG locales
- **Catégorisation**: Artisanat, culture, gastronomie, nature, services
- **Optimisation**: Chemins relatifs pour performance

### État de l'Application
- **Données statiques**: Prototype UX avec données mockées
- **Navigation state**: React Router pour gestion d'état
- **Formulaires**: Gestion locale avec useState

## 📱 Pages et Fonctionnalités Détaillées

### Page d'Accueil
- Hero section avec recherche géographique
- Catégories d'hébergements (Maisons, Appartements, Hôtels)
- Destinations populaires du Bénin
- Section expériences et services locaux

### Recherche et Filtres
- Recherche par destination, dates, voyageurs
- Filtres: prix, équipements, type de logement
- Tri par pertinence, prix, notes
- Cartes interactives des résultats

### Détail d'Annonce
- Galerie photos avec navigation
- Description détaillée et équipements
- Avis et notes des voyageurs
- Widget de réservation intégré
- Informations sur l'hôte

### Tunnel de Réservation
- Étape 1: Détails du séjour
- Étape 2: Informations voyageur
- Étape 3: Paiement (Mobile Money, carte)
- Étape 4: Confirmation avec QR code

### Espace Hôte
- Tableau de bord avec métriques
- Gestion des annonces (CRUD)
- Calendrier de disponibilité
- Gestion des réservations
- Messagerie avec voyageurs

### Expériences et Services
- **Expériences**: Ateliers teinture, visites vaudou, gastronomie
- **Services**: Transferts, guides touristiques, conciergerie
- Images authentiques du Bénin
- Réservation directe intégrée

## 🚀 Installation et Développement

### Prérequis
- Node.js 18+
- npm ou yarn

### Installation
```bash
# Cloner le repository
git clone <repository-url>
cd BF-IMMO

# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev

# Build pour production
npm run build

# Prévisualisation du build
npm run preview
```

### Scripts Disponibles
- `npm run dev`: Serveur de développement Vite
- `npm run build`: Build de production optimisé
- `npm run preview`: Prévisualisation du build
- `npm run lint`: Vérification du code

## 📊 État d'Avancement

### ✅ Implémenté
- Structure complète des pages et routes
- Navigation et layouts responsive
- Composants UI réutilisables
- Intégration d'images locales
- Logique de connexion avec redirection
- Contenu adapté au marché béninois

### 🔄 En Développement
- Backend API (Node.js/Express ou Next.js)
- Base de données (PostgreSQL ou MongoDB)
- Authentification JWT
- Intégrations de paiement
- Système de messagerie temps réel

### 📋 À Implémenter
- Cartographie interactive (Google Maps)
- Notifications push
- Système d'avis et commentaires
- Modération et administration
- SEO et référencement
- Conformité RGPD et normes locales

## 🎨 Design System

### Couleurs Principales
- **Primaire**: #0F2940 (Bleu marine)
- **Secondaire**: #00c9a7 (Turquoise)
- **Accent**: #FF6B35 (Orange)
- **Neutres**: Blanc, gris (#F8F9FA, #E9ECEF)

### Typographie
- **Titres**: Font-family système, poids 600-700
- **Corps**: Font-family système, poids 400-500
- **Tailles**: Responsive (mobile: 14px+, desktop: 16px+)

### Composants Clés
- Boutons (variants: primary, secondary, outline)
- Cartes (property cards, service cards)
- Formulaires (inputs, selects, checkboxes)
- Navigation (header, tabs, breadcrumbs)

## 🌍 Adaptation Marché Béninois

### Fonctionnalités Locales
- **Paiement Mobile Money**: MTN Mobile Money, Moov Money
- **Langues**: Français (principal), Fon, Yoruba
- **Monnaie**: Franc CFA (XOF)
- **Réglementation**: Conformité aux lois béninoises

### Contenu Culturel
- **Destinations touristiques**: Palais d'Abomey, Marché Dantokpa
- **Artisanat local**: Teinture adire, sculpture, tissage
- **Cuisine**: Repas traditionnels, street food
- **Événements**: Festivals, cérémonies vaudou

### Services Locaux
- **Transport**: Zémidjans, taxis, location véhicules
- **Guides**: Accompagnateurs locaux certifiés
- **Conciergerie**: Assistance 24/7 en français

## 🔒 Sécurité et Conformité

### Authentification
- Connexion sécurisée avec redirection intelligente
- Gestion des sessions utilisateur
- Protection CSRF et XSS

### Données Utilisateur
- Chiffrement des données sensibles
- Conformité RGPD
- Politique de confidentialité

### Transactions
- Paiement sécurisé via passerelles certifiées
- Historique des transactions
- Protection contre la fraude

## 📈 Performance et Optimisation

### Frontend
- Code splitting automatique (Vite)
- Lazy loading des composants
- Optimisation des images
- Cache intelligent

### Métriques Clés
- Temps de chargement < 3 secondes
- Score Lighthouse > 90
- Accessibilité WCAG 2.1 AA
- Compatibilité navigateurs modernes

## 🤝 Contribution

### Structure des Commits
- `feat:` nouvelles fonctionnalités
- `fix:` corrections de bugs
- `docs:` documentation
- `style:` formatage et style
- `refactor:` refactorisation

### Code Quality
- ESLint pour la qualité du code
- Prettier pour le formatage
- Tests unitaires (Jest + React Testing Library)
- Tests d'intégration

## 📞 Support et Contact

- **Documentation technique**: Ce README
- **Issues**: GitHub Issues pour bugs et features
- **Support**: Centre d'aide intégré (`/aide`)
- **Contact**: Formulaire de contact sur le site

---

**Bluefin-Immo** - Révolutionner la location d'hébergements au Bénin 🇧🇯
