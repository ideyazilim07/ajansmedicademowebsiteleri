import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import type { ClinicData } from "../types/clinic";

interface NavbarProps {
  clinic: ClinicData;
}

export default function Navbar({ clinic }: NavbarProps) {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Hizmetler", href: "#hizmetler" },
    { label: "Hakkımızda", href: "#hakkimizda" },
    { label: "Yorumlar", href: "#yorumlar" },
    { label: "SSS", href: "#sss" },
    { label: "İletişim", href: "#iletisim" },
  ];

  return (
    <nav
      className="sticky top-0 z-50 bg-white shadow-sm"
      style={{ borderBottom: `3px solid ${clinic.primaryColor}` }}
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {clinic.logoUrl ? (
            <img src={clinic.logoUrl} alt={clinic.clinicName} className="h-10" />
          ) : (
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg"
              style={{ backgroundColor: clinic.primaryColor }}
            >
              {clinic.clinicName.charAt(0)}
            </div>
          )}
          <div>
            <p className="font-bold text-gray-900 leading-tight">{clinic.clinicName}</p>
            <p className="text-xs text-gray-500">{clinic.specialty}</p>
          </div>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`tel:${clinic.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm font-semibold transition-opacity hover:opacity-90"
            style={{ backgroundColor: clinic.primaryColor }}
          >
            <Phone size={15} />
            {clinic.phone}
          </a>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t px-4 pb-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="block py-3 text-sm font-medium text-gray-700 border-b border-gray-100"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href={`tel:${clinic.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-2 mt-3 px-4 py-3 rounded-full text-white text-sm font-semibold justify-center"
            style={{ backgroundColor: clinic.primaryColor }}
          >
            <Phone size={15} />
            {clinic.phone}
          </a>
        </div>
      )}
    </nav>
  );
}
