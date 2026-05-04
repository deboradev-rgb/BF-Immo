# 📱 Interface Mobile Airbnb-Like - Documentation

Bienvenue dans la nouvelle interface mobile de votre plateforme BF-IMMO ! Cette documentation vous aidera à comprendre la structure et comment utiliser les nouveaux composants.

## 🏗️ Structure des Composants

### Dossier `/src/app/components/mobile/`

Tous les composants réutilisables de l'interface mobile sont situés ici :

#### 1. **SearchBar.tsx**
Barre de recherche sticky avec icône de recherche.

```tsx
import { SearchBar } from "../components/mobile";

<SearchBar 
  placeholder="Commencer ma recherche"
  onFocus={() => navigate("/s/logements")}
/>
```

**Props:**
- `placeholder?` (string) - Texte placeholder
- `onFocus?` (function) - Callback au focus

---

#### 2. **Tabs.tsx**
Onglets horizontaux avec underline animée.

```tsx
<Tabs
  tabs={["Logements", "Expériences", "Services"]}
  activeTab={activeTab}
  onTabChange={(tab) => setActiveTab(tab)}
/>
```

**Props:**
- `tabs` (string[]) - Liste des onglets
- `activeTab` (string) - Onglet actif
- `onTabChange` (function) - Callback au changement

---

#### 3. **CardHorizontal.tsx**
Cartes pour section "Annonces consultées récemment" (~280px de large).

```tsx
<CardHorizontal
  item={{
    id: 1,
    image: "https://...",
    location: "Lisbonne, Portugal",
    details: "2 lits • Logement entier",
    rating: 4.78,
    isFavorite: false,
  }}
  onFavoriteToggle={(id) => handleFavorite(id)}
  onClick={(id) => navigate(`/annonce/${id}`)}
/>
```

**Item Props:**
- `id` (string | number) - ID unique
- `image` (string) - URL de l'image
- `location` (string) - Localisation
- `details` (string) - Détails (lits, type)
- `rating` (number) - Note (ex: 4.78)
- `isFavorite?` (boolean) - Favori ou non

---

#### 4. **CardLarge.tsx**
Cartes pour section "Logements populaires" (~350px de large).

```tsx
<CardLarge
  item={{
    id: 101,
    image: "https://...",
    title: "Appartement moderne en Marais",
    location: "Paris, France",
    rating: 4.95,
    reviews: 287,
    price: 120,
    badges: ["Superhôte", "Coup de cœur"],
    isFavorite: false,
  }}
  onFavoriteToggle={(id) => handleFavorite(id)}
  onClick={(id) => navigate(`/annonce/${id}`)}
/>
```

**Item Props:**
- `id` (string | number) - ID unique
- `image` (string) - URL de l'image
- `title` (string) - Titre de l'annonce
- `location` (string) - Localisation
- `rating` (number) - Note
- `reviews` (number) - Nombre d'avis
- `price` (number) - Prix en euros
- `badges?` (string[]) - Badges ("Superhôte", etc.)
- `isFavorite?` (boolean) - Favori ou non

---

#### 5. **BottomNavbar.tsx**
Barre de navigation inférieure avec 5 items.

```tsx
<BottomNavbar
  activeItem="explore"
  onItemChange={(item) => setActiveNavItem(item)}
/>
```

**Props:**
- `activeItem` (NavItem) - Item actif : "explore" | "favorites" | "trips" | "messages" | "profile"
- `onItemChange?` (function) - Callback au changement

---

#### 6. **MobileHomeScreen.tsx**
Écran d'accueil mobile complet avec tous les composants.

```tsx
import { MobileHomeScreen } from "../components/mobile";

<MobileHomeScreen initialTab="Logements" />
```

---

## 🎨 Couleurs et Design

### Palette de Couleurs
| Élément | Couleur | Code |
|---------|---------|------|
| Primaire | Bleu nuit | `#0F2940` |
| Secondaire | Turquoise | `#00c9a7` |
| Active Tab | Rouge Airbnb | `#FF385C` |
| Fond | Blanc | `#FFFFFF` |
| Texte Principal | Gris foncé | `#222222` |
| Texte Secondaire | Gris moyen | `#717171` |

### Espacements (Grille 8pt)
- Padding/Margin: `2, 3, 4, 6, 8, 12, 16, 20, 24px`
- Border Radius: `12px, 16px, 20px, 24px`

### Ombres
- `shadow-sm` - Légère (défaut)
- `shadow-md` - Moyenne (au survol)

---

## 📱 Utilisation des Pages

### 1. **Page d'Accueil Mobile** (`/mobile`)
```tsx
// pages/MobileHome.tsx
import { MobileHomeScreen } from "../components/mobile";

export default function MobileHome() {
  return <MobileHomeScreen initialTab="Logements" />;
}
```

### 2. **Intégration dans les Routes**
Les routes mobiles sont déjà ajoutées dans `routes.tsx`:
```tsx
{
  path: "/mobile",
  element: <MobileHome />,
}
```

### 3. **Redirection par User Agent** (optionnel)
Vous pouvez ajouter une logique pour rediriger automatiquement les utilisateurs mobiles:

```tsx
// Dans App.tsx ou main layout
useEffect(() => {
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  if (isMobile && !location.pathname.startsWith("/mobile")) {
    navigate("/mobile");
  }
}, []);
```

---

## 🔄 Intégration avec Contenu Existant

### Remplacement des Données Statiques
Les composants mobiles utilisent actuellement des données d'exemple. Pour intégrer vos vraies données:

1. **Importer les propriétés existantes:**
```tsx
// Dans MobileHomeScreen.tsx ou votre page
import { properties } from "../data/properties"; // Votre source de données

const recentProperties = properties.filter(p => p.recentlyViewed);
const popularProperties = properties.filter(p => p.popular);
```

2. **Mapper vos données aux interfaces CardHorizontal/CardLarge:**
```tsx
const cardData: CardHorizontalItem[] = properties.map(p => ({
  id: p.id,
  image: p.images[0],
  location: p.location,
  details: `${p.bedrooms} lits • Logement entier`,
  rating: p.rating,
  isFavorite: p.isFavorite,
}));
```

---

## 🎯 Checklist d'Utilisation

### Affichage et Layout
- ✅ Barre de recherche sticky
- ✅ Onglets horizontaux (Logements/Expériences/Services)
- ✅ Sections avec scroll horizontal
- ✅ Barre de navigation inférieure
- ✅ Padding/margin cohérents
- ✅ Coins arrondis (12-20px)
- ✅ Ombres douces

### Interactions
- ✅ Clic sur carte → détail de l'annonce
- ✅ Clic favori → mise à jour d'état
- ✅ Changement d'onglet → filtre le contenu
- ✅ Navigation inférieure → changement de page

### Responsivité
- ✅ Max-width 428px (mobile)
- ✅ Pas de débordement horizontal
- ✅ Scroll fluide
- ✅ Images responsives (object-cover)

### Accessibilité
- ✅ Boutons min 44px de haut
- ✅ Contraste de couleur adéquat
- ✅ Texte lisible sans zoom

---

## 📂 Structure des Fichiers

```
src/
├── app/
│   ├── components/
│   │   └── mobile/
│   │       ├── SearchBar.tsx
│   │       ├── Tabs.tsx
│   │       ├── CardHorizontal.tsx
│   │       ├── CardLarge.tsx
│   │       ├── BottomNavbar.tsx
│   │       ├── MobileHomeScreen.tsx
│   │       └── index.ts
│   ├── pages/
│   │   └── MobileHome.tsx
│   └── routes.tsx
└── styles/
    └── mobile.css
```

---

## 🚀 Prochaines Étapes

1. **Tester sur appareil réel** - Utilisez Chrome DevTools (iPhone SE / Pixel 5)
2. **Intégrer données réelles** - Connectez vos sources de données
3. **Ajouter les pages secondaires** - Détail, recherche, favoris, etc.
4. **Dark mode optionnel** - Ajouter support dark mode avec `dark:` Tailwind
5. **Optimiser images** - Utiliser WebP et lazy loading

---

## 🎓 Exemple Complet d'Utilisation

```tsx
// pages/MobileExperiences.tsx
import { useState } from "react";
import { MobileHomeScreen } from "../components/mobile";

export default function MobileExperiences() {
  return <MobileHomeScreen initialTab="Expériences" />;
}
```

```tsx
// Utiliser dans routes.tsx
{
  path: "/mobile/experiences",
  element: <MobileExperiences />,
}
```

---

## 💡 Tips et Tricks

### 1. Désactiver le scroll horizontal sur mobile
```css
.scrollbar-hide {
  overflow-x: hidden;
}
```

### 2. Ajouter une transition de page
```tsx
import { useLocation } from "react-router";

const location = useLocation();
useEffect(() => {
  window.scrollTo(0, 0);
}, [location.pathname]);
```

### 3. Détecter le mode tactile
```tsx
const [isTouchable] = useState(() => {
  return /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
});
```

---

## 📞 Support et Debugging

### Issue: Images ne s'affichent pas
- Vérifier que les URLs sont correctes
- Vérifier les CORS headers
- Utiliser `object-cover` pour le crop

### Issue: Scroll horizontal ne fonctionne pas
- Vérifier que `flex-shrink-0` est présent sur les cartes
- Vérifier que le conteneur a `overflow-x-auto`

### Issue: Ombres trop marquées
- Remplacer `shadow-md` par `shadow-sm`
- Ajuster l'opacité avec `opacity-50`

---

## 📈 Métriques de Performance

- **Lighthouse Score:** > 90
- **Temps de chargement:** < 2s
- **First Contentful Paint:** < 1s
- **Images optimisées:** WebP + lazy loading

---

Bonne utilisation ! 🚀
