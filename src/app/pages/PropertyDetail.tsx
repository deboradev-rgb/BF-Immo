import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router";
import {
  ArrowLeft,
  Share2,
  Heart,
  Star,
  MapPin,
  Wifi,
  Wind,
  Zap,
  Car,
  Utensils,
  Tv,
  Users,
  BedDouble,
  Bath,
  MessageCircle,
  Calendar,
  Clock,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

// Données du logement (inchangées)
const property = {
  id: 1,
  title: "Appartement F3 moderne avec piscine",
  images: [
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80",
  ],
  price: "45,000",
  location: "Haie Vive, Cotonou",
  rating: 4.8,
  reviews: 124,
  host: {
    name: "Aminata K.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    joined: "2023",
    verified: true,
    responseRate: 98,
    responseTime: "dans l'heure",
    bio: "Passionnée d'hospitalité, je serai ravie de vous accueillir dans mon cocon.",
  },
  amenities: [
    { icon: Wifi, label: "Wi-Fi haut débit" },
    { icon: Wind, label: "Climatisation réversible" },
    { icon: Zap, label: "Groupe électrogène" },
    { icon: Car, label: "Parking sécurisé" },
    { icon: Utensils, label: "Cuisine équipée" },
    { icon: Tv, label: "TV 55'' 4K" },
  ],
  features: [
    { icon: Users, value: "4 voyageurs" },
    { icon: BedDouble, value: "2 chambres" },
    { icon: Bath, value: "2 salles de bain" },
  ],
  description:
    "Magnifique appartement F3 entièrement meublé dans le quartier résidentiel prisé de Haie Vive. Cet espace lumineux et moderne dispose de tout le confort nécessaire pour un séjour agréable : climatisation dans toutes les pièces, groupe électrogène, eau courante permanente, et accès à une piscine commune. Idéal pour les familles ou voyageurs d'affaires.",
  checkIn: "14:00",
  checkOut: "11:00",
  bedrooms: 2,
  beds: 3,
  bathrooms: 2,
};

const initialReviews = [
  {
    id: 1,
    user: "Jean-Pierre M.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    rating: 5,
    date: "Mars 2026",
    comment:
      "Excellent séjour ! L'appartement est exactement comme sur les photos, très propre et bien équipé. Aminata est une hôte très réactive.",
  },
  {
    id: 2,
    user: "Marie D.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    rating: 5,
    date: "Février 2026",
    comment:
      "Quartier calme et sécurisé, proche de tous les commerces. Le groupe électrogène est un vrai plus !",
  },
  {
    id: 3,
    user: "David L.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
    rating: 4.9,
    date: "Janvier 2026",
    comment:
      "Très bel appartement, bien équipé. La piscine est un atout majeur. Je recommande vivement.",
  },
];

export default function PropertyDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [currentImage, setCurrentImage] = useState(0);
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [liked, setLiked] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [reviews, setReviews] = useState(initialReviews);
  const [newReview, setNewReview] = useState({ user: "", rating: 5, comment: "" });
  const [animateElements, setAnimateElements] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setAnimateElements(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const nextImage = () => setCurrentImage((prev) => (prev + 1) % property.images.length);
  const prevImage = () => setCurrentImage((prev) => (prev - 1 + property.images.length) % property.images.length);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.user.trim() || !newReview.comment.trim()) return;
    const newId = reviews.length + 1;
    const reviewToAdd = {
      id: newId,
      user: newReview.user,
      avatar: `https://ui-avatars.com/api/?background=00c9a7&color=fff&name=${newReview.user.charAt(0)}`,
      rating: newReview.rating,
      date: new Date().toLocaleDateString("fr-FR", { month: "long", year: "numeric" }),
      comment: newReview.comment,
    };
    setReviews([reviewToAdd, ...reviews]);
    setNewReview({ user: "", rating: 5, comment: "" });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header fixe */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-5 py-3 flex justify-between items-center">
          <button
            onClick={() => navigate("/s/logements")}
            className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-all"
          >
            <ArrowLeft className="w-5 h-5 stroke-[#0F2940]" />
          </button>
          <div className="flex gap-3">
            <button className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-all">
              <Share2 className="w-5 h-5 stroke-[#0F2940]" />
            </button>
            <button
              onClick={() => setLiked(!liked)}
              className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center transition-all"
            >
              <Heart
                className={`w-5 h-5 transition-colors ${
                  liked ? "fill-[#00c9a7] stroke-[#00c9a7]" : "stroke-[#0F2940]"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Galerie (mode plein écran) */}
      {showAllPhotos ? (
        <div className="fixed inset-0 bg-black z-50 overflow-auto">
          <div className="sticky top-0 bg-black/80 p-5">
            <button onClick={() => setShowAllPhotos(false)} className="text-white">
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="space-y-2 p-2">
            {property.images.map((img, i) => (
              <img key={i} src={img} className="w-full h-auto" alt={`Photo ${i + 1}`} />
            ))}
          </div>
        </div>
      ) : (
        <div className="relative max-w-7xl mx-auto px-5 mt-5">
          <div className="relative rounded-2xl overflow-hidden shadow-lg group">
            <img
              src={property.images[currentImage]}
              alt={property.title}
              className="w-full h-[32rem] object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {property.images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur rounded-full p-2 hover:bg-white transition-all opacity-0 group-hover:opacity-100"
                >
                  <ChevronLeft className="w-6 h-6 stroke-[#0F2940]" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur rounded-full p-2 hover:bg-white transition-all opacity-0 group-hover:opacity-100"
                >
                  <ChevronRight className="w-6 h-6 stroke-[#0F2940]" />
                </button>
              </>
            )}
            <button
              onClick={() => setShowAllPhotos(true)}
              className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-4 py-2 rounded-full text-sm font-medium text-[#0F2940] shadow-lg hover:bg-white transition"
            >
              Voir toutes les photos
            </button>
            {/* Thumbnails */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {property.images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImage(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === currentImage ? "w-6 bg-[#00c9a7]" : "w-2 bg-white/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Contenu principal centré */}
      <div
        ref={sectionRef}
        className={`max-w-4xl mx-auto px-5 py-10 transition-all duration-700 ${
          animateElements ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* En-tête du logement */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-[#0F2940] mb-3">{property.title}</h1>
          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Star className="w-5 h-5 fill-[#00c9a7] stroke-[#00c9a7]" />
              <span className="font-medium text-[#0F2940]">{property.rating}</span>
              <span className="text-gray-500">({property.reviews} avis)</span>
            </div>
            <span className="text-gray-300">•</span>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{property.location}</span>
            </div>
            <span className="bg-[#00c9a7]/10 text-[#00c9a7] text-xs font-semibold px-3 py-1 rounded-full">
              Superhôte
            </span>
          </div>
        </div>

        {/* Grille des caractéristiques */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {property.features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div key={idx} className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl">
                <Icon className="w-6 h-6 stroke-[#00c9a7]" />
                <span className="text-gray-700">{feature.value}</span>
              </div>
            );
          })}
        </div>

        {/* Carte de l'hôte */}
        <div className="bg-gradient-to-r from-gray-50 to-white rounded-2xl p-5 mb-10 flex flex-col sm:flex-row items-start sm:items-center gap-5 shadow-sm">
          <img
            src={property.host.image}
            alt={property.host.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-[#00c9a7]"
          />
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-[#0F2940]">
              Hôte : {property.host.name}
              {property.host.verified && (
                <CheckCircle className="inline w-5 h-5 ml-1 text-[#00c9a7]" />
              )}
            </h3>
            <p className="text-gray-500 text-sm">Membre depuis {property.host.joined}</p>
            <div className="flex flex-wrap gap-2 mt-2 text-xs">
              <span className="bg-white rounded-full px-3 py-1 shadow-sm">
                Taux réponse {property.host.responseRate}%
              </span>
              <span className="bg-white rounded-full px-3 py-1 shadow-sm">
                Répond {property.host.responseTime}
              </span>
            </div>
          </div>
          <button className="border border-gray-200 rounded-full p-2 hover:bg-white transition hover:scale-105">
            <MessageCircle className="w-5 h-5 stroke-[#00c9a7]" />
          </button>
        </div>

        {/* Description */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0F2940] mb-3">📖 À propos</h2>
          <p className="text-gray-700 leading-relaxed">
            {showFullDescription ? property.description : property.description.slice(0, 280) + "…"}
          </p>
          <button
            onClick={() => setShowFullDescription(!showFullDescription)}
            className="text-[#00c9a7] font-medium mt-2 hover:underline"
          >
            {showFullDescription ? "Voir moins" : "Lire la suite"}
          </button>
        </div>

        {/* Équipements */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0F2940] mb-4">🛋️ Équipements</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {property.amenities.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition">
                  <div className="w-10 h-10 bg-[#f4fffe] rounded-xl flex items-center justify-center">
                    <Icon className="w-5 h-5 stroke-[#00c9a7]" />
                  </div>
                  <span className="text-gray-700">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Horaires */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0F2940] mb-4">⏰ Informations pratiques</h2>
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 stroke-[#00c9a7]" />
              <div>
                <p className="text-sm text-gray-500">Arrivée</p>
                <p className="font-medium">{property.checkIn}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 stroke-[#00c9a7]" />
              <div>
                <p className="text-sm text-gray-500">Départ</p>
                <p className="font-medium">{property.checkOut}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Avis */}
        <div className="mb-10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold text-[#0F2940]">💬 {property.reviews} avis</h2>
            <button className="text-[#00c9a7] text-sm font-medium hover:underline">Voir tout</button>
          </div>
          <div className="space-y-5 max-h-96 overflow-y-auto pr-2">
            {reviews.map((review) => (
              <div key={review.id} className="bg-gray-50 rounded-xl p-4 transition hover:shadow">
                <div className="flex items-start gap-3">
                  <img src={review.avatar} alt={review.user} className="w-10 h-10 rounded-full object-cover" />
                  <div className="flex-1">
                    <div className="flex flex-wrap justify-between items-center gap-2">
                      <h4 className="font-semibold text-[#0F2940]">{review.user}</h4>
                      <div className="flex items-center gap-1 bg-white px-2 py-1 rounded-full">
                        <Star className="w-3 h-3 fill-[#00c9a7] stroke-[#00c9a7]" />
                        <span className="text-sm font-medium">{review.rating}</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{review.date}</p>
                    <p className="text-gray-700 text-sm mt-2">{review.comment}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Ajouter un avis */}
          <div className="mt-6 p-5 bg-gray-50 rounded-xl">
            <h3 className="font-semibold text-[#0F2940] mb-3">Partagez votre expérience</h3>
            <form onSubmit={handleAddReview} className="space-y-4">
              <input
                type="text"
                placeholder="Votre nom"
                value={newReview.user}
                onChange={(e) => setNewReview({ ...newReview, user: e.target.value })}
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00c9a7]"
                required
              />
              <div className="flex items-center gap-2">
                <span className="text-sm">Note :</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewReview({ ...newReview, rating: star })}
                      className="focus:outline-none"
                    >
                      <Star
                        className={`w-5 h-5 transition ${
                          star <= newReview.rating
                            ? "fill-[#00c9a7] stroke-[#00c9a7]"
                            : "fill-gray-200 stroke-gray-300"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                placeholder="Votre commentaire..."
                rows={3}
                value={newReview.comment}
                onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00c9a7]"
                required
              />
              <button
                type="submit"
                className="bg-[#00c9a7] text-[#0F2940] px-6 py-2 rounded-full font-medium hover:bg-[#00b892] transition"
              >
                Publier
              </button>
            </form>
          </div>
        </div>

        {/* Localisation */}
        <div>
          <h2 className="text-2xl font-semibold text-[#0F2940] mb-4">📍 Lieu</h2>
          <div className="relative w-full h-64 rounded-2xl overflow-hidden shadow-md">
            <iframe
              title="Carte"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.123456789!2d2.4167!3d6.3667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1020a44f6b9c7e9b%3A0x9b4b5c1e4f5a6b7!2sCotonou!5e0!3m2!1sfr!2sbj!4v1680000000000!5m2!1sfr!2sbj"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              className="rounded-2xl"
            ></iframe>
          </div>
          <p className="text-sm text-gray-600 mt-3">
            {property.location} — quartier résidentiel calme, proche des commerces, restaurants et de la lagune.
          </p>
        </div>
      </div>

      {/* Barre de réservation flottante */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-gray-200 px-5 py-4 z-40 shadow-xl">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div>
            <p className="text-xs text-gray-500">À partir de</p>
            <p className="text-2xl font-bold text-[#0F2940]">
              {property.price} FCFA <span className="text-sm font-normal">/ nuit</span>
            </p>
          </div>
          <button
            onClick={() => navigate(`/booking/${id}`)}
            className="bg-[#00c9a7] text-[#0F2940] px-8 py-3 rounded-full font-semibold shadow-md hover:bg-[#00b892] transition transform hover:scale-105 active:scale-95"
          >
            Réserver
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out;
        }
      `}</style>
    </div>
  );
}