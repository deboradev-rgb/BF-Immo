import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import {
  ArrowLeft,
  Calendar,
  Users,
  CreditCard,
  Smartphone,
  Shield,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  MapPin,
  Star,
  Clock,
  Home,
  Sparkles,
} from "lucide-react";

const paymentMethods = [
  { id: "mtn", name: "MTN Mobile Money", icon: Smartphone, popular: true },
  { id: "moov", name: "Moov Money", icon: Smartphone, popular: true },
  { id: "orange", name: "Orange Money", icon: Smartphone },
  { id: "card", name: "Carte bancaire", icon: CreditCard },
];

export default function Booking() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [step, setStep] = useState(1);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("mtn");
  const [confirmed, setConfirmed] = useState(false);
  const [animateStep, setAnimateStep] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");

  const property = {
    title: "Appartement F3 moderne avec piscine",
    price: 45000,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&q=80",
    location: "Haie Vive, Cotonou",
    rating: 4.8,
    reviews: 124,
  };

  const nights = 3;
  const subtotal = property.price * nights;
  const serviceFee = subtotal * 0.12;
  const total = subtotal + serviceFee;

  useEffect(() => {
    setAnimateStep(true);
    const timer = setTimeout(() => setAnimateStep(false), 300);
    return () => clearTimeout(timer);
  }, [step]);

  const handleConfirmBooking = () => {
    setConfirmed(true);
    setTimeout(() => navigate("/"), 3000);
  };

  const isStep1Valid = checkIn && checkOut && new Date(checkOut) > new Date(checkIn);
  const isStep2Valid = paymentMethod !== "mtn" || (paymentMethod === "mtn" && phoneNumber.length >= 8);

  if (confirmed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#f4fffe] to-white p-4">
        <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 text-center transform transition-all duration-700 animate-scaleUp">
          <div className="w-24 h-24 mx-auto bg-gradient-to-br from-[#00c9a7] to-[#00b396] rounded-full flex items-center justify-center mb-6 shadow-lg">
            <CheckCircle className="w-12 h-12 stroke-white" strokeWidth={2} />
          </div>
          <h2 className="text-2xl font-bold text-[#0F2940] mb-3">Réservation confirmée !</h2>
          <p className="text-gray-600 mb-6">Vous allez recevoir un SMS et un WhatsApp avec les détails de votre séjour.</p>
          <div className="bg-[#f4fffe] rounded-2xl p-4 mb-6 border border-[#00c9a7]/20">
            <p className="text-sm text-gray-600 mb-1">Code de réservation</p>
            <p className="text-xl font-mono font-bold text-[#0F2940]">BF-{id}-2026</p>
          </div>
          <button onClick={() => navigate("/")} className="w-full bg-[#00c9a7] text-[#0F2940] py-3 rounded-full font-semibold hover:bg-[#00b892] transition-all shadow-md">
            Retour à l'accueil
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-[#f4fffe] pb-32">
      {/* Header avec retour */}
      <div className="sticky top-0 bg-white/90 backdrop-blur-md z-40 border-b border-gray-100 shadow-sm">
        <div className="max-w-3xl mx-auto px-5">
          <div className="flex items-center gap-4 py-4">
            <button
              onClick={() => navigate(`/property/${id}`)}
              className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-all hover:scale-105 active:scale-95"
            >
              <ArrowLeft className="w-5 h-5 stroke-[#0F2940]" />
            </button>
            <h1 className="text-xl font-semibold text-[#0F2940]">Réservation</h1>
          </div>

          {/* Stepper horizontal centré */}
          <div className="flex justify-center pb-6">
            <div className="flex items-center w-full max-w-sm">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex-1 flex items-center">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                      s <= step
                        ? "bg-[#0F2940] text-white shadow-md"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    {s}
                  </div>
                  {s < 3 && (
                    <div
                      className={`flex-1 h-1 mx-2 rounded-full transition-all duration-500 ${
                        s < step ? "bg-[#00c9a7]" : "bg-gray-200"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Contenu principal centré */}
      <div className="max-w-3xl mx-auto px-5 py-8">
        <div
          className={`transition-all duration-500 transform ${
            animateStep ? "opacity-0 translate-x-4" : "opacity-100 translate-x-0"
          }`}
        >
          {/* Carte récapitulative du logement */}
          <div className="bg-white rounded-2xl p-5 mb-8 shadow-md hover:shadow-lg transition-all flex gap-5 items-center border border-gray-100">
            <img
              src={property.image}
              alt={property.title}
              className="w-24 h-24 rounded-xl object-cover shadow-sm"
            />
            <div className="flex-1">
              <h3 className="font-bold text-[#0F2940] text-lg">{property.title}</h3>
              <div className="flex items-center gap-3 mt-1 flex-wrap">
                <div className="flex items-center gap-1 text-gray-500 text-sm">
                  <MapPin className="w-4 h-4" />
                  <span>{property.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-[#00c9a7] stroke-[#00c9a7]" />
                  <span className="text-sm font-medium">{property.rating}</span>
                  <span className="text-xs text-gray-500">({property.reviews} avis)</span>
                </div>
              </div>
              <p className="text-[#0F2940] font-semibold mt-2">
                {property.price.toLocaleString()} FCFA <span className="text-sm font-normal text-gray-500">/ nuit</span>
              </p>
            </div>
          </div>

          {/* ÉTAPE 1 : Dates et voyageurs */}
          {step === 1 && (
            <div className="bg-white rounded-2xl shadow-md p-6 space-y-6 animate-fadeIn">
              <div className="flex items-center gap-3 pb-2 border-b border-gray-100">
                <Calendar className="w-6 h-6 stroke-[#00c9a7]" />
                <h2 className="text-xl font-semibold text-[#0F2940]">Dates du séjour</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">Arrivée</label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:border-[#00c9a7] focus:ring-2 focus:ring-[#00c9a7]/20 outline-none transition-all"
                    min={new Date().toISOString().split("T")[0]}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">Départ</label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:border-[#00c9a7] focus:ring-2 focus:ring-[#00c9a7]/20 outline-none transition-all"
                    min={checkIn || new Date().toISOString().split("T")[0]}
                  />
                </div>
              </div>
              {checkIn && checkOut && new Date(checkOut) <= new Date(checkIn) && (
                <p className="text-xs text-red-500 animate-pulse">La date de départ doit être après l'arrivée.</p>
              )}

<div className="flex items-center justify-between bg-gray-50 p-3 rounded-xl mt-4">
  <button
    onClick={() => setGuests(Math.max(1, guests - 1))}
    className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-xl font-bold text-[#0F2940] shadow-sm hover:bg-gray-100 transition-all"
  >
    -
  </button>
  <span className="text-xl font-semibold text-[#0F2940]">
    {guests} {guests > 1 ? "voyageurs" : "voyageur"}
  </span>
  <button
    onClick={() => setGuests(Math.min(10, guests + 1))}
    className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-xl font-bold text-[#0F2940] shadow-sm hover:bg-gray-100 transition-all"
  >
    +
  </button>
</div>
            </div>
          )}

          {/* ÉTAPE 2 : Mode de paiement */}
          {step === 2 && (
            <div className="bg-white rounded-2xl shadow-md p-6 space-y-6 animate-fadeIn">
              <div className="flex items-center gap-3 pb-2 border-b border-gray-100">
                <CreditCard className="w-6 h-6 stroke-[#00c9a7]" />
                <h2 className="text-xl font-semibold text-[#0F2940]">Mode de paiement</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {paymentMethods.map((method) => {
                  const Icon = method.icon;
                  return (
                    <button
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id)}
                      className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                        paymentMethod === method.id
                          ? "border-[#00c9a7] bg-[#f4fffe] shadow-md"
                          : "border-gray-200 bg-white hover:border-gray-300"
                      }`}
                    >
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                          paymentMethod === method.id ? "bg-[#00c9a7]" : "bg-gray-100"
                        }`}
                      >
                        <Icon className={`w-6 h-6 ${paymentMethod === method.id ? "stroke-white" : "stroke-gray-600"}`} />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-[#0F2940]">{method.name}</p>
                        {method.popular && (
                          <p className="text-xs text-[#00c9a7] font-semibold">Populaire</p>
                        )}
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          paymentMethod === method.id ? "border-[#00c9a7]" : "border-gray-300"
                        }`}
                      >
                        {paymentMethod === method.id && <div className="w-3 h-3 rounded-full bg-[#00c9a7]" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              {paymentMethod === "mtn" && (
                <div className="mt-4 p-4 bg-gray-50 rounded-xl animate-slideDown">
                  <label className="text-sm font-medium text-gray-700 block mb-2">Numéro MTN Mobile Money</label>
                  <input
                    type="tel"
                    placeholder="01 23 45 67 89"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 focus:border-[#00c9a7] outline-none transition-all"
                  />
                  <p className="text-xs text-gray-500 mt-1">Format : 01 XX XX XX XX</p>
                </div>
              )}
            </div>
          )}

          {/* ÉTAPE 3 : Récapitulatif */}
          {step === 3 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-gradient-to-br from-[#0F2940] to-[#1a3f5c] rounded-2xl p-6 text-white shadow-lg">
                <div className="flex items-center gap-2 mb-3">
                  <Shield className="w-5 h-5" />
                  <span className="font-semibold">Paiement sécurisé</span>
                </div>
                <p className="text-sm text-white/80 leading-relaxed">
                  Vos informations sont protégées par chiffrement. Vous ne serez débité qu'après confirmation de l'hôte.
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-md p-6">
                <h3 className="text-lg font-semibold text-[#0F2940] mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 stroke-[#00c9a7]" />
                  Récapitulatif de votre séjour
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">{property.price.toLocaleString()} FCFA × {nights} nuits</span>
                    <span className="font-medium text-[#0F2940]">{subtotal.toLocaleString()} FCFA</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">Frais de service</span>
                    <span className="font-medium text-[#0F2940]">{serviceFee.toLocaleString()} FCFA</span>
                  </div>
                  <div className="flex justify-between pt-3">
                    <span className="font-bold text-[#0F2940] text-lg">Total</span>
                    <span className="text-2xl font-bold text-[#0F2940]">{total.toLocaleString()} FCFA</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#f4fffe] rounded-2xl p-5 border-l-4 border-[#00c9a7] shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-5 h-5 stroke-[#00c9a7]" />
                  <h4 className="font-semibold text-[#0F2940]">Politique d'annulation</h4>
                </div>
                <p className="text-sm text-gray-700">
                  Annulation gratuite jusqu'à 24h avant l'arrivée. Remboursement intégral sous 48h.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Barre d'action flottante centrée */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-gray-200 px-5 py-4 z-40 shadow-lg">
        <div className="max-w-2xl mx-auto flex gap-3">
          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              className="flex-1 py-3 border border-gray-300 rounded-full text-[#0F2940] font-medium hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
            >
              <ChevronLeft className="w-4 h-4" /> Retour
            </button>
          )}
          <button
            onClick={() => (step < 3 ? setStep(step + 1) : handleConfirmBooking())}
            className={`flex-1 py-3 rounded-full font-semibold transition-all flex items-center justify-center gap-2 shadow-md active:scale-95 ${
              (step === 1 && !isStep1Valid) || (step === 2 && !isStep2Valid)
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-[#00c9a7] text-[#0F2940] hover:bg-[#00b892]"
            }`}
            disabled={(step === 1 && !isStep1Valid) || (step === 2 && !isStep2Valid)}
          >
            {step === 3 ? "Confirmer et payer" : "Continuer"}
            {step < 3 && <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleUp {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.4s ease-out; }
        .animate-scaleUp { animation: scaleUp 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1); }
        .animate-slideDown { animation: slideDown 0.3s ease-out; }
      `}</style>
    </div>
  );
}