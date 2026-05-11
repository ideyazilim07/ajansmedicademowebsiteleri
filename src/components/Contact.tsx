import { Phone, MessageCircle, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import type { ClinicData } from "../types/clinic";

interface ContactProps {
  clinic: ClinicData;
}

export default function Contact({ clinic }: ContactProps) {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const whatsappUrl = `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(
    `Merhaba, ${clinic.clinicName} için randevu almak istiyorum.\nAdım: ${form.name || "..."}\nTelefon: ${form.phone || "..."}\n${form.message ? `Mesaj: ${form.message}` : ""}`
  )}`;

  return (
    <section id="iletisim" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-14">
          <span
            className="text-sm font-semibold uppercase tracking-widest"
            style={{ color: clinic.primaryColor }}
          >
            Bize Ulaşın
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            Randevu & İletişim
          </h2>
          <p className="text-gray-500 mt-4">
            {clinic.clinicName} ile iletişime geçmek için formu doldurun veya direkt arayın.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact info */}
          <div className="space-y-6">
            <div
              className="rounded-2xl p-8 text-white"
              style={{ backgroundColor: clinic.primaryColor }}
            >
              <h3 className="text-xl font-bold mb-6">İletişim Bilgileri</h3>
              <div className="space-y-4">
                <a
                  href={`tel:${clinic.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-4 hover:opacity-80 transition-opacity"
                >
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-white/70 text-xs">Telefon</p>
                    <p className="font-semibold">{clinic.phone}</p>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${clinic.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 hover:opacity-80 transition-opacity"
                >
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                    <MessageCircle size={18} />
                  </div>
                  <div>
                    <p className="text-white/70 text-xs">WhatsApp</p>
                    <p className="font-semibold">Mesaj Gönder</p>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-white/70 text-xs">Adres</p>
                    <p className="font-semibold">{clinic.address}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <p className="text-white/70 text-xs">Çalışma Saatleri</p>
                    <p className="font-semibold">Pzt–Cmt: 09:00–18:00</p>
                  </div>
                </div>
              </div>
            </div>

            {clinic.googleMapsUrl && clinic.googleMapsUrl !== "#" && (
              <a
                href={clinic.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-3 rounded-xl border-2 font-semibold transition-colors hover:bg-gray-100"
                style={{ borderColor: clinic.primaryColor, color: clinic.primaryColor }}
              >
                Google Maps'te Görüntüle
              </a>
            )}
          </div>

          {/* Appointment form */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Hızlı Randevu Formu</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Adınız Soyadınız</label>
                <input
                  type="text"
                  placeholder="Adınız Soyadınız"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 transition-shadow"
                  style={{ "--tw-ring-color": clinic.primaryColor } as React.CSSProperties}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Telefon Numaranız</label>
                <input
                  type="tel"
                  placeholder="0555 555 55 55"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 transition-shadow"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mesajınız / Hangi Hizmet?
                </label>
                <select
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 transition-shadow"
                >
                  <option value="">Hizmet seçin (opsiyonel)</option>
                  {clinic.services.map((s, i) => (
                    <option key={i} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-4 rounded-xl text-white font-bold text-base transition-opacity hover:opacity-90 mt-2"
                style={{ backgroundColor: "#22C55E" }}
              >
                <MessageCircle size={20} />
                WhatsApp ile Randevu Gönder
              </a>

              <p className="text-xs text-gray-400 text-center">
                Formu doldurarak WhatsApp üzerinden {clinic.clinicName} ekibine mesaj göndermiş olacaksınız.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
