import { UserCircle2 } from "lucide-react";
import type { ClinicData } from "../types/clinic";

interface AboutProps {
  clinic: ClinicData;
}

export default function About({ clinic }: AboutProps) {
  return (
    <section id="hakkimizda" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Doctor card */}
          <div className="flex flex-col items-center text-center bg-white rounded-3xl p-10 shadow-sm border border-gray-100">
            <div
              className="w-28 h-28 rounded-full flex items-center justify-center mb-6"
              style={{ backgroundColor: clinic.secondaryColor || "#f0fdf4" }}
            >
              <UserCircle2 size={64} style={{ color: clinic.primaryColor }} />
            </div>
            <p className="text-xl font-bold text-gray-900">{clinic.doctorName}</p>
            <p className="text-sm font-medium mt-1" style={{ color: clinic.primaryColor }}>
              {clinic.specialty} Uzmanı
            </p>
            <p className="text-gray-400 text-sm mt-1">
              {clinic.clinicName} · {clinic.district ? `${clinic.district}, ` : ""}
              {clinic.city}
            </p>
            <div className="mt-6 flex gap-2 flex-wrap justify-center">
              {["Uzman", "Güvenilir", "Deneyimli"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                  style={{ backgroundColor: clinic.primaryColor }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* About text */}
          <div>
            <span
              className="text-sm font-semibold uppercase tracking-widest"
              style={{ color: clinic.primaryColor }}
            >
              Hakkımızda
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-6">
              {clinic.clinicName} Kimdir?
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg">{clinic.aboutText}</p>

            <div
              className="mt-8 p-5 rounded-2xl border-l-4"
              style={{
                borderColor: clinic.primaryColor,
                backgroundColor: clinic.secondaryColor || "#f0fdf4",
              }}
            >
              <p className="text-gray-700 font-medium italic">
                "Hastalarımızın sağlığı ve gülümsemesi bizim en büyük motivasyonumuz."
              </p>
              <p className="text-sm font-semibold mt-2" style={{ color: clinic.primaryColor }}>
                — {clinic.doctorName}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
