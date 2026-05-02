import { useNavigate } from "react-router";
import { ArrowLeft, ShieldCheck, FileText } from "lucide-react";

export default function Legal() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <div className="sticky top-0 z-40 bg-white border-b border-gray-100 px-5 py-4">
        <button onClick={() => navigate(-1)} className="text-sm text-gray-500 mb-4 flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Retour
        </button>
        <h1 className="text-2xl text-[#0F2940]">Informations légales</h1>
        <p className="text-sm text-gray-500 mt-2">Mentions légales, conditions d'utilisation et confidentialité.</p>
      </div>

      <div className="px-5 py-8 max-w-4xl mx-auto space-y-6 text-gray-700">
        <section className="rounded-[2rem] border border-gray-100 bg-[#f4fffe] p-8">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="w-5 h-5 text-[#00c9a7]" />
            <h2 className="text-lg text-[#0F2940] font-semibold">Conditions générales</h2>
          </div>
          <p className="text-sm leading-relaxed">En utilisant ce site, vous acceptez nos conditions générales de service, notre politique de confidentialité et les règles d'usage pour les voyageurs et les hôtes.</p>
        </section>

        <section className="rounded-[2rem] border border-gray-100 p-8">
          <div className="flex items-center gap-3 mb-4">
            <ShieldCheck className="w-5 h-5 text-[#0F2940]" />
            <h2 className="text-lg text-[#0F2940] font-semibold">Protection des données</h2>
          </div>
          <p className="text-sm leading-relaxed">Nous collectons uniquement les informations nécessaires pour traiter vos réservations et améliorer votre expérience utilisateur.</p>
        </section>

        <section className="rounded-[2rem] border border-gray-100 p-8">
          <h2 className="text-lg text-[#0F2940] font-semibold mb-3">Contact juridique</h2>
          <p className="text-sm leading-relaxed">Pour toute question concernant vos droits ou les conditions d'utilisation, contactez le support depuis la page Aide.</p>
        </section>
      </div>
    </div>
  );
}
