import { CheckCircle2 } from "lucide-react";
import type { ClinicData } from "../types/clinic";

interface ServicesProps {
  clinic: ClinicData;
}

export default function Services({ clinic }: ServicesProps) {
  return (
    <section id="hizmetler" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-14">
          <span
            className="text-sm font-semibold uppercase tracking-widest"
            style={{ color: clinic.primaryColor }}
          >
            Neler Yapıyoruz?
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            {clinic.clinicName} Hizmetleri
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            {clinic.specialty} alanında sunduğumuz kapsamlı hizmetlerle sağlığınıza değer katıyoruz.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {clinic.services.map((service, i) => (
            <div
              key={i}
              className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white font-bold text-lg"
                style={{ backgroundColor: clinic.primaryColor }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <p className="font-semibold text-gray-800 leading-snug">{service}</p>
              <div
                className="mt-4 flex items-center gap-1 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: clinic.primaryColor }}
              >
                <CheckCircle2 size={14} />
                Detaylı Bilgi Al
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
