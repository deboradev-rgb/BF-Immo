import { useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  Building2,
  Home,
  Hotel,
  MapPin,
  Camera,
  Wifi,
  Wind,
  Zap,
  Car,
  Check,
} from "lucide-react";

const propertyTypes = [
  { id: "apartment", icon: Building2, label: "Appartement" },
  { id: "villa", icon: Home, label: "Villa / Maison" },
  { id: "hotel", icon: Hotel, label: "Hôtel / Résidence" },
  { id: "studio", icon: Building2, label: "Studio" },
];

const amenities = [
  { id: "wifi", icon: Wifi, label: "Wi-Fi" },
  { id: "ac", icon: Wind, label: "Climatisation" },
  { id: "generator", icon: Zap, label: "Groupe électrogène" },
  { id: "parking", icon: Car, label: "Parking" },
];

export default function PublishListing() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [propertyType, setPropertyType] = useState("");
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");

  const totalSteps = 5;

  const toggleAmenity = (id: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const handlePublish = () => {
    navigate("/host");
  };

  return (
    <div className="min-h-screen bg-white pb-32">
      <div className="sticky top-0 bg-white z-40 border-b border-gray-100">
        <div className="flex items-center gap-4 px-5 py-4">
          <button onClick={() => navigate("/profile") }>
            <ArrowLeft className="w-6 h-6 stroke-[#0F2940]" />
          </button>
          <div className="flex-1">
            <h1 className="text-lg text-[#0F2940]">Publier une annonce</h1>
            <p className="text-xs text-gray-500">
              Étape {step} sur {totalSteps}
            </p>
          </div>
        </div>

        <div className="px-5 pb-4">
          <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
            <div
              className="bg-[#00c9a7] h-full transition-all duration-300"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="px-5 py-6">
        {step === 1 && (
          <div>
            <h2 className="text-2xl text-[#0F2940] mb-2">
              Quel type de bien proposez-vous ?
            </h2>
            <p className="text-gray-600 mb-6">
              Sélectionnez la catégorie qui correspond le mieux à votre logement
            </p>

            <div className="grid grid-cols-2 gap-4">
              {propertyTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.id}
                    onClick={() => setPropertyType(type.id)}
                    className={`p-6 rounded-2xl border-2 transition-all ${
                      propertyType === type.id
                        ? "border-[#0F2940] bg-[#f4fffe]"
                        : "border-gray-200 bg-white"
                    }`}
                  >
                    <Icon
                      className={`w-12 h-12 mx-auto mb-3 ${
                        propertyType === type.id
                          ? "stroke-[#0F2940]"
                          : "stroke-gray-400"
                      }`}
                    />
                    <p className="text-sm text-[#0F2940] text-center">
                      {type.label}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-2xl text-[#0F2940] mb-2">
              Où se trouve votre bien ?
            </h2>
            <p className="text-gray-600 mb-6">
              Indiquez l'adresse exacte pour que vos voyageurs puissent vous
              trouver facilement
            </p>

            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-600 mb-2 block">
                  Ville
                </label>
                <input
                  type="text"
                  placeholder="Cotonou"
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none text-[#0F2940]"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600 mb-2 block">
                  Quartier
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Haie Vive, Cocotiers..."
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none text-[#0F2940]"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600 mb-2 block">
                  Adresse complète
                </label>
                <textarea
                  placeholder="Numéro, rue, repères..."
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none text-[#0F2940] h-24 resize-none"
                />
              </div>

              <div className="w-full h-48 bg-gray-100 rounded-2xl flex items-center justify-center">
                <MapPin className="w-8 h-8 stroke-gray-400" />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-2xl text-[#0F2940] mb-2">
              Ajoutez des photos
            </h2>
            <p className="text-gray-600 mb-6">
              Les photos de qualité augmentent vos chances de réservation
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((index) => (
                <button
                  key={index}
                  className="aspect-square bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center hover:border-[#00c9a7] hover:bg-[#f4fffe] transition-all"
                >
                  <Camera className="w-8 h-8 stroke-gray-400 mb-2" />
                  <span className="text-xs text-gray-500">Ajouter</span>
                </button>
              ))}
            </div>

            <div className="mt-6 p-4 bg-[#f4fffe] rounded-2xl">
              <p className="text-sm text-gray-700">
                💡 <strong>Conseil :</strong> Prenez des photos lumineuses avec
                votre smartphone. Montrez les pièces principales, la cuisine et
                la salle de bain.
              </p>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h2 className="text-2xl text-[#0F2940] mb-2">
              Décrivez votre logement
            </h2>
            <p className="text-gray-600 mb-6">
              Mettez en valeur les points forts de votre bien
            </p>

            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-600 mb-2 block">
                  Titre de l'annonce
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ex: Appartement F3 moderne avec piscine"
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none text-[#0F2940]"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600 mb-2 block">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Décrivez votre logement, ses équipements et son quartier..."
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none text-[#0F2940] h-32 resize-none"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600 mb-3 block">
                  Équipements disponibles
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {amenities.map((amenity) => {
                    const Icon = amenity.icon;
                    const isSelected = selectedAmenities.includes(amenity.id);
                    return (
                      <button
                        key={amenity.id}
                        onClick={() => toggleAmenity(amenity.id)}
                        className={`p-4 rounded-xl border-2 transition-all flex items-center gap-3 ${
                          isSelected
                            ? "border-[#0F2940] bg-[#f4fffe]"
                            : "border-gray-200 bg-white"
                        }`}
                      >
                        <Icon
                          className={`w-5 h-5 ${
                            isSelected ? "stroke-[#0F2940]" : "stroke-gray-400"
                          }`}
                        />
                        <span className="text-sm text-[#0F2940]">
                          {amenity.label}
                        </span>
                        {isSelected && (
                          <Check className="w-4 h-4 stroke-[#00c9a7] ml-auto" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div>
            <h2 className="text-2xl text-[#0F2940] mb-2">
              Fixez votre tarif
            </h2>
            <p className="text-gray-600 mb-6">
              Définissez le prix par nuit pour votre logement
            </p>

            <div className="mb-6">
              <label className="text-sm text-gray-600 mb-3 block">
                Prix par nuit (FCFA)
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="45000"
                  className="w-full px-4 py-4 bg-gray-50 rounded-xl outline-none text-2xl text-[#0F2940]"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
                  FCFA
                </span>
              </div>
            </div>

            <div className="bg-[#f4fffe] rounded-2xl p-4 mb-6">
              <h4 className="text-sm text-[#0F2940] mb-3">
                Estimation de revenus
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">10 nuits / mois</span>
                  <span className="text-[#0F2940]">
                    {(parseInt(price || "0") * 10).toLocaleString()} FCFA
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Frais Bluefin (12%)</span>
                  <span className="text-red-500">
                    -{(parseInt(price || "0") * 10 * 0.12).toLocaleString()}{" "}
                    FCFA
                  </span>
                </div>
                <div className="border-t border-[#00c9a7]/20 pt-2 flex justify-between">
                  <span className="text-[#0F2940]">Revenu net estimé</span>
                  <span className="text-lg text-[#0F2940]">
                    {(parseInt(price || "0") * 10 * 0.88).toLocaleString()}{" "}
                    FCFA
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#0F2940] to-[#1a3f5c] rounded-2xl p-6 text-white">
              <h4 className="mb-3">Récapitulatif de votre annonce</h4>
              <div className="space-y-2 text-sm text-white/80">
                <p>📍 {location || "Non renseigné"}</p>
                <p>🏠 {propertyType || "Non renseigné"}</p>
                <p>💰 {price || "0"} FCFA / nuit</p>
                <p>
                  ✨ {selectedAmenities.length} équipements
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-5 py-4 z-40">
        <div className="max-w-lg mx-auto flex gap-3">
          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              className="flex-1 py-3 border border-gray-200 rounded-full text-[#0F2940]"
            >
              Retour
            </button>
          )}
          <button
            onClick={() => {
              if (step < totalSteps) {
                setStep(step + 1);
              } else {
                handlePublish();
              }
            }}
            className="flex-1 bg-[#0F2940] text-white py-3 rounded-full hover:bg-[#1a3f5c] transition-colors"
          >
            {step === totalSteps ? "Publier l'annonce" : "Continuer"}
          </button>
        </div>
      </div>
    </div>
  );
}
