import { useNavigate } from "react-router";
import { ArrowLeft, Lock, Mail, User } from "lucide-react";

export default function Signup() {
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
              <p className="text-sm text-[#00c9a7] uppercase tracking-[0.2em]">Inscription</p>
              <h1 className="text-4xl font-semibold text-[#0F2940] mt-4">
                Créez votre compte et commencez à réserver.
              </h1>
              <p className="mt-4 text-gray-600 max-w-xl">
                Inscrivez-vous en quelques secondes pour accéder à toutes les fonctionnalités du site.
              </p>
            </div>

            <div className="space-y-4">
              <label className="block">
                <span className="text-sm text-gray-600">Nom complet</span>
                <div className="mt-2 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 flex items-center gap-3">
                  <User className="w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Aminata Kone"
                    className="w-full bg-transparent outline-none text-[#0F2940]"
                  />
                </div>
              </label>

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
                Créer mon compte
              </button>

              <button
                onClick={() => navigate("/login")}
                className="w-full py-4 rounded-2xl border border-gray-200 text-[#0F2940] text-sm font-semibold hover:bg-gray-50 transition-colors"
              >
                J'ai déjà un compte
              </button>
            </div>
          </div>

          <div className="rounded-[2rem] bg-[#f4fffe] p-8 shadow-lg">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-3xl bg-[#0F2940] flex items-center justify-center text-white">
                <User className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Nouvel espace hôte</p>
                <h2 className="text-xl text-[#0F2940] font-semibold">Commencez à héberger et à gagner.</h2>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-6">
              Créez un compte pour publier vos annonces, gérer les réservations et suivre vos revenus.
            </p>
            <div className="space-y-4">
              <div className="rounded-3xl bg-white p-4 border border-gray-100">
                <p className="text-xs text-gray-500 uppercase tracking-[0.2em]">Avantage</p>
                <p className="mt-2 text-sm text-gray-700">Accès complet aux outils hôte, statistiques et calendrier.</p>
              </div>
              <div className="rounded-3xl bg-white p-4 border border-gray-100">
                <p className="text-xs text-gray-500 uppercase tracking-[0.2em]">Sécurité</p>
                <p className="mt-2 text-sm text-gray-700">Gestion de vos informations et paiements comme sur un grand site de location.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
