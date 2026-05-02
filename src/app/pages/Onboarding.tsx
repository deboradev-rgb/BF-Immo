import { useState } from "react";
import { useNavigate } from "react-router";
import { Search, Shield, Home } from "lucide-react";

const onboardingSteps = [
  {
    icon: Search,
    title: "Recherchez facilement des logements premium",
    description: "Découvrez des milliers d'hébergements vérifiés au Bénin avec notre moteur de recherche intelligent",
  },
  {
    icon: Shield,
    title: "Réservez rapidement en toute sécurité",
    description: "Paiement Mobile Money sécurisé et confirmation instantanée pour un séjour sans souci",
  },
  {
    icon: Home,
    title: "Achetez, louez ou publiez vos biens",
    description: "Devenez hôte et générez des revenus ou trouvez votre logement idéal en quelques clics",
  },
];

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      navigate("/");
    }
  };

  const handleSkip = () => {
    navigate("/");
  };

  const step = onboardingSteps[currentStep];
  const Icon = step.icon;

  return (
    <div className="h-screen w-full flex flex-col bg-white">
      <button
        onClick={handleSkip}
        className="absolute top-6 right-6 text-gray-400 z-10"
      >
        Passer
      </button>

      <div className="flex-1 flex flex-col items-center justify-center px-8">
        <div className="w-full max-w-sm flex flex-col items-center text-center gap-8">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#f4fffe] to-[#00c9a7]/20 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center shadow-lg">
              <Icon className="w-12 h-12 stroke-[#0F2940]" strokeWidth={1.5} />
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl text-[#0F2940]">{step.title}</h2>
            <p className="text-gray-600 leading-relaxed">{step.description}</p>
          </div>
        </div>
      </div>

      <div className="pb-12 px-8 space-y-6">
        <div className="flex justify-center gap-2">
          {onboardingSteps.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentStep
                  ? "w-8 bg-[#0F2940]"
                  : "w-2 bg-gray-200"
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="w-full bg-[#0F2940] text-white py-4 rounded-2xl hover:bg-[#1a3f5c] transition-colors"
        >
          {currentStep === onboardingSteps.length - 1 ? "Commencer" : "Suivant"}
        </button>
      </div>
    </div>
  );
}
