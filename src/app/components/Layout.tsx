import { useState } from "react";
import { Outlet, useNavigate } from "react-router";
import { Menu, ChevronDown } from "lucide-react";
import logoSrc from "../../public/Immo.png";

const footerFilters = ["Populaire", "Sur la côte", "Montagnes", "Sports d'hiver", "Activités", "Culture", "Nature"];
const footerDestinations = {
  Populaire: ["Cotonou", "Ouidah", "Porto-Novo", "Grand-Popo", "Abomey", "Lokossa", "Natitingou", "Bohicon", "Savalou", "Dassa-Zoumè"],
  "Sur la côte": ["Cotonou", "Ouidah", "Grand-Popo", "Porto-Novo", "Sèmè-Kpodji", "Aného", "Ifangni", "Porte Nuovo", "Ganvié"],
  Montagnes: ["Natitingou", "Tanguieta", "Kouandé", "Djougou", "Bassila", "Copargo", "Sokodé", "Matéri"],
  "Sports d'hiver": ["Randonnée dans l'Atacora", "Parc de la Pendjari", "Natitingou", "Parc W", "Village de Tanougou", "Escalade rocheuse", "VTT en montagne", "Observation des oiseaux"],
  Activités: ["Marché Dantokpa", "Lagoons de Ganvié", "Plage de Fidjrossè", "Visite du palais royal d'Abomey", "Safari dans la Pendjari", "Croisière sur le lac Nokoué", "Festival de musique", "Déjeuner dans un village"],
  Culture: ["Palais royal d'Abomey", "Musée da Silva", "Atelier de tissu wax", "Festival des arts", "Danza traditionnelle", "Village pygmée", "Marché artisan", "Visite de sanctuaire"],
  Nature: ["Réserve de la Pendjari", "Parc W", "Lagune de Porto-Novo", "Forêt de Wari-Maro", "Cascades de Tanougou", "Plage d'Aného", "Réserve de Koussoukoingou", "Marais d'Avlékété"]
};

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState("Populaire");
  const [showAllDestinations, setShowAllDestinations] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-xl shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <button onClick={() => navigate("/")} className="flex items-center gap-3 text-lg font-semibold tracking-tight text-slate-900 hover:text-slate-700">
            <img src={logoSrc} alt="IMMO" className="h-10 w-auto object-contain" />
            <span className="hidden md:inline">BF IMMO</span>
          </button>

          <nav className="hidden flex-1 justify-center gap-8 text-sm font-medium text-slate-700 md:flex">
            <button onClick={() => navigate("/s/logements")} className="transition-colors hover:text-slate-900">Logement</button>
            <button onClick={() => navigate("/experience")} className="transition-colors hover:text-slate-900">Expériences</button>
            <button onClick={() => navigate("/service")} className="transition-colors hover:text-slate-900">Service</button>
          </nav>

          <div className="relative flex items-center gap-3">
            <button onClick={() => navigate("/become-host")} className="hidden rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50 md:inline-flex">
              Devenir hôte
            </button>
            <button type="button" onClick={() => setMenuOpen(!menuOpen)} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50" aria-expanded={menuOpen} aria-label="Ouvrir le menu">
              <Menu className="h-4 w-4" />
              <ChevronDown className="h-4 w-4" />
            </button>

            {menuOpen && (
              <>
                <div className="fixed inset-0 z-20" onClick={() => setMenuOpen(false)} />
                <div className="absolute right-0 top-full z-30 mt-3 w-64 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
                  <div className="space-y-1 p-3">
                    <button onClick={() => { setMenuOpen(false); navigate("/aide"); }} className="w-full rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-700 hover:bg-slate-50">Centre d'aide</button>
                    <button onClick={() => { setMenuOpen(false); navigate("/become-host"); }} className="w-full rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-700 hover:bg-slate-50">Devenir hôte</button>
                    <button onClick={() => { setMenuOpen(false); navigate("/aide"); }} className="w-full rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-700 hover:bg-slate-50">Trouver un co-hôte</button>
                    <button onClick={() => { setMenuOpen(false); navigate("/login"); }} className="w-full rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-700 hover:bg-slate-50">Se connecter / S'inscrire</button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </header>
      <div className="h-20" />

      <main>
        <Outlet />
      </main>

      <footer className="bg-slate-950 text-slate-100">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-semibold text-white mb-4">Des idées pour vos prochaines escapades</h2>
            <p className="max-w-2xl text-sm text-slate-300 mb-8">Inspirez vos voyages depuis le Bénin : plages, aventures en nature et séjours uniques en Afrique de l'Ouest.</p>
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                    <div className="mb-4 flex flex-wrap gap-3 text-sm text-slate-200">
                  {footerFilters.map(item => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => { setSelectedFilter(item); setShowAllDestinations(false); }}
                      className={`rounded-full border px-4 py-2 transition ${selectedFilter === item ? "border-white bg-white/10 text-white" : "border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-500 hover:text-white"}`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {footerDestinations[selectedFilter].slice(0, showAllDestinations ? undefined : 4).map(dest => (
                    <div key={dest} className="rounded-3xl border border-slate-800 bg-slate-900 p-4 text-sm">
                      <div className="font-semibold text-white">{dest}</div>
                      <div className="text-slate-400 mt-1">Locations de vacances</div>
                    </div>
                  ))}
                </div>
                {footerDestinations[selectedFilter].length > 4 && (
                  <button
                    type="button"
                    onClick={() => setShowAllDestinations(!showAllDestinations)}
                    className="mt-6 rounded-full border border-slate-700 px-5 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
                  >
                    {showAllDestinations ? "Voir moins" : "Afficher plus"}
                  </button>
                )}
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">Assistance</h3>
                  <ul className="space-y-3 text-sm text-slate-300">
                    {['Centre d\'aide', 'Assistance sécurité', 'AirCover', 'Lutte contre la discrimination', 'Assistance handicap', 'Options d\'annulation', 'J\'ai un problème de voisinage'].map(item => (
                      <li key={item}><a href="#" className="hover:text-white">{item}</a></li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">Accueil de voyageurs</h3>
                  <ul className="space-y-3 text-sm text-slate-300">
                    {['Accueil de voyageurs', 'Mettez votre logement sur BF-Immo', 'Proposez votre expérience sur BF-Immo', 'Proposez votre service sur BF-Immo', 'AirCover pour les hôtes', 'Ressources pour les hôtes', 'Forum de la communauté', 'Hébergement responsable', 'Participez à un cours gratuit pour les hôtes', 'Trouver un co‑hôte', 'Parrainer un hôte'].map(item => (
                      <li key={item}><a href="#" className="hover:text-white">{item}</a></li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-3 border-t border-slate-800 pt-10 text-sm text-slate-300">
            <div>
              <h3 className="font-semibold text-white mb-4">BF-Immo</h3>
              <ul className="space-y-3">
                {['BF-Immo', 'Édition 2026', 'Newsroom', 'Carrières', 'Investisseurs', 'Cartes cadeaux', 'Séjours d\'urgence BF-Immo.org'].map(item => (
                  <li key={item}><a href="#" className="hover:text-white">{item}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Section de pied de page</h3>
              <ul className="space-y-3">
                {['Pied de page du site', 'Confidentialité', 'Conditions générales', 'Fonctionnement du site', 'Infos sur l\'entreprise'].map(item => (
                  <li key={item}><a href="#" className="hover:text-white">{item}</a></li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold text-white">Contact et locale</h3>
              <p className="text-slate-400 text-sm">BF IMMO – Plateforme de logement et services inspirés pour le Bénin et l'Afrique de l'Ouest.</p>
              <p className="text-slate-400 text-sm">Service client 24/7 · Offre spéciale pour les hôtes au Bénin.</p>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
            © 2026 BF IMMO · Confidentialité · Conditions générales · Fonctionnement du site · Infos sur l'entreprise
          </div>
        </div>
      </footer>
    </div>
  );
}
