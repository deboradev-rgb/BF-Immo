import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Lock, Mail, User, Home, Building2 } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState<"traveler" | "host">("traveler");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulation de connexion - en production, ceci serait une vraie authentification
    if (email && password) {
      if (userType === "host") {
        navigate("/hote/tableau-de-bord");
      } else {
        navigate("/mon-compte");
      }
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-5xl mx-auto px-5 py-10">
        <button
          onClick={() => navigate(-1)}
          className="text-sm text-gray-500 mb-8 flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" /> Retour
        </button>

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <div>
            <div className="mb-6">
              <p className="text-sm text-[#00c9a7] uppercase tracking-[0.2em]">
                Connexion
              </p>
              <h1 className="text-4xl font-semibold text-[#0F2940] mt-4">
                Connectez-vous pour continuer votre voyage.
              </h1>
              <p className="mt-4 text-gray-600 max-w-xl">
                Accédez à vos réservations, vos messages et vos favoris avec un
                espace sécurisé inspiré d'Airbnb.
              </p>
            </div>

            {/* Sélecteur de type d'utilisateur */}
            <div className="mb-6">
              <p className="text-sm font-medium text-gray-700 mb-3">Je me connecte en tant que :</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setUserType("traveler")}
                  className={`flex-1 flex items-center gap-3 px-4 py-3 rounded-xl border-2 transition-all ${
                    userType === "traveler"
                      ? "border-[#00c9a7] bg-[#f4fffe] text-[#0F2940]"
                      : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                  }`}
                >
                  <User className="w-5 h-5" />
                  <span className="font-medium">Voyageur</span>
                </button>
                <button
                  onClick={() => setUserType("host")}
                  className={`flex-1 flex items-center gap-3 px-4 py-3 rounded-xl border-2 transition-all ${
                    userType === "host"
                      ? "border-[#00c9a7] bg-[#f4fffe] text-[#0F2940]"
                      : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                  }`}
                >
                  <Building2 className="w-5 h-5" />
                  <span className="font-medium">Hôte</span>
                </button>
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <label className="block">
                <span className="text-sm text-gray-600">Email</span>
                <div className="mt-2 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="exemple@domaine.com"
                    className="w-full bg-transparent outline-none text-[#0F2940]"
                    required
                  />
                </div>
              </label>

              <label className="block">
                <span className="text-sm text-gray-600">Mot de passe</span>
                <div className="mt-2 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 flex items-center gap-3">
                  <Lock className="w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="•••••••••"
                    className="w-full bg-transparent outline-none text-[#0F2940]"
                    required
                  />
                </div>
              </label>

              <button
                type="submit"
                className="w-full bg-[#0F2940] text-white py-4 rounded-2xl text-sm font-semibold hover:bg-[#122f4b] transition-colors"
              >
                Se connecter
              </button>

              <button
                type="button"
                onClick={() => navigate("/signup")}
                className="w-full py-4 rounded-2xl border border-gray-200 text-[#0F2940] text-sm font-semibold hover:bg-gray-50 transition-colors"
              >
                Créer un compte
              </button>
            </form>
          </div>

          <div className="rounded-[2rem] bg-[#f4fffe] p-8 shadow-lg">
            <div className="flex items-center gap-4 mb-6">
              <div className={`w-12 h-12 rounded-3xl flex items-center justify-center ${
                userType === "host" ? "bg-[#0F2940]" : "bg-[#00c9a7]"
              }`}>
                {userType === "host" ? (
                  <Building2 className="w-6 h-6 stroke-white" />
                ) : (
                  <User className="w-6 h-6 stroke-white" />
                )}
              </div>
              <div>
                <p className="text-sm text-gray-500">
                  {userType === "host" ? "Espace hôte" : "Propriétés, voyages et plus"}
                </p>
                <h2 className="text-xl text-[#0F2940] font-semibold">
                  {userType === "host"
                    ? "Gérez vos annonces et réservations"
                    : "Accédez à tout depuis un seul compte."
                  }
                </h2>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-6">
              {userType === "host"
                ? "Suivez vos revenus, gérez votre calendrier et communiquez avec vos voyageurs."
                : "Avec votre compte, retrouvez vos logements sauvegardés, vos messages et recevez toutes les confirmations en un seul endroit."
              }
            </p>
            <div className="space-y-4">
              <div className="rounded-3xl bg-white p-4 border border-gray-100">
                <p className="text-xs text-gray-500 uppercase tracking-[0.2em]">Vos avantages</p>
                <p className="mt-2 text-sm text-gray-700">
                  {userType === "host"
                    ? "Tableau de bord intuitif, statistiques détaillées et support dédié."
                    : "Réservations plus rapides, préférences sauvegardées et support prioritaire."
                  }
                </p>
              </div>
              <div className="rounded-3xl bg-white p-4 border border-gray-100">
                <p className="text-xs text-gray-500 uppercase tracking-[0.2em]">Connexion sécurisée</p>
                <p className="mt-2 text-sm text-gray-700">
                  {userType === "host"
                    ? "Accès sécurisé à vos données financières et réservations."
                    : "Authentification et gestion de compte même depuis mobile."
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
