import { Phone, MessageCircle, MapPin } from "lucide-react";
import type { ClinicData } from "../types/clinic";

interface FooterProps {
  clinic: ClinicData;
}

export default function Footer({ clinic }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="text-white" style={{ backgroundColor: clinic.primaryColor }}>
      <div className="max-w-6xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center font-bold text-lg">
              {clinic.clinicName.charAt(0)}
            </div>
            <div>
              <p className="font-bold text-lg">{clinic.clinicName}</p>
              <p className="text-white/70 text-xs">{clinic.specialty}</p>
            </div>
          </div>
          <p className="text-white/70 text-sm leading-relaxed">{clinic.heroSubtitle}</p>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-bold mb-4">Hızlı Bağlantılar</h4>
          <ul className="space-y-2 text-white/70 text-sm">
            {[
              { label: "Hizmetler", href: "#hizmetler" },
              { label: "Hakkımızda", href: "#hakkimizda" },
              { label: "Hasta Yorumları", href: "#yorumlar" },
              { label: "Sıkça Sorulan Sorular", href: "#sss" },
              { label: "İletişim & Randevu", href: "#iletisim" },
            ].map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-white transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-bold mb-4">İletişim</h4>
          <div className="space-y-3 text-sm">
            <a
              href={`tel:${clinic.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
            >
              <Phone size={15} />
              {clinic.phone}
            </a>
            <a
              href={`https://wa.me/${clinic.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
            >
              <MessageCircle size={15} />
              WhatsApp Mesaj
            </a>
            <div className="flex items-start gap-2 text-white/70">
              <MapPin size={15} className="mt-0.5 shrink-0" />
              {clinic.address}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/20 py-4">
        <p className="text-center text-white/50 text-xs">
          © {year} {clinic.clinicName} · Tüm hakları saklıdır. ·{" "}
          <a
            href="https://ajansmedica.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white/80"
          >
            AjansMedica
          </a>{" "}
          tarafından tasarlandı.
        </p>
      </div>
    </footer>
  );
}
