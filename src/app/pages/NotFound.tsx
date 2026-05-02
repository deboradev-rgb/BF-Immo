import { useNavigate } from "react-router";
import { ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-5">
      <div className="max-w-xl text-center">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-[#f4fffe] mb-8">
          <Search className="w-10 h-10 text-[#00c9a7]" />
        </div>
        <h1 className="text-5xl font-semibold text-[#0F2940] mb-4">404</h1>
        <p className="text-gray-600 mb-8">La page que vous recherchez n'existe pas encore. Retournez à l'accueil pour continuer votre découverte.</p>
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#0F2940] text-white rounded-full hover:bg-[#122f4b] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Accueil
        </button>
      </div>
    </div>
  );
}
