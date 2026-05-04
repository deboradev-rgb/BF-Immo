import { useState } from "react";
import { useNavigate } from "react-router";
import { Search, HelpCircle, Shield, CreditCard, Calendar, Users, Home, Sparkles, Briefcase, Globe, CheckCircle, AlertCircle, MessageCircle, Phone, Mail, ArrowRight, BookOpen, FileText, Lock, Bell, Clock, MapPin, Star, Heart, X, ChevronLeft, ChevronRight, Monitor, Smartphone, Tablet, Laptop } from "lucide-react";

// ========== COMPOSANT MODAL AVEC ONGLETS FILTRANTS ==========
const ArticleModal = ({ article, onClose }: { article: { id: string; title: string; category: string; content: string }; onClose: () => void }) => {
  const [activeDevice, setActiveDevice] = useState<"ordi" | "ios" | "android" | "mobile">("ordi");

  // Contenu spécifique pour chaque appareil
  const getDeviceContent = () => {
    switch(activeDevice) {
      case "ordi":
        return {
          title: "Ordinateur de bureau",
          steps: [
            "Cliquez sur Voyages, puis sélectionnez la réservation à annuler.",
            "Sous Détails de la réservation, cliquez sur Annuler la réservation.",
            "Choisissez la raison de l'annulation.",
            "Cliquez sur Annuler la réservation."
          ]
        };
      case "ios":
        return {
          title: "Application iOS",
          steps: [
            "Appuyez sur Voyages, puis sélectionnez la réservation.",
            "Sous Détails, appuyez sur Annuler la réservation.",
            "Choisissez la raison de l'annulation.",
            "Appuyez sur Annuler la réservation."
          ]
        };
      case "android":
        return {
          title: "Application Android",
          steps: [
            "Appuyez sur Voyages, puis sélectionnez la réservation.",
            "Sous Détails, appuyez sur Annuler la réservation.",
            "Choisissez la raison de l'annulation.",
            "Appuyez sur Annuler la réservation."
          ]
        };
      case "mobile":
        return {
          title: "Navigateur mobile",
          steps: [
            "Appuyez sur Voyages, puis sélectionnez la réservation.",
            "Sous Détails, appuyez sur Annuler la réservation.",
            "Choisissez la raison de l'annulation.",
            "Appuyez sur Annuler la réservation."
          ]
        };
      default:
        return { title: "", steps: [] };
    }
  };

  const deviceContent = getDeviceContent();

  return (
    <div className="fixed inset-0 z-50 bg-black/80 overflow-y-auto p-4">
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
          <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
            <div><span className="text-sm text-[#00c9a7] font-medium">Guide pratique • {article.category}</span><h2 className="text-2xl font-semibold text-[#0F2940]">{article.title}</h2></div>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100"><X className="w-5 h-5" /></button>
          </div>
          
          <div className="p-6">
            <div className="space-y-6">
              <p className="text-gray-700">Vos projets ont changé et vous devez maintenant annuler votre réservation d'un logement ? Aucun problème.</p>
              
              <div className="bg-[#0F2940]/5 rounded-xl p-4 mb-4">
                <h3 class="text-xl font-semibold text-[#0F2940] mt-2 mb-4">Dans cet article</h3>
                <ul class="grid md:grid-cols-2 gap-2 list-disc pl-5">
                  <li><a href="#annuler" class="text-[#00c9a7] hover:underline">Annuler une réservation</a></li>
                  <li><a href="#conditions" class="text-[#00c9a7] hover:underline">Conditions d'annulation pour les séjours dans des logements</a></li>
                  <li><a href="#consequences" class="text-[#00c9a7] hover:underline">Conséquences d'une annulation sur les réservations de service</a></li>
                  <li><a href="#remboursement" class="text-[#00c9a7] hover:underline">Vérifiez si vous recevrez un remboursement avant d'annuler</a></li>
                  <li><a href="#apres-arrivee" class="text-[#00c9a7] hover:underline">Si vous annulez après l'arrivée</a></li>
                  <li><a href="#probleme" class="text-[#00c9a7] hover:underline">Si vous annulez en raison d'un problème pendant votre séjour</a></li>
                  <li><a href="#service" class="text-[#00c9a7] hover:underline">Comment puis-je annuler un service ou une expérience ?</a></li>
                </ul>
              </div>

              <h3 id="annuler" class="text-xl font-semibold text-[#0F2940] mt-6 mb-4 border-l-4 border-[#00c9a7] pl-3">Annuler une réservation</h3>
              
              {/* Onglets filtrants */}
              <div class="flex flex-wrap gap-2 border-b border-gray-200 pb-2">
                <button onClick={() => setActiveDevice("ordi")} className={`px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${activeDevice === "ordi" ? "bg-[#00c9a7] text-[#0F2940] shadow-md" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>
                  <Monitor className="w-4 h-4" /> Ordinateur
                </button>
                <button onClick={() => setActiveDevice("ios")} className={`px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${activeDevice === "ios" ? "bg-[#00c9a7] text-[#0F2940] shadow-md" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>
                  <Smartphone className="w-4 h-4" /> iOS
                </button>
                <button onClick={() => setActiveDevice("android")} className={`px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${activeDevice === "android" ? "bg-[#00c9a7] text-[#0F2940] shadow-md" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>
                  <Smartphone className="w-4 h-4" /> Android
                </button>
                <button onClick={() => setActiveDevice("mobile")} className={`px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${activeDevice === "mobile" ? "bg-[#00c9a7] text-[#0F2940] shadow-md" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>
                  <Tablet className="w-4 h-4" /> Mobile
                </button>
              </div>
              
              {/* Contenu de l'onglet actif */}
              <div class="bg-white rounded-xl p-5 border border-gray-200 shadow-sm mt-4">
                <div class="flex items-center gap-3 mb-4">
                  {activeDevice === "ordi" && <Monitor className="w-6 h-6 text-[#00c9a7]" />}
                  {activeDevice === "ios" && <Smartphone className="w-6 h-6 text-[#00c9a7]" />}
                  {activeDevice === "android" && <Smartphone className="w-6 h-6 text-[#00c9a7]" />}
                  {activeDevice === "mobile" && <Tablet className="w-6 h-6 text-[#00c9a7]" />}
                  <span class="font-semibold text-[#0F2940] text-lg">{deviceContent.title}</span>
                </div>
                <ol class="list-decimal pl-5 space-y-3 text-gray-700">
                  {deviceContent.steps.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </div>

              <div class="bg-[#0F2940]/5 rounded-xl p-5 mt-4">
                <p class="text-gray-700 leading-relaxed">Les délais d'annulation pour recevoir un remboursement sont calculés à partir de l'heure d'arrivée précisée pour le logement en question, dans le fuseau horaire local, ou 15h si aucune heure d'arrivée n'est spécifiée.</p>
              </div>

              <h3 id="conditions" class="text-xl font-semibold text-[#0F2940] mt-8 mb-4 border-l-4 border-[#00c9a7] pl-3">Conditions d'annulation pour les séjours dans des logements</h3>
              <div class="bg-[#0F2940]/5 rounded-xl p-5">
                <p class="text-gray-700 leading-relaxed">Pour les réservations de logements, les conditions d'annulation sont fixées par l'hôte et varient selon les annonces. Si un hôte a opté pour une politique avec une option de remboursement intégral, vous pouvez annuler la réservation gratuitement. Assurez-vous simplement d'annuler avant l'heure et la date indiquées.</p>
                <p class="text-gray-700 mt-3 leading-relaxed">N'oubliez pas : pour certaines annonces, il est possible que la réservation ne soit pas remboursable, ou qu'elle ne le soit que partiellement, après certaines dates et heures. Dans ce cas, vous ne pourrez pas annuler votre réservation gratuitement. Dans les rares cas où un événement majeur sur votre lieu de destination vous empêcherait de bénéficier de votre réservation, vous pouvez être éligible à un remboursement en vertu de la Politique relative aux circonstances extraordinaires de Bf-Immo.</p>
              </div>

              <h3 id="consequences" class="text-xl font-semibold text-[#0F2940] mt-8 mb-4 border-l-4 border-[#00c9a7] pl-3">Conséquences d'une annulation de réservation de logement sur les réservations de service</h3>
              <div class="bg-[#0F2940]/5 rounded-xl p-5">
                <p class="text-gray-700">Si vous avez réservé des services dans le logement que vous annulez, n'oubliez pas que vous devez les annuler séparément ou contacter l'hôte concerné afin de trouver une autre solution.</p>
              </div>

              <h3 id="remboursement" class="text-xl font-semibold text-[#0F2940] mt-8 mb-4 border-l-4 border-[#00c9a7] pl-3">Vérifiez si vous recevrez un remboursement avant d'annuler</h3>
              <div class="bg-[#0F2940]/5 rounded-xl p-5">
                <p class="text-gray-700">Découvrez les remboursements auxquels vous avez droit en cas d'annulation d'une réservation d'un logement. N'oubliez pas : le montant remboursé ne sera jamais supérieur au montant payé au moment de l'annulation. Vous pouvez connaître le montant du remboursement avant ou après l'annulation de la réservation.</p>
              </div>

              <h3 id="apres-arrivee" class="text-xl font-semibold text-[#0F2940] mt-8 mb-4 border-l-4 border-[#00c9a7] pl-3">Si vous annulez après l'arrivée</h3>
              <div class="bg-[#0F2940]/5 rounded-xl p-5">
                <p class="text-gray-700">Si vous annulez votre réservation après votre arrivée, vous devez quitter le logement immédiatement.</p>
              </div>

              <h3 id="probleme" class="text-xl font-semibold text-[#0F2940] mt-8 mb-4 border-l-4 border-[#00c9a7] pl-3">Si vous annulez en raison d'un problème pendant votre séjour</h3>
              <div class="bg-[#0F2940]/5 rounded-xl p-5">
                <p class="text-gray-700">Si vous rencontrez un problème pendant votre séjour, vous pouvez demander à l'hôte d'y remédier, demander un remboursement partiel ou l'annulation de la réservation pour bénéficier d'un remboursement intégral. Avant d'annuler votre séjour, consultez les options qui s'offrent à vous en cas de problème pendant votre séjour.</p>
              </div>

              <h3 id="service" class="text-xl font-semibold text-[#0F2940] mt-8 mb-4 border-l-4 border-[#00c9a7] pl-3">Comment puis-je annuler un service ou une expérience ?</h3>
              <div class="bg-[#0F2940]/5 rounded-xl p-5">
                <p class="text-gray-700">Vous souhaitez annuler un service ou une expérience ? En général, vous pouvez annuler gratuitement jusqu'à 1 jour (24 heures) avant le début du service ou de l'expérience. Toutefois, certains services et expériences vous permettent d'annuler et d'obtenir un remboursement intégral jusqu'à 3 jours (72 heures) avant l'heure de début. Découvrez comment annuler votre réservation de service ou d'expérience en tant que voyageur.</p>
              </div>

              <div class="bg-gradient-to-r from-[#00c9a7]/10 to-[#0F2940]/10 rounded-xl p-4 mt-8">
                <p class="font-medium text-[#0F2940]">Cet article vous a-t-il été utile ?</p>
                <div class="flex gap-4 mt-3">
                  <button class="px-5 py-2 bg-[#00c9a7] text-[#0F2940] rounded-full text-sm font-medium hover:bg-[#00b892] transition">Oui</button>
                  <button class="px-5 py-2 border border-gray-300 rounded-full text-sm font-medium hover:bg-gray-50 transition">Non</button>
                </div>
              </div>

              <div class="border-t border-gray-200 pt-6 mt-8">
                <h4 class="font-semibold text-[#0F2940] mb-3">Sur le même sujet</h4>
                <ul class="space-y-2">
                  <li><a href="#" class="text-[#00c9a7] text-sm hover:underline flex items-center gap-2"><ArrowRight className="w-3 h-3" /> Trouvez les conditions d'annulation qui s'appliquent à tout logement, service ou expérience</a></li>
                  <li><a href="#" class="text-[#00c9a7] text-sm hover:underline flex items-center gap-2"><ArrowRight className="w-3 h-3" /> Remboursement auquel vous avez droit lorsque vous annulez une réservation de logement</a></li>
                  <li><a href="#" class="text-[#00c9a7] text-sm hover:underline flex items-center gap-2"><ArrowRight className="w-3 h-3" /> Consulter le montant de votre remboursement avant ou après l'annulation</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ========== DONNÉES DES ARTICLES D'AIDE ==========
const articlesData = {
  "annuler-reservation": {
    title: "Annuler votre réservation de logement",
    category: "Voyageur",
    content: "" // Le contenu est géré directement dans le modal
  },
  "modes-paiement": {
    title: "Modes de paiement acceptés",
    category: "Voyageur",
    content: `
      <div class="space-y-6">
        <p class="text-gray-700">Nous acceptons plusieurs modes de paiement. Dans la plupart des pays, vous pouvez payer avec les principales cartes de crédit, ainsi que les cartes de débit qui peuvent être traitées comme des cartes de crédit. Nous acceptons également les portefeuilles numériques comme mobile money, ainsi que les services en ligne tels que Mastercard, Visa. Quel que soit votre mode de paiement, assurez la sécurité de vos transactions en les effectuant toujours sur Bf-Immo.</p>
        
        <div class="bg-[#0F2940]/5 rounded-xl p-4 mb-4">
          <h3 class="text-lg font-semibold text-[#0F2940] mb-3">Dans cet article</h3>
          <ul class="grid md:grid-cols-2 gap-2 list-disc pl-5">
            <li><a href="#fedapay" class="text-[#00c9a7] hover:underline">Paiement différé avec FedaPay</a></li>
            <li><a href="#options" class="text-[#00c9a7] hover:underline">Options de paiement disponibles dans la plupart des pays</a></li>
            <li><a href="#options-pays" class="text-[#00c9a7] hover:underline">Options de paiement disponibles dans certains pays</a></li>
            <li><a href="#securite" class="text-[#00c9a7] hover:underline">Assurez la sécurité de vos paiements en les effectuant toujours sur Bf-Immo</a></li>
          </ul>
        </div>

        <h3 id="fedapay" class="text-xl font-semibold text-[#0F2940] mt-8 mb-4 border-l-4 border-[#00c9a7] pl-3">Paiement différé avec FedaPay</h3>
        <div class="bg-[#0F2940]/5 rounded-xl p-5">
          <p class="text-gray-700">Les résidents des États-Unis et du Canada ont la possibilité de payer avec Fedapay, ce qui leur permet de régler en plusieurs fois plutôt qu'en une seule fois. Fedapay accepte toutes les principales cartes de débit et de crédit (comme Visa et Mastercard). Les cartes prépayées ne sont pas acceptées. En savoir plus sur le paiement avec Fedapay.</p>
        </div>

        <h3 id="options" class="text-xl font-semibold text-[#0F2940] mt-8 mb-4 border-l-4 border-[#00c9a7] pl-3">Options de paiement disponibles dans la plupart des pays</h3>
        <div class="bg-[#0F2940]/5 rounded-xl p-5">
          <ul class="list-disc pl-5 space-y-2 text-gray-700">
            <li>Visa, MasterCard, et les cartes de débit qui peuvent être traitées comme des cartes de crédit</li>
            <li>Apple Pay</li>
            <li>Mobile money</li>
          </ul>
        </div>

        <h3 id="options-pays" class="text-xl font-semibold text-[#0F2940] mt-8 mb-4 border-l-4 border-[#00c9a7] pl-3">Options de paiement disponibles dans certains pays</h3>
        <div class="grid md:grid-cols-2 gap-4">
          <div class="bg-[#0F2940]/5 rounded-xl p-4"><p class="font-semibold text-[#0F2940]">FedaPay :</p><p class="text-gray-700 text-sm">Bénin, Togo, Côte d'Ivoire, Sénégal, Mali, Niger, Burkina Faso, Guinée</p></div>
          <div class="bg-[#0F2940]/5 rounded-xl p-4"><p class="font-semibold text-[#0F2940]">Mobile money :</p><p class="text-gray-700 text-sm">Bénin, Ouganda, Rwanda, Cameroun, Zambie (déploiement progressif selon les pays)</p></div>
          <div class="bg-[#0F2940]/5 rounded-xl p-4 col-span-2"><p class="font-semibold text-[#0F2940]">Visa & MasterCard :</p><p class="text-gray-700 text-sm">Acceptée dans plus de 200 pays et territoires dans le monde</p></div>
        </div>

        <h3 id="securite" class="text-xl font-semibold text-[#0F2940] mt-8 mb-4 border-l-4 border-[#00c9a7] pl-3">Assurez la sécurité de vos paiements en les effectuant toujours sur Bf-Immo</h3>
        <div class="bg-[#0F2940]/5 rounded-xl p-5">
          <p class="text-gray-700">Les paiements en espèces ou effectués en dehors du site vont à l'encontre de nos Conditions de service et peuvent conduire à une exclusion de la communauté Bf-Immo. Lorsque vous payez en dehors de la plateforme, il nous est plus difficile de protéger vos données et vous vous exposez à un risque accru de fraudes et de failles de sécurité.</p>
        </div>

        <div class="bg-gradient-to-r from-[#00c9a7]/10 to-[#0F2940]/10 rounded-xl p-4 mt-8">
          <p class="font-medium text-[#0F2940]">Cet article vous a-t-il été utile ?</p>
          <div class="flex gap-4 mt-3"><button class="px-5 py-2 bg-[#00c9a7] text-[#0F2940] rounded-full text-sm font-medium">Oui</button><button class="px-5 py-2 border border-gray-300 rounded-full text-sm font-medium">Non</button></div>
        </div>
      </div>
    `
  },
  "modifier-date": {
    title: "Modifier la date ou l'heure de votre réservation",
    category: "Voyageur",
    content: `
      <div class="space-y-6">
        <p class="text-gray-700">Si vous avez réservé un service ou une expérience, mais que la date ou l'heure ne vous convient plus, ne vous inquiétez pas, il y a une solution ! Vous avez peut-être la possibilité de modifier votre réservation en fonction des disponibilités de l'hôte et de ses conditions d'annulation.</p>
        
        <div class="bg-[#0F2940]/5 rounded-xl p-4 mb-4">
          <h3 class="text-lg font-semibold text-[#0F2940] mb-3">Dans cet article</h3>
          <ul class="list-disc pl-5 space-y-1">
            <li><a href="#reprogrammer" class="text-[#00c9a7] hover:underline">Reprogrammer si la période d'annulation de l'hôte n'est pas terminée</a></li>
            <li><a href="#comment" class="text-[#00c9a7] hover:underline">Comment reprogrammer la réservation d'un service ou d'une expérience</a></li>
            <li><a href="#demander" class="text-[#00c9a7] hover:underline">Demander une modification de votre réservation si la période d'annulation de l'hôte est terminée</a></li>
          </ul>
        </div>

        <h3 id="reprogrammer" class="text-xl font-semibold text-[#0F2940] mt-8 mb-4 border-l-4 border-[#00c9a7] pl-3">Reprogrammer si la période d'annulation de l'hôte n'est pas terminée</h3>
        <div class="bg-[#0F2940]/5 rounded-xl p-5">
          <p class="text-gray-700">Si la période d'annulation gratuite de votre réservation de service ou d'expérience n'est pas encore terminée, vous pouvez reprogrammer et réserver n'importe quelle autre heure ou date disponibles sur le calendrier de l'hôte.</p>
        </div>

        <div class="bg-gradient-to-r from-[#00c9a7]/10 to-[#0F2940]/10 rounded-xl p-4 mt-8">
          <p class="font-medium text-[#0F2940]">Cet article vous a-t-il été utile ?</p>
          <div class="flex gap-4 mt-3"><button class="px-5 py-2 bg-[#00c9a7] text-[#0F2940] rounded-full text-sm font-medium">Oui</button><button class="px-5 py-2 border border-gray-300 rounded-full text-sm font-medium">Non</button></div>
        </div>
      </div>
    `
  },
  "hote-annule": {
    title: "Si votre hôte annule votre réservation de logement",
    category: "Voyageur",
    content: `
      <div class="space-y-6">
        <p class="text-gray-700">Bien que cette situation soit rare, un hôte peut parfois devoir annuler une réservation. Rassurez-vous : si l'hôte annule votre réservation avant l'arrivée, vous recevez un remboursement intégral.</p>
        
        <div class="bg-[#0F2940]/5 rounded-xl p-4 mb-4">
          <h3 class="text-lg font-semibold text-[#0F2940] mb-3">Dans cet article</h3>
          <ul class="list-disc pl-5 space-y-1">
            <li><a href="#remboursement" class="text-[#00c9a7] hover:underline">Votre remboursement si l'hôte annule</a></li>
            <li><a href="#aide" class="text-[#00c9a7] hover:underline">Aide pour effectuer une nouvelle réservation</a></li>
            <li><a href="#prevenir" class="text-[#00c9a7] hover:underline">Comment nous vous préviendrons</a></li>
            <li><a href="#demande" class="text-[#00c9a7] hover:underline">Si votre hôte vous demande d'annuler</a></li>
          </ul>
        </div>

        <div class="bg-gradient-to-r from-[#00c9a7]/10 to-[#0F2940]/10 rounded-xl p-4 mt-8">
          <p class="font-medium text-[#0F2940]">Cet article vous a-t-il été utile ?</p>
          <div class="flex gap-4 mt-3"><button class="px-5 py-2 bg-[#00c9a7] text-[#0F2940] rounded-full text-sm font-medium">Oui</button><button class="px-5 py-2 border border-gray-300 rounded-full text-sm font-medium">Non</button></div>
        </div>
      </div>
    `
  },
  "quand-payer": {
    title: "Quand vous payerez votre réservation",
    category: "Voyageur",
    content: `
      <div class="space-y-6">
        <p class="text-gray-700">Vous souhaitez savoir quand le montant de votre réservation sera débité ? Tout dépend du type de réservation et du mode de paiement. Dans la plupart des cas, votre mode de paiement est débité dès la confirmation de votre réservation.</p>
        
        <div class="bg-[#0F2940]/5 rounded-xl p-4 mb-4">
          <h3 class="text-lg font-semibold text-[#0F2940] mb-3">Dans cet article</h3>
          <ul class="list-disc pl-5 space-y-1">
            <li><a href="#sejour-court" class="text-[#00c9a7] hover:underline">Séjours de moins de 28 nuits</a></li>
            <li><a href="#sejour-long" class="text-[#00c9a7] hover:underline">Séjours de 28 nuits ou plus</a></li>
            <li><a href="#paiements-programmes" class="text-[#00c9a7] hover:underline">Réservations avec paiements programmés</a></li>
          </ul>
        </div>

        <div class="bg-gradient-to-r from-[#00c9a7]/10 to-[#0F2940]/10 rounded-xl p-4 mt-8">
          <p class="font-medium text-[#0F2940]">Cet article vous a-t-il été utile ?</p>
          <div class="flex gap-4 mt-3"><button class="px-5 py-2 bg-[#00c9a7] text-[#0F2940] rounded-full text-sm font-medium">Oui</button><button class="px-5 py-2 border border-gray-300 rounded-full text-sm font-medium">Non</button></div>
        </div>
      </div>
    `
  },
  "comment-reserver": {
    title: "Comment réserver un logement ?",
    category: "Voyageur",
    content: `
      <div class="space-y-6">
        <p class="text-gray-700">Réserver un logement sur Bf-Immo est simple et rapide. Suivez ces étapes :</p>
        
        <div class="space-y-4">
          <div class="flex gap-4 items-start p-4 bg-[#0F2940]/5 rounded-xl">
            <div class="w-8 h-8 rounded-full bg-[#00c9a7] flex items-center justify-center text-white font-bold">1</div>
            <div><h3 class="font-semibold text-[#0F2940]">Recherchez votre destination</h3><p class="text-gray-600">Utilisez la barre de recherche.</p></div>
          </div>
          <div class="flex gap-4 items-start p-4 bg-[#0F2940]/5 rounded-xl">
            <div class="w-8 h-8 rounded-full bg-[#00c9a7] flex items-center justify-center text-white font-bold">2</div>
            <div><h3 class="font-semibold text-[#0F2940]">Choisissez vos dates</h3><p class="text-gray-600">Sélectionnez l'arrivée et le départ.</p></div>
          </div>
          <div class="flex gap-4 items-start p-4 bg-[#0F2940]/5 rounded-xl">
            <div class="w-8 h-8 rounded-full bg-[#00c9a7] flex items-center justify-center text-white font-bold">3</div>
            <div><h3 class="font-semibold text-[#0F2940]">Indiquez le nombre de voyageurs</h3><p class="text-gray-600">Précisez adultes, enfants, bébés.</p></div>
          </div>
          <div class="flex gap-4 items-start p-4 bg-[#0F2940]/5 rounded-xl">
            <div class="w-8 h-8 rounded-full bg-[#00c9a7] flex items-center justify-center text-white font-bold">4</div>
            <div><h3 class="font-semibold text-[#0F2940]">Parcourez les annonces</h3><p class="text-gray-600">Filtrez et trouvez le logement idéal.</p></div>
          </div>
          <div class="flex gap-4 items-start p-4 bg-[#0F2940]/5 rounded-xl">
            <div class="w-8 h-8 rounded-full bg-[#00c9a7] flex items-center justify-center text-white font-bold">5</div>
            <div><h3 class="font-semibold text-[#0F2940]">Réservez</h3><p class="text-gray-600">Confirmez et payez en toute sécurité.</p></div>
          </div>
        </div>

        <div class="bg-gradient-to-r from-[#00c9a7]/10 to-[#0F2940]/10 rounded-xl p-4 mt-8">
          <p class="font-medium text-[#0F2940]">Cet article vous a-t-il été utile ?</p>
          <div class="flex gap-4 mt-3"><button class="px-5 py-2 bg-[#00c9a7] text-[#0F2940] rounded-full text-sm font-medium">Oui</button><button class="px-5 py-2 border border-gray-300 rounded-full text-sm font-medium">Non</button></div>
        </div>
      </div>
    `
  }
};

// ========== COMPOSANT PRINCIPAL AIDE ==========
export default function Aide() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState<"voyageur" | "hote_logement" | "hote_experience" | "hote_service" | "administrateur">("voyageur");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<{ id: string; title: string; category: string; content: string } | null>(null);

  const roles = [
    { id: "voyageur", label: "Voyageur", icon: Users },
    { id: "hote_logement", label: "Hôte d'un logement", icon: Home },
    { id: "hote_experience", label: "Hôte d'expérience", icon: Sparkles },
    { id: "hote_service", label: "Hôte de services", icon: Briefcase },
    { id: "administrateur", label: "Administrateur de voyages", icon: Globe },
  ];

  const getRoleContent = () => {
    if (selectedRole === "voyageur") {
      return {
        title: "Aide pour les voyageurs",
        description: "Trouvez des réponses à vos questions sur les réservations, les annulations, les paiements et plus encore.",
        articles: [
          { id: "annuler-reservation", title: "Annuler votre réservation de logement", description: "Vos projets ont changé ? Découvrez comment annuler." },
          { id: "modes-paiement", title: "Modes de paiement acceptés", description: "Cartes, mobile money, FedaPay : tous les moyens de payer." },
          { id: "modifier-date", title: "Modifier la date ou l'heure de votre réservation", description: "Reprogrammer un service ou une expérience." },
          { id: "hote-annule", title: "Si votre hôte annule votre réservation", description: "Que faire et quels remboursements ?" },
          { id: "quand-payer", title: "Quand vous payerez votre réservation", description: "Délais de paiement selon le type de séjour." },
          { id: "comment-reserver", title: "Comment réserver un logement ?", description: "Guide pas à pas pour réserver." },
        ],
        quickLinks: [
          { icon: CreditCard, label: "Paiements et remboursements" },
          { icon: Calendar, label: "Gérer mes réservations" },
          { icon: MessageCircle, label: "Contacter l'hôte" },
          { icon: AlertCircle, label: "Signaler un problème" },
        ]
      };
    }
    return { title: "", description: "", articles: [], quickLinks: [] };
  };

  const content = getRoleContent();
  const suggestions = [
    "Comment réserver un logement ?",
    "Annuler une réservation",
    "Modes de paiement acceptés",
    "Problème avec mon hôte",
    "Devenir hôte",
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="sticky top-0 z-40 bg-white border-b border-gray-100 px-5 py-4">
        <button onClick={() => navigate(-1)} className="text-sm text-gray-500 mb-4 flex items-center gap-2">
          <ArrowRight className="w-4 h-4 rotate-180" /> Retour
        </button>
        <h1 className="text-2xl text-[#0F2940]">Centre d'aide</h1>
      </div>

      <section className="bg-gradient-to-r from-[#0F2940] to-[#1a3f5c] py-12 text-white">
        <div className="max-w-4xl mx-auto px-5 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Bonjour, comment pouvons-nous vous aider ?</h2>
          <p className="text-white/80 mb-8">Rechercher des guides pratiques et plus</p>
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Recherche"
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setShowSuggestions(true); }}
              onFocus={() => setShowSuggestions(true)}
              className="w-full pl-12 pr-4 py-3 rounded-full text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00c9a7]"
            />
            {showSuggestions && searchQuery && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-gray-200 z-50">
                {suggestions.filter(s => s.toLowerCase().includes(searchQuery.toLowerCase())).map((suggestion, idx) => (
                  <button key={idx} onClick={() => { setSearchQuery(suggestion); setShowSuggestions(false); }} className="w-full text-left px-4 py-3 hover:bg-gray-50 text-gray-700">{suggestion}</button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 py-12">
        <div className="flex flex-wrap justify-center gap-4">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <button
                key={role.id}
                onClick={() => setSelectedRole(role.id as any)}
                className={`px-6 py-3 rounded-full flex items-center gap-2 transition-all ${
                  selectedRole === role.id ? "bg-[#00c9a7] text-[#0F2940] shadow-md" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{role.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 pb-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold text-[#0F2940] mb-2">{content.title}</h2>
            <p className="text-gray-600 mb-6">{content.description}</p>
            <div className="grid md:grid-cols-2 gap-6">
              {content.articles.map((article, idx) => (
                <div key={idx} className="border border-gray-200 rounded-xl p-5 hover:shadow-lg transition-all cursor-pointer hover:border-[#00c9a7] group" onClick={() => setSelectedArticle({ id: article.id, title: article.title, category: "Voyageur", content: "" })}>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#00c9a7]/10 flex items-center justify-center group-hover:bg-[#00c9a7]/20 transition"><FileText className="w-5 h-5 text-[#00c9a7]" /></div>
                    <div><h3 className="font-semibold text-[#0F2940] mb-1 text-lg">{article.title}</h3><p className="text-sm text-gray-600">{article.description}</p><div className="mt-3 text-[#00c9a7] text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">Lire l'article <ArrowRight className="w-4 h-4" /></div></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gradient-to-br from-[#00c9a7] to-[#00b396] rounded-2xl p-6 text-white text-center">
              <h3 className="text-xl font-semibold mb-2">Nous sommes là pour vous aider</h3>
              <p className="text-white/90 text-sm mb-4">Connectez-vous pour obtenir de l'aide pour vos réservations, votre compte et plus encore.</p>
              <button className="bg-white text-[#00c9a7] px-6 py-2 rounded-full font-medium hover:bg-white/90 transition">Me connecter ou m'inscrire</button>
            </div>
            <div className="border border-gray-200 rounded-2xl p-6">
              <h3 className="font-semibold text-[#0F2940] mb-4">Liens rapides</h3>
              {content.quickLinks.map((link, idx) => {
                const Icon = link.icon;
                return (
                  <a key={idx} href="#" className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group">
                    <div className="w-10 h-10 rounded-full bg-[#00c9a7]/10 flex items-center justify-center group-hover:bg-[#00c9a7]/20 transition"><Icon className="w-5 h-5 text-[#00c9a7]" /></div>
                    <span className="text-gray-700 group-hover:text-[#0F2940]">{link.label}</span>
                    <ArrowRight className="w-4 h-4 text-gray-400 ml-auto" />
                  </a>
                );
              })}
            </div>
            <div className="border border-gray-200 rounded-2xl p-6">
              <h3 className="font-semibold text-[#0F2940] mb-3">Les politiques de la communauté</h3>
              <p className="text-sm text-gray-600 mb-3">Nos actions pour établir un climat de confiance.</p>
              <a href="#" className="text-[#00c9a7] text-sm font-medium">En savoir plus</a>
            </div>
            <div className="border border-gray-200 rounded-2xl p-6">
              <h3 className="font-semibold text-[#0F2940] mb-3">Conseils et consignes de sécurité</h3>
              <p className="text-sm text-gray-600 mb-3">Conseils de sécurité pour les voyageurs.</p>
              <a href="#" className="text-[#00c9a7] text-sm font-medium">En savoir plus</a>
            </div>
          </div>
        </div>
      </section>

      {selectedArticle && selectedArticle.id === "annuler-reservation" && (
        <ArticleModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />
      )}
      {selectedArticle && selectedArticle.id !== "annuler-reservation" && (
        <div className="fixed inset-0 z-50 bg-black/80 overflow-y-auto p-4">
          <div className="min-h-screen flex items-center justify-center">
            <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
              <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
                <div><span className="text-sm text-[#00c9a7] font-medium">Guide pratique • {selectedArticle.category}</span><h2 className="text-2xl font-semibold text-[#0F2940]">{selectedArticle.title}</h2></div>
                <button onClick={() => setSelectedArticle(null)} className="p-2 rounded-full hover:bg-gray-100"><X className="w-5 h-5" /></button>
              </div>
              <div className="p-6" dangerouslySetInnerHTML={{ __html: articlesData[selectedArticle.id as keyof typeof articlesData]?.content || "" }} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}