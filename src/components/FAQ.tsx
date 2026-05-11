import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { ClinicData } from "../types/clinic";

interface FAQProps {
  clinic: ClinicData;
}

export default function FAQ({ clinic }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="sss" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-14">
          <span
            className="text-sm font-semibold uppercase tracking-widest"
            style={{ color: clinic.primaryColor }}
          >
            Sıkça Sorulan Sorular
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            Merak Ettikleriniz
          </h2>
          <p className="text-gray-500 mt-4">
            {clinic.clinicName} hakkında en çok sorulan soruların yanıtları.
          </p>
        </div>

        <div className="space-y-3">
          {clinic.faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-gray-200 rounded-2xl overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left font-semibold text-gray-800 hover:bg-gray-50 transition-colors"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  size={18}
                  className={`shrink-0 ml-4 transition-transform duration-200 ${openIndex === i ? "rotate-180" : ""}`}
                  style={{ color: clinic.primaryColor }}
                />
              </button>
              {openIndex === i && (
                <div className="px-6 pb-5 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
