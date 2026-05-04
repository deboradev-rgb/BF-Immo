import { useNavigate } from "react-router";
import { Heart, MapPin, Star, Trash2 } from "lucide-react";

const favorites = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    title: "Appartement F3 moderne",
    price: "45,000",
    location: "Haie Vive, Cotonou",
    rating: 4.8,
    reviews: 124,
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    title: "Villa luxueuse",
    price: "125,000",
    location: "Fidjrossè, Cotonou",
    rating: 4.9,
    reviews: 89,
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    title: "Studio équipé",
    price: "35,000",
    location: "Cocotiers, Cotonou",
    rating: 4.7,
    reviews: 56,
  },
];

export default function Favorites() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <div className="sticky top-0 bg-white z-40 border-b border-gray-100 px-5 py-4">
        <h1 className="text-2xl text-[#0F2940]">Mes Favoris</h1>
        <p className="text-sm text-gray-500 mt-1">
          {favorites.length} logements sauvegardés
        </p>
      </div>

      {favorites.length > 0 ? (
        <div className="px-5 py-4 space-y-4">
          {favorites.map((property) => (
            <div
              key={property.id}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <div
                onClick={() => navigate(`/annonce/${property.id}`)}
                className="relative"
              >
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-48 object-cover"
                />
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="text-[#0F2940] mb-1">{property.title}</h4>
                    <div className="flex items-center gap-1 text-gray-500 text-sm">
                      <MapPin className="w-4 h-4" />
                      <span>{property.location}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-[#00c9a7] stroke-[#00c9a7]" />
                    <span className="text-sm text-[#0F2940]">
                      {property.rating}
                    </span>
                    <span className="text-sm text-gray-400">
                      ({property.reviews})
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div>
                      <span className="text-lg text-[#0F2940]">
                        {property.price} FCFA
                      </span>
                      <span className="text-sm text-gray-500"> / nuit</span>
                    </div>
                    <button className="w-9 h-9 bg-red-50 rounded-full flex items-center justify-center hover:bg-red-100 transition-colors">
                      <Trash2 className="w-4 h-4 stroke-red-500" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center px-5 py-16">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
            <Heart className="w-12 h-12 stroke-gray-400" />
          </div>
          <h3 className="text-xl text-[#0F2940] mb-2">Aucun favori</h3>
          <p className="text-gray-600 text-center mb-8">
            Sauvegardez vos logements préférés pour les retrouver facilement
          </p>
          <button
            onClick={() => navigate("/s/logements")}
            className="bg-[#0F2940] text-white px-8 py-3 rounded-full hover:bg-[#1a3f5c] transition-colors"
          >
            Découvrir des logements
          </button>
        </div>
      )}
    </div>
  );
}
