import { useNavigate } from "react-router";
import { ArrowLeft, CalendarCheck, MapPin, Star } from "lucide-react";

const trips = [
  {
    id: 1,
    title: "Séjour à Haie Vive",
    location: "Cotonou, Bénin",
    dates: "5 - 8 mai 2026",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    status: "Confirmé",
  },
  {
    id: 2,
    title: "Villa bord de mer",
    location: "Fidjrossè, Bénin",
    dates: "12 - 16 juin 2026",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    status: "À venir",
  },
];

export default function Trips() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <div className="sticky top-0 z-40 bg-white border-b border-gray-100 px-5 py-4">
        <button onClick={() => navigate(-1)} className="text-sm text-gray-500 mb-4 flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Retour
        </button>
        <h1 className="text-2xl text-[#0F2940]">Mes voyages</h1>
        <p className="text-sm text-gray-500 mt-2">Consultez vos prochaines réservations et l'historique de vos séjours.</p>
      </div>

      <div className="px-5 py-6 space-y-6">
        {trips.map((trip) => (
          <div key={trip.id} className="rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
            <div className="relative">
              <img src={trip.image} alt={trip.title} className="w-full h-64 object-cover" />
              <div className="absolute bottom-4 left-4 bg-black/60 rounded-full px-4 py-2 text-white text-sm">
                {trip.status}
              </div>
            </div>
            <div className="p-5">
              <h2 className="text-xl text-[#0F2940] mb-1">{trip.title}</h2>
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                <MapPin className="w-4 h-4" />
                <span>{trip.location}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600 mb-4">
                <CalendarCheck className="w-4 h-4" />
                <span>{trip.dates}</span>
              </div>
              <button className="w-full bg-[#0F2940] text-white py-3 rounded-2xl hover:bg-[#122f4b] transition-colors">
                Voir les détails
              </button>
            </div>
          </div>
        ))}

        <div className="rounded-3xl bg-[#f4fffe] p-6">
          <div className="flex items-center gap-3 mb-4">
            <Star className="w-5 h-5 text-[#00c9a7]" />
            <h2 className="text-lg text-[#0F2940] font-semibold">Conseil voyage</h2>
          </div>
          <p className="text-gray-700 text-sm">
            Consultez vos voyages, modifiez vos séjours ou contactez votre hôte directement depuis cette page.
          </p>
        </div>
      </div>
    </div>
  );
}
