import { useNavigate } from "react-router";
import {
  User,
  Heart,
  Clock,
  Settings,
  Shield,
  HelpCircle,
  LogOut,
  ChevronRight,
  Star,
  Home,
} from "lucide-react";

const menuItems = [
  {
    icon: Clock,
    label: "Mes réservations",
    description: "3 réservations actives",
    path: "/mon-compte/reservations",
  },
  {
    icon: Heart,
    label: "Favoris",
    description: "12 logements sauvegardés",
    path: "/favoris",
  },
  {
    icon: Home,
    label: "Devenir hôte",
    description: "Publiez votre bien",
    path: "/publier-annonce",
    highlight: true,
  },
  {
    icon: Settings,
    label: "Paramètres",
    description: "Préférences et notifications",
    path: "/profile",
  },
  {
    icon: Shield,
    label: "Sécurité du compte",
    description: "Vérification et confidentialité",
    path: "/profile",
  },
  {
    icon: HelpCircle,
    label: "Centre d'aide",
    description: "FAQ et support",
    path: "/aide",
  },
];

export default function Profile() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-[#0F2940] to-[#1a3f5c] px-5 pt-12 pb-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#00c9a7] to-[#00b396] flex items-center justify-center text-white text-2xl">
            AK
          </div>
          <div className="flex-1">
            <h2 className="text-2xl text-white mb-1">Aminata Kone</h2>
            <p className="text-white/70 text-sm">aminata.k@email.com</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
            <div className="text-2xl text-white mb-1">8</div>
            <div className="text-xs text-white/70">Séjours</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Star className="w-4 h-4 fill-white stroke-white" />
              <span className="text-2xl text-white">4.9</span>
            </div>
            <div className="text-xs text-white/70">Note</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
            <div className="text-2xl text-white mb-1">2</div>
            <div className="text-xs text-white/70">Années</div>
          </div>
        </div>
      </div>

      <div className="px-5 py-6">
        <div className="space-y-2">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={index}
                onClick={() => navigate(item.path)}
                className={`w-full p-4 rounded-2xl flex items-center gap-4 transition-all ${
                  item.highlight
                    ? "bg-gradient-to-r from-[#00c9a7] to-[#00b396] text-white"
                    : "bg-gray-50 hover:bg-gray-100"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    item.highlight ? "bg-white/20" : "bg-white"
                  }`}
                >
                  <Icon
                    className={`w-6 h-6 ${
                      item.highlight ? "stroke-white" : "stroke-[#0F2940]"
                    }`}
                  />
                </div>
                <div className="flex-1 text-left">
                  <p
                    className={`text-sm mb-1 ${
                      item.highlight ? "text-white" : "text-[#0F2940]"
                    }`}
                  >
                    {item.label}
                  </p>
                  <p
                    className={`text-xs ${
                      item.highlight ? "text-white/80" : "text-gray-500"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
                <ChevronRight
                  className={`w-5 h-5 ${
                    item.highlight ? "stroke-white" : "stroke-gray-400"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <button className="w-full mt-6 p-4 rounded-2xl border-2 border-red-100 bg-red-50 flex items-center gap-4 hover:bg-red-100 transition-colors">
          <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center">
            <LogOut className="w-6 h-6 stroke-red-500" />
          </div>
          <span className="flex-1 text-left text-sm text-red-500">
            Se déconnecter
          </span>
        </button>
      </div>

      <div className="px-5 py-8 bg-[#f4fffe] mt-6">
        <div className="text-center text-xs text-gray-500">
          <p className="mb-2">Bluefin-Immo v1.0</p>
          <p>Cotonou, République du Bénin 🇧🇯</p>
        </div>
      </div>
    </div>
  );
}
