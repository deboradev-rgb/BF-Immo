import { useNavigate, useParams } from "react-router";
import { CheckCircle, CalendarCheck, MapPin, ArrowLeft } from "lucide-react";

export default function ReservationConfirmation() {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-[#f4fffe] text-slate-900">
      <div className="max-w-3xl mx-auto px-5 py-16">
        <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-sm text-slate-600 mb-8">
          <ArrowLeft className="w-4 h-4" /> Retour
        </button>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-3xl bg-[#00c9a7]/10 p-4 text-[#00c9a7]">
              <CheckCircle className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-semibold">Réservation confirmée</h1>
              <p className="text-slate-600 mt-1">Votre séjour est bien enregistré avec le numéro de réservation.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Code de réservation</p>
              <p className="text-xl font-semibold">BF-{id ?? "0000"}-2026</p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-3xl bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Logement</p>
                <p className="font-semibold">Appartement F3 moderne</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Dates</p>
                <p className="font-semibold">5 - 8 mai 2026</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Lieu</p>
                <p className="font-semibold">Haie Vive, Cotonou</p>
              </div>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5 flex items-center gap-3">
              <CalendarCheck className="w-5 h-5 text-[#00c9a7]" />
              <span className="text-slate-700">Un email, un SMS et un message WhatsApp de confirmation ont été envoyés.</span>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5 flex items-center gap-3">
              <MapPin className="w-5 h-5 text-[#00c9a7]" />
              <span className="text-slate-700">Votre hôte vous contactera sous peu pour les détails de l'arrivée.</span>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <button onClick={() => navigate("/")} className="w-full rounded-3xl bg-[#0F2940] px-6 py-3 text-white transition hover:bg-[#122f4b]">
              Retour à l'accueil
            </button>
            <button onClick={() => navigate("/mon-compte/reservations") } className="w-full rounded-3xl border border-[#0F2940] px-6 py-3 text-[#0F2940] transition hover:bg-slate-100">
              Voir mes réservations
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
