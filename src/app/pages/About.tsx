export default function About() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xl px-5 py-5">
        <h1 className="text-3xl font-semibold">À propos de Bluefin-Immo</h1>
        <p className="mt-2 text-sm text-slate-600">Connecter le Bénin au monde grâce à l'hébergement responsable et sécurisé.</p>
      </div>

      <main className="mx-auto max-w-5xl px-5 py-10 space-y-10">
        <section className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Notre mission</h2>
          <p className="text-slate-700 leading-7">
            Bluefin-Immo est une plateforme de réservation d'hébergements basée au Bénin, dédiée aux voyageurs locaux et internationaux.
            Notre mission est de valoriser les propriétaires béninois, d'apporter confiance et confort aux visiteurs, et de faciliter la découverte du pays.
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Nos valeurs</h2>
          <ul className="space-y-4 text-slate-700 leading-7">
            <li>• Service local de qualité, conçu pour le marché béninois.</li>
            <li>• Priorité Mobile Money et paiements adaptés aux usages locaux.</li>
            <li>• Protection des voyageurs et hôtes grâce à la sécurité et la vérification.</li>
            <li>• Promotion du tourisme responsable, des lieux authentiques et de l'économie locale.</li>
          </ul>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Ce que nous construisons</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <h3 className="font-semibold mb-3">Plateforme Marketplace</h3>
              <p className="text-slate-700 text-sm">Réservation d'hébergements, gestion hôte et communication sécurisée entre voyageurs et propriétaires.</p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <h3 className="font-semibold mb-3">Focus Bénin</h3>
              <p className="text-slate-700 text-sm">Cartographie locale, quartiers et points d'intérêt du Bénin, et solutions de paiement adaptées.</p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <h3 className="font-semibold mb-3">Support multicanal</h3>
              <p className="text-slate-700 text-sm">Notifications par email, SMS, WhatsApp et support local pour une expérience fluide.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
