// src/app/components/HostLayout.tsx
import { Outlet, useNavigate, useLocation } from "react-router";
import { ArrowLeft, User, LogOut, Home, Calendar, Home as HomeIcon, MessageCircle, Settings, Bell } from "lucide-react";
import { useState } from "react";

export default function HostLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(() => {
    const path = location.pathname;
    if (path.includes("/annonces")) return "listings";
    if (path.includes("/calendrier")) return "calendar";
    if (path.includes("/messages")) return "messages";
    if (path.includes("/reservations")) return "reservations";
    return "today";
  });

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    const target = tab === "today" ? "tableau-de-bord" : tab;
    navigate(`/hote/${target}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header spécifique au dashboard hôte */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-sm">
        <div className="px-5 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => navigate("/")} className="text-gray-500 hover:text-gray-700 transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1 className="text-xl font-semibold text-[#0F2940]">Espace Hôte</h1>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-sm hover:bg-gray-200 transition-colors">
                <Bell className="w-4 h-4" />
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-sm hover:bg-gray-200 transition-colors">
                <User className="w-4 h-4" /> Mon profil
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-sm hover:bg-gray-200 transition-colors">
                <LogOut className="w-4 h-4" /> Déconnexion
              </button>
            </div>
          </div>
          
          {/* Navigation des onglets */}
          <nav className="flex gap-2 mt-4 pb-2 overflow-x-auto">
            <button 
              onClick={() => handleTabChange("today")} 
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === "today" 
                  ? "bg-[#00c9a7] text-[#0F2940] shadow-md" 
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <HomeIcon className="w-4 h-4 inline mr-1" /> Aujourd'hui
            </button>
            <button 
              onClick={() => handleTabChange("calendar")} 
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === "calendar" 
                  ? "bg-[#00c9a7] text-[#0F2940] shadow-md" 
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Calendar className="w-4 h-4 inline mr-1" /> Calendrier
            </button>
            <button 
              onClick={() => handleTabChange("listings")} 
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === "listings" 
                  ? "bg-[#00c9a7] text-[#0F2940] shadow-md" 
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Home className="w-4 h-4 inline mr-1" /> Annonces
            </button>
            <button 
              onClick={() => handleTabChange("messages")} 
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === "messages" 
                  ? "bg-[#00c9a7] text-[#0F2940] shadow-md" 
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <MessageCircle className="w-4 h-4 inline mr-1" /> Messages
            </button>
          </nav>
        </div>
      </header>

      {/* Contenu principal */}
      <main className="max-w-7xl mx-auto px-5 py-6">
        <Outlet />
      </main>
    </div>
  );
}