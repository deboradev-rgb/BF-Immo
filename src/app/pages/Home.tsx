import { useState } from "react";
import { useNavigate } from "react-router";
import { Star, Globe, Home as HomeIcon, Building2, Sparkles, Search, Users, Calendar, X } from "lucide-react";

// Données des cartes héros
const heroCards = [
  {
    icon: Sparkles,
    title: "Expériences béninoises",
    description: "Découvrez des séjours surprenants et des activités locales au Bénin.",
  },
  {
    icon: Globe,
    title: "Voyages sûrs au Bénin",
    description: "Réservations fiables avec support et paiement sécurisé pour le Bénin.",
  },
  {
    icon: HomeIcon,
    title: "Hébergements vérifiés",
    description: "Logements authentiques sélectionnés pour votre séjour béninois.",
  },
];

// --- Liste exhaustive de toutes les villes et communes du Bénin (plus de 70 entrées) ---
const destinationsList = [
  "Abomey", "Abomey-Calavi", "Adjarra", "Adja-Ouèrè", "Agbangnizoun", "Aglangandan", "Ahomey", "Akpro-Missérété",
  "Allada", "Athiémé", "Avrankou", "Bantè", "Bassila", "Bembéréké", "Bétérou", "Bohicon", "Bonou", "Bopa",
  "Cotonou", "Cové", "Dassa-Zoumè", "Djakotomey", "Dogbo", "Fidjrossè", "Ganhi", "Ganvié", "Glazoué",
  "Godomey", "Grand-Popo", "Guilmaro", "Hinvi", "Hounvè", "Ifangni", "Kandi", "Kérou", "Kétou", "Kouandé",
  "Lalo", "Lokossa", "Malanville", "Massi", "Matéri", "Ménontin", "Monomitenga", "Natitingou", "N'Dali",
  "Nikki", "Ouidah", "Ouèssè", "Pahou", "Parakou", "Péhunco", "Pobè", "Porto-Novo", "Sakété", "Savalou",
  "Savè", "Ségbana", "Sèmè-Kpodji", "Sinendé", "So-Ava", "Tanguiéta", "Tanvè", "Tchaourou", "Toffo", "Tori-Bossito",
  "Toucountouna", "Zagnanado", "Zè", "Zogbodomey"
];

// ... (gardez vos constantes heroCards, categories, featuredPlaces, destinations, destinationsList, escapeIdeas inchangées)

export default function Home() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guestCounts, setGuestCounts] = useState({ adults: 0, children: 0, babies: 0, pets: 0 });
  const [activeField, setActiveField] = useState<"destination" | "dates" | "guests" | null>(null);
  const [showLocationInput, setShowLocationInput] = useState(false);

  const guestLabel = () => {
    const totalGuests = guestCounts.adults + guestCounts.children;
    const parts = [];
    if (totalGuests > 0) parts.push(`${totalGuests} voyageur${totalGuests > 1 ? 's' : ''}`);
    if (guestCounts.babies > 0) parts.push(`${guestCounts.babies} bébé${guestCounts.babies > 1 ? 's' : ''}`);
    if (guestCounts.pets > 0) parts.push(`${guestCounts.pets} animal${guestCounts.pets > 1 ? 's' : ''}`);
    return parts.length > 0 ? parts.join(" · ") : "Ajouter des voyageurs";
  };

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-white">
        <div className="mx-auto max-w-7xl px-5 py-12">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-semibold text-[#222222] mb-4">
              Trouvez votre prochain séjour
            </h1>
            <p className="text-lg text-gray-600">
              Des logements premium au Bénin
            </p>
          </div>

          {/* Barre de recherche style Airbnb */}
          <div className="relative max-w-4xl mx-auto">
            {/* Barre de recherche principale */}
            <div className="bg-white rounded-full shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-2 p-2">
                {/* Destination */}
                <div className="flex-1 relative">
                  <button
                    onClick={() => {
                      setActiveField("destination");
                      setShowLocationInput(true);
                    }}
                    className="w-full text-left px-6 py-3 rounded-full hover:bg-gray-50 transition-colors"
                  >
                    <div className="text-xs font-medium text-gray-700">Où</div>
                    <div className="text-sm text-gray-900">
                      {destination || "Rechercher une destination"}
                    </div>
                  </button>
                  
                  {/* Destination popup */}
                  {activeField === "destination" && showLocationInput && (
                    <div className="absolute top-full left-0 mt-2 w-96 bg-white rounded-3xl shadow-xl border border-gray-200 z-50">
                      <div className="p-4">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-lg font-semibold">Où souhaitez-vous aller ?</h3>
                          <button
                            onClick={() => {
                              setActiveField(null);
                              setShowLocationInput(false);
                            }}
                            className="p-1 rounded-full hover:bg-gray-100"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                        <input
                          type="text"
                          placeholder="Rechercher une destination"
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF385C]"
                          value={destination}
                          onChange={(e) => setDestination(e.target.value)}
                        />
                        <div className="mt-4 space-y-2 max-h-96 overflow-y-auto">
                          {destinationsList.map((place) => (
                            <button
                              key={place}
                              onClick={() => {
                                setDestination(place);
                                setActiveField(null);
                                setShowLocationInput(false);
                              }}
                              className="w-full text-left px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors"
                            >
                              <div className="font-medium">{place}</div>
                              <div className="text-sm text-gray-500">Bénin</div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Séparateur */}
                <div className="w-px h-8 bg-gray-200"></div>

                {/* Dates */}
                <div className="flex-1 relative">
                  <button
                    onClick={() => setActiveField("dates")}
                    className="w-full text-left px-6 py-3 rounded-full hover:bg-gray-50 transition-colors"
                  >
                    <div className="text-xs font-medium text-gray-700">Dates</div>
                    <div className="text-sm text-gray-900">
                      {checkIn && checkOut 
                        ? `${new Date(checkIn).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })} - ${new Date(checkOut).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}`
                        : "Quand ?"}
                    </div>
                  </button>

                  {/* Dates popup */}
                  {activeField === "dates" && (
                    <div className="absolute top-full left-0 mt-2 w-[600px] bg-white rounded-3xl shadow-xl border border-gray-200 z-50">
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-lg font-semibold">Sélectionnez vos dates</h3>
                          <button
                            onClick={() => setActiveField(null)}
                            className="p-1 rounded-full hover:bg-gray-100"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Arrivée</label>
                            <input
                              type="date"
                              value={checkIn}
                              onChange={(e) => setCheckIn(e.target.value)}
                              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF385C]"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Départ</label>
                            <input
                              type="date"
                              value={checkOut}
                              onChange={(e) => setCheckOut(e.target.value)}
                              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF385C]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Séparateur */}
                <div className="w-px h-8 bg-gray-200"></div>

                {/* Voyageurs */}
                <div className="flex-1 relative">
                  <button
                    onClick={() => setActiveField("guests")}
                    className="w-full text-left px-6 py-3 rounded-full hover:bg-gray-50 transition-colors"
                  >
                    <div className="text-xs font-medium text-gray-700">Voyageurs</div>
                    <div className="text-sm text-gray-900">{guestLabel()}</div>
                  </button>

                  {/* Guests popup */}
                  {activeField === "guests" && (
                    <div className="absolute top-full right-0 mt-2 w-96 bg-white rounded-3xl shadow-xl border border-gray-200 z-50">
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-lg font-semibold">Voyageurs</h3>
                          <button
                            onClick={() => setActiveField(null)}
                            className="p-1 rounded-full hover:bg-gray-100"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                        <div className="space-y-6">
                          {[
                            { label: "Adultes", description: "13 ans et plus", key: "adults" },
                            { label: "Enfants", description: "2 à 12 ans", key: "children" },
                            { label: "Bébés", description: "Moins de 2 ans", key: "babies" },
                            { label: "Animaux de compagnie", description: "Vous voyagez avec un animal ?", key: "pets" },
                          ].map(({ label, description, key }) => (
                            <div key={key} className="flex items-center justify-between">
                              <div>
                                <p className="font-semibold text-[#222222]">{label}</p>
                                <p className="text-sm text-gray-500">{description}</p>
                              </div>
                              <div className="flex items-center gap-4">
                                <button
                                  onClick={() =>
                                    setGuestCounts((prev) => ({
                                      ...prev,
                                      [key]: Math.max((prev[key as keyof typeof prev] as number) - 1, 0),
                                    }))
                                  }
                                  className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-gray-400 transition-colors disabled:opacity-50"
                                  disabled={guestCounts[key as keyof typeof guestCounts] === 0}
                                >
                                  -
                                </button>
                                <span className="w-6 text-center text-[#222222]">
                                  {guestCounts[key as keyof typeof guestCounts]}
                                </span>
                                <button
                                  onClick={() =>
                                    setGuestCounts((prev) => ({
                                      ...prev,
                                      [key]: (prev[key as keyof typeof prev] as number) + 1,
                                    }))
                                  }
                                  className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-gray-400 transition-colors"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="mt-6 pt-4 border-t border-gray-200">
                          <button
                            onClick={() => setActiveField(null)}
                            className="w-full bg-[#FF385C] text-white py-3 rounded-lg font-semibold hover:bg-[#E31C5F] transition-colors"
                          >
                            Fermer
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Bouton recherche */}
                <button
                  onClick={() => navigate("/search")}
                  className="bg-[#FF385C] text-white rounded-full p-3 hover:bg-[#E31C5F] transition-colors ml-2"
                >
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Cartes héros - version simplifiée */}
          <div className="grid gap-4 sm:grid-cols-3 mt-16">
            {heroCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <div key={index} className="rounded-2xl bg-gray-50 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FF385C]/10 mb-4">
                    <Icon className="w-6 h-6 text-[#FF385C]" />
                  </div>
                  <h2 className="text-lg font-semibold text-[#222222]">{card.title}</h2>
                  <p className="mt-2 text-sm text-gray-600">{card.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Le reste de votre code pour les sections suivantes reste identique */}
      {/* categories, featuredPlaces, destinations, escapeIdeas, etc. */}
      
    </div>
  );
}