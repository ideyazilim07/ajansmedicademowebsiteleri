import { Phone, MessageCircle, ChevronDown } from "lucide-react";
import type { ClinicData } from "../types/clinic";

interface HeroProps {
  clinic: ClinicData;
}

export default function Hero({ clinic }: HeroProps) {
  const whatsappUrl = `https://wa.me/${clinic.whatsapp}?text=Merhaba, ${clinic.clinicName} için randevu almak istiyorum.`;

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${clinic.primaryColor}ee 0%, ${clinic.primaryColor}99 60%, ${clinic.secondaryColor || "#f0fdf4"} 100%)`,
      }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center py-24">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
          {clinic.specialty} · {clinic.district ? `${clinic.district}, ` : ""}{clinic.city}
        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
          {clinic.heroTitle}
        </h1>

        <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
          {clinic.heroSubtitle}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl transition-all hover:scale-105"
          >
            <MessageCircle size={22} />
            WhatsApp ile Randevu Al
          </a>
          <a
            href={`tel:${clinic.phone.replace(/\s/g, "")}`}
            className="flex items-center justify-center gap-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/40 text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105"
          >
            <Phone size={22} />
            {clinic.phone}
          </a>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {[
            { value: "500+", label: "Mutlu Hasta" },
            { value: "7/24", label: "WhatsApp Destek" },
            { value: "%100", label: "Memnuniyet" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold text-white">{stat.value}</p>
              <p className="text-white/80 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        <a
          href="#hizmetler"
          className="inline-flex flex-col items-center mt-14 text-white/70 hover:text-white transition-colors"
        >
          <span className="text-sm mb-1">Keşfet</span>
          <ChevronDown size={20} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
}
