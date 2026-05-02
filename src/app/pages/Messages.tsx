import { MessageCircle, Search, Send } from "lucide-react";

const conversations = [
  {
    id: 1,
    user: "Aminata K.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    lastMessage: "Merci pour votre réservation !",
    time: "Il y a 2h",
    unread: 2,
    property: "Appartement F3 Haie Vive",
  },
  {
    id: 2,
    user: "Mohamed T.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    lastMessage: "Le logement est disponible pour ces dates",
    time: "Il y a 5h",
    unread: 0,
    property: "Villa Fidjrossè",
  },
  {
    id: 3,
    user: "Sophie D.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    lastMessage: "D'accord, à bientôt !",
    time: "Hier",
    unread: 0,
    property: "Studio Cocotiers",
  },
];

export default function Messages() {
  return (
    <div className="min-h-screen bg-white">
      <div className="sticky top-0 bg-white z-40 border-b border-gray-100">
        <div className="px-5 py-4">
          <h1 className="text-2xl text-[#0F2940] mb-4">Messages</h1>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 stroke-gray-400" />
            <input
              type="text"
              placeholder="Rechercher une conversation..."
              className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl outline-none text-[#0F2940]"
            />
          </div>
        </div>
      </div>

      {conversations.length > 0 ? (
        <div className="divide-y divide-gray-100">
          {conversations.map((conversation) => (
            <button
              key={conversation.id}
              className="w-full px-5 py-4 flex items-start gap-4 hover:bg-gray-50 transition-colors"
            >
              <div className="relative">
                <img
                  src={conversation.avatar}
                  alt={conversation.user}
                  className="w-14 h-14 rounded-full object-cover"
                />
                {conversation.unread > 0 && (
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-[#00c9a7] rounded-full flex items-center justify-center text-white text-xs">
                    {conversation.unread}
                  </div>
                )}
              </div>

              <div className="flex-1 text-left">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-[#0F2940]">{conversation.user}</h3>
                  <span className="text-xs text-gray-500">
                    {conversation.time}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mb-1">
                  {conversation.property}
                </p>
                <p
                  className={`text-sm ${
                    conversation.unread > 0
                      ? "text-[#0F2940]"
                      : "text-gray-600"
                  }`}
                >
                  {conversation.lastMessage}
                </p>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center px-5 py-16">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
            <MessageCircle className="w-12 h-12 stroke-gray-400" />
          </div>
          <h3 className="text-xl text-[#0F2940] mb-2">Aucun message</h3>
          <p className="text-gray-600 text-center">
            Vos conversations avec les hôtes apparaîtront ici
          </p>
        </div>
      )}
    </div>
  );
}
