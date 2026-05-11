import type { ClinicData } from "../types/clinic";

const clinics: Record<string, ClinicData> = {
  pergedental: {
    slug: "pergedental",
    clinicName: "Perge Dental",
    brandName: "Perge Dental",
    specialty: "Diş Kliniği",
    city: "Antalya",
    district: "Muratpaşa",
    heroTitle: "Antalya'da Modern ve Güvenilir Diş Kliniği",
    heroSubtitle:
      "Sağlıklı ve estetik bir gülüş için kişiye özel diş tedavileri. Deneyimli ekibimizle modern diş hekimliği hizmetleri sunuyoruz.",
    phone: "0555 555 55 55",
    whatsapp: "905555555555",
    address: "Muratpaşa / Antalya",
    googleMapsUrl: "#",
    doctorName: "Dt. Ahmet Yılmaz",
    aboutText:
      "Perge Dental olarak Antalya'da yıllardır güven veren, modern teknolojiye sahip ve hasta odaklı bir diş kliniğiyiz. Her hastamıza kişiselleştirilmiş tedavi planı sunuyor, sağlıklı ve güzel gülüşlere kavuşmalarına yardımcı oluyoruz.",
    services: [
      "İmplant Tedavisi",
      "Diş Beyazlatma",
      "Zirkonyum Kaplama",
      "Ortodonti (Tel & Şeffaf Plak)",
      "Estetik Diş Hekimliği",
      "Kanal Tedavisi",
      "Diş Eti Tedavisi",
      "Pedodonti (Çocuk Diş Hekimliği)",
    ],
    features: [
      "Modern dijital röntgen ve 3D tomografi",
      "Steril ve güvenli klinik ortamı",
      "Kişiye özel tedavi planı",
      "Randevu sistemi ile bekleme yok",
      "Taksitli ödeme imkânı",
      "Uzman doktor kadrosu",
    ],
    processSteps: [
      {
        title: "Randevu Alın",
        description:
          "WhatsApp veya telefon ile kolayca randevu oluşturun, size uygun saati seçin.",
      },
      {
        title: "Muayene & Teşhis",
        description:
          "Uzman doktorumuz dijital görüntüleme ile kapsamlı ağız muayenenizi yapar.",
      },
      {
        title: "Tedavi Planı",
        description:
          "Kişiye özel tedavi planı ve maliyet bilgisi şeffaf biçimde paylaşılır.",
      },
      {
        title: "Tedavi & Takip",
        description:
          "Konforlu bir ortamda tedaviniz tamamlanır, kontrol randevularınız ayarlanır.",
      },
    ],
    reviews: [
      {
        name: "Selin K.",
        rating: 5,
        text: "İmplant tedavim için geldim, harika bir deneyimdi. Doktor çok ilgili ve kliniği tertemiz.",
        date: "Mart 2025",
      },
      {
        name: "Murat T.",
        rating: 5,
        text: "Zirkonyum kaplamalarımdan çok memnunum. Doğal görünüyor, kesinlikle tavsiye ederim.",
        date: "Şubat 2025",
      },
      {
        name: "Ayşe B.",
        rating: 5,
        text: "Çocuğumla birlikte geldik, iki farklı tedavi yaptırdık. Ekip çok profesyonel ve sabırlı.",
        date: "Ocak 2025",
      },
    ],
    faqs: [
      {
        question: "Randevu almak zorunlu mu?",
        answer:
          "Evet, size daha iyi hizmet verebilmek için randevu sistemiyle çalışıyoruz. WhatsApp veya telefon ile kolayca randevu alabilirsiniz.",
      },
      {
        question: "İmplant tedavisi kaç seanste tamamlanır?",
        answer:
          "İmplant tedavisi kişiden kişiye değişmekle birlikte genellikle 2-6 ay sürer. Detaylı bilgi için muayene randevusu alabilirsiniz.",
      },
      {
        question: "Taksitli ödeme imkânı var mı?",
        answer:
          "Evet, anlaşmalı kredi kartlarına taksit imkânı sunmaktayız. Ödeme seçenekleri hakkında kliniğimizi arayabilirsiniz.",
      },
      {
        question: "Diş beyazlatma kalıcı mı?",
        answer:
          "Diş beyazlatma 1-3 yıl etkisini korur. Çay, kahve gibi boyar maddelerden uzak durulması ve düzenli bakımla etkisi uzatılabilir.",
      },
    ],
    primaryColor: "#0F766E",
    secondaryColor: "#CCFBF1",
    logoUrl: "",
    seoTitle: "Perge Dental | Antalya Diş Kliniği",
    seoDescription:
      "Antalya Muratpaşa'da implant, diş beyazlatma, zirkonyum kaplama ve estetik diş hekimliği hizmetleri. Hemen randevu alın.",
  },

  niluferfizyoterapi: {
    slug: "niluferfizyoterapi",
    clinicName: "Nilüfer Fizyoterapi",
    brandName: "Nilüfer Fizyoterapi",
    specialty: "Fizyoterapi ve Rehabilitasyon",
    city: "Bursa",
    district: "Nilüfer",
    heroTitle: "Bursa Nilüfer'de Profesyonel Fizyoterapi",
    heroSubtitle:
      "Ağrılarınızı azaltmak ve hareket kabiliyetinizi artırmak için kişiye özel fizyoterapi ve rehabilitasyon çözümleri.",
    phone: "0555 555 55 55",
    whatsapp: "905555555555",
    address: "Nilüfer / Bursa",
    googleMapsUrl: "#",
    doctorName: "Fzt. Elif Şahin",
    aboutText:
      "Nilüfer Fizyoterapi olarak Bursa'da kanıta dayalı yöntemler ve modern ekipmanlarla hastaların yaşam kalitesini artırıyoruz. Her bireyin ihtiyacına özel tedavi protokolleri uyguluyoruz.",
    services: [
      "Manuel Terapi",
      "Bel ve Boyun Ağrıları",
      "Sporcu Rehabilitasyonu",
      "Klinik Pilates",
      "Ortopedik Rehabilitasyon",
      "Nörolojik Rehabilitasyon",
      "Kinezyobantlama",
      "TENS / Ultrason Tedavisi",
    ],
    features: [
      "Kanıta dayalı tedavi protokolleri",
      "Kişiye özel egzersiz programı",
      "Modern fizyoterapi cihazları",
      "Birebir seans takibi",
      "Deneyimli fizyoterapist ekibi",
      "Rahat ve huzurlu klinik ortamı",
    ],
    processSteps: [
      {
        title: "Randevu Alın",
        description:
          "WhatsApp veya telefon ile uygun seansınızı belirleyin.",
      },
      {
        title: "Değerlendirme",
        description:
          "Detaylı postür ve hareket analizi ile sorunun kaynağı tespit edilir.",
      },
      {
        title: "Tedavi Planı",
        description:
          "Size özel seans programı ve hedefler belirlenir, şeffaf bilgilendirme yapılır.",
      },
      {
        title: "Tedavi & Ev Egzersizleri",
        description:
          "Seanslar tamamlanır, evde uygulamanız için kişisel egzersiz programı verilir.",
      },
    ],
    reviews: [
      {
        name: "Hande M.",
        rating: 5,
        text: "Bel fıtığı tedavisi için geldim. Birkaç seans sonra ağrılarım büyük ölçüde azaldı, çok teşekkürler.",
        date: "Nisan 2025",
      },
      {
        name: "Kemal Ö.",
        rating: 5,
        text: "Spor yaralanmam için geldim. Rehabilitasyon sürecim çok iyi planlandı ve kısa sürede toparladım.",
        date: "Mart 2025",
      },
      {
        name: "Fatma Y.",
        rating: 5,
        text: "Klinik pilates seanslarına başladım, hem ağrılarım geçti hem de çok iyi hissediyorum. Herkese öneririm.",
        date: "Şubat 2025",
      },
    ],
    faqs: [
      {
        question: "İlk seansta ne yapılır?",
        answer:
          "İlk seansta detaylı postür ve hareket değerlendirmesi yapılır, şikayetleriniz dinlenir ve kişiye özel tedavi planı oluşturulur.",
      },
      {
        question: "Kaç seans gerekir?",
        answer:
          "Seans sayısı şikayetin türüne ve süresine göre değişir. Ortalama 6-15 seans arasında değişmekle birlikte, değerlendirme sonrası net bir plan sunulur.",
      },
      {
        question: "Sigorta ile tedavi yapılıyor mu?",
        answer:
          "SGK ve özel sigorta kapsamı hakkında kliniğimizi aramanızı öneririz. Güncel anlaşmalar değişkenlik gösterebilir.",
      },
      {
        question: "Evde egzersiz programı veriliyor mu?",
        answer:
          "Evet, her hastamıza seans sonrası ev egzersiz programı hazırlanır. Bu program iyileşme sürecini önemli ölçüde hızlandırır.",
      },
    ],
    primaryColor: "#2563EB",
    secondaryColor: "#DBEAFE",
    logoUrl: "",
    seoTitle: "Nilüfer Fizyoterapi | Bursa Fizyoterapi Merkezi",
    seoDescription:
      "Bursa Nilüfer'de manuel terapi, bel-boyun ağrıları, klinik pilates ve sporcu rehabilitasyonu. Hemen randevu alın.",
  },

  ozelklinik: {
    slug: "ozelklinik",
    clinicName: "Özel Klinik",
    brandName: "Özel Klinik",
    specialty: "Genel Sağlık Kliniği",
    city: "İstanbul",
    district: "Kadıköy",
    heroTitle: "İstanbul'da Güvenilir Sağlık Hizmetleri",
    heroSubtitle:
      "Deneyimli doktor kadromuz ve modern altyapımızla sağlığınıza değer katıyoruz. Hemen randevu alın.",
    phone: "0555 555 55 55",
    whatsapp: "905555555555",
    address: "Kadıköy / İstanbul",
    googleMapsUrl: "#",
    doctorName: "Uzm. Dr. Zeynep Aktaş",
    aboutText:
      "Özel Klinik olarak İstanbul Kadıköy'de yıllardır hasta memnuniyetini ön planda tutarak güvenilir sağlık hizmetleri sunuyoruz. Modern tıbbi teknoloji ve uzman kadromuzla yanınızdayız.",
    services: [
      "Genel Sağlık Taraması",
      "Dahiliye",
      "Kan Tahlili & Laboratuvar",
      "Aşılama",
      "Kronik Hastalık Yönetimi",
      "Sağlık Raporu",
    ],
    features: [
      "Uzman doktor kadrosu",
      "Hızlı randevu sistemi",
      "Güvenli ve steril ortam",
      "Kapsamlı laboratuvar hizmetleri",
      "Sigorta anlaşmaları",
    ],
    processSteps: [
      {
        title: "Randevu Alın",
        description: "Telefon veya WhatsApp ile kolayca randevu oluşturun.",
      },
      {
        title: "Muayene",
        description: "Uzman doktorumuz şikayetlerinizi dinler ve gerekli tetkikleri planlar.",
      },
      {
        title: "Teşhis & Tedavi",
        description: "Hızlı sonuç verilen tetkikler ile doğru teşhis ve tedavi planı sunulur.",
      },
      {
        title: "Takip",
        description: "Tedavi süreciniz kontrol randevularıyla yakından izlenir.",
      },
    ],
    reviews: [
      {
        name: "Berna A.",
        rating: 5,
        text: "Check-up yaptırmak için geldim. Çok hızlı ve kapsamlıydı, doktor her şeyi detaylıca anlattı.",
        date: "Mayıs 2025",
      },
      {
        name: "Tahir S.",
        rating: 5,
        text: "Kronik hastalığımın takibi için düzenli geliyorum. Ekip çok ilgili ve profesyonel.",
        date: "Nisan 2025",
      },
      {
        name: "Leyla K.",
        rating: 5,
        text: "Çok temiz bir klinik, bekleme süresi yok, doktor çok güler yüzlü. Teşekkürler.",
        date: "Mart 2025",
      },
    ],
    faqs: [
      {
        question: "Sigorta kabul ediliyor mu?",
        answer:
          "Birçok özel sigorta şirketiyle anlaşmamız mevcuttur. Güncel liste için kliniğimizi arayabilirsiniz.",
      },
      {
        question: "Randevu aynı gün alınabilir mi?",
        answer:
          "Müsaitlik durumuna göre aynı gün randevu mümkündür. WhatsApp üzerinden hızlıca öğrenebilirsiniz.",
      },
      {
        question: "Kan tahlili sonuçları ne zaman çıkar?",
        answer:
          "Rutin kan tahlili sonuçları genellikle 2-4 saat içinde hazır olur. Acil tetkiklerde süre daha kısadır.",
      },
    ],
    primaryColor: "#7C3AED",
    secondaryColor: "#EDE9FE",
    logoUrl: "",
    seoTitle: "Özel Klinik | İstanbul Kadıköy Sağlık Kliniği",
    seoDescription:
      "İstanbul Kadıköy'de genel sağlık, dahiliye, laboratuvar ve kronik hastalık yönetimi hizmetleri. Hemen randevu alın.",
  },
};

export const defaultClinic: ClinicData = {
  slug: "default",
  clinicName: "Sağlık Kliniğiniz",
  brandName: "AjansMedica Demo",
  specialty: "Sağlık Kliniği",
  city: "Türkiye",
  district: "",
  heroTitle: "Kliniğiniz İçin Hazır Demo Web Sitesi",
  heroSubtitle:
    "AjansMedica ile kliniğinize özel, profesyonel ve hızlı web sitesi. Hastalarınız sizi kolayca bulsun.",
  phone: "0850 000 00 00",
  whatsapp: "905000000000",
  address: "Türkiye geneli hizmet",
  googleMapsUrl: "#",
  doctorName: "Uzm. Dr. / Fzt. Adınız",
  aboutText:
    "Bu sayfa AjansMedica tarafından kliniğinize özel tasarlanmış bir demo sitesidir. Tüm içerikler, renkler ve bilgiler kliniğinize göre özelleştirilebilir.",
  services: [
    "Uzmanlık Alanı 1",
    "Uzmanlık Alanı 2",
    "Uzmanlık Alanı 3",
    "Uzmanlık Alanı 4",
    "Uzmanlık Alanı 5",
  ],
  features: [
    "Modern klinik ortamı",
    "Uzman doktor kadrosu",
    "Kişiye özel tedavi planı",
    "Kolay randevu sistemi",
    "Güvenilir ve steril ortam",
  ],
  processSteps: [
    { title: "Randevu Alın", description: "WhatsApp veya telefonla kolayca randevu oluşturun." },
    { title: "Muayene", description: "Uzman hekimimiz sizi değerlendirir." },
    { title: "Tedavi Planı", description: "Kişiye özel plan sunulur." },
    { title: "Tedavi & Takip", description: "Tedaviniz tamamlanır, takip randevusu ayarlanır." },
  ],
  reviews: [
    { name: "Hasta A.", rating: 5, text: "Harika bir klinik deneyimi, çok memnun kaldım." },
    { name: "Hasta B.", rating: 5, text: "Profesyonel ekip ve temiz ortam. Kesinlikle tavsiye ederim." },
    { name: "Hasta C.", rating: 5, text: "Çok ilgili doktorlar, hızlı ve kaliteli hizmet." },
  ],
  faqs: [
    { question: "Randevu nasıl alınır?", answer: "WhatsApp veya telefon üzerinden kolayca randevu alabilirsiniz." },
    { question: "Sigorta kabul ediliyor mu?", answer: "Sigorta anlaşmaları hakkında kliniğimizi arayarak bilgi alabilirsiniz." },
  ],
  primaryColor: "#0F766E",
  secondaryColor: "#CCFBF1",
  logoUrl: "",
  seoTitle: "Sağlık Kliniği | AjansMedica Demo",
  seoDescription:
    "Kliniğinize özel profesyonel web sitesi. AjansMedica ile dijital varlığınızı güçlendirin.",
};

export function getClinic(slug: string): ClinicData {
  return clinics[slug] ?? defaultClinic;
}

export default clinics;
