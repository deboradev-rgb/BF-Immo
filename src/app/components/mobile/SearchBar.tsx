import { Search } from "lucide-react";

interface SearchBarProps {
  placeholder?: string;
  onFocus?: () => void;
}

export default function SearchBar({ placeholder = "Commencer ma recherche", onFocus }: SearchBarProps) {
  return (
    <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm px-4 py-3">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder={placeholder}
          onFocus={onFocus}
          className="w-full pl-12 pr-4 py-3 bg-gray-100 rounded-3xl border border-gray-200 text-sm font-medium text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#00c9a7]"
        />
      </div>
    </div>
  );
}
