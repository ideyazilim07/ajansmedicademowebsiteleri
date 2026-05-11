import type { ClinicData } from "../types/clinic";

interface ProcessProps {
  clinic: ClinicData;
}

export default function Process({ clinic }: ProcessProps) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-14">
          <span
            className="text-sm font-semibold uppercase tracking-widest"
            style={{ color: clinic.primaryColor }}
          >
            Nasıl Çalışıyoruz?
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            Tedavi Süreciniz
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            {clinic.clinicName}'de sizi en iyi tedaviye kavuşturmak için izlediğimiz adımlar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-0.5 bg-gray-100 z-0" />

          {clinic.processSteps.map((step, i) => (
            <div key={i} className="relative z-10 text-center">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4 shadow-lg"
                style={{ backgroundColor: clinic.primaryColor }}
              >
                {i + 1}
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
