import { Compass, Heart, Backpack, MessageSquare, User } from "lucide-react";
import { useNavigate } from "react-router";

export type NavItem = "explore" | "favorites" | "trips" | "messages" | "profile";

interface BottomNavbarProps {
  activeItem: NavItem;
  onItemChange?: (item: NavItem) => void;
}

const navItems: Array<{ id: NavItem; label: string; icon: React.ReactNode; path: string }> = [
  { id: "explore", label: "Explorer", icon: <Compass className="w-6 h-6" />, path: "/" },
  { id: "favorites", label: "Favoris", icon: <Heart className="w-6 h-6" />, path: "/favoris" },
  { id: "trips", label: "Voyages", icon: <Backpack className="w-6 h-6" />, path: "/mon-compte/reservations" },
  { id: "messages", label: "Messages", icon: <MessageSquare className="w-6 h-6" />, path: "/messages" },
  { id: "profile", label: "Profil", icon: <User className="w-6 h-6" />, path: "/mon-compte" },
];

export default function BottomNavbar({ activeItem, onItemChange }: BottomNavbarProps) {
  const navigate = useNavigate();

  const handleNavClick = (item: NavItem, path: string) => {
    onItemChange?.(item);
    navigate(path);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-sm mx-auto bg-white border-t border-gray-200 shadow-lg">
      <div className="flex justify-around">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavClick(item.id, item.path)}
            className={`flex-1 flex flex-col items-center gap-1 py-3 px-2 text-xs font-medium transition-colors min-h-[56px] ${
              activeItem === item.id
                ? "text-[#FF385C]"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <span className={activeItem === item.id ? "text-[#FF385C]" : ""}>
              {item.icon}
            </span>
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
