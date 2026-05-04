import { Heart } from "lucide-react";

export interface CardLargeItem {
  id: string | number;
  image: string;
  title: string;
  location: string;
  rating: number;
  reviews: number;
  price: number;
  badges?: string[];
  isFavorite?: boolean;
}

interface CardLargeProps {
  item: CardLargeItem;
  onFavoriteToggle?: (id: string | number) => void;
  onClick?: (id: string | number) => void;
}

export default function CardLarge({
  item,
  onFavoriteToggle,
  onClick,
}: CardLargeProps) {
  return (
    <div
      className="flex-shrink-0 w-80 bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
      onClick={() => onClick?.(item.id)}
    >
      <div className="relative h-64 overflow-hidden bg-gray-200">
        <img
          src={item.image}
          alt={item.title}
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
        {item.badges && item.badges.length > 0 && (
          <div className="absolute bottom-3 left-3 flex flex-wrap gap-2">
            {item.badges.map((badge, idx) => (
              <span
                key={idx}
                className="bg-white/90 backdrop-blur px-2 py-1 rounded-full text-xs font-medium text-gray-900"
              >
                {badge}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="text-sm font-semibold text-gray-900 line-clamp-2">
          {item.title}
        </h3>
        <p className="text-xs text-gray-600 mt-1">{item.location}</p>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-1">
            <span className="text-sm font-medium text-gray-900">★ {item.rating}</span>
            <span className="text-xs text-gray-500">({item.reviews})</span>
          </div>
          <span className="text-sm font-semibold text-gray-900">{item.price}€</span>
        </div>
      </div>
    </div>
  );
}
