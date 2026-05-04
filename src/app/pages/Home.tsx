import { useState } from "react";
import { useNavigate } from "react-router";
import { Star, Globe, Home as HomeIcon, Building2, Sparkles, Users } from "lucide-react";

const heroCards = [
  {
    icon: Sparkles,
    title: "Expériences béninoises",
    description: "Activités créées pour explorer la culture locale.",
  },
  {
    icon: Globe,
    title: "Voyage en toute confiance",
    description: "Paiements sécurisés et service client dédié.",
  },
  {
    icon: HomeIcon,
    title: "Hébergements sélectionnés",
    description: "Des logements vérifiés pour un séjour serein.",
  },
];

const categories = [
  {
    icon: Building2,
    title: "Villas",
    description: "Ambiances premium avec piscine et jardin privé.",
  },
  {
    icon: HomeIcon,
    title: "Appartements",
    description: "Design moderne au coeur des meilleures adresses.",
  },
  {
    icon: Globe,
    title: "Expériences",
    description: "Immersion, cuisine locale et rencontres authentiques.",
  },
  {
    icon: Users,
    title: "Séjours famille",
    description: "Espaces confortables pour grands et petits.",
  },
];

const featuredPlaces = [
  {
    id: 1,
    title: "Villa piscine privée",
    location: "Fidjrossè, Cotonou",
    priceDisplay: "125 000 FCFA / nuit",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80",
    type: "Villa",
    description: "Piscine, jardin tropical et confort haut de gamme.",
  },
  {
    id: 2,
    title: "Appartement vue mer",
    location: "Haie Vive, Cotonou",
    priceDisplay: "85 000 FCFA / nuit",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
    type: "Appartement",
    description: "Terrasse, design contemporain et accès plage.",
  },
  {
    id: 3,
    title: "Studio cosy centre-ville",
    location: "Cocotiers, Cotonou",
    priceDisplay: "35 000 FCFA / nuit",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
    type: "Studio",
    description: "Emplacement idéal pour explorer la ville.",
  },
  {
    id: 4,
    title: "Maison traditionnelle",
    location: "Akpakpa, Cotonou",
    priceDisplay: "55 000 FCFA / nuit",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?w=1200&q=80",
    type: "Maison",
    description: "Charme local et ambiance chaleureuse.",
  },
];

const destinations = [
  {
    city: "Cotonou",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80",
    description: "Vibrante et cosmopolite, idéale pour débuter votre voyage.",
  },
  {
    city: "Porto-Novo",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=80",
    description: "Patrimoine, musées et énergie tranquille.",
  },
  {
    city: "Grand-Popo",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=80",
    description: "Plages douces et nature apaisante.",
  },
  {
    city: "Ouidah",
    image: "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=1200&q=80",
    description: "Histoire profonde et traditions vivantes.",
  },
];

const escapeIdeas = [
  {
    icon: Globe,
    title: "Séjour culturel",
    description: "Rencontres locales, marché et traditions.",
  },
  {
    icon: Sparkles,
    title: "Détente premium",
    description: "Relaxation, spa et piscine privée.",
  },
  {
    icon: HomeIcon,
    title: "Retraite en famille",
    description: "Hébergements spacieux pour tous les voyageurs.",
  },
];

const destinationsList = [
  "Cotonou", "Porto-Novo", "Ouidah", "Grand-Popo", "Abomey", "Parakou", "Natitingou", "Dassa-Zoumè",
  "Fidjrossè", "Ganvié", "Savalou", "Lokossa", "Bonou", "Bohicon", "Kétou", "Athiémé",
];

export default function Home() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guestCounts, setGuestCounts] = useState({ adults: 1, children: 0, babies: 0, pets: 0 });
  const [activeField, setActiveField] = useState<"destination" | "dates" | "guests" | null>(null);
  const [showLocationInput, setShowLocationInput] = useState(false);

  const guestLabel = () => {
    const totalGuests = guestCounts.adults + guestCounts.children;
    const parts = [];
    if (totalGuests > 0) parts.push(`${totalGuests} voyageur${totalGuests > 1 ? 's' : ''}`);
    if (guestCounts.babies > 0) parts.push(`${guestCounts.babies} bébé${guestCounts.babies > 1 ? 's' : ''}`);
    if (guestCounts.pets > 0) parts.push(`${guestCounts.pets} animal${guestCounts.pets > 1 ? 's' : ''}`);
    return parts.length > 0 ? parts.join(' · ') : 'Ajouter des voyageurs';
  };

  return (
    <div className="bg-white text-[#0F2940]">
      <section className="relative overflow-hidden bg-[#0F2940] text-white">
        <div className="absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-[#0F2940] via-[#0F2940]/95 to-transparent" />
        <div className="absolute -right-24 top-24 h-72 w-72 rounded-full bg-[#00c9a7]/20 blur-3xl" />
        <div className="absolute -left-20 top-64 h-56 w-56 rounded-full bg-[#FF385C]/20 blur-3xl" />

        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-16 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00c9a7]/40 bg-[#00c9a7]/10 px-4 py-2 text-sm font-semibold text-[#00c9a7]">
              Conçu pour le Bénin
            </span>
            <h1 className="text-5xl font-semibold leading-tight md:text-6xl">
              Vivez le Bénin autrement.
            </h1>
            <p className="max-w-xl text-lg leading-8 text-[#E6F8F1]">
              Trouvez des logements exclusifs, des expériences locales et des séjours qui mettent le confort et l’authenticité au premier plan.
            </p>

            <div className="rounded-[3rem] border border-white/10 bg-white/10 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">
              <div className="grid gap-4 sm:grid-cols-4">
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E6F8F1]">Destination</label>
                  <input
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="mt-2 w-full rounded-3xl border border-white/20 bg-white/90 px-4 py-3 text-[#0F2940] focus:border-[#00c9a7] focus:outline-none focus:ring-2 focus:ring-[#00c9a7]/30"
                    placeholder="Rechercher une ville"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E6F8F1]">Arrivée</label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="mt-2 w-full rounded-3xl border border-white/20 bg-white/90 px-4 py-3 text-[#0F2940] focus:border-[#00c9a7] focus:outline-none focus:ring-2 focus:ring-[#00c9a7]/30"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E6F8F1]">Départ</label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="mt-2 w-full rounded-3xl border border-white/20 bg-white/90 px-4 py-3 text-[#0F2940] focus:border-[#00c9a7] focus:outline-none focus:ring-2 focus:ring-[#00c9a7]/30"
                  />
                </div>
                <button
                  onClick={() => navigate('/s/logements')}
                  className="mt-6 rounded-3xl bg-[#FF385C] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#FF385C]/20 transition hover:bg-[#E31C5F] sm:mt-2"
                >
                  Rechercher
                </button>
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:max-w-md lg:max-w-none lg:grid-cols-1">
            <div className="rounded-[2.5rem] border border-white/10 bg-white/5 p-7 shadow-2xl shadow-black/20">
              <div className="mb-5 flex items-center justify-between text-sm text-[#00c9a7]">
                <span>Engagement BF-Immo</span>
                <span className="rounded-full border border-[#00c9a7]/30 px-3 py-1">+3000 voyages</span>
              </div>
              <div className="space-y-5">
                <div className="rounded-3xl bg-[#00c9a7]/10 p-5">
                  <p className="text-sm uppercase tracking-[0.2em] text-[#E6F8F1]/80">Collection</p>
                  <h2 className="mt-3 text-2xl font-semibold">Hébergements signature</h2>
                </div>
                <div className="rounded-3xl bg-[#FF385C]/10 p-5">
                  <p className="text-sm uppercase tracking-[0.2em] text-[#E6F8F1]/80">Ambiance</p>
                  <h2 className="mt-3 text-2xl font-semibold">Design local</h2>
                </div>
              </div>
            </div>

            <div className="rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-[#00c9a7]/20 via-[#00b892]/10 to-[#FF385C]/15 p-6 shadow-2xl shadow-black/20">
              <p className="text-sm uppercase tracking-[0.24em] text-[#FF385C]">Pilier</p>
              <h2 className="mt-3 text-3xl font-semibold">Sérénité locale</h2>
              <p className="mt-4 text-sm text-white/80">
                Chaque séjour est sélectionné pour offrir un équilibre parfait entre confort moderne et immersion locale.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F6FEF9] py-16">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mb-12 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#FF385C]">Pourquoi nous choisir</p>
            <h2 className="mt-4 text-4xl font-semibold text-[#0F2940]">Un accueil local, un service haut de gamme</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {heroCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <div key={index} className="rounded-[2rem] border border-[#00c9a7]/10 bg-white p-8 shadow-lg shadow-[#00c9a7]/5">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-3xl bg-[#00c9a7]/10 text-[#00c9a7]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#0F2940] mb-3">{card.title}</h3>
                  <p className="text-sm text-[#475569]">{card.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#FF385C]">Nos collections</p>
            <h2 className="mt-3 text-3xl font-semibold text-[#0F2940]">Séjours pensés pour chaque envie</h2>
          </div>
          <button
            onClick={() => navigate('/search')}
            className="rounded-full border border-[#0F2940] px-6 py-3 text-sm font-semibold text-[#0F2940] transition hover:bg-[#0F2940]/5"
          >
            Explorer toutes
          </button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <div key={category.title} className="rounded-[2rem] border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-3xl bg-[#FF385C]/10 text-[#FF385C]">
                <category.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-[#0F2940] mb-2">{category.title}</h3>
              <p className="text-sm text-[#64748B]">{category.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#0F2940] py-16 text-white">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#00c9a7]">Destinations</p>
            <h2 className="mt-4 text-4xl font-semibold">Explorez les trésors du Bénin</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.map((destination) => (
              <div key={destination.city} className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:border-[#00c9a7]/50">
                <div className="relative h-64 overflow-hidden">
                  <img src={destination.image} alt={destination.city} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5">
                    <p className="text-sm uppercase tracking-[0.2em] text-[#00c9a7]">Destination</p>
                    <h3 className="mt-2 text-2xl font-semibold">{destination.city}</h3>
                  </div>
                </div>
                <div className="p-6 text-[#E2E8F0]">
                  <p className="text-sm leading-relaxed">{destination.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#FF385C]">À la une</p>
          <h2 className="mt-4 text-4xl font-semibold text-[#0F2940]">Séjours recommandés</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {featuredPlaces.map((place) => (
            <div key={place.id} className="group overflow-hidden rounded-[2rem] border border-gray-200 bg-white shadow-sm transition hover:shadow-lg">
              <div className="relative h-72 overflow-hidden">
                <img src={place.image} alt={place.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 text-white">
                  <p className="text-sm uppercase tracking-[0.2em]">{place.type}</p>
                  <h3 className="mt-2 text-2xl font-semibold">{place.title}</h3>
                </div>
              </div>
              <div className="space-y-4 p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-lg font-semibold text-[#0F2940]">{place.priceDisplay}</p>
                    <p className="text-sm text-[#64748B]">{place.location}</p>
                  </div>
                  <div className="flex items-center gap-2 text-[#FF385C]">
                    <Star className="h-4 w-4" />
                    <span>{place.rating.toFixed(1)}</span>
                  </div>
                </div>
                <p className="text-sm text-[#475569]">{place.description}</p>
                <button
                  onClick={() => navigate('/search')}
                  className="inline-flex items-center rounded-full bg-[#FF385C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#E31C5F]"
                >
                  Détails
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
