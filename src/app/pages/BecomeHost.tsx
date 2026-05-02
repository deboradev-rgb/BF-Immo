import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Home, Star, Sparkles, ShieldCheck, X, ChevronRight, ChevronLeft, HelpCircle, MessageCircle, UserPlus, MapPin, Camera, DollarSign, Calendar, FileText, Mail, Settings, Bell, Search, User, CheckCircle, AlertCircle, Clock, Filter } from "lucide-react";

const benefits = [
  {
    title: "Publier facilement",
    description: "Ajoutez votre logement en quelques minutes et atteignez des voyageurs du monde entier.",
    icon: Home,
  },
  {
    title: "Gérer vos revenus",
    description: "Suivez vos réservations, vos gains et vos performances en temps réel.",
    icon: Sparkles,
  },
  {
    title: "Séjour sécurisé",
    description: "Bénéficiez d'un système de réservation sécurisé et d'un support fiable.",
    icon: ShieldCheck,
  },
];

// ========== COMPOSANT DE CONNEXION GOOGLE ==========
const GoogleLoginModal = ({ onSuccess, onClose }: { onSuccess: (userData: any) => void; onClose: () => void }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);

  const handleGoogleLogin = () => {
    onSuccess({
      email: "deboralokossou.dev@gmail.com",
      firstName: "Débora",
      lastName: "LOKOSSOU",
      googleId: "123456789"
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-[#0F2940]">{isSignUp ? "Créer un compte" : "Se connecter"}</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100"><X className="w-5 h-5" /></button>
        </div>
        
        <button onClick={handleGoogleLogin} className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-full py-3 px-4 hover:bg-gray-50 transition-colors mb-4">
          <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
          <span className="font-medium">Continuer avec Google</span>
        </button>
        
        <div className="relative my-4"><div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200"></div></div><div className="relative flex justify-center text-sm"><span className="px-2 bg-white text-gray-500">ou</span></div></div>
        
        <input type="email" placeholder="Adresse e-mail" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 border border-gray-200 rounded-xl mb-3 focus:outline-none focus:ring-2 focus:ring-[#00c9a7]" />
        <input type="password" placeholder="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-3 border border-gray-200 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-[#00c9a7]" />
        
        <button className="w-full bg-[#00c9a7] text-[#0F2940] py-3 rounded-full font-semibold hover:bg-[#00b892] transition-colors">{isSignUp ? "S'inscrire" : "Se connecter"}</button>
        
        <p className="text-center text-sm text-gray-500 mt-4">
          {isSignUp ? "Déjà un compte ?" : "Pas encore de compte ?"}
          <button onClick={() => setIsSignUp(!isSignUp)} className="ml-1 text-[#00c9a7] font-medium">{isSignUp ? "Se connecter" : "S'inscrire"}</button>
        </p>
      </div>
    </div>
  );
};

// ========== FORMULAIRE D'INSCRIPTION ==========
const RegistrationForm = ({ userData, onComplete, onBack }: { userData: any; onComplete: (data: any) => void; onBack: () => void }) => {
  const [formData, setFormData] = useState({
    firstName: userData?.firstName || "",
    lastName: userData?.lastName || "",
    birthDate: "",
    email: userData?.email || "",
    receivePromotions: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.birthDate || !formData.email) {
      alert("Veuillez remplir tous les champs obligatoires");
      return;
    }
    onComplete(formData);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 overflow-y-auto p-4">
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white rounded-3xl max-w-2xl w-full p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold text-[#0F2940]">Maintenant, créons votre compte</h2>
            <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-100"><X className="w-5 h-5" /></button>
          </div>
          <p className="text-gray-600 mb-6">Ces informations sont obligatoires pour effectuer une réservation ou accueillir des voyageurs.</p>
          
          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Nom officiel</label>
              <div className="grid grid-cols-2 gap-4">
                <div><input type="text" placeholder="Prénom" value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00c9a7]" required /></div>
                <div><input type="text" placeholder="Nom" value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00c9a7]" required /></div>
              </div>
              <p className="text-xs text-gray-500 mt-2">Veillez à ce que le nom corresponde à celui qui figure sur votre pièce d'identité.</p>
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Date de naissance</label>
              <input type="date" value={formData.birthDate} onChange={(e) => setFormData({...formData, birthDate: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00c9a7]" required />
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Adresse e-mail</label>
              <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00c9a7]" required />
              <p className="text-xs text-gray-500 mt-2">Nous vous enverrons vos confirmations de voyage et vos reçus par e-mail.</p>
            </div>
            
            {userData?.googleId && <p className="text-sm text-gray-500 mb-4">Toutes les informations préremplies proviennent de Google.</p>}
            
            <div className="mb-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={formData.receivePromotions} onChange={(e) => setFormData({...formData, receivePromotions: e.target.checked})} className="w-4 h-4 rounded border-gray-300 focus:ring-[#00c9a7]" />
                <span className="text-sm text-gray-600">Je ne souhaite pas recevoir de promotions Airbnb.</span>
              </label>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-4 mb-6">
              <p className="text-xs text-gray-500">En sélectionnant Accepter et continuer, j'accepte les Conditions de service, les Conditions de service relatives aux paiements et la Politique de non-discrimination d'Airbnb et je reconnais avoir pris connaissance de la Politique de confidentialité.</p>
            </div>
            
            <button type="submit" className="w-full bg-[#00c9a7] text-[#0F2940] py-3 rounded-full font-semibold hover:bg-[#00b892] transition-colors">Accepter et continuer</button>
          </form>
        </div>
      </div>
    </div>
  );
};

// ========== ENGAGEMENT COMMUNAUTAIRE ==========
const CommunityCommitment = ({ onAccept, onBack }: { onAccept: () => void; onBack: () => void }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-[#0F2940]">Tout le monde a sa place ici</h2>
          <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-100"><X className="w-5 h-5" /></button>
        </div>
        <p className="text-gray-700 mb-4">Lorsque vous rejoignez Airbnb, nous vous demandons d'accepter notre engagement de la communauté :</p>
        <div className="bg-[#f4fffe] rounded-xl p-6 mb-6">
          <p className="text-[#0F2940] italic">"Je m'engage à traiter avec respect et sans préjugés chacun des membres de la communauté, quels que soient sa couleur de peau, sa religion, sa nationalité, son origine, son handicap, son sexe, son identité de genre, son orientation sexuelle ou son âge."</p>
        </div>
        <button onClick={onAccept} className="w-full bg-[#00c9a7] text-[#0F2940] py-3 rounded-full font-semibold hover:bg-[#00b892] transition-colors">Accepter</button>
      </div>
    </div>
  );
};

// ========== ÉTAPES FACILES ==========
const EasySteps = ({ onContinue, onQuit }: { onContinue: () => void; onQuit: () => void }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-[#0F2940]">Commencer sur Airbnb, c'est facile</h2>
          <button onClick={onQuit} className="p-2 rounded-full hover:bg-gray-100"><X className="w-5 h-5" /></button>
        </div>
        
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-[#00c9a7]/20 rounded-full flex items-center justify-center text-[#00c9a7] font-bold text-xl">1</div>
            <div><h3 className="font-semibold text-[#0F2940]">Parlez-nous de votre logement</h3><p className="text-sm text-gray-600">Donnez-nous quelques informations de base, par exemple indiquez-nous où il se trouve et combien de voyageurs il peut accueillir.</p></div>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-[#00c9a7]/20 rounded-full flex items-center justify-center text-[#00c9a7] font-bold text-xl">2</div>
            <div><h3 className="font-semibold text-[#0F2940]">Faites en sorte de vous démarquer</h3><p className="text-sm text-gray-600">Ajoutez au moins 5 photos, un titre et une description. Nous allons vous aider.</p></div>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-[#00c9a7]/20 rounded-full flex items-center justify-center text-[#00c9a7] font-bold text-xl">3</div>
            <div><h3 className="font-semibold text-[#0F2940]">Terminez et publiez</h3><p className="text-sm text-gray-600">Choisissez un prix de départ, vérifiez quelques détails, puis publiez votre annonce.</p></div>
          </div>
        </div>
        
        <div className="flex gap-3 mt-8">
          <button onClick={onQuit} className="flex-1 border border-gray-300 py-3 rounded-full text-[#0F2940] hover:bg-gray-50 transition-colors">Quitter</button>
          <button onClick={onContinue} className="flex-1 bg-[#00c9a7] text-[#0F2940] py-3 rounded-full font-semibold hover:bg-[#00b892] transition-colors">Commencer</button>
        </div>
      </div>
    </div>
  );
};

// ========== MODAL DE RECHERCHE DE LOCALISATION AVEC AVATAR ==========
const LocationSearchModal = ({ onClose, onCoHostAvailable }: { onClose: () => void; onCoHostAvailable: (available: boolean) => void }) => {
  const [location, setLocation] = useState("");
  const [searching, setSearching] = useState(false);
  const [result, setResult] = useState<{ available: boolean; message: string } | null>(null);

  const handleSearch = () => {
    if (!location.trim()) {
      alert("Veuillez entrer une localisation");
      return;
    }
    setSearching(true);
    setTimeout(() => {
      setSearching(false);
      const isAvailable = location.length > 5 && location.toLowerCase().includes("cotonou");
      setResult({
        available: isAvailable,
        message: isAvailable 
          ? "✅ Un co-hôte est disponible dans votre région ! Vous pouvez contacter un Superhôte pour vous assister."
          : "❌ Aucun co-hôte disponible dans cette zone pour le moment."
      });
      onCoHostAvailable(isAvailable);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-[#0F2940]">Vérifier la disponibilité d'un co-hôte</h3>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100"><X className="w-5 h-5" /></button>
        </div>
        
        <div className="flex items-start gap-4 mb-6">
          <div className="flex-1">
            <p className="text-sm text-gray-600 mb-3">Entrez la localisation de votre logement pour vérifier si un co-hôte est disponible à proximité.</p>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Ex: Cotonou, Haie Vive, Fidjrossè..." 
                value={location} 
                onChange={(e) => setLocation(e.target.value)} 
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00c9a7]" 
              />
            </div>
            <button onClick={handleSearch} disabled={searching} className="w-full mt-3 bg-[#00c9a7] text-[#0F2940] py-2 rounded-full font-semibold hover:bg-[#00b892] transition-colors">
              {searching ? "Recherche en cours..." : "Vérifier la disponibilité"}
            </button>
          </div>
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#00c9a7] to-[#0F2940] flex items-center justify-center">
            <User className="w-10 h-10 text-white" />
          </div>
        </div>
        
        {result && (
          <div className={`p-4 rounded-xl ${result.available ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
            <p className="text-sm">{result.message}</p>
          </div>
        )}
        
        <button onClick={onClose} className="w-full mt-4 border border-gray-300 py-2 rounded-full">Fermer</button>
      </div>
    </div>
  );
};

// ========== PAGE DE GESTION HÔTE (DASHBOARD) ==========
const HostDashboard = ({ onLogout, userData, savedPropertyData }: { onLogout: () => void; userData: any; savedPropertyData: any }) => {
  const [activeTab, setActiveTab] = useState<"today" | "calendar" | "listings" | "messages">("today");
  const [messageFilter, setMessageFilter] = useState<"all" | "unread">("all");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsSubmenu, setSettingsSubmenu] = useState<string | null>(null);
  const [coHosts, setCoHosts] = useState<any[]>([]);
  const [searchCoHost, setSearchCoHost] = useState("");
  const [showListingForm, setShowListingForm] = useState(false);
  const [userListings, setUserListings] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([
    { id: 1, from: "Jean Dupont", subject: "Question sur votre logement", message: "Bonjour, je souhaiterais connaître la disponibilité pour le week-end prochain.", date: "2024-05-15", read: false, type: "host" },
    { id: 2, from: "Marie Camara", subject: "Réservation confirmée", message: "Votre logement a été réservé pour la période du 20 au 25 mai.", date: "2024-05-14", read: true, type: "host" },
    { id: 3, from: "Support Airbnb", subject: "Mise à jour de votre annonce", message: "Votre annonce est maintenant en ligne !", date: "2024-05-13", read: false, type: "support" },
  ]);

  useEffect(() => {
    const mockCoHosts = [
      { id: 1, name: "Sofiane Amara", location: "Haie Vive, Cotonou", rating: 4.96, distance: "500m", available: true, image: "https://randomuser.me/api/portraits/men/1.jpg" },
      { id: 2, name: "Aminata Diallo", location: "Fidjrossè, Cotonou", rating: 4.89, distance: "1.2km", available: true, image: "https://randomuser.me/api/portraits/women/1.jpg" },
    ];
    setCoHosts(mockCoHosts);
    const savedListings = localStorage.getItem("userListings");
    if (savedListings) setUserListings(JSON.parse(savedListings));
  }, []);

  const handleNewListing = () => {
    const newListing = {
      id: Date.now(),
      title: savedPropertyData?.title || "Nouveau logement",
      type: savedPropertyData?.propertyType || "Appartement",
      location: savedPropertyData?.city || "Cotonou",
      status: "En attente",
      price: savedPropertyData?.price || 50000,
      guests: savedPropertyData?.guests || 4,
      createdAt: new Date().toISOString()
    };
    const updated = [...userListings, newListing];
    setUserListings(updated);
    localStorage.setItem("userListings", JSON.stringify(updated));
    setShowListingForm(false);
  };

  const filteredMessages = messages.filter(m => messageFilter === "all" || (messageFilter === "unread" && !m.read));

  const renderSettingsContent = () => {
    if (settingsSubmenu === "quickResponses") {
      return (
        <div className="p-6">
          <h3 className="text-xl font-semibold mb-4">Gérer mes réponses rapides</h3>
          <div className="space-y-3">
            <div className="p-3 border rounded-lg"><p className="font-medium">Réponse 1 : "Bonjour, je suis disponible pour répondre à vos questions."</p><button className="text-sm text-[#00c9a7] mt-2">Modifier</button></div>
            <div className="p-3 border rounded-lg"><p className="font-medium">Réponse 2 : "Le logement se trouve dans un quartier calme et sécurisé."</p><button className="text-sm text-[#00c9a7] mt-2">Modifier</button></div>
            <button className="text-[#00c9a7] text-sm">+ Ajouter une réponse rapide</button>
          </div>
        </div>
      );
    }
    if (settingsSubmenu === "suggestedResponses") {
      return (
        <div className="p-6">
          <h3 className="text-xl font-semibold mb-4">Réponses suggérées</h3>
          <div className="space-y-3">
            <div className="p-3 bg-gray-50 rounded-lg"><p>"Merci pour votre message, je reviens vers vous dans les plus brefs délais."</p></div>
            <div className="p-3 bg-gray-50 rounded-lg"><p>"Le logement est disponible aux dates que vous avez demandées."</p></div>
            <div className="p-3 bg-gray-50 rounded-lg"><p>"Le prix indiqué est pour une nuit, hors frais de ménage."</p></div>
          </div>
        </div>
      );
    }
    if (settingsSubmenu === "archivedMessages") {
      return (
        <div className="p-6">
          <h3 className="text-xl font-semibold mb-4">Messages archivés</h3>
          <p className="text-gray-500">Aucun message archivé pour le moment.</p>
        </div>
      );
    }
    if (settingsSubmenu === "sendFeedback") {
      return (
        <div className="p-6">
          <h3 className="text-xl font-semibold mb-4">Envoyer des remarques</h3>
          <textarea placeholder="Vos remarques..." className="w-full p-3 border rounded-xl mb-3" rows={4}></textarea>
          <button className="bg-[#00c9a7] text-[#0F2940] px-4 py-2 rounded-full">Envoyer</button>
        </div>
      );
    }
    return (
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-4">Paramètres de messagerie</h3>
        <div className="space-y-4">
          <label className="flex items-center gap-3"><input type="checkbox" className="w-5 h-5" /><span>Recevoir les notifications par email</span></label>
          <label className="flex items-center gap-3"><input type="checkbox" className="w-5 h-5" /><span>Recevoir les notifications push</span></label>
          <label className="flex items-center gap-3"><input type="checkbox" className="w-5 h-5" /><span>Activer les réponses automatiques</span></label>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button onClick={onLogout} className="text-gray-500 hover:text-gray-700"><ArrowLeft className="w-5 h-5" /></button>
            <h1 className="text-xl font-semibold text-[#0F2940]">Espace hôte</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-sm hover:bg-gray-200 transition-colors">
              <User className="w-4 h-4" /> {userData?.firstName || "Hôte"}
            </button>
            <button className="px-4 py-2 rounded-full bg-gray-100 text-sm hover:bg-gray-200 transition-colors">Passer en mode voyageur</button>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-5 pb-2 flex gap-1 overflow-x-auto">
          <button onClick={() => setActiveTab("today")} className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${activeTab === "today" ? "bg-[#00c9a7] text-[#0F2940]" : "hover:bg-gray-100"}`}>Aujourd'hui</button>
          <button onClick={() => setActiveTab("calendar")} className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${activeTab === "calendar" ? "bg-[#00c9a7] text-[#0F2940]" : "hover:bg-gray-100"}`}>Calendrier</button>
          <button onClick={() => setActiveTab("listings")} className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${activeTab === "listings" ? "bg-[#00c9a7] text-[#0F2940]" : "hover:bg-gray-100"}`}>Annonces</button>
          <button onClick={() => setActiveTab("messages")} className={`px-5 py-2 rounded-full text-sm font-medium transition-all relative ${activeTab === "messages" ? "bg-[#00c9a7] text-[#0F2940]" : "hover:bg-gray-100"}`}>
            Messages
            {messages.some(m => !m.read) && <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>}
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-5">
        {activeTab === "today" && (
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-gradient-to-r from-[#0F2940] to-[#1a3f5c] rounded-2xl p-6 text-white">
                <h2 className="text-2xl font-bold mb-2">Bienvenue, {userData?.firstName || "Hôte"} !</h2>
                <p className="text-white/80">Votre espace de gestion vous permet de suivre vos réservations, gérer vos annonces et communiquer avec vos voyageurs.</p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="font-semibold text-[#0F2940] mb-4">Résumé de votre activité</h3>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-4 bg-gray-50 rounded-xl"><p className="text-2xl font-bold text-[#00c9a7]">{userListings.length}</p><p className="text-sm text-gray-500">Annonces</p></div>
                  <div className="p-4 bg-gray-50 rounded-xl"><p className="text-2xl font-bold text-[#00c9a7]">0</p><p className="text-sm text-gray-500">Réservations</p></div>
                  <div className="p-4 bg-gray-50 rounded-xl"><p className="text-2xl font-bold text-[#00c9a7]">0</p><p className="text-sm text-gray-500">Messages non lus</p></div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex justify-between items-center mb-3"><h3 className="font-semibold text-[#0F2940]">Gbeto, Cotonou (Bénin) : co-hôtes à proximité</h3><button className="text-[#00c9a7] text-sm">Rechercher</button></div>
                <div className="space-y-3 mt-4">
                  {coHosts.length > 0 ? coHosts.map(c => (<div key={c.id} className="flex items-center gap-3 p-3 border rounded-xl hover:shadow transition"><img src={c.image} className="w-10 h-10 rounded-full object-cover" /><div><p className="font-medium">{c.name}</p><p className="text-xs text-gray-500">{c.location} · {c.distance} · ⭐ {c.rating}</p></div></div>)) : <p className="text-gray-500 text-center py-4">Aucun co-hôte à proximité</p>}
                  <p className="text-xs text-gray-400 text-center mt-3">Lorsque de nouveaux co-hôtes à proximité s'inscrivent, ils apparaissent ici.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "calendar" && (
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-[#0F2940] mb-4">Calendrier des disponibilités</h2>
            <div className="grid grid-cols-7 gap-2">
              {["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"].map(day => <div key={day} className="text-center font-medium py-2">{day}</div>)}
              {Array.from({ length: 35 }).map((_, i) => (
                <div key={i} className="text-center p-3 border rounded-xl hover:bg-gray-50 cursor-pointer transition">
                  <span className="text-sm">{i + 1}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex gap-2 justify-center"><span className="w-4 h-4 bg-green-100 border border-green-300 rounded"></span><span className="text-sm mr-3">Disponible</span><span className="w-4 h-4 bg-red-100 border border-red-300 rounded"></span><span className="text-sm">Réservé</span></div>
          </div>
        )}

        {activeTab === "listings" && (
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6"><h2 className="text-xl font-semibold text-[#0F2940]">Mes annonces</h2><button onClick={() => setShowListingForm(true)} className="bg-[#00c9a7] text-[#0F2940] px-4 py-2 rounded-full text-sm font-semibold">+ Nouvelle annonce</button></div>
            {userListings.length === 0 ? (
              <div className="text-center py-12"><p className="text-gray-500 mb-4">Vous n'avez pas encore d'annonce</p><button onClick={() => setShowListingForm(true)} className="text-[#00c9a7] font-medium">Créer ma première annonce</button></div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-4 gap-4 text-sm font-medium text-gray-500 pb-2 border-b"><div>Annonce</div><div>Type</div><div>Emplacement</div><div>Statut</div></div>
                {userListings.map(listing => (<div key={listing.id} className="grid grid-cols-4 gap-4 py-3 border-b hover:bg-gray-50"><div><p className="font-medium">{listing.title}</p><p className="text-xs text-gray-500">{listing.price} FCFA/nuit</p></div><div>{listing.type}</div><div>{listing.location}</div><div><span className="text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-800">{listing.status}</span></div></div>))}
              </div>
            )}
          </div>
        )}

        {activeTab === "messages" && (
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="border-b p-4 flex justify-between items-center flex-wrap gap-3">
              <div className="flex gap-2"><button onClick={() => setMessageFilter("all")} className={`px-4 py-2 rounded-full text-sm ${messageFilter === "all" ? "bg-[#00c9a7] text-[#0F2940]" : "hover:bg-gray-100"}`}>Tout</button><button onClick={() => setMessageFilter("unread")} className={`px-4 py-2 rounded-full text-sm ${messageFilter === "unread" ? "bg-[#00c9a7] text-[#0F2940]" : "hover:bg-gray-100"}`}>Non lu</button></div>
              <div className="relative"><button onClick={() => setSettingsOpen(!settingsOpen)} className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-gray-100"><Settings className="w-4 h-4" /> Paramètres</button></div>
            </div>
            <div className="flex">
              <div className={`flex-1 ${settingsOpen ? "w-1/2" : "w-full"} transition-all`}>
                <div className="divide-y">
                  {filteredMessages.map(msg => (<div key={msg.id} className={`p-4 hover:bg-gray-50 cursor-pointer ${!msg.read ? "bg-blue-50" : ""}`}><div className="flex justify-between"><p className={`font-medium ${!msg.read ? "text-[#0F2940]" : "text-gray-600"}`}>{msg.from}</p><p className="text-xs text-gray-400">{msg.date}</p></div><p className="text-sm font-medium text-gray-700">{msg.subject}</p><p className="text-sm text-gray-500 line-clamp-1">{msg.message}</p></div>))}
                </div>
              </div>
              {settingsOpen && (<div className="w-1/2 border-l bg-gray-50">{renderSettingsContent()}</div>)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ========== FORMULAIRE PRINCIPAL DE LOGEMENT AVEC IMAGE 3D ==========
const PropertyForm = ({ onSaveAndQuit, userData, onGoToDashboard }: { onSaveAndQuit: () => void; userData: any; onGoToDashboard: () => void }) => {
  const [step, setStep] = useState(1);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [coHostAvailable, setCoHostAvailable] = useState<boolean | null>(null);
  const [formData, setFormData] = useState({
    propertyType: "",
    guests: 1,
    bedrooms: 1,
    beds: 1,
    bathrooms: 1,
    address: "",
    city: "",
    photos: [] as string[],
    title: "",
    description: "",
    price: 50
  });
  const [showLocationModal, setShowLocationModal] = useState(false);

  const totalSteps = 3;

  const handleNext = () => { if (step < totalSteps) setStep(step + 1); };
  const handlePrev = () => { if (step > 1) setStep(step - 1); };
  const handleCheckCoHost = () => setShowLocationModal(true);

  const handleSaveAndQuit = () => {
    localStorage.setItem("hostPropertyData", JSON.stringify(formData));
    onSaveAndQuit();
  };

  const handleGoToDashboard = () => {
    localStorage.setItem("hostPropertyData", JSON.stringify(formData));
    onGoToDashboard();
  };

  if (showLocationModal) {
    return <LocationSearchModal onClose={() => setShowLocationModal(false)} onCoHostAvailable={setCoHostAvailable} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="sticky top-0 bg-white border-b border-gray-200 px-5 py-4 flex justify-between items-center">
        <button onClick={() => setShowHelpModal(true)} className="flex items-center gap-2 text-[#00c9a7]"><HelpCircle className="w-5 h-5" />Questions</button>
        <div className="flex items-center gap-2"><div className="text-sm text-gray-500">Étape {step}/{totalSteps}</div><button onClick={handleSaveAndQuit} className="text-sm text-gray-500 hover:text-gray-700">Enregistrer et quitter</button></div>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        {step === 1 && (
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div className="bg-gradient-to-br from-[#0F2940] to-[#1a3f5c] rounded-3xl p-8 text-white">
              <img src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80" alt="Immeuble 3D" className="w-full h-64 object-cover rounded-2xl mb-6" />
              <h3 className="text-2xl font-bold mb-2">Parlez-nous de votre logement</h3>
              <p className="text-white/80">Donnez-nous quelques informations de base, par exemple indiquez-nous où il se trouve et combien de voyageurs il peut accueillir.</p>
            </div>
            <div className="space-y-6">
              <div><label className="block text-sm font-medium mb-2">Type de logement</label><select value={formData.propertyType} onChange={(e) => setFormData({...formData, propertyType: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl"><option value="">Sélectionnez</option><option>Appartement</option><option>Maison</option><option>Villa</option><option>Studio</option><option>Chambre privée</option></select></div>
              <div><label className="block text-sm font-medium mb-2">Nombre de voyageurs</label><input type="number" value={formData.guests} onChange={(e) => setFormData({...formData, guests: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-200 rounded-xl" min="1" /></div>
              <div className="grid grid-cols-3 gap-4"><div><label>Chambres</label><input type="number" value={formData.bedrooms} onChange={(e) => setFormData({...formData, bedrooms: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-200 rounded-xl" min="1" /></div><div><label>Lits</label><input type="number" value={formData.beds} onChange={(e) => setFormData({...formData, beds: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-200 rounded-xl" min="1" /></div><div><label>Salles de bain</label><input type="number" value={formData.bathrooms} onChange={(e) => setFormData({...formData, bathrooms: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-200 rounded-xl" step="0.5" min="0.5" /></div></div>
              <div><label className="block text-sm font-medium mb-2">Adresse</label><input type="text" placeholder="Rue, numéro" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl" /></div>
              <div><label className="block text-sm font-medium mb-2">Ville</label><input type="text" placeholder="Cotonou, Porto-Novo, etc." value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl" /></div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div><label className="block text-sm font-medium mb-2">Photos (au moins 5)</label><div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center"><Camera className="w-12 h-12 text-gray-400 mx-auto mb-2" /><p className="text-sm text-gray-500">Cliquez ou glissez pour ajouter des photos</p><p className="text-xs text-gray-400 mt-1">Ajoutez au moins 5 photos pour vous démarquer</p></div></div>
            <div><label className="block text-sm font-medium mb-2">Titre de l'annonce</label><input type="text" placeholder="Un titre accrocheur" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl" /></div>
            <div><label className="block text-sm font-medium mb-2">Description</label><textarea rows={5} placeholder="Décrivez votre logement, ses atouts, le quartier..." value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl" /></div>
          </div>
        )}

        {step === 3 && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div><label className="block text-sm font-medium mb-2">Prix par nuit (FCFA)</label><input type="number" value={formData.price} onChange={(e) => setFormData({...formData, price: parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-200 rounded-xl" min="1" /></div>
            <div className="bg-gray-50 rounded-xl p-4"><h3 className="font-semibold mb-2">Récapitulatif</h3><div className="space-y-2 text-sm"><p><span className="text-gray-500">Type :</span> {formData.propertyType || "Non renseigné"}</p><p><span className="text-gray-500">Voyageurs :</span> {formData.guests}</p><p><span className="text-gray-500">Chambres/Lits/SDB :</span> {formData.bedrooms}/{formData.beds}/{formData.bathrooms}</p><p><span className="text-gray-500">Adresse :</span> {formData.address}, {formData.city}</p><p><span className="text-gray-500">Prix :</span> {formData.price} FCFA / nuit</p></div></div>
            <button className="w-full bg-[#00c9a7] text-[#0F2940] py-3 rounded-full font-semibold hover:bg-[#00b892] transition-colors">Publier l'annonce</button>
          </div>
        )}

        <div className="flex justify-between mt-8 pt-4 border-t">
          <button onClick={handlePrev} disabled={step === 1} className={`px-6 py-2 rounded-full ${step === 1 ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "border border-gray-300 hover:bg-gray-50"}`}><ChevronLeft className="w-5 h-5 inline" /> Retour</button>
          <button onClick={handleNext} disabled={step === totalSteps} className={`px-6 py-2 rounded-full ${step === totalSteps ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-[#00c9a7] text-[#0F2940] font-semibold"}`}>Suivant <ChevronRight className="w-5 h-5 inline" /></button>
        </div>
      </div>

      {showHelpModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4"><h2 className="text-xl font-semibold text-[#0F2940]">Des questions ?</h2><button onClick={() => setShowHelpModal(false)} className="p-2 rounded-full hover:bg-gray-100"><X className="w-5 h-5" /></button></div>
            <p className="text-gray-600 mb-4">Aide supplémentaire</p>
            <button onClick={handleCheckCoHost} className="w-full text-left p-4 rounded-xl hover:bg-gray-50 transition-colors border mb-3"><div className="flex items-center gap-3"><MessageCircle className="w-5 h-5 text-[#00c9a7]" /><div><h3 className="font-semibold text-[#0F2940]">Discutez avec un Superhôte</h3><p className="text-xs text-gray-500">Recevez des réponses à vos questions rapidement et gratuitement lors de la création de votre annonce.</p></div></div></button>
            <button onClick={handleGoToDashboard} className="w-full text-left p-4 rounded-xl hover:bg-gray-50 transition-colors border"><div className="flex items-center gap-3"><UserPlus className="w-5 h-5 text-[#00c9a7]" /><div><h3 className="font-semibold text-[#0F2940]">Faites appel à un co-hôte local</h3><p className="text-xs text-gray-500">Gérez votre logement et l’accueil de vos voyageurs en toute sérénité avec un co-hôte professionnel à vos côtés.</p></div></div></button>
          </div>
        </div>
      )}
    </div>
  );
};

// ========== COMPOSANT PRINCIPAL BECOME HOST ==========
export default function BecomeHost() {
  const navigate = useNavigate();
  const [showGoogleLogin, setShowGoogleLogin] = useState(false);
  const [userData, setUserData] = useState<any>(null);
  const [showRegistration, setShowRegistration] = useState(false);
  const [showCommitment, setShowCommitment] = useState(false);
  const [showEasySteps, setShowEasySteps] = useState(false);
  const [showPropertyForm, setShowPropertyForm] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);

  const handleStart = () => setShowGoogleLogin(true);

  const handleGoogleSuccess = (data: any) => {
    setUserData(data);
    setShowGoogleLogin(false);
    setShowRegistration(true);
  };

  const handleRegistrationComplete = () => {
    setShowRegistration(false);
    setShowCommitment(true);
  };

  const handleCommitmentAccept = () => {
    setShowCommitment(false);
    setShowEasySteps(true);
  };

  const handleEasyStepsContinue = () => {
    setShowEasySteps(false);
    setShowPropertyForm(true);
  };

  const handleEasyStepsQuit = () => navigate("/");

  const handleSaveAndQuit = () => {
    setShowPropertyForm(false);
    setShowDashboard(true);
  };

  const handleGoToDashboard = () => {
    setShowPropertyForm(false);
    setShowDashboard(true);
  };

  if (showGoogleLogin) return <GoogleLoginModal onSuccess={handleGoogleSuccess} onClose={() => navigate("/")} />;
  if (showRegistration) return <RegistrationForm userData={userData} onComplete={handleRegistrationComplete} onBack={() => { setShowRegistration(false); setShowGoogleLogin(true); }} />;
  if (showCommitment) return <CommunityCommitment onAccept={handleCommitmentAccept} onBack={() => { setShowCommitment(false); setShowRegistration(true); }} />;
  if (showEasySteps) return <EasySteps onContinue={handleEasyStepsContinue} onQuit={handleEasyStepsQuit} />;
  if (showPropertyForm) return <PropertyForm onSaveAndQuit={handleSaveAndQuit} userData={userData} onGoToDashboard={handleGoToDashboard} />;
  if (showDashboard) return <HostDashboard onLogout={() => setShowDashboard(false)} userData={userData} savedPropertyData={null} />;

  return (
    <div className="min-h-screen bg-white">
      <div className="sticky top-0 z-40 bg-white border-b border-gray-100 px-5 py-4">
        <button onClick={() => navigate(-1)} className="text-sm text-gray-500 mb-4 flex items-center gap-2"><ArrowLeft className="w-4 h-4" /> Retour</button>
        <h1 className="text-2xl text-[#0F2940]">Devenir hôte</h1>
        <p className="text-sm text-gray-500 mt-2">Partagez votre logement et gagnez avec une expérience d'hébergement optimisée.</p>
      </div>

      <div className="px-5 py-8 grid gap-8 lg:grid-cols-[1fr_0.8fr] items-start">
        <div className="space-y-8">
          <div className="rounded-[2rem] bg-[#f4fffe] p-10"><h2 className="text-3xl text-[#0F2940] font-semibold mb-4">Héberger n'a jamais été aussi simple.</h2><p className="text-gray-600 leading-relaxed">Notre site reprend l'ergonomie Airbnb pour proposer un parcours clair, un calendrier intuitif et une gestion des annonces adaptée aux hôtes africains.</p></div>
          <div className="grid gap-4">{benefits.map((benefit, index) => { const Icon = benefit.icon; return (<div key={index} className="rounded-3xl border border-gray-100 p-6 shadow-sm hover:shadow-lg transition-shadow"><div className="w-14 h-14 rounded-3xl bg-[#00c9a7]/10 text-[#00c9a7] flex items-center justify-center mb-4"><Icon className="w-7 h-7" /></div><h3 className="text-lg text-[#0F2940] mb-2">{benefit.title}</h3><p className="text-gray-600 text-sm">{benefit.description}</p></div>);})}</div>
        </div>
        <div className="rounded-[2rem] bg-[#0F2940] p-8 text-white"><div className="mb-6"><p className="text-sm uppercase tracking-[0.2em] text-[#00ffdb]">Hébergeurs</p><h2 className="text-3xl font-semibold mt-4">Rejoignez la communauté</h2></div><p className="text-sm text-white/80 leading-relaxed mb-8">Créez votre annonce, gérez les réservations et proposez votre logement aux voyageurs locaux et internationaux.</p><button onClick={handleStart} className="w-full rounded-2xl bg-[#00c9a7] py-4 text-[#0F2940] font-semibold hover:bg-[#00e0b0] transition-colors">Accéder à mon espace hôte</button></div>
      </div>
    </div>
  );
}