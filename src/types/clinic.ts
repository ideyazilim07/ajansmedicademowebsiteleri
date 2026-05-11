export interface FAQ {
  question: string;
  answer: string;
}

export interface Review {
  name: string;
  rating: number;
  text: string;
  date?: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface ClinicData {
  slug: string;
  clinicName: string;
  brandName?: string;
  specialty: string;
  city: string;
  district: string;
  heroTitle: string;
  heroSubtitle: string;
  phone: string;
  whatsapp: string;
  address: string;
  googleMapsUrl: string;
  doctorName: string;
  aboutText: string;
  services: string[];
  features: string[];
  processSteps: ProcessStep[];
  reviews: Review[];
  faqs: FAQ[];
  primaryColor: string;
  secondaryColor?: string;
  logoUrl: string;
  seoTitle: string;
  seoDescription: string;
}
