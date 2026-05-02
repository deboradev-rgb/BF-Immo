import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { 
  Star, Bed, Bath, Heart, Filter, ChevronDown, ArrowLeft, 
  Share2, Sparkles, Award, Crown, Key, MapPin, Check, X, 
  Calendar, Smartphone, CreditCard, Phone, Wifi, Tv, Car, Coffee 
} from "lucide-react";

type CityProperty = {
  id: number;
  title: string;
  location: string;
  price: string;
  rating: number;
  reviews: number;
  image: string;
  beds: number;
  baths: number;
  description: string;
  longDescription?: string;
  host?: string;
  hostImage?: string;
  hostSince?: string;
  superhost?: boolean;
  responseRate?: number;
  responseTime?: string;
  amenities?: string[];
  checkInTime?: string;
  checkOutTime?: string;
  selfCheckIn?: boolean;
  walkScore?: string;
  testimonials?: { name: string; date: string; text: string; rating: number; avatar?: string }[];
};

// Fonction utilitaire pour générer des témoignages par défaut
const generateDefaultTestimonials = (property: CityProperty) => {
  const baseName = property.title.split(" ")[0];
  return [
    { name: "Marie C.", date: "Il y a 2 semaines", text: `Séjour magnifique dans ce ${property.title.toLowerCase()}. Très propre et bien situé.`, rating: 4.8, avatar: "" },
    { name: "Jean D.", date: "Il y a 1 mois", text: `Excellente expérience, je recommande vivement ce logement. L'hôte est très accueillant.`, rating: 4.7, avatar: "" },
    { name: "Sophie L.", date: "Il y a 3 semaines", text: `Parfait pour un séjour en famille. Tout était conforme à la description.`, rating: 4.9, avatar: "" }
  ];
};

const cityCategoryData: Record<string, { title: string; properties: CityProperty[] }> = {
  portonovo: {
    title: "Porto-Novo",
    properties: [
      {
        id: 7,
        title: "Maison traditionnelle",
        location: "Porto-Novo",
        price: "45 000 FCFA / nuit",
        rating: 4.6,
        reviews: 45,
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&q=80",
        beds: 3,
        baths: 2,
        description: "Authentique maison traditionnelle au cœur de Porto-Novo.",
        longDescription: "Cette maison traditionnelle vous plonge dans l'authenticité béninoise. Décoration locale, espace jardin et accueil chaleureux.",
        host: "Adélaïde",
        hostImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
        hostSince: "3 ans",
        superhost: true,
        responseRate: 97,
        responseTime: "dans l'heure",
        amenities: ["Wifi", "Cuisine", "Jardin", "Parking gratuit"],
        checkInTime: "14:00",
        checkOutTime: "11:00",
        selfCheckIn: false,
        testimonials: [
          { name: "Luc", date: "mars 2026", text: "Magnifique maison, très propre, propriétaire très accueillante.", rating: 5, avatar: "" },
          { name: "Amina", date: "février 2026", text: "Un vrai dépaysement, j'ai adoré l'ambiance traditionnelle.", rating: 4.8, avatar: "" },
          { name: "Pierre", date: "janvier 2026", text: "Excellent séjour, je recommande.", rating: 4.7, avatar: "" }
        ]
      },
      {
        id: 8,
        title: "Appartement moderne",
        location: "Porto-Novo",
        price: "55 000 FCFA / nuit",
        rating: 4.7,
        reviews: 38,
        image: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=1200&q=80",
        beds: 2,
        baths: 1,
        description: "Appartement moderne avec vue sur la ville.",
        longDescription: "Appartement entièrement rénové dans une résidence sécurisée, vue panoramique sur Porto-Novo.",
        host: "Gilles",
        hostImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
        hostSince: "2 ans",
        superhost: false,
        responseRate: 92,
        responseTime: "quelques heures",
        amenities: ["Ascenseur", "Wifi", "Climatisation", "Cuisine équipée"],
        checkInTime: "15:00",
        checkOutTime: "10:00",
        selfCheckIn: true,
      },
    ],
  },
  abomeycalavi: {
    title: "Abomey-Calavi",
    properties: [
      {
        id: 9,
        title: "Villa calme",
        location: "Abomey-Calavi",
        price: "65 000 FCFA / nuit",
        rating: 4.8,
        reviews: 52,
        image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80",
        beds: 3,
        baths: 2,
        description: "Villa paisible dans un quartier résidentiel.",
        longDescription: "Villa avec jardin, piscine privée et espaces de vie spacieux. Idéal pour les familles.",
        host: "Chantal",
        hostImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
        hostSince: "4 ans",
        superhost: true,
        responseRate: 99,
        responseTime: "dans l'heure",
        amenities: ["Piscine", "Jardin", "Wifi", "Parking", "Cuisine"],
        checkInTime: "14:00",
        checkOutTime: "12:00",
        selfCheckIn: true,
      },
    ],
  },
  akpakpa: {
    title: "Akpakpa",
    properties: [
      {
        id: 10,
        title: "Studio économique",
        location: "Akpakpa, Cotonou",
        price: "25 000 FCFA / nuit",
        rating: 4.5,
        reviews: 67,
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
        beds: 1,
        baths: 1,
        description: "Studio économique bien situé.",
        longDescription: "Studio fonctionnel, proche des commodités, parfait pour un court séjour.",
        host: "David",
        hostImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
        hostSince: "1 an",
        superhost: false,
        responseRate: 88,
        responseTime: "quelques heures",
        amenities: ["Wifi", "Climatisation", "Réfrigérateur"],
        checkInTime: "12:00",
        checkOutTime: "10:00",
        selfCheckIn: true,
      },
    ],
  },
  menontin: {
    title: "Menontin",
    properties: [
      {
        id: 11,
        title: "Appartement confort",
        location: "Menontin, Cotonou",
        price: "40 000 FCFA / nuit",
        rating: 4.6,
        reviews: 43,
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
        beds: 2,
        baths: 1,
        description: "Appartement confortable dans un quartier animé.",
        longDescription: "Appartement lumineux avec balcon, proche des transports et commerces.",
        host: "Martine",
        hostImage: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&q=80",
        hostSince: "2 ans",
        superhost: true,
        responseRate: 96,
        responseTime: "dans l'heure",
        amenities: ["Balcon", "Wifi", "Cuisine", "TV"],
        checkInTime: "15:00",
        checkOutTime: "11:00",
        selfCheckIn: true,
      },
    ],
  },
  fidjrosse: {
    title: "Fidjrossè",
    properties: [
      {
        id: 1,
        title: "Villa luxueuse avec piscine",
        location: "Fidjrossè, Cotonou",
        price: "125 000 FCFA / nuit",
        rating: 4.9,
        reviews: 128,
        image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80",
        beds: 4,
        baths: 3,
        description: "Magnifique villa avec piscine privée, jardin tropical et vue imprenable.",
        longDescription: "Villa de standing avec grande piscine, terrasse aménagée et personnel sur demande.",
        host: "Sophie",
        hostImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
        hostSince: "5 ans",
        superhost: true,
        responseRate: 99,
        responseTime: "dans l'heure",
        amenities: ["Piscine", "Jardin", "Wifi", "Parking", "Personnel"],
        checkInTime: "14:00",
        checkOutTime: "12:00",
        selfCheckIn: false,
        testimonials: [
          { name: "Alain", date: "mai 2026", text: "Séjour de rêve, villa parfaite pour une famille.", rating: 5, avatar: "" },
          { name: "Béatrice", date: "avril 2026", text: "Un cadre idyllique, personnel très professionnel.", rating: 4.9, avatar: "" },
          { name: "Claude", date: "mars 2026", text: "La piscine est magnifique, nous reviendrons.", rating: 4.8, avatar: "" }
        ]
      },
    ],
  },
  abomey: {
    title: "Abomey",
    properties: [
      {
        id: 12,
        title: "Villa Abomey",
        location: "Abomey",
        price: "70 000 FCFA / nuit",
        rating: 4.7,
        reviews: 34,
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&q=80",
        beds: 3,
        baths: 2,
        description: "Villa historique près des palais royaux.",
        longDescription: "Villa restaurée avec goût, située à proximité des musées et sites historiques.",
        host: "Paul",
        hostImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
        hostSince: "3 ans",
        superhost: true,
        responseRate: 98,
        responseTime: "dans l'heure",
        amenities: ["Jardin", "Climatisation", "Wifi", "Parking"],
        checkInTime: "15:00",
        checkOutTime: "11:00",
        selfCheckIn: true,
      },
    ],
  },
  parakou: {
    title: "Parakou",
    properties: [
      {
        id: 13,
        title: "Parakou Lodge",
        location: "Parakou",
        price: "60 000 FCFA / nuit",
        rating: 4.5,
        reviews: 28,
        image: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=1200&q=80",
        beds: 2,
        baths: 2,
        description: "Lodge confortable au cœur de Parakou.",
        longDescription: "Lodge moderne avec restaurant, piscine et espaces de détente.",
        host: "Fatima",
        hostImage: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&q=80",
        hostSince: "4 ans",
        superhost: true,
        responseRate: 95,
        responseTime: "dans l'heure",
        amenities: ["Piscine", "Restaurant", "Wifi", "Parking"],
        checkInTime: "14:00",
        checkOutTime: "11:00",
        selfCheckIn: false,
      },
    ],
  },
  dassa: {
    title: "Dassa-Zoumè",
    properties: [
      {
        id: 14,
        title: "Dassa Resort",
        location: "Dassa-Zoumè",
        price: "50 000 FCFA / nuit",
        rating: 4.6,
        reviews: 41,
        image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80",
        beds: 2,
        baths: 1,
        description: "Resort avec vue sur les collines.",
        longDescription: "Resort paisible avec piscine à débordement et vue magnifique sur les montagnes.",
        host: "Cyril",
        hostImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
        hostSince: "2 ans",
        superhost: true,
        responseRate: 97,
        responseTime: "dans l'heure",
        amenities: ["Piscine", "Vue montagne", "Wifi", "Parking"],
        checkInTime: "15:00",
        checkOutTime: "12:00",
        selfCheckIn: true,
      },
    ],
  },
  ouidah: {
    title: "Ouidah",
    properties: [
      {
        id: 15,
        title: "Ouidah Beach House",
        location: "Ouidah",
        price: "55 000 FCFA / nuit",
        rating: 4.7,
        reviews: 56,
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
        beds: 3,
        baths: 2,
        description: "Maison de plage avec accès direct à la mer.",
        longDescription: "Maison de charme en bord de mer avec grande terrasse et accès privé à la plage.",
        host: "Juliette",
        hostImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
        hostSince: "3 ans",
        superhost: true,
        responseRate: 100,
        responseTime: "dans l'heure",
        amenities: ["Accès plage", "Terrasse", "Wifi", "Cuisine"],
        checkInTime: "14:00",
        checkOutTime: "11:00",
        selfCheckIn: true,
      },
    ],
  },
  grandpopo: {
    title: "Grand-Popo",
    properties: [
      {
        id: 16,
        title: "Grand-Popo Paradise",
        location: "Grand-Popo",
        price: "80 000 FCFA / nuit",
        rating: 4.9,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
        beds: 4,
        baths: 3,
        description: "Paradis tropical en bord de mer.",
        longDescription: "Villa de luxe avec piscine, jardin tropical et vue sur l'océan. Personnel à disposition.",
        host: "Koffi",
        hostImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
        hostSince: "4 ans",
        superhost: true,
        responseRate: 98,
        responseTime: "dans l'heure",
        amenities: ["Piscine", "Jardin", "Personnel", "Wifi", "Parking"],
        checkInTime: "15:00",
        checkOutTime: "12:00",
        selfCheckIn: false,
        testimonials: [
          { name: "Emilie", date: "avril 2026", text: "Séjour exceptionnel, cadre idyllique, service parfait.", rating: 5, avatar: "" },
          { name: "François", date: "mars 2026", text: "Le paradis sur terre, nous reviendrons absolument.", rating: 4.9, avatar: "" },
          { name: "Ghislaine", date: "février 2026", text: "Tout était parfait : la villa, le personnel, la plage.", rating: 5, avatar: "" }
        ]
      },
    ],
  },
};

// Remplir les témoignages manquants pour les propriétés sans testimonials
for (const cat of Object.values(cityCategoryData)) {
  for (const prop of cat.properties) {
    if (!prop.testimonials) {
      prop.testimonials = generateDefaultTestimonials(prop);
    }
    // Ajouter priceNumber pour faciliter les calculs
    (prop as any).priceNumber = parseInt(prop.price.replace(/\D/g, ""));
  }
}

const filters = ["Tous", "Prix croissant", "Prix décroissant", "Mieux notés"];

const getMapUrl = (query: string) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;

const ensureMinimumProperties = (properties: CityProperty[], minCount: number) => {
  if (properties.length >= minCount) return properties;
  const extended = [...properties];
  let index = 0;
  while (extended.length < minCount) {
    const base = properties[index % properties.length];
    const copyIndex = Math.floor(index / properties.length) + 2;
    extended.push({
      ...base,
      id: base.id * 10 + copyIndex,
      title: `${base.title} ${copyIndex}`,
      description: `${base.description} (Suite ${copyIndex})`,
      longDescription: `${base.longDescription || base.description} (Variante)`,
      testimonials: base.testimonials?.map(t => ({ ...t, name: `${t.name} (suite)` })) || generateDefaultTestimonials(base),
    });
    index += 1;
  }
  return extended;
};

// ==================== MODAL CHECKOUT (couleurs modifiées) ====================
const CheckoutModal = ({ property, checkIn, checkOut, guests, totalPrice, onClose }: any) => {
  const [paymentMethod, setPaymentMethod] = useState<"mtn" | "orange" | "card">("mtn");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Paiement de ${totalPrice.toLocaleString()} FCFA via ${
      paymentMethod === 'mtn' ? 'MTN Mobile Money' : paymentMethod === 'orange' ? 'Orange Money' : 'Carte bancaire'
    } accepté. Merci pour votre réservation !`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
        <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
          <h2 className="text-xl font-semibold">Confirmer et payer</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100"><X className="w-5 h-5" /></button>
        </div>
        <div className="flex flex-col lg:flex-row h-full overflow-y-auto">
          <div className="lg:w-3/5 p-6 space-y-6 border-r">
            <div>
              <h3 className="font-semibold text-lg mb-2">Choisissez quand vous souhaitez payer</h3>
              <div className="space-y-2">
                <div className="border rounded-lg p-3 border-[#00c9a7] bg-[#00c9a7]/5">
                  <div className="flex justify-between"><span className="font-medium">Payez {totalPrice.toLocaleString()} FCFA maintenant</span><span>✓</span></div>
                  <div className="text-xs text-gray-500">Paiement immédiat, non remboursable</div>
                </div>
                <div className="border rounded-lg p-3 border-gray-200 opacity-50">
                  <div className="flex justify-between"><span>Payer en 3 fois avec Klarna</span><span>Indisponible</span></div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Ajoutez un mode de paiement</h3>
              <div className="flex gap-3 flex-wrap mb-4">
                <button onClick={() => setPaymentMethod("mtn")} className={`flex items-center gap-2 px-4 py-2 rounded-full border ${paymentMethod === "mtn" ? "border-[#00c9a7] bg-[#00c9a7]/5" : "border-gray-300"}`}>
                  <Smartphone className="w-4 h-4"/> MTN Mobile Money
                </button>
                <button onClick={() => setPaymentMethod("orange")} className={`flex items-center gap-2 px-4 py-2 rounded-full border ${paymentMethod === "orange" ? "border-[#00c9a7] bg-[#00c9a7]/5" : "border-gray-300"}`}>
                  <Smartphone className="w-4 h-4"/> Orange Money
                </button>
                <button onClick={() => setPaymentMethod("card")} className={`flex items-center gap-2 px-4 py-2 rounded-full border ${paymentMethod === "card" ? "border-[#00c9a7] bg-[#00c9a7]/5" : "border-gray-300"}`}>
                  <CreditCard className="w-4 h-4"/> Carte bancaire
                </button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-3">
                {(paymentMethod === "mtn" || paymentMethod === "orange") && (
                  <div>
                    <label className="block text-sm font-medium mb-1">Numéro de téléphone</label>
                    <div className="flex items-center border rounded-lg p-2">
                      <Phone className="w-5 h-5 text-gray-400 mr-2" />
                      <input type="tel" placeholder="XX XX XX XX" className="flex-1 outline-none" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} required />
                    </div>
                  </div>
                )}
                {paymentMethod === "card" && (
                  <>
                    <div>
                      <label className="block text-sm font-medium mb-1">Numéro de carte</label>
                      <input type="text" placeholder="1234 5678 9012 3456" className="w-full border rounded-lg p-2" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} required />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div><label>Date d'expiration</label><input type="text" placeholder="MM/AA" className="w-full border rounded-lg p-2" value={expiry} onChange={(e) => setExpiry(e.target.value)} required /></div>
                      <div><label>CVV</label><input type="text" placeholder="123" className="w-full border rounded-lg p-2" value={cvv} onChange={(e) => setCvv(e.target.value)} required /></div>
                    </div>
                  </>
                )}
                <button type="submit" className="w-full bg-[#00c9a7] text-[#0F2940] py-3 rounded-lg font-semibold mt-4 hover:bg-[#00b892] transition-colors">Confirmer et payer</button>
              </form>
              <p className="text-xs text-gray-500 text-center mt-3">Vos informations sont sécurisées.</p>
            </div>
          </div>
          <div className="lg:w-2/5 bg-gray-50 p-6 space-y-4">
            <div className="flex gap-4">
              <img src={property.image} alt={property.title} className="w-20 h-20 rounded-lg object-cover" />
              <div>
                <h3 className="font-semibold">{property.title}</h3>
                <div className="flex items-center gap-1 text-sm"><Star className="w-4 h-4 fill-current text-[#00c9a7]"/>{property.rating} ({property.reviews} commentaires)</div>
                <div className="text-xs text-[#00c9a7] font-semibold mt-1">Coup de cœur voyageurs</div>
              </div>
            </div>
            <div className="border-t pt-3">
              <div className="flex justify-between text-sm"><span>Dates</span><span className="font-medium">{checkIn} – {checkOut}</span></div>
              <div className="flex justify-between text-sm mt-2"><span>Voyageurs</span><span className="font-medium">{guests} adulte{guests > 1 ? 's' : ''}</span></div>
              <button className="text-[#00c9a7] text-sm mt-2 underline">Modifier</button>
            </div>
            <div className="border-t pt-3">
              <h4 className="font-semibold mb-2">Détail du prix</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span>{(property.priceNumber).toLocaleString()} FCFA x 2 nuits</span><span>{(property.priceNumber * 2).toLocaleString()} FCFA</span></div>
                <div className="flex justify-between"><span>Taxes</span><span>{(property.priceNumber * 2 * 0.1).toLocaleString()} FCFA</span></div>
                <div className="flex justify-between font-bold pt-2 border-t"><span>Total</span><span>{totalPrice.toLocaleString()} FCFA</span></div>
              </div>
            </div>
            <div className="bg-[#0F2940]/10 rounded-lg p-3 text-sm text-[#0F2940]">
              <p className="font-semibold">Perle rare !</p>
              <p>Les réservations pour ce logement sont fréquentes.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==================== MODAL DE DÉTAIL AVEC CARROUSEL DE TÉMOIGNAGES ====================
const PropertyDetailModal = ({ property, onClose, onReserve }: { property: CityProperty; onClose: () => void; onReserve: () => void }) => {
  const [showAllAmenities, setShowAllAmenities] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [checkIn, setCheckIn] = useState("15/05/2026");
  const [checkOut, setCheckOut] = useState("17/05/2026");
  const [guests, setGuests] = useState(1);
  const [selectedPriceOption, setSelectedPriceOption] = useState<"non-remboursable" | "remboursable">("non-remboursable");
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [animate, setAnimate] = useState(false);

  const images = [property.image, "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80", "https://images.unsplash.com/photo-1494526585095-c41746248156?w=1200&q=80"];
  const priceNumber = (property as any).priceNumber || parseInt(property.price.replace(/\D/g, ""));
  const nights = 2;
  const subtotal = priceNumber * nights;
  const cleaningFee = 15000;
  const serviceFee = 12000;
  const total = subtotal + cleaningFee + serviceFee;
  const nonRefundableTotal = total;
  const refundableTotal = total + 35000;

  const testimonials = property.testimonials || generateDefaultTestimonials(property);

  // Carrousel auto
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimate(true);
      setTimeout(() => {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
        setAnimate(false);
      }, 300);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <div className="fixed inset-0 z-50 bg-white overflow-y-auto">
      <div className="min-h-screen">
        <div className="sticky top-0 z-10 bg-white border-b px-4 py-3 flex justify-between items-center">
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 transition-all hover:scale-110"><ArrowLeft className="w-5 h-5"/></button>
          <div className="flex gap-2">
            <button className="p-2 rounded-full hover:bg-gray-100 transition-all hover:scale-110"><Share2 className="w-5 h-5"/></button>
            <button className="p-2 rounded-full hover:bg-gray-100 transition-all hover:scale-110"><Heart className="w-5 h-5"/></button>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 py-6">
          {/* Galerie avec zoom au survol */}
          <div className="relative grid grid-cols-4 gap-2 rounded-2xl overflow-hidden mb-6 group">
            <div className="col-span-2 row-span-2 overflow-hidden">
              <img src={images[0]} className="w-full h-full object-cover min-h-[300px] transition-transform duration-700 group-hover:scale-105" />
            </div>
            {images.slice(1,5).map((img,i)=> (
              <div key={i} className="overflow-hidden">
                <img src={img} className="w-full h-36 object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
            ))}
            <button className="absolute bottom-4 right-4 bg-white rounded-lg px-4 py-2 text-sm font-medium shadow-md hover:shadow-lg transition-all hover:bg-gray-100">Afficher toutes les photos</button>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Colonne gauche */}
            <div className="lg:col-span-2 space-y-8">
              <div className="border-b pb-4">
                <div className="text-sm text-gray-500">Logement entier · {property.beds} chambre · {property.beds} lits · {property.baths} salle de bain</div>
                <h1 className="text-3xl font-semibold text-[#0F2940] mt-2">{property.title}</h1>
                <div className="flex items-center gap-2 mt-2">
                  <Star className="w-5 h-5 fill-current text-[#00c9a7]" />
                  <span className="font-medium">{property.rating}</span>
                  <span className="text-gray-500">· {property.reviews} commentaires</span>
                  <span className="text-gray-500">·</span>
                  <span className="text-[#00c9a7] font-medium">{property.superhost ? "Superhôte" : "Hôte"}</span>
                </div>
              </div>

              <div className="bg-[#00c9a7]/10 rounded-xl p-5 flex gap-4 items-center overflow-hidden relative group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#00c9a7]/20 rounded-full -mr-16 -mt-16 animate-pulse"></div>
                <Crown className="w-10 h-10 text-[#00c9a7] animate-bounce" />
                <div>
                  <div className="font-semibold text-lg text-[#0F2940]">Coup de cœur · voyageurs</div>
                  <div className="text-gray-600">Un des logements préférés des voyageurs</div>
                </div>
              </div>

              <div className="flex gap-5 items-start">
                <img src={property.hostImage || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80"} className="w-16 h-16 rounded-full object-cover border-2 border-[#00c9a7] shadow-lg animate-pulse" />
                <div>
                  <div className="font-semibold text-xl text-[#0F2940]">Hôte : {property.host || "Hôte vérifié"}</div>
                  {property.superhost && <div className="flex items-center gap-1 text-[#00c9a7]"><Award className="w-4 h-4"/>Superhôte · {property.hostSince || "Expérimenté"}</div>}
                  <div className="text-sm text-gray-600">Taux de réponse {property.responseRate || 95}% · Répond {property.responseTime || "dans l'heure"}</div>
                </div>
              </div>

              <div><p className="text-gray-700 leading-relaxed">{property.description}</p>{property.longDescription && <p className="text-gray-700 mt-3 leading-relaxed">{property.longDescription}</p>}</div>

              <div className="border-t pt-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-xl text-[#0F2940]">Équipements</h3>
                  <button onClick={()=>setShowAllAmenities(!showAllAmenities)} className="text-[#00c9a7] text-sm underline hover:no-underline">Voir tout</button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {(showAllAmenities ? (property.amenities || ["Wifi", "Cuisine", "Parking", "Climatisation"]) : (property.amenities || ["Wifi", "Cuisine", "Parking"]).slice(0,6)).map((a,i)=>(
                    <div key={i} className="flex items-center gap-3 text-gray-700"><Check className="w-5 h-5 text-[#00c9a7]"/>{a}</div>
                  ))}
                </div>
              </div>

              {/* Témoignages en carrousel */}
              {testimonials.length > 0 && (
                <div className="bg-gradient-to-r from-[#0F2940]/5 to-[#00c9a7]/5 rounded-2xl p-6 overflow-hidden">
                  <h3 className="font-semibold text-xl text-[#0F2940] mb-4 flex items-center gap-2">
                    <Sparkles className="w-6 h-6 text-[#00c9a7] animate-pulse" />
                    Ce que nos clients disent
                  </h3>
                  <div className={`transition-all duration-300 transform ${animate ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}`}>
                    <div className="flex flex-col md:flex-row gap-6 items-start">
                      <div className="relative">
                        <img 
                          src={testimonials[currentTestimonial].avatar || `https://ui-avatars.com/api/?background=00c9a7&color=fff&name=${testimonials[currentTestimonial].name.charAt(0)}`} 
                          alt={testimonials[currentTestimonial].name}
                          className="w-20 h-20 rounded-full object-cover border-4 border-[#00c9a7] shadow-xl animate-spin-slow"
                        />
                        <div className="absolute -bottom-2 -right-2 bg-[#00c9a7] rounded-full p-1">
                          <Star className="w-4 h-4 fill-white text-white" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center flex-wrap gap-2">
                          <span className="font-bold text-lg text-[#0F2940]">{testimonials[currentTestimonial].name}</span>
                          <span className="text-sm text-gray-500">{testimonials[currentTestimonial].date}</span>
                        </div>
                        <div className="flex items-center gap-1 mt-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-4 h-4 ${i < Math.floor(testimonials[currentTestimonial].rating) ? 'fill-current text-[#00c9a7]' : 'text-gray-300'}`} />
                          ))}
                          <span className="text-sm text-gray-500 ml-2">{testimonials[currentTestimonial].rating}</span>
                        </div>
                        <p className="text-gray-700 mt-3 leading-relaxed">"{testimonials[currentTestimonial].text}"</p>
                      </div>
                    </div>
                    <div className="flex justify-center gap-2 mt-6">
                      {testimonials.map((_, idx) => (
                        <button 
                          key={idx} 
                          onClick={() => { setAnimate(true); setTimeout(() => { setCurrentTestimonial(idx); setAnimate(false); }, 300); }}
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${currentTestimonial === idx ? 'w-6 bg-[#00c9a7]' : 'bg-gray-300'}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="border rounded-xl p-5">
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-lg text-[#0F2940]">2 nuits à {property.location.split(",")[0]}</h3>
                  <button onClick={()=>setShowCalendar(!showCalendar)} className="text-[#00c9a7] text-sm underline">Sélectionner</button>
                </div>
                {showCalendar && (
                  <div className="mt-4 border rounded-lg p-4">
                    <div className="grid grid-cols-7 gap-1 text-center text-sm">
                      {["L","M","M","J","V","S","D"].map(d=> <div key={d} className="font-medium text-gray-500">{d}</div>)}
                      {Array.from({length: 35}).map((_,i)=> <button key={i} className="aspect-square rounded-full hover:bg-[#00c9a7]/20">{i+1}</button>)}
                    </div>
                  </div>
                )}
                <div className="text-sm text-gray-500 mt-3"><Calendar className="inline w-4 h-4 mr-1"/>{checkIn} — {checkOut}</div>
              </div>
            </div>

            {/* Colonne droite - widget réservation */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 border rounded-2xl p-6 shadow-xl bg-white">
                <div className="flex justify-between items-center">
                  <div><span className="text-3xl font-bold text-[#0F2940]">{priceNumber.toLocaleString()} FCFA</span><span className="text-gray-500"> / nuit</span></div>
                  <div className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-full"><Star className="w-4 h-4 fill-current text-[#00c9a7]"/>{property.rating}</div>
                </div>
                <div className="border rounded-xl my-5 overflow-hidden">
                  <div className="flex">
                    <div className="flex-1 p-3 border-r"><div className="text-xs font-bold text-gray-500 uppercase">Arrivée</div><div className="font-medium">{checkIn}</div></div>
                    <div className="flex-1 p-3"><div className="text-xs font-bold text-gray-500 uppercase">Départ</div><div className="font-medium">{checkOut}</div></div>
                  </div>
                  <div className="p-3 border-t"><div className="text-xs font-bold text-gray-500 uppercase">Voyageurs</div><div className="font-medium">{guests} adulte</div></div>
                </div>
                <div className="space-y-3 mb-5">
                  <div className={`border rounded-xl p-3 cursor-pointer transition-all ${selectedPriceOption==="non-remboursable"?"border-[#00c9a7] bg-[#00c9a7]/5 shadow-md":""}`} onClick={()=>setSelectedPriceOption("non-remboursable")}>
                    <div className="flex justify-between font-medium"><span>Non remboursable</span><span>{nonRefundableTotal.toLocaleString()} FCFA</span></div>
                    <div className="text-xs text-gray-500">Paiement immédiat</div>
                  </div>
                  <div className="border rounded-xl p-3 cursor-not-allowed opacity-50">
                    <div className="flex justify-between"><span>Remboursable</span><span>{refundableTotal.toLocaleString()} FCFA</span></div>
                    <div className="text-xs text-gray-500">Annulation gratuite avant le 10 mai</div>
                  </div>
                </div>
                <button onClick={onReserve} className="w-full bg-[#00c9a7] text-[#0F2940] py-3 rounded-xl font-bold text-lg hover:bg-[#00b892] transition-all hover:scale-105 transform shadow-md">Réserver</button>
                <p className="text-center text-xs text-gray-500 mt-3">Aucun débit pour le moment</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==================== PAGE PRINCIPALE CITY ====================
export default function City() {
  const navigate = useNavigate();
  const { cityKey } = useParams<{ cityKey: string }>();
  const category = cityKey ? cityCategoryData[cityKey] : null;
  const [selectedFilter, setSelectedFilter] = useState("Tous");
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const extendedProperties = category ? ensureMinimumProperties(category.properties, 10) : [];
  const [selectedProperty, setSelectedProperty] = useState<CityProperty | null>(extendedProperties[0] ?? null);
  const [detailProperty, setDetailProperty] = useState<CityProperty | null>(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutData, setCheckoutData] = useState<any>(null);

  useEffect(() => {
    setSelectedProperty(extendedProperties[0] ?? null);
    setDetailProperty(null);
  }, [category]);

  const handleSelectProperty = (property: CityProperty) => {
    setSelectedProperty(property);
    setDetailProperty(property);
  };

  const handleReserve = (property: CityProperty) => {
    const priceNumber = (property as any).priceNumber || parseInt(property.price.replace(/\D/g, ""));
    const total = priceNumber * 2 * 1.1;
    setCheckoutData({ property, checkIn: "15/05/2026", checkOut: "17/05/2026", guests: 1, totalPrice: total, priceNumber });
    setShowCheckout(true);
    setDetailProperty(null);
  };

  if (!category) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="max-w-xl text-center p-8">
          <h1 className="text-2xl font-semibold text-[#222222]">Page introuvable</h1>
          <p className="mt-4 text-gray-600">La catégorie demandée n'existe pas ou n'a pas été configurée.</p>
          <button onClick={() => navigate(-1)} className="mt-6 rounded-full bg-[#00c9a7] text-[#0F2940] px-6 py-3 font-semibold hover:bg-[#00b892] transition-colors shadow-md">
            Retour
          </button>
        </div>
      </div>
    );
  }

  const filterProperties = (properties: typeof category.properties) => {
    const filtered = [...properties];
    switch (selectedFilter) {
      case "Prix croissant":
        return filtered.sort((a, b) => ((a as any).priceNumber || parseInt(a.price.replace(/\D/g, ""))) - ((b as any).priceNumber || parseInt(b.price.replace(/\D/g, ""))));
      case "Prix décroissant":
        return filtered.sort((a, b) => ((b as any).priceNumber || parseInt(b.price.replace(/\D/g, ""))) - ((a as any).priceNumber || parseInt(a.price.replace(/\D/g, ""))));
      case "Mieux notés":
        return filtered.sort((a, b) => b.rating - a.rating);
      default:
        return filtered;
    }
  };

  const displayedProperties = filterProperties(extendedProperties);
  const mapQuery = selectedProperty ? selectedProperty.location : category.title;

  return (
    <div className="min-h-screen bg-white">
      {/* En-tête */}
      <div className="sticky top-0 z-20 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-gray-100 transition-all hover:scale-110">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-[#0F2940]">Logements {category.title}</h1>
            <p className="text-sm text-gray-500">Découvrez les meilleurs logements à {category.title}.</p>
          </div>
        </div>
      </div>

      {/* Filtres */}
      <div className="border-b border-gray-200 bg-white sticky top-[73px] z-10">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="relative inline-block">
            <button
              onClick={() => setShowFilterDropdown(!showFilterDropdown)}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 hover:border-[#00c9a7] transition-colors"
            >
              <Filter className="w-4 h-4 text-[#00c9a7]" />
              <span className="text-sm">Trier par : {selectedFilter}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${showFilterDropdown ? "rotate-180" : ""}`} />
            </button>
            {showFilterDropdown && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-200 z-50 py-2">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => {
                      setSelectedFilter(filter);
                      setShowFilterDropdown(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-[#00c9a7]/10 transition-colors ${selectedFilter === filter ? "text-[#00c9a7] font-medium" : "text-gray-700"}`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Contenu : Logements (grille 2x2) à gauche, Carte à droite */}
      <div className="flex flex-col lg:flex-row h-[calc(100vh-120px)]">
        {/* Colonne gauche : liste en grille 2 colonnes */}
        <div className="lg:w-1/2 overflow-y-auto p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {displayedProperties.map((property) => (
              <div
                key={property.id}
                className="flex flex-col gap-3 p-4 border border-gray-200 rounded-2xl hover:shadow-xl transition-all duration-300 cursor-pointer bg-white group hover:border-[#00c9a7] hover:scale-[1.02]"
                onClick={() => handleSelectProperty(property)}
              >
                <div className="relative overflow-hidden rounded-xl">
                  <img src={property.image} alt={property.title} className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute top-3 right-3 bg-[#00c9a7] text-[#0F2940] text-xs font-bold px-2 py-1 rounded-full">Coup de cœur</div>
                </div>
                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-[#0F2940] text-lg">{property.title}</h3>
                      <p className="text-sm text-gray-500">{property.location}</p>
                    </div>
                    <div className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-full">
                      <Star className="w-3 h-3 fill-current text-[#00c9a7]" />
                      <span className="text-sm font-medium">{property.rating}</span>
                      <span className="text-xs text-gray-500">({property.reviews})</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-2 line-clamp-2">{property.description}</p>
                  <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                    <div className="flex items-center gap-1"><Bed className="w-4 h-4"/><span>{property.beds} lits</span></div>
                    <div className="flex items-center gap-1"><Bath className="w-4 h-4"/><span>{property.baths} sdb</span></div>
                  </div>
                  <div className="mt-3 flex justify-between items-center">
                    <p className="font-bold text-[#0F2940] text-lg">{property.price}</p>
                    <button className="p-2 rounded-full hover:bg-gray-100 transition-colors"><Heart className="w-5 h-5 text-gray-500 hover:text-[#00c9a7]" /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Colonne droite : Carte */}
        <div className="lg:w-1/2 h-96 lg:h-auto bg-gray-100 relative">
          <iframe
            title={`Carte des logements ${category.title}`}
            src={getMapUrl(mapQuery)}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full"
          />
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur rounded-lg px-3 py-1 text-xs shadow">
            📍 {selectedProperty?.location || category.title}
          </div>
        </div>
      </div>

      {/* Modals */}
      {detailProperty && (
        <PropertyDetailModal
          property={detailProperty}
          onClose={() => setDetailProperty(null)}
          onReserve={() => handleReserve(detailProperty)}
        />
      )}
      {showCheckout && checkoutData && (
        <CheckoutModal {...checkoutData} onClose={() => setShowCheckout(false)} />
      )}
    </div>
  );
}