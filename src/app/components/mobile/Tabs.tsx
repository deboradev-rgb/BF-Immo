interface TabsProps {
  tabs: string[];
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function Tabs({ tabs, activeTab, onTabChange }: TabsProps) {
  return (
    <div className="sticky top-16 z-30 bg-white border-b border-gray-200 px-4">
      <div className="flex gap-6 overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`py-4 px-1 text-sm font-medium whitespace-nowrap relative transition-colors ${
              activeTab === tab
                ? "text-[#0F2940]"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#00c9a7] rounded-full" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
