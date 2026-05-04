import { Heart } from "lucide-react";

export interface CardHorizontalItem {
  id: string | number;
  image: string;
  location: string;
  details: string;
  rating: number;
  isFavorite?: boolean;
}

interface CardHorizontalProps {
  item: CardHorizontalItem;
  onFavoriteToggle?: (id: string | number) => void;
  onClick?: (id: string | number) => void;
}

export default function CardHorizontal({
  item,
  onFavoriteToggle,
  onClick,
}: CardHorizontalProps) {
  return (
    <div
      className="flex-shrink-0 w-72 bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
      onClick={() => onClick?.(item.id)}
    >
      <div className="relative h-48 overflow-hidden bg-gray-200">
        <img
          src={item.image}
          alt={item.location}
          className="w-full h-full object-cover"
        />
        <button
          className="absolute top-3 right-3 bg-white/80 backdrop-blur rounded-full p-2 hover:bg-white transition-colors"
          onClick={(e) => {
            e.stopPropagation();
            onFavoriteToggle?.(item.id);
          }}
        >
          <Heart
            className="w-5 h-5"
            fill={item.isFavorite ? "currentColor" : "none"}
            color={item.isFavorite ? "#FF385C" : "currentColor"}
          />
        </button>
      </div>
      <div className="p-3">
        <p className="text-sm font-medium text-gray-900">{item.location}</p>
        <p className="text-xs text-gray-600 mt-1">{item.details}</p>
        <div className="flex items-center gap-1 mt-2">
          <span className="text-sm font-medium text-gray-900">★ {item.rating}</span>
        </div>
      </div>
    </div>
  );
}
