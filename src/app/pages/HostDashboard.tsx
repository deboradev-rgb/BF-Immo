// src/app/pages/HostDashboard.tsx
import { useState, useEffect } from "react";
import { useNavigate, useOutletContext } from "react-router";
import {
  Plus,
  Eye,
  Calendar,
  DollarSign,
  Star,
  TrendingUp,
  Edit,
  MoreVertical,
  X,
  Search,
  MapPin,
  User,
  Mail,
  Settings,
  MessageCircle,
  Send,
  CheckCircle,
  AlertCircle,
  Home,
  Trash2,
  Clock,
  Filter,
  Bell,
  HelpCircle,
  Users,
  ChevronLeft,
  ChevronRight,
  Image,
  Camera
} from "lucide-react";

const stats = [
  { label: "Vues ce mois", value: "1,247", icon: Eye, change: "+12%" },
  { label: "Réservations", value: "8", icon: Calendar, change: "+3" },
  { label: "Revenus", value: "360K FCFA", icon: DollarSign, change: "+18%" },
  { label: "Note moyenne", value: "4.8", icon: Star, change: "★★★★★" },
];

const initialListings = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&q=80",
    title: "Appartement F3 Haie Vive",
    status: "Publié",
    price: "45,000",
    views: 342,
    bookings: 5,
    location: "Haie Vive, Cotonou",
    guests: 4,
    bedrooms: 2,
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&q=80",
    title: "Villa Fidjrossè",
    status: "Publié",
    price: "125,000",
    views: 156,
    bookings: 2,
    location: "Fidjrossè, Cotonou",
    guests: 8,
    bedrooms: 4,
  },
];

const initialMessages = [
  { id: 1, from: "Jean Dupont", avatar: "JD", subject: "Question sur votre logement", message: "Bonjour, je souhaiterais connaître la disponibilité pour le week-end prochain.", date: "2025-05-15", read: false, type: "voyageur", listing: "Appartement F3 Haie Vive" },
  { id: 2, from: "Marie Camara", avatar: "MC", subject: "Réservation confirmée", message: "Votre logement a été réservé pour la période du 20 au 25 mai.", date: "2025-05-14", read: true, type: "hôte", listing: "Villa Fidjrossè" },
  { id: 3, from: "Support Airbnb", avatar: "SA", subject: "Mise à jour de votre annonce", message: "Votre annonce est maintenant en ligne !", date: "2025-05-13", read: false, type: "assistance", listing: "" },
];

// Composant pour l'onglet Aujourd'hui
const TodayTab = () => {
  const [userLocation, setUserLocation] = useState("Gbeto, Cotonou (Bénin)");
  const [nearbyCoHosts, setNearbyCoHosts] = useState<any[]>([]);
  const [searchCoHost, setSearchCoHost] = useState("");
  const [coHostSearchResult, setCoHostSearchResult] = useState<any[]>([]);

  useEffect(() => {
    const mockCoHosts = [
      { id: 1, name: "Sofiane Amara", location: "Haie Vive, Cotonou", rating: 4.96, distance: "500m", image: "https://randomuser.me/api/portraits/men/1.jpg", available: true },
      { id: 2, name: "Aminata Diallo", location: "Fidjrossè, Cotonou", rating: 4.89, distance: "1.2km", image: "https://randomuser.me/api/portraits/women/1.jpg", available: true },
    ];
    setNearbyCoHosts(mockCoHosts);
  }, []);

  const handleSearchCoHost = () => {
    if (!searchCoHost.trim()) return;
    const results = nearbyCoHosts.filter(c => 
      c.location.toLowerCase().includes(searchCoHost.toLowerCase()) || 
      c.name.toLowerCase().includes(searchCoHost.toLowerCase())
    );
    setCoHostSearchResult(results);
  };

  return (
    <div className="space-y-6">
      {/* Section co-hôtes à proximité */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-5 h-5 text-[#00c9a7]" />
          <h2 className="text-lg font-semibold text-[#0F2940]">{userLocation} : co-hôtes à proximité</h2>
        </div>
        <div className="relative mb-4">
          <input 
            type="text" 
            placeholder="Rechercher un co-hôte" 
            value={searchCoHost} 
            onChange={(e) => setSearchCoHost(e.target.value)} 
            className="w-full pl-10 pr-24 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00c9a7]" 
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          <button onClick={handleSearchCoHost} className="absolute right-2 top-1.5 bg-[#00c9a7] text-[#0F2940] px-3 py-1 rounded-lg text-xs font-medium">OK</button>
        </div>
        <div className="space-y-3">
          {(coHostSearchResult.length > 0 ? coHostSearchResult : nearbyCoHosts).map(c => (
            <div key={c.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border hover:shadow transition">
              <img src={c.image} className="w-10 h-10 rounded-full object-cover" />
              <div className="flex-1">
                <p className="font-medium text-sm">{c.name}</p>
                <p className="text-xs text-gray-500">{c.location} · {c.distance} · ⭐ {c.rating}</p>
              </div>
              <button className="text-[#00c9a7] text-xs font-medium">Contacter</button>
            </div>
          ))}
          {nearbyCoHosts.length === 0 && (
            <div className="text-center py-6">
              <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-2" />
              <p className="text-gray-500 font-medium">Aucun co-hôte à proximité</p>
              <p className="text-xs text-gray-400 mt-1">Lorsque de nouveaux co-hôtes à proximité s'inscrivent, ils apparaissent ici.</p>
            </div>
          )}
        </div>
      </div>

      {/* Prochaines arrivées */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-[#0F2940]">Prochaines arrivées</h2>
          <button className="text-sm text-[#00c9a7] font-medium">Voir tout</button>
        </div>
        <div className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-full bg-gray-300"></div>
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-[#0F2940]">Jean-Pierre M.</h4>
              <p className="text-xs text-gray-500">Appartement F3 Haie Vive</p>
            </div>
            <Calendar className="w-5 h-5 text-[#00c9a7]" />
          </div>
          <div className="flex justify-between text-sm">
            <div>
              <p className="text-gray-500 text-xs mb-1">Dates</p>
              <p className="text-[#0F2940] font-medium">5 Mai 2026 - 8 Mai 2026</p>
            </div>
            <div className="text-right">
              <p className="text-gray-500 text-xs mb-1">Montant</p>
              <p className="text-[#0F2940] font-medium">135,000 FCFA</p>
            </div>
          </div>
        </div>
      </div>

      {/* Améliorer la visibilité */}
      <div className="bg-gradient-to-r from-[#00c9a7] to-[#00b396] rounded-2xl p-6 text-white">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="w-6 h-6" />
          <h3 className="text-lg font-semibold">Améliorez votre visibilité</h3>
        </div>
        <p className="text-white/90 text-sm mb-4">Complétez vos annonces avec plus de photos pour augmenter vos réservations de 40%.</p>
        <button className="bg-white text-[#00c9a7] px-6 py-2 rounded-full text-sm font-medium hover:bg-white/90 transition">Voir les conseils</button>
      </div>
    </div>
  );
};

// Composant pour l'onglet Calendrier
const CalendarTab = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const days = [];
    const firstDayOfWeek = firstDay.getDay();
    for (let i = firstDayOfWeek - 1; i >= 0; i--) {
      const prevDate = new Date(year, month, -i);
      days.push({ date: prevDate, isCurrentMonth: false });
    }
    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push({ date: new Date(year, month, i), isCurrentMonth: true });
    }
    return days;
  };

  const weekDays = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
  const days = getDaysInMonth(currentDate);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-[#0F2940]">Calendrier des disponibilités</h2>
        <div className="flex gap-2">
          <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))} className="p-2 hover:bg-gray-100 rounded-full transition">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="font-medium px-4 py-2">{currentDate.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}</span>
          <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))} className="p-2 hover:bg-gray-100 rounded-full transition">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-7 gap-2 mb-2">
        {weekDays.map(day => <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">{day}</div>)}
      </div>
      
      <div className="grid grid-cols-7 gap-2">
        {days.map((day, idx) => (
          <div 
            key={idx} 
            className={`text-center p-3 text-sm rounded-xl transition cursor-pointer
              ${!day.isCurrentMonth ? "text-gray-300" : "hover:bg-gray-50"}
              ${[5,12,19,26].includes(day.date.getDate()) ? "bg-green-50 border border-green-200" : ""}
              ${[8,9,10].includes(day.date.getDate()) ? "bg-red-50 border border-red-200" : ""}
            `}
          >
            <span>{day.date.getDate()}</span>
          </div>
        ))}
      </div>
      
      <div className="flex justify-center gap-6 mt-6 pt-4 border-t">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-100 border border-green-300 rounded"></div>
          <span className="text-sm">Disponible</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-100 border border-red-300 rounded"></div>
          <span className="text-sm">Réservé</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gray-100 border border-gray-300 rounded"></div>
          <span className="text-sm">Indisponible</span>
        </div>
      </div>
    </div>
  );
};

// Composant pour l'onglet Annonces
const ListingsTab = () => {
  const [userListings, setUserListings] = useState(initialListings);
  const [showListingModal, setShowListingModal] = useState(false);
  const [newListing, setNewListing] = useState({ title: "", type: "", location: "", price: "", guests: "", bedrooms: "" });

  useEffect(() => {
    const savedListings = localStorage.getItem("hostListings");
    if (savedListings) setUserListings(JSON.parse(savedListings));
  }, []);

  const handleAddListing = () => {
    if (!newListing.title || !newListing.type || !newListing.location) {
      alert("Veuillez remplir les champs obligatoires");
      return;
    }
    const listing = {
      id: Date.now(),
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&q=80",
      title: newListing.title,
      status: "En attente",
      price: newListing.price || "50,000",
      views: 0,
      bookings: 0,
      location: newListing.location,
      guests: newListing.guests || 4,
      bedrooms: newListing.bedrooms || 2,
    };
    const updated = [...userListings, listing];
    setUserListings(updated);
    localStorage.setItem("hostListings", JSON.stringify(updated));
    setShowListingModal(false);
    setNewListing({ title: "", type: "", location: "", price: "", guests: "", bedrooms: "" });
  };

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-[#0F2940]">Mes annonces</h2>
        <button onClick={() => setShowListingModal(true)} className="flex items-center gap-2 bg-[#00c9a7] text-[#0F2940] px-4 py-2 rounded-full text-sm font-semibold hover:bg-[#00b892] transition">
          <Plus className="w-4 h-4" /> Nouvelle annonce
        </button>
      </div>
      
      {userListings.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
          <Home className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 mb-4">Vous n'avez pas encore d'annonce</p>
          <button onClick={() => setShowListingModal(true)} className="text-[#00c9a7] font-medium">Créer ma première annonce</button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-5 gap-4 text-sm font-medium text-gray-500 pb-3 border-b">
            <div>Annonce</div><div>Type</div><div>Emplacement</div><div>Statut</div><div>Actions</div>
          </div>
          {userListings.map((listing) => (
            <div key={listing.id} className="grid grid-cols-5 gap-4 py-4 border-b hover:bg-gray-50 rounded-lg transition items-center">
              <div>
                <p className="font-medium text-[#0F2940]">{listing.title}</p>
                <p className="text-xs text-gray-500">{listing.price} FCFA/nuit · {listing.views} vues</p>
              </div>
              <div className="text-sm">{listing.type}</div>
              <div className="text-sm">{listing.location}</div>
              <div><span className="text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-800">{listing.status}</span></div>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition"><Eye className="w-4 h-4 text-gray-500" /></button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition"><Edit className="w-4 h-4 text-gray-500" /></button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition"><Calendar className="w-4 h-4 text-gray-500" /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal nouvelle annonce */}
      {showListingModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-[#0F2940]">Nouvelle annonce</h3>
              <button onClick={() => setShowListingModal(false)} className="p-2 hover:bg-gray-100 rounded-full"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-3">
              <input type="text" placeholder="Titre" value={newListing.title} onChange={(e) => setNewListing({...newListing, title: e.target.value})} className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00c9a7]" />
              <select value={newListing.type} onChange={(e) => setNewListing({...newListing, type: e.target.value})} className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00c9a7]">
                <option value="">Type de logement</option><option>Appartement</option><option>Maison</option><option>Villa</option><option>Studio</option>
              </select>
              <input type="text" placeholder="Emplacement" value={newListing.location} onChange={(e) => setNewListing({...newListing, location: e.target.value})} className="w-full p-3 border rounded-xl" />
              <input type="text" placeholder="Prix par nuit (FCFA)" value={newListing.price} onChange={(e) => setNewListing({...newListing, price: e.target.value})} className="w-full p-3 border rounded-xl" />
              <div className="grid grid-cols-2 gap-3">
                <input type="text" placeholder="Voyageurs" value={newListing.guests} onChange={(e) => setNewListing({...newListing, guests: e.target.value})} className="p-3 border rounded-xl" />
                <input type="text" placeholder="Chambres" value={newListing.bedrooms} onChange={(e) => setNewListing({...newListing, bedrooms: e.target.value})} className="p-3 border rounded-xl" />
              </div>
              <button onClick={handleAddListing} className="w-full bg-[#00c9a7] text-[#0F2940] py-3 rounded-xl font-semibold hover:bg-[#00b892] transition">Créer l'annonce</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// Composant pour l'onglet Messages
const MessagesTab = () => {
  const [messages, setMessages] = useState(initialMessages);
  const [messageFilter, setMessageFilter] = useState<"all" | "unread" | "hôte" | "voyageur" | "assistance">("all");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsTab, setSettingsTab] = useState("parameters");
  const [quickResponses, setQuickResponses] = useState(["Bonjour, je suis disponible pour répondre à vos questions.", "Le logement se trouve dans un quartier calme et sécurisé."]);
  const [newQuickResponse, setNewQuickResponse] = useState("");
  const [archivedMessages, setArchivedMessages] = useState<any[]>([]);
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [selectedMessage, setSelectedMessage] = useState<any>(null);
  const [replyText, setReplyText] = useState("");
  const [showReplyModal, setShowReplyModal] = useState(false);

  const getFilteredMessages = () => {
    let filtered = messages;
    if (messageFilter === "unread") filtered = filtered.filter(m => !m.read);
    if (messageFilter === "hôte") filtered = filtered.filter(m => m.type === "hôte");
    if (messageFilter === "voyageur") filtered = filtered.filter(m => m.type === "voyageur");
    if (messageFilter === "assistance") filtered = filtered.filter(m => m.type === "assistance");
    return filtered;
  };

  const handleSendReply = () => {
    if (!replyText.trim() || !selectedMessage) return;
    alert(`Message envoyé à ${selectedMessage.from}: ${replyText}`);
    setReplyText("");
    setShowReplyModal(false);
    setSelectedMessage(null);
  };

  const handleAddQuickResponse = () => {
    if (newQuickResponse.trim()) {
      setQuickResponses([...quickResponses, newQuickResponse]);
      setNewQuickResponse("");
    }
  };

  const handleArchiveMessage = (message: any) => {
    setArchivedMessages([...archivedMessages, message]);
    setMessages(messages.filter(m => m.id !== message.id));
  };

  const renderSettingsContent = () => {
    switch(settingsTab) {
      case "parameters":
        return (
          <div className="space-y-4">
            <h3 className="font-semibold text-[#0F2940] text-lg">Paramètres de messagerie</h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" className="w-5 h-5" defaultChecked /><span className="text-sm">Recevoir les notifications par email</span></label>
              <label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" className="w-5 h-5" defaultChecked /><span className="text-sm">Recevoir les notifications push</span></label>
              <label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" className="w-5 h-5" /><span className="text-sm">Activer les réponses automatiques</span></label>
            </div>
          </div>
        );
      case "quickResponses":
        return (
          <div className="space-y-4">
            <h3 className="font-semibold text-[#0F2940] text-lg">Gérer mes réponses rapides</h3>
            {quickResponses.map((resp, idx) => (
              <div key={idx} className="p-3 bg-gray-50 rounded-lg flex justify-between items-start">
                <p className="text-sm flex-1">{resp}</p>
                <button className="text-[#00c9a7] text-sm">Modifier</button>
              </div>
            ))}
            <div className="flex gap-2"><input type="text" placeholder="Nouvelle réponse rapide" value={newQuickResponse} onChange={(e) => setNewQuickResponse(e.target.value)} className="flex-1 p-2 border rounded-lg text-sm" /><button onClick={handleAddQuickResponse} className="bg-[#00c9a7] text-[#0F2940] px-4 py-2 rounded-lg text-sm">Ajouter</button></div>
          </div>
        );
      case "suggestedResponses":
        return (
          <div className="space-y-4">
            <h3 className="font-semibold text-[#0F2940] text-lg">Réponses suggérées</h3>
            {["Merci pour votre message, je reviens vers vous rapidement.", "Le logement est disponible aux dates demandées.", "Oui, le logement dispose du Wi-Fi."].map((resp, idx) => (
              <div key={idx} className="p-3 bg-gray-50 rounded-lg"><p className="text-sm">{resp}</p><button className="text-[#00c9a7] text-sm mt-2">Utiliser</button></div>
            ))}
          </div>
        );
      case "archivedMessages":
        return (
          <div className="space-y-4">
            <h3 className="font-semibold text-[#0F2940] text-lg">Messages archivés</h3>
            {archivedMessages.length === 0 ? <p className="text-gray-500 text-center py-8">Aucun message archivé</p> : archivedMessages.map(msg => <div key={msg.id} className="p-3 bg-gray-50 rounded-lg"><p className="font-medium text-sm">{msg.from}</p><p className="text-xs text-gray-500">{msg.subject}</p></div>)}
          </div>
        );
      case "sendFeedback":
        return (
          <div className="space-y-4">
            <h3 className="font-semibold text-[#0F2940] text-lg">Envoyer des remarques</h3>
            <textarea rows={4} placeholder="Vos remarques, suggestions..." value={feedbackMessage} onChange={(e) => setFeedbackMessage(e.target.value)} className="w-full p-3 border rounded-xl" />
            <button onClick={() => { alert("Merci pour votre retour !"); setFeedbackMessage(""); }} className="bg-[#00c9a7] text-[#0F2940] px-4 py-2 rounded-lg">Envoyer</button>
          </div>
        );
      default: return null;
    }
  };

  return (
    <>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="border-b p-4">
          <div className="flex flex-wrap gap-2 mb-3">
            <button onClick={() => setMessageFilter("all")} className={`px-3 py-1.5 rounded-full text-sm transition ${messageFilter === "all" ? "bg-[#00c9a7] text-[#0F2940]" : "hover:bg-gray-100"}`}>Tout</button>
            <button onClick={() => setMessageFilter("unread")} className={`px-3 py-1.5 rounded-full text-sm transition ${messageFilter === "unread" ? "bg-[#00c9a7] text-[#0F2940]" : "hover:bg-gray-100"}`}>Non lu</button>
            <button onClick={() => setMessageFilter("hôte")} className={`px-3 py-1.5 rounded-full text-sm transition ${messageFilter === "hôte" ? "bg-[#00c9a7] text-[#0F2940]" : "hover:bg-gray-100"}`}>Mode hôte</button>
            <button onClick={() => setMessageFilter("voyageur")} className={`px-3 py-1.5 rounded-full text-sm transition ${messageFilter === "voyageur" ? "bg-[#00c9a7] text-[#0F2940]" : "hover:bg-gray-100"}`}>Mode voyageur</button>
            <button onClick={() => setMessageFilter("assistance")} className={`px-3 py-1.5 rounded-full text-sm transition ${messageFilter === "assistance" ? "bg-[#00c9a7] text-[#0F2940]" : "hover:bg-gray-100"}`}>Assistance</button>
            <button onClick={() => setSettingsOpen(!settingsOpen)} className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm hover:bg-gray-100 transition"><Settings className="w-4 h-4" />Paramètres</button>
          </div>
          {settingsOpen && (
            <div className="mt-3 pt-3 border-t">
              <div className="flex flex-wrap gap-2 mb-3">
                <button onClick={() => setSettingsTab("parameters")} className="text-xs px-3 py-1 rounded-full hover:bg-gray-100">Paramètres</button>
                <button onClick={() => setSettingsTab("quickResponses")} className="text-xs px-3 py-1 rounded-full hover:bg-gray-100">Réponses rapides</button>
                <button onClick={() => setSettingsTab("suggestedResponses")} className="text-xs px-3 py-1 rounded-full hover:bg-gray-100">Réponses suggérées</button>
                <button onClick={() => setSettingsTab("archivedMessages")} className="text-xs px-3 py-1 rounded-full hover:bg-gray-100">Messages archivés</button>
                <button onClick={() => setSettingsTab("sendFeedback")} className="text-xs px-3 py-1 rounded-full hover:bg-gray-100">Remarques</button>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl">{renderSettingsContent()}</div>
            </div>
          )}
        </div>
        <div className="divide-y max-h-96 overflow-y-auto">
          {getFilteredMessages().map(msg => (
            <div key={msg.id} className={`p-4 hover:bg-gray-50 cursor-pointer transition ${!msg.read ? "bg-blue-50" : ""}`} onClick={() => { setSelectedMessage(msg); setShowReplyModal(true); }}>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00c9a7] to-[#0F2940] flex items-center justify-center text-white font-bold">{msg.avatar}</div>
                <div className="flex-1">
                  <div className="flex justify-between flex-wrap gap-2">
                    <p className={`font-medium ${!msg.read ? "text-[#0F2940]" : "text-gray-600"}`}>{msg.from}</p>
                    <p className="text-xs text-gray-400">{msg.date}</p>
                  </div>
                  <p className="text-sm font-medium text-gray-700">{msg.subject}</p>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-1">{msg.message}</p>
                </div>
              </div>
            </div>
          ))}
          {getFilteredMessages().length === 0 && (
            <div className="p-8 text-center">
              <Mail className="w-12 h-12 text-gray-300 mx-auto mb-2" />
              <p className="text-gray-500">Aucun message</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal réponse */}
      {showReplyModal && selectedMessage && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-[#0F2940]">Répondre à {selectedMessage.from}</h3>
              <button onClick={() => setShowReplyModal(false)} className="p-2 hover:bg-gray-100 rounded-full"><X className="w-5 h-5" /></button>
            </div>
            <p className="text-sm text-gray-600 mb-3 p-3 bg-gray-50 rounded-lg">{selectedMessage.message}</p>
            <textarea rows={4} placeholder="Votre réponse..." value={replyText} onChange={(e) => setReplyText(e.target.value)} className="w-full p-3 border rounded-xl mb-3 focus:outline-none focus:ring-2 focus:ring-[#00c9a7]" />
            <div className="flex gap-2">
              <button onClick={handleSendReply} className="flex-1 bg-[#00c9a7] text-[#0F2940] py-2 rounded-xl font-semibold hover:bg-[#00b892] transition">Envoyer</button>
              <button onClick={() => handleArchiveMessage(selectedMessage)} className="px-4 py-2 border rounded-xl text-gray-600 hover:bg-gray-50 transition">Archiver</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// Composant principal HostDashboard qui affiche l'onglet correspondant au paramètre d'URL
export default function HostDashboard() {
  const location = useLocation();
  
  // Déterminer l'onglet actif en fonction de l'URL
  const getActiveTab = () => {
    if (location.pathname.includes("/calendar")) return "calendar";
    if (location.pathname.includes("/listings")) return "listings";
    if (location.pathname.includes("/messages")) return "messages";
    return "today";
  };

  const activeTab = getActiveTab();

  switch(activeTab) {
    case "calendar":
      return <CalendarTab />;
    case "listings":
      return <ListingsTab />;
    case "messages":
      return <MessagesTab />;
    default:
      return <TodayTab />;
  }
}