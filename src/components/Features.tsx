import { ShieldCheck } from "lucide-react";
import type { ClinicData } from "../types/clinic";

interface FeaturesProps {
  clinic: ClinicData;
}

export default function Features({ clinic }: FeaturesProps) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span
              className="text-sm font-semibold uppercase tracking-widest"
              style={{ color: clinic.primaryColor }}
            >
              Neden Biz?
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              {clinic.clinicName}'i Tercih Etmeniz İçin{" "}
              <span style={{ color: clinic.primaryColor }}>Güçlü Nedenler</span>
            </h2>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Hastalarımızın güvenini ve memnuniyetini her şeyin önünde tutuyoruz. Modern
              altyapımız ve uzman kadromuzla fark yaratıyoruz.
            </p>
            <ul className="space-y-4">
              {clinic.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <ShieldCheck
                    size={22}
                    className="mt-0.5 shrink-0"
                    style={{ color: clinic.primaryColor }}
                  />
                  <span className="text-gray-700 font-medium">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="rounded-3xl p-10 text-white relative overflow-hidden"
            style={{ backgroundColor: clinic.primaryColor }}
          >
            {/* Decorative circle */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full" />
            <div className="absolute -bottom-12 -left-8 w-52 h-52 bg-white/10 rounded-full" />

            <div className="relative z-10">
              <p className="text-5xl font-black mb-2">10+</p>
              <p className="text-white/80 text-lg mb-8">Yıllık Deneyim</p>

              <div className="grid grid-cols-2 gap-6">
                {[
                  { n: "500+", label: "Mutlu Hasta" },
                  { n: "7/24", label: "WhatsApp Destek" },
                  { n: "%98", label: "Memnuniyet Oranı" },
                  { n: "1 Gün", label: "Randevu Süresi" },
                ].map((s) => (
                  <div key={s.label} className="bg-white/15 rounded-2xl p-4">
                    <p className="text-2xl font-bold">{s.n}</p>
                    <p className="text-white/75 text-sm">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
