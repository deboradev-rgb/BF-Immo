import { useNavigate } from "react-router";

const articles = [
  {
    id: 1,
    title: "Top 10 quartiers pour séjourner à Cotonou",
    summary: "Découvrez les meilleurs quartiers de Cotonou pour votre premier séjour au Bénin.",
  },
  {
    id: 2,
    title: "Visiter Ouidah : guide complet",
    summary: "Les sites culturels, plages et activités à ne pas manquer à Ouidah.",
  },
  {
    id: 3,
    title: "Route des Pêches : escapade côte béninoise",
    summary: "Les meilleures adresses et conseils pour un séjour marin inoubliable.",
  },
];

export default function Blog() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xl px-5 py-5">
        <h1 className="text-3xl font-semibold">Blog & Guides</h1>
        <p className="mt-2 text-sm text-slate-600">Contenu de voyage, SEO local et conseils pour explorer le Bénin.</p>
      </div>

      <main className="mx-auto max-w-6xl px-5 py-10 space-y-8">
        <section className="grid gap-6 md:grid-cols-3">
          {articles.map((article) => (
            <button
              key={article.id}
              onClick={() => navigate("/blog")}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-left shadow-sm transition hover:border-slate-300 hover:bg-white"
            >
              <h2 className="text-xl font-semibold text-slate-900 mb-3">{article.title}</h2>
              <p className="text-slate-700 text-sm">{article.summary}</p>
            </button>
          ))}
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Guides pratiques pour voyageurs internationaux</h2>
          <ul className="list-disc space-y-3 pl-5 text-slate-700 leading-7">
            <li>Visa et formalités pour entrer au Bénin.</li>
            <li>Paiement en FCFA et Mobile Money pour un séjour facile.</li>
            <li>Transports locaux, sécurité et recommandations.</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
