import { useNavigate } from "react-router";
import { ArrowLeft, Heart, MapPin, Star } from "lucide-react";

const savedPlaces = [
  {
    id: 1,
    title: "Appartement F3 moderne",
    location: "Haie Vive, Cotonou",
    price: "45 000 FCFA",
    rating: 4.8,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
  },
  {
    id: 2,
    title: "Villa luxueuse avec piscine",
    location: "Fidjrossè, Cotonou",
    price: "125 000 FCFA",
    rating: 4.9,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
  },
  {
    id: 3,
    title: "Studio confortable",
    location: "Cocotiers, Cotonou",
    price: "35 000 FCFA",
    rating: 4.7,
    reviews: 56,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
  },
];

export default function Saved() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <div className="sticky top-0 z-40 bg-white border-b border-gray-100 px-5 py-4">
        <button onClick={() => navigate(-1)} className="text-sm text-gray-500 mb-4 flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Retour
        </button>
        <h1 className="text-2xl text-[#0F2940]">Logements sauvegardés</h1>
        <p className="text-sm text-gray-500 mt-2">Retrouvez vos séjours préférés pour réserver rapidement.</p>
      </div>

      <div className="px-5 py-6 space-y-6">
        {savedPlaces.map((place) => (
          <button
            key={place.id}
            onClick={() => navigate(`/property/${place.id}`)}
            className="group w-full text-left rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-shadow"
          >
            <div className="relative">
              <img src={place.image} alt={place.title} className="w-full h-64 object-cover" />
              <div className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/90 flex items-center justify-center text-[#0F2940] shadow">
                <Heart className="w-5 h-5" />
              </div>
            </div>
            <div className="p-5">
              <h2 className="text-lg text-[#0F2940] mb-1">{place.title}</h2>
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                <MapPin className="w-4 h-4" />
                <span>{place.location}</span>
              </div>
              <div className="flex items-center justify-between gap-4 text-sm text-gray-600">
                <span>{place.price}</span>
                <span className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-[#00c9a7] stroke-[#00c9a7]" />
                  {place.rating} ({place.reviews})
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
