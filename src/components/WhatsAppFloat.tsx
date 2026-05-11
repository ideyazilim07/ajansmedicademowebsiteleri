import { MessageCircle } from "lucide-react";
import type { ClinicData } from "../types/clinic";

interface WhatsAppFloatProps {
  clinic: ClinicData;
}

export default function WhatsAppFloat({ clinic }: WhatsAppFloatProps) {
  const url = `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(
    `Merhaba, ${clinic.clinicName} için bilgi almak istiyorum.`
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-full shadow-2xl transition-all hover:scale-105"
      aria-label="WhatsApp ile iletişime geç"
    >
      <MessageCircle size={22} />
      <span className="hidden sm:inline font-semibold text-sm">Randevu Al</span>
    </a>
  );
}
