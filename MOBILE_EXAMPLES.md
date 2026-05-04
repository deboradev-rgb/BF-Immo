// 📱 EXEMPLES D'UTILISATION - Composants Mobiles
// Fichier: MOBILE_EXAMPLES.md

# Exemples d'Utilisation des Composants Mobiles

## 1️⃣ Utiliser SearchBar

### Exemple Simple
```tsx
import { SearchBar } from "../components/mobile";

export default function MyPage() {
  const navigate = useNavigate();
  
  return (
    <SearchBar 
      placeholder="Chercher une annonce..."
      onFocus={() => navigate("/s/logements")}
    />
  );
}
```

### Avec État Local
```tsx
import { SearchBar } from "../components/mobile";
import { useState } from "react";

export default function MobileSearch() {
  const [searchQuery, setSearchQuery] = useState("");
  
  return (
    <div>
      <SearchBar 
        placeholder="Commencer ma recherche"
        onFocus={() => setSearchOpen(true)}
      />
      {/* Contenu */}
    </div>
  );
}
```

---

## 2️⃣ Utiliser les Onglets (Tabs)

### Filtre par Onglets
```tsx
import { Tabs } from "../components/mobile";
import { useState } from "react";

export default function TabbedContent() {
  const [activeTab, setActiveTab] = useState("Logements");
  
  const getContent = () => {
    switch (activeTab) {
      case "Logements":
        return <div>Afficher les logements</div>;
      case "Expériences":
        return <div>Afficher les expériences</div>;
      case "Services":
        return <div>Afficher les services</div>;
      default:
        return null;
    }
  };
  
  return (
    <>
      <Tabs
        tabs={["Logements", "Expériences", "Services"]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
      {getContent()}
    </>
  );
}
```

---

## 3️⃣ Utiliser CardHorizontal

### Liste Scrollable
```tsx
import { CardHorizontal, CardHorizontalItem } from "../components/mobile";
import { useState } from "react";

export default function RecentViewed() {
  const [favorites, setFavorites] = useState(new Set());
  
  const properties: CardHorizontalItem[] = [
    {
      id: 1,
      image: "https://...",
      location: "Lisbonne, Portugal",
      details: "2 lits • Logement entier",
      rating: 4.78,
      isFavorite: false,
    },
    // ... plus de propriétés
  ];
  
  const handleFavorite = (id) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
    } else {
      newFavorites.add(id);
    }
    setFavorites(newFavorites);
  };
  
  const handleClick = (id) => {
    navigate(`/annonce/${id}`);
  };
  
  return (
    <div className="px-4 py-6">
      <h2 className="text-lg font-semibold mb-4">
        Annonces consultées récemment
      </h2>
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {properties.map((property) => (
          <CardHorizontal
            key={property.id}
            item={{
              ...property,
              isFavorite: favorites.has(property.id),
            }}
            onFavoriteToggle={handleFavorite}
            onClick={handleClick}
          />
        ))}
      </div>
    </div>
  );
}
```

---

## 4️⃣ Utiliser CardLarge

### Section Populaire
```tsx
import { CardLarge, CardLargeItem } from "../components/mobile";
import { useState } from "react";

export default function PopularSection() {
  const [favorites, setFavorites] = useState(new Set([103]));
  
  const properties: CardLargeItem[] = [
    {
      id: 101,
      image: "https://...",
      title: "Appartement moderne en Marais",
      location: "Paris, France",
      rating: 4.95,
      reviews: 287,
      price: 120,
      badges: ["Superhôte", "Coup de cœur"],
      isFavorite: false,
    },
    // ... plus de propriétés
  ];
  
  const handleFavorite = (id) => {
    const newFavorites = new Set(favorites);
    newFavorites.has(id) ? newFavorites.delete(id) : newFavorites.add(id);
    setFavorites(newFavorites);
  };
  
  return (
    <section className="px-4 py-6">
      <h2 className="text-lg font-semibold mb-4">Populaires · Paris</h2>
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {properties.map((prop) => (
          <CardLarge
            key={prop.id}
            item={{
              ...prop,
              isFavorite: favorites.has(prop.id),
            }}
            onFavoriteToggle={handleFavorite}
            onClick={(id) => navigate(`/annonce/${id}`)}
          />
        ))}
      </div>
    </section>
  );
}
```

---

## 5️⃣ Utiliser BottomNavbar

### Navigation Complète
```tsx
import { BottomNavbar, NavItem } from "../components/mobile";
import { useState } from "react";
import { useNavigate } from "react-router";

export default function MobileApp() {
  const navigate = useNavigate();
  const [activeNavItem, setActiveNavItem] = useState<NavItem>("explore");
  
  const handleNavChange = (item: NavItem) => {
    setActiveNavItem(item);
    
    const routes = {
      explore: "/mobile",
      favorites: "/favoris",
      trips: "/mon-compte/reservations",
      messages: "/messages",
      profile: "/mon-compte",
    };
    
    navigate(routes[item]);
  };
  
  return (
    <div className="pb-20">
      {/* Contenu principal */}
      
      <BottomNavbar 
        activeItem={activeNavItem} 
        onItemChange={handleNavChange}
      />
    </div>
  );
}
```

---

## 6️⃣ Créer une Page Mobile Personnalisée

### Exemple: Page de Détail Mobile
```tsx
// pages/MobilePropertyDetail.tsx
import { useParams } from "react-router";
import { useNavigate } from "react-router";
import { SearchBar } from "../components/mobile";
import { BottomNavbar } from "../components/mobile";
import { Heart, MapPin, Users } from "lucide-react";

export default function MobilePropertyDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isFavorite, setIsFavorite] = useState(false);
  
  // Récupérer les données du bien
  const property = {
    id,
    title: "Appartement moderne",
    location: "Paris, France",
    price: 120,
    rating: 4.95,
    reviews: 287,
    images: ["https://...", "https://...", "https://..."],
    description: "Description complète...",
    bedrooms: 2,
    bathrooms: 1,
    guests: 4,
  };
  
  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-sm mx-auto">
        {/* Images */}
        <div className="relative h-80 overflow-hidden">
          <img
            src={property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover"
          />
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="absolute top-4 right-4 bg-white/90 rounded-full p-2 hover:bg-white"
          >
            <Heart
              className="w-6 h-6"
              fill={isFavorite ? "currentColor" : "none"}
              color={isFavorite ? "#FF385C" : "currentColor"}
            />
          </button>
        </div>
        
        {/* Contenu */}
        <div className="p-4 space-y-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              {property.title}
            </h1>
            <div className="flex items-center gap-2 mt-2">
              <MapPin className="w-4 h-4 text-gray-600" />
              <span className="text-gray-600">{property.location}</span>
            </div>
          </div>
          
          {/* Rating & Reviews */}
          <div className="flex items-center justify-between">
            <div>
              <span className="font-semibold">★ {property.rating}</span>
              <span className="text-gray-600"> ({property.reviews} avis)</span>
            </div>
            <span className="text-2xl font-semibold">{property.price}€</span>
          </div>
          
          {/* Détails */}
          <div className="flex gap-4 py-4 border-t border-b">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-gray-600" />
              <span className="text-sm">{property.guests} voyageurs</span>
            </div>
            <div className="text-sm">{property.bedrooms} chambres</div>
            <div className="text-sm">{property.bathrooms} salle de bain</div>
          </div>
          
          {/* Description */}
          <div>
            <h2 className="text-lg font-semibold mb-2">À propos</h2>
            <p className="text-gray-700 text-sm">{property.description}</p>
          </div>
          
          {/* CTA */}
          <button
            onClick={() => navigate(`/reserver/${id}`)}
            className="w-full bg-[#00c9a7] text-white py-4 rounded-lg font-semibold hover:bg-[#00b892]"
          >
            Réserver
          </button>
        </div>
      </div>
      
      <BottomNavbar activeItem="explore" />
    </div>
  );
}
```

### Ajouter dans routes.tsx
```tsx
{
  path: "/mobile/annonce/:id",
  element: <MobilePropertyDetail />,
}
```

---

## 7️⃣ Page Mobile de Recherche

```tsx
// pages/MobileSearch.tsx
import { SearchBar, Tabs, CardHorizontal } from "../components/mobile";
import { useState } from "react";
import { useSearchParams } from "react-router";

export default function MobileSearch() {
  const [searchParams] = useSearchParams();
  const [results, setResults] = useState([]);
  const [activeTab, setActiveTab] = useState("Logements");
  
  const query = searchParams.get("q") || "";
  
  // Récupérer les résultats
  useEffect(() => {
    // Appeler votre API
    // setResults(apiResults);
  }, [query]);
  
  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-sm mx-auto">
        <SearchBar placeholder={query || "Chercher..."} />
        <Tabs
          tabs={["Logements", "Expériences", "Services"]}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        
        <div className="px-4 py-6">
          {results.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {results.map((result) => (
                <CardHorizontal
                  key={result.id}
                  item={result}
                  onClick={(id) => navigate(`/annonce/${id}`)}
                />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">Aucun résultat</p>
          )}
        </div>
      </div>
    </div>
  );
}
```

---

## 8️⃣ Page Mobile des Favoris

```tsx
// pages/MobileFavorites.tsx
import { SearchBar, BottomNavbar, CardLarge } from "../components/mobile";
import { useState, useEffect } from "react";

export default function MobileFavorites() {
  const [favorites, setFavorites] = useState([]);
  
  useEffect(() => {
    // Charger les favoris depuis votre API/storage
    // setFavorites(api.getFavorites());
  }, []);
  
  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-sm mx-auto">
        <SearchBar />
        
        <div className="px-4 py-6">
          <h1 className="text-2xl font-semibold mb-6">Mes favoris</h1>
          
          {favorites.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {favorites.map((fav) => (
                <CardLarge
                  key={fav.id}
                  item={fav}
                  onFavoriteToggle={() => handleRemoveFavorite(fav.id)}
                  onClick={(id) => navigate(`/annonce/${id}`)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">Aucun favori pour le moment</p>
              <button
                onClick={() => navigate("/mobile")}
                className="mt-4 text-[#00c9a7] font-semibold"
              >
                Explorer les annonces
              </button>
            </div>
          )}
        </div>
      </div>
      
      <BottomNavbar activeItem="favorites" />
    </div>
  );
}
```

---

## 9️⃣ Intégrer des Données Réelles

```tsx
// Exemple avec des données de votre API
import { useEffect, useState } from "react";

export default function MobileWithRealData() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Remplacer par votre endpoint API
        const response = await fetch("/api/properties/popular");
        const data = await response.json();
        
        // Transformer les données pour les composants mobiles
        const formattedData = data.map((property) => ({
          id: property.id,
          image: property.images[0],
          title: property.title,
          location: property.location,
          rating: property.rating,
          reviews: property.reviewCount,
          price: property.price,
          badges: property.isSuperhost ? ["Superhôte"] : [],
          isFavorite: property.isFavorite,
        }));
        
        setProperties(formattedData);
      } catch (error) {
        console.error("Erreur:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);
  
  if (loading) {
    return <div className="text-center py-12">Chargement...</div>;
  }
  
  return (
    <div>
      {properties.map((prop) => (
        <CardLarge key={prop.id} item={prop} />
      ))}
    </div>
  );
}
```

---

## 🔟 Structure Complète d'une Page Mobile

```tsx
import { SearchBar, Tabs, CardLarge, BottomNavbar } from "../components/mobile";
import { useState } from "react";
import { useNavigate } from "react-router";

export default function CompleteMobilePage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Logements");
  const [activeNav, setActiveNav] = useState("explore");
  
  const tabs = ["Logements", "Expériences", "Services"];
  const properties = []; // Vos données
  
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-sm mx-auto pb-20">
        {/* Header */}
        <SearchBar onFocus={() => navigate("/s/logements")} />
        
        {/* Navigation */}
        <Tabs
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        
        {/* Contenu Principal */}
        <main className="px-4 py-6 space-y-8">
          {/* Section 1 */}
          <section>
            <h2 className="text-lg font-semibold mb-4">
              Section 1
            </h2>
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {properties.map((prop) => (
                <CardLarge
                  key={prop.id}
                  item={prop}
                  onClick={(id) => navigate(`/annonce/${id}`)}
                />
              ))}
            </div>
          </section>
          
          {/* Section 2 */}
          <section>
            <h2 className="text-lg font-semibold mb-4">
              Section 2
            </h2>
            {/* Contenu */}
          </section>
        </main>
      </div>
      
      {/* Footer Navigation */}
      <BottomNavbar
        activeItem={activeNav}
        onItemChange={(item) => {
          setActiveNav(item);
          // Navigation gérée dans BottomNavbar
        }}
      />
    </div>
  );
}
```

---

Voilà ! Vous avez maintenant tous les exemples pour créer facilement des pages mobiles complètes. 🚀
