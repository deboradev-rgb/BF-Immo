import { useEffect } from "react";
import { useNavigate } from "react-router";
import { Waves } from "lucide-react";

export default function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/onboarding");
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0F2940] via-[#1a3f5c] to-[#0F2940]">
      <div className="flex flex-col items-center gap-6 animate-in fade-in zoom-in duration-700">
        <div className="relative">
          <div className="absolute inset-0 bg-[#00c9a7] rounded-full blur-3xl opacity-30 animate-pulse"></div>
          <Waves className="w-20 h-20 stroke-white relative z-10" strokeWidth={1.5} />
        </div>

        <div className="text-center">
          <h1 className="text-4xl text-white mb-2 tracking-tight">
            BLUEFIN-IMMO
          </h1>
          <p className="text-white/70 text-sm tracking-wide">
            Trouvez votre prochain chez-vous
          </p>
        </div>
      </div>

      <div className="absolute bottom-12 flex gap-1">
        <div className="w-2 h-2 bg-white/40 rounded-full animate-pulse"></div>
        <div className="w-2 h-2 bg-white/40 rounded-full animate-pulse delay-100"></div>
        <div className="w-2 h-2 bg-white/40 rounded-full animate-pulse delay-200"></div>
      </div>
    </div>
  );
}
