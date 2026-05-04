import { useState } from "react";
import { useNavigate } from "react-router";
import SearchBar from "./SearchBar";
import Tabs from "./Tabs";
import CardHorizontal, { CardHorizontalItem } from "./CardHorizontal";
import CardLarge, { CardLargeItem } from "./CardLarge";
import BottomNavbar, { NavItem } from "./BottomNavbar";

const recentProperties: CardHorizontalItem[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop",
    location: "Lisbonne, Portugal",
    details: "2 lits • Logement entier",
    rating: 4.78,
    isFavorite: false,
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1460321528940-ee44be63b855?w=400&h=300&fit=crop",
    location: "Barcelona, Espagne",
    details: "1 lit • Chambre privée",
    rating: 4.92,
    isFavorite: false,
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop",
    location: "Milan, Italie",
    details: "3 lits • Logement entier",
    rating: 4.85,
    isFavorite: true,
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
    location: "Rome, Italie",
    details: "2 lits • Logement entier",
    rating: 4.81,
    isFavorite: false,
  },
];

const popularProperties: CardLargeItem[] = [
  {
    id: 101,
    image: "https://images.unsplash.com/photo-1501876725168-41fbf79a5d6d?w=400&h=400&fit=crop",
    title: "Appartement moderne en Marais",
    location: "Paris, France",
    rating: 4.95,
    reviews: 287,
    price: 120,
    badges: ["Superhôte", "Coup de cœur"],
    isFavorite: false,
  },
  {
    id: 102,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=400&fit=crop",
    title: "Studio cosy à Montmartre",
    location: "Paris, France",
    rating: 4.88,
    reviews: 145,
    price: 85,
    badges: ["Superhôte"],
    isFavorite: false,
  },
  {
    id: 103,
    image: "https://images.unsplash.com/photo-1506437773649-6e0eb8cfb237?w=400&h=400&fit=crop",
    title: "Loft industriel Le Marais",
    location: "Paris, France",
    rating: 4.92,
    reviews: 198,
    price: 145,
    badges: ["Coup de cœur"],
    isFavorite: true,
  },
];

type TabType = "Logements" | "Expériences" | "Services";

interface MobileHomeScreenProps {
  initialTab?: TabType;
}

export default function MobileHomeScreen({ initialTab = "Logements" }: MobileHomeScreenProps) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>(initialTab);
  const [activeNavItem, setActiveNavItem] = useState<NavItem>("explore");
  const [recentFavorites, setRecentFavorites] = useState<Set<string | number>>(
    new Set(recentProperties.filter((p) => p.isFavorite).map((p) => p.id))
  );
  const [popularFavorites, setPopularFavorites] = useState<Set<string | number>>(
    new Set(popularProperties.filter((p) => p.isFavorite).map((p) => p.id))
  );

  const handleRecentFavorite = (id: string | number) => {
    const newFavorites = new Set(recentFavorites);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
    } else {
      newFavorites.add(id);
    }
    setRecentFavorites(newFavorites);
  };

  const handlePopularFavorite = (id: string | number) => {
    const newFavorites = new Set(popularFavorites);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
    } else {
      newFavorites.add(id);
    }
    setPopularFavorites(newFavorites);
  };

  const handlePropertyClick = (id: string | number) => {
    navigate(`/annonce/${id}`);
  };

  const handleSearch = () => {
    navigate("/s/logements");
  };

  const tabs: TabType[] = ["Logements", "Expériences", "Services"];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-sm mx-auto pb-20">
        {/* Search Bar */}
        <SearchBar onFocus={handleSearch} />

        {/* Tabs */}
        <Tabs
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={(tab) => setActiveTab(tab as TabType)}
        />

        {/* Main Content */}
        <div className="px-4 py-6 space-y-8">
          {/* Section 1: Recent Viewed */}
          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Annonces consultées récemment
            </h2>
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4">
              {recentProperties.map((property) => (
                <CardHorizontal
                  key={property.id}
                  item={{
                    ...property,
                    isFavorite: recentFavorites.has(property.id),
                  }}
                  onFavoriteToggle={handleRecentFavorite}
                  onClick={handlePropertyClick}
                />
              ))}
            </div>
          </section>

          {/* Section 2: Popular Properties */}
          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Logements populaires · Paris
            </h2>
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4">
              {popularProperties.map((property) => (
                <CardLarge
                  key={property.id}
                  item={{
                    ...property,
                    isFavorite: popularFavorites.has(property.id),
                  }}
                  onFavoriteToggle={handlePopularFavorite}
                  onClick={handlePropertyClick}
                />
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <section className="bg-gradient-to-r from-[#0F2940] to-[#1a3f5c] rounded-lg p-6 text-white">
            <h3 className="text-lg font-semibold mb-2">Prêt à devenir hôte ?</h3>
            <p className="text-sm text-white/80 mb-4">
              Gagnez de l'argent en mettant votre logement en location.
            </p>
            <button
              onClick={() => navigate("/become-host")}
              className="w-full bg-white text-[#0F2940] py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Commencer
            </button>
          </section>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavbar activeItem={activeNavItem} onItemChange={setActiveNavItem} />
    </div>
  );
}
