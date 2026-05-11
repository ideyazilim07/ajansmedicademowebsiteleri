import { Star, Quote } from "lucide-react";
import type { ClinicData } from "../types/clinic";

interface ReviewsProps {
  clinic: ClinicData;
}

export default function Reviews({ clinic }: ReviewsProps) {
  return (
    <section id="yorumlar" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-14">
          <span
            className="text-sm font-semibold uppercase tracking-widest"
            style={{ color: clinic.primaryColor }}
          >
            Hasta Yorumları
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            Hastalarımız Ne Diyor?
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} size={20} fill="#FBBF24" className="text-yellow-400" />
            ))}
            <span className="text-gray-500 text-sm ml-1">5.0 · Google Yorumları</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {clinic.reviews.map((review, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col"
            >
              <Quote size={24} className="mb-4 opacity-20" style={{ color: clinic.primaryColor }} />
              <p className="text-gray-700 leading-relaxed flex-1">"{review.text}"</p>
              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                    style={{ backgroundColor: clinic.primaryColor }}
                  >
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{review.name}</p>
                    {review.date && <p className="text-xs text-gray-400">{review.date}</p>}
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: review.rating }).map((_, s) => (
                    <Star key={s} size={14} fill="#FBBF24" className="text-yellow-400" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
