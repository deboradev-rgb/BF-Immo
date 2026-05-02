import { useNavigate } from "react-router";
import { ArrowLeft, Lock, Mail, User } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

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

            <div className="space-y-4">
              <label className="block">
                <span className="text-sm text-gray-600">Email</span>
                <div className="mt-2 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    placeholder="exemple@domaine.com"
                    className="w-full bg-transparent outline-none text-[#0F2940]"
                  />
                </div>
              </label>

              <label className="block">
                <span className="text-sm text-gray-600">Mot de passe</span>
                <div className="mt-2 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 flex items-center gap-3">
                  <Lock className="w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    placeholder="•••••••••"
                    className="w-full bg-transparent outline-none text-[#0F2940]"
                  />
                </div>
              </label>

              <button className="w-full bg-[#0F2940] text-white py-4 rounded-2xl text-sm font-semibold hover:bg-[#122f4b] transition-colors">
                Se connecter
              </button>

              <button
                onClick={() => navigate("/signup")}
                className="w-full py-4 rounded-2xl border border-gray-200 text-[#0F2940] text-sm font-semibold hover:bg-gray-50 transition-colors"
              >
                Créer un compte
              </button>
            </div>
          </div>

          <div className="rounded-[2rem] bg-[#f4fffe] p-8 shadow-lg">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-3xl bg-[#0F2940] flex items-center justify-center text-white">
                <User className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Propriétés, voyages et plus</p>
                <h2 className="text-xl text-[#0F2940] font-semibold">Accédez à tout depuis un seul compte.</h2>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-6">
              Avec votre compte, retrouvez vos logements sauvegardés, vos messages et recevez toutes les confirmations en un seul endroit.
            </p>
            <div className="space-y-4">
              <div className="rounded-3xl bg-white p-4 border border-gray-100">
                <p className="text-xs text-gray-500 uppercase tracking-[0.2em]">Vos avantages</p>
                <p className="mt-2 text-sm text-gray-700">Réservations plus rapides, préférences sauvegardées et support prioritaire.</p>
              </div>
              <div className="rounded-3xl bg-white p-4 border border-gray-100">
                <p className="text-xs text-gray-500 uppercase tracking-[0.2em]">Connexion sécurisée</p>
                <p className="mt-2 text-sm text-gray-700">Authentification et gestion de compte même depuis mobile.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
